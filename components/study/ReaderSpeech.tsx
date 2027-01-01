'use client';

import { tr } from "../../lib/i18n";
import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, Settings2, Square } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { SelectedVoice } from '../../hooks/useTTS';
import type { CloudVoice } from '../../lib/cloudVoices';
import { SpeakErrorToast, useSpeaker, type Speaker, type SpeakStatus } from './useSpeaker';
import VoiceSettings, { previewSentence, rateLabel } from './VoiceSettings';
import s from './reader.module.css';

/**
 * Voorlezen in the reader: one voice for the chapter, a single verse and the
 * commentary beside it, with one bar at the foot of the text. Starting one
 * thing therefore always ends the other.
 */
export interface Reading {
  kind: 'chapter' | 'verse' | 'commentary' | 'sample';
  /** "Genesis 12", or the name of the commentary. */
  title: string;
  text: string;
  /** Where each verse starts in `text`. A single verse lists only itself. */
  verses?: { n: number; at: number }[];
  /** The last verse of the chapter, for "Vers 4 van 20". */
  total?: number;
}

interface Controls {
  status: SpeakStatus;
  /** What is being read, or null when it is quiet. */
  kind: Reading['kind'] | null;
  /** The verse the voice is in, once it says so. */
  verse: number | null;
  read: (reading: Reading) => void;
  toggle: () => void;
  stop: () => void;
}

interface Bar {
  speaker: Speaker;
  reading: Reading;
  at: number | null;
  onRate: (rate: number) => void;
  onVoice: (voice: SelectedVoice) => void;
  onPreview: (voice: CloudVoice) => void;
}

const ControlsContext = createContext<Controls | null>(null);
const BarContext = createContext<Bar | null>(null);

/** Null outside the reader, where a `SpeakButton` still does its own reading. */
export const useReaderSpeech = () => useContext(ControlsContext);

/** Goes inside a `SpokenTextScope`, so the words light up in the text. */
export function ReaderSpeechProvider({ children }: { children: React.ReactNode }) {
  const speaker = useSpeaker();
  const { tts, status } = speaker;
  const [reading, setReading] = useState<Reading | null>(null);
  /** The last place the voice reported, kept while it is paused. */
  const [at, setAt] = useState<number | null>(null);
  const range = tts.spokenRange;
  useEffect(() => { if (range) setAt(range.start); }, [range]);

  // Quiet again - finished, stopped, or it never started: the bar goes.
  const wasActive = useRef(false);
  useEffect(() => {
    if (status === 'loading' || status === 'playing' || status === 'paused') {
      wasActive.current = true;
    } else if (wasActive.current || status === 'error') {
      wasActive.current = false;
      setReading(null);
      setAt(null);
    }
  }, [status, reading]);

  const verse = useMemo(() => {
    if (!reading?.verses || at === null) return reading?.kind === 'verse' ? reading.verses?.[0]?.n ?? null : null;
    let found: number | null = null;
    for (const v of reading.verses) if (v.at <= at) found = v.n;
    return found;
  }, [reading, at]);

  const begin = (next: Reading, voice?: SelectedVoice, from = 0) => {
    if (!speaker.start(next.text, voice, from)) return;
    setReading(next);
    setAt(from > 0 ? from : null);
  };

  // A new speed or voice only reaches the next `speak`, one render later. Then
  // the reading picks up at the verse (or the word) it was in.
  const pending = useRef(false);
  const stale = useRef(false);
  const resumeAt = () => {
    if (!reading) return 0;
    const start = reading.verses?.filter(v => at !== null && v.at <= at).at(-1)?.at;
    return start ?? at ?? 0;
  };
  useEffect(() => {
    if (!pending.current) return;
    pending.current = false;
    if (reading) begin(reading, undefined, resumeAt());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tts.rate, tts.selected]);
  const changed = () => {
    if (status === 'playing' || status === 'loading') pending.current = true;
    else if (status === 'paused') stale.current = true;
  };

  const handlers = {
    read: (next: Reading) => { stale.current = false; begin(next); },
    toggle: () => {
      if (speaker.isPlaying) return tts.pause();
      if (!tts.isPaused) return;
      if (stale.current && reading) {
        stale.current = false;
        begin(reading, undefined, resumeAt());
      } else tts.resume();
    },
    stop: tts.stop,
  };
  const latest = useRef(handlers);
  latest.current = handlers;

  const kind = reading?.kind ?? null;
  const controls = useMemo<Controls>(() => ({
    status,
    kind,
    verse,
    read: next => latest.current.read(next),
    toggle: () => latest.current.toggle(),
    stop: () => latest.current.stop(),
  }), [status, kind, verse]);

  const bar: Bar | null = reading && {
    speaker,
    reading,
    at,
    onRate: rate => { if (rate !== tts.rate) { changed(); tts.setRate(rate); } },
    onVoice: voice => { changed(); tts.setSelected(voice); },
    onPreview: voice => {
      stale.current = false;
      tts.setSelected({ kind: 'cloud', voice });
      begin({ kind: 'sample', title: voice.name, text: previewSentence(voice) }, { kind: 'cloud', voice });
    },
  };

  return (
    <ControlsContext.Provider value={controls}>
      <BarContext.Provider value={bar}>{children}</BarContext.Provider>
      <SpeakErrorToast speaker={speaker} />
      {speaker.loginPrompt}
    </ControlsContext.Provider>
  );
}

/** The bar at the foot of the text while something is being read. */
export function ReaderSpeechBar() {
  const bar = useContext(BarContext);
  const controls = useReaderSpeech();
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const shown = !!bar;

  useEffect(() => { if (!shown) setOpen(false); }, [shown]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (!boxRef.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!bar || !controls) return null;
  const { reading, at, speaker } = bar;
  const playing = controls.status === 'playing' || controls.status === 'loading';
  const total = reading.total ?? 0;
  const share = !reading.verses
    ? (at ?? 0) / Math.max(1, reading.text.length)
    : (controls.verse ?? 0) / Math.max(1, total);
  const place = reading.kind === 'commentary' ? tr("components.study.ReaderSpeech.commentaar") : controls.verse ? tr("components.study.ReaderSpeech.vers-van", { verse: controls.verse, total: total }) : '';
  const label = playing ? tr("components.study.ReaderSpeech.pauzeer-voorlezen") : tr("components.study.ReaderSpeech.hervat-voorlezen");

  return (
    <div role="region" aria-label={tr("components.study.ReaderSpeech.voorlezen")} className="bs-a-rise relative z-10 flex flex-none items-center gap-3.5 border-t border-line bg-surface px-5 py-3 max-md:gap-2.5 max-md:px-3">
      <button type="button" onClick={controls.toggle} disabled={controls.status === 'loading'} aria-label={label} title={label} className={cn('bs-node flex-none', s.speak)}>
        {playing ? <Pause size={19} fill="currentColor" aria-hidden /> : <Play size={19} fill="currentColor" aria-hidden />}
      </button>
      <div className="min-w-0 flex-1">
        <div className="mb-[7px] flex items-baseline gap-2">
          <span className="bs-trunc min-w-0 flex-1 font-bold text-ink">{reading.title}</span>
          <span className="bs-small bs-num flex-none">{place}</span>
        </div>
        <div className="bs-bar bs-sm"><i style={{ width: `${Math.round(100 * share)}%` }} /></div>
      </div>
      <div ref={boxRef} className="flex-none">
        <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} title={tr("components.study.ReaderSpeech.stem-en-snelheid")} aria-label={tr("components.study.ReaderSpeech.stem-en-snelheid-nu", { rate: rateLabel(speaker.tts.rate) })} className="bs-chip">
          <Settings2 size={16} aria-hidden />
          {rateLabel(speaker.tts.rate)}
        </button>
        {open && (
          <div role="dialog" aria-label={tr("components.study.ReaderSpeech.stem-en-snelheid")} className={cn(s.pop, 'bs-a-rise bottom-[calc(100%+8px)] right-4 max-h-[60vh] w-[min(340px,calc(100%-24px))] overflow-y-auto px-4 pb-4 pt-3.5 max-md:right-3')}>
            <VoiceSettings
              speaker={speaker}
              onRate={bar.onRate}
              onVoice={bar.onVoice}
              onPreview={bar.onPreview}
            />
          </div>
        )}
      </div>
      <button type="button" onClick={controls.stop} aria-label={tr("components.study.ReaderSpeech.stop-voorlezen")} title={tr("components.study.ReaderSpeech.stop-voorlezen")} className="bs-icon-btn flex-none">
        <Square size={17} fill="currentColor" aria-hidden />
      </button>
    </div>
  );
}

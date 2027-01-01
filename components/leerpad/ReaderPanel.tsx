'use client';

/**
 * "Leesinstellingen" in a lesson: translation, text size, typeface and verse
 * numbers, from the button on every verse card and from "Aa" in the bar. The
 * twin of the app's leerpad_reader_panel.dart. Line height stays on
 * /instellingen.
 */
import { tr, rich } from "../../lib/i18n";
import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronRight, Maximize2, SlidersHorizontal, Volume2 } from 'lucide-react';
import VersionPicker from '../study/VersionPicker';
import { shortCode } from '../../lib/bibleVersions';
import type { ReadingPreferences } from '../../hooks/useReadingPreferences';
import { tapFeel } from './sound';
import { useReader } from './Verses';

const SIZES = [
  { value: 'sm', name: tr("components.leerpad.ReaderPanel.klein"), size: 12 },
  { value: 'base', name: tr("components.leerpad.ReaderPanel.normaal"), size: 15 },
  { value: 'lg', name: tr("components.leerpad.ReaderPanel.groot"), size: 18 },
  { value: 'xl', name: tr("components.leerpad.ReaderPanel.extra-groot"), size: 21 },
];
const FONTS = [
  { value: 'serif', name: tr("components.leerpad.ReaderPanel.serif"), face: 'font-serif' },
  { value: 'sans', name: tr("components.leerpad.ReaderPanel.modern"), face: 'font-sans' },
];

const LINE = 'flex min-h-14 w-full items-center justify-between gap-3 text-left text-[14.5px] font-semibold';

function Switch({ label, icon, on, onToggle }: { label: string; icon?: React.ReactNode; on: boolean; onToggle: () => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={onToggle} className={LINE}>
      <span className="flex items-center gap-2.5">
        {icon}
        {label}
      </span>
      <span aria-hidden className={`bs-switch ${on ? 'bs-on' : ''}`} />
    </button>
  );
}

/** The settings themselves; `session` adds sound and full screen, for "Aa". */
export function ReaderPanel({
  onClose,
  session,
}: {
  onClose: () => void;
  session?: { soundOn: boolean; onToggleSound: () => void; fullscreen: boolean; onToggleFullscreen: () => void };
}) {
  const { version, versions, setVersion, preferences, updatePreferences } = useReader();
  const set = (next: Partial<ReadingPreferences>) => void updatePreferences(next);
  return (
    <>
      <div className="flex h-12 items-center justify-between">
        <h2 className="bs-h3">{tr("components.leerpad.ReaderPanel.leesinstellingen")}</h2>
        <button type="button" onClick={onClose} className="-mr-2 h-11 rounded-lg px-2 text-[14.5px] font-bold text-link">{tr("components.leerpad.ReaderPanel.klaar")}</button>
      </div>
      <div className="bs-rows">
        <VersionPicker versions={versions} current={version} onPick={setVersion}>
          <button type="button" data-track="study_settings_version" className={LINE}>{rich(tr("components.leerpad.ReaderPanel.vertaling"), { span: <span className="flex min-w-0 items-center gap-1.5 font-normal text-ink-muted">
              <span className="bs-trunc min-w-0">{versions.find((v) => v.id === version)?.name ?? tr("components.leerpad.ReaderPanel.kiezen")}</span>
              <ChevronRight size={18} className="flex-none" aria-hidden />
            </span> })}
          </button>
        </VersionPicker>
        <div className={LINE}>{tr("components.leerpad.ReaderPanel.tekstgrootte")}<div className="bs-seg flex-none">
            {SIZES.map((s) => (
              <button
                key={s.value}
                type="button"
                aria-label={s.name}
                aria-pressed={preferences.fontSize === s.value}
                onClick={() => set({ fontSize: s.value })}
                className={`w-[37px] !px-0 ${preferences.fontSize === s.value ? 'bs-on' : ''}`}
                style={{ fontSize: s.size }}
              >
                A
              </button>
            ))}
          </div>
        </div>
        <div className={LINE}>{tr("components.leerpad.ReaderPanel.lettertype")}<div className="bs-seg flex-none">
            {FONTS.map((f) => (
              <button
                key={f.value}
                type="button"
                aria-pressed={preferences.fontFamily === f.value}
                onClick={() => set({ fontFamily: f.value })}
                className={`w-[76px] !px-0 ${f.face} ${preferences.fontFamily === f.value ? 'bs-on' : ''}`}
              >
                {f.name}
              </button>
            ))}
          </div>
        </div>
        <Switch label={tr("components.leerpad.ReaderPanel.versnummers")} on={preferences.showVerseNumbers} onToggle={() => set({ showVerseNumbers: !preferences.showVerseNumbers })} />
        {session ? (
          <>
            <Switch label={tr("components.leerpad.ReaderPanel.geluid")} icon={<Volume2 size={19} className="text-ink-muted" aria-hidden />} on={session.soundOn} onToggle={session.onToggleSound} />
            <Switch
              label={tr("components.leerpad.ReaderPanel.volledig-scherm")}
              icon={<Maximize2 size={18} className="text-ink-muted" aria-hidden />}
              on={session.fullscreen}
              onToggle={session.onToggleFullscreen}
            />
          </>
        ) : null}
      </div>
    </>
  );
}

export const PANEL = 'rounded-[18px] border border-line bg-surface px-4 pb-1.5 pt-1 text-ink shadow-pop !outline-none';

/**
 * Closes on Escape and on a click outside `inside`. A click on nothing in
 * particular only closes: it must not also turn the page of the story.
 */
export function useDismiss(open: boolean, inside: React.RefObject<HTMLElement | null>[], close: () => void) {
  const latest = useRef({ inside, close });
  latest.current = { inside, close };
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // The list of translations is a dialog of its own, outside the panel.
      if (latest.current.inside.some((r) => r.current?.contains(target)) || document.querySelector('[data-reader-panel] [aria-haspopup="dialog"][data-state="open"]')) return;
      if (!target.closest('button, a, input, textarea')) e.stopPropagation();
      latest.current.close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !e.defaultPrevented) latest.current.close();
    };
    document.addEventListener('click', onClick, true);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);
}

const WIDTH = 304;
const GAP = 12;

/**
 * The button for a verse card and the panel it opens: beside the card where
 * there is room, else as part of the page below the verses. Never over them.
 */
export function useReaderPanel(card: React.RefObject<HTMLElement | null>, { below = false }: { below?: boolean } = {}) {
  const { version, versions } = useReader();
  const [open, setOpen] = useState(false);
  const [beside, setBeside] = useState<{ left: number; top: number } | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const current = versions.find((v) => v.id === version);

  const close = useCallback(() => {
    if (panel.current?.contains(document.activeElement)) button.current?.focus();
    setOpen(false);
  }, []);
  useDismiss(open, [panel, button], close);

  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const box = card.current?.getBoundingClientRect();
      if (!box) return;
      if (below || window.innerWidth - box.right < WIDTH + GAP * 2) return setBeside(null);
      const height = panel.current?.offsetHeight ?? 290;
      setBeside({ left: box.right + GAP, top: Math.max(GAP, Math.min(box.top, window.innerHeight - height - GAP)) });
    };
    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [open, below, card]);

  useEffect(() => {
    if (!open) return;
    panel.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [open]);

  const trigger = (
    <button
      ref={button}
      type="button"
      aria-label={current ? tr("components.leerpad.ReaderPanel.leesinstellingen-nu", { name: current.name }) : tr("components.leerpad.ReaderPanel.leesinstellingen")}
      aria-expanded={open}
      onClick={() => {
        tapFeel();
        if (open) close();
        else setOpen(true);
      }}
      className="group flex h-11 flex-none items-center"
    >
      <span className="flex h-8 items-center gap-[7px] rounded-[10px] bg-line-soft px-2.5 text-[12.5px] font-bold text-ink-body transition-colors group-hover:bg-line">
        {current ? shortCode(current) : null}
        <SlidersHorizontal size={15} strokeWidth={2.2} aria-hidden />
      </span>
    </button>
  );

  const body = open ? (
    <div
      ref={panel}
      role="dialog"
      aria-label={tr("components.leerpad.ReaderPanel.leesinstellingen")}
      data-reader-panel
      tabIndex={-1}
      // React hands clicks from the list of translations on to the story below.
      onClick={(e) => e.stopPropagation()}
      className={beside ? `bs bs-a-rise fixed z-[60] ${PANEL}` : 'bs-a-rise mt-3.5 border-t border-line pt-1 !outline-none'}
      style={beside ? { ...beside, width: WIDTH } : undefined}
    >
      <ReaderPanel onClose={close} />
    </div>
  ) : null;

  return { trigger, panel: body && beside ? createPortal(body, document.body) : body };
}

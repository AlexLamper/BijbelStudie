'use client';

import { refLabel } from "../../lib/i18n/books";
import { tr } from "../../lib/i18n";
import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeftRight, Check, Copy, Eraser, Languages, NotebookPen, Share2, Volume2, X } from 'lucide-react';
import type { HighlightColor } from '../../hooks/useVerseAnnotations';
import { formatVerseForCopy } from '../../lib/bibleCopyPolicy';
import { cn } from '../../lib/utils';
import s from './reader.module.css';

/** The six colours, with their class for the words and for the dot. */
export const HIGHLIGHTS: { id: HighlightColor; label: string; name: string }[] = [
  { id: 'yellow', label: tr("components.study.VerseMenu.geel"), name: 'bs-geel' },
  { id: 'blue', label: tr("components.study.VerseMenu.blauw"), name: 'bs-blauw' },
  { id: 'green', label: tr("components.study.VerseMenu.groen"), name: 'bs-groen' },
  { id: 'pink', label: tr("components.study.VerseMenu.roze"), name: 'bs-roze' },
  { id: 'purple', label: tr("components.study.VerseMenu.paars"), name: 'bs-paars' },
  { id: 'orange', label: tr("components.study.VerseMenu.oranje"), name: 'bs-oranje' },
];

export const highlightClass = (color: HighlightColor) => HIGHLIGHTS.find(h => h.id === color)?.name ?? 'bs-geel';

/** The row of colours, here and in the note dialog. */
export function HighlightDots({ value, onPick }: { value: HighlightColor | string | null; onPick: (color: HighlightColor) => void }) {
  return (
    <>
      {HIGHLIGHTS.map(h => (
        <button
          key={h.id}
          type="button"
          onClick={() => onPick(h.id)}
          aria-label={h.label}
          title={h.label}
          aria-pressed={value === h.id}
          className={cn('bs-hl-stip flex-none', h.name, s.dot, value === h.id && s.dotOn)}
        />
      ))}
    </>
  );
}

type Copied = 'idle' | 'done' | 'failed';

/** "Gekopieerd" for two seconds, and then the button is itself again. */
function useCopy(): [Copied, (text: string) => Promise<void>] {
  const [state, setState] = useState<Copied>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const copy = async (text: string) => {
    let next: Copied = 'done';
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      next = 'failed';
    }
    setState(next);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState('idle'), 2000);
  };
  return [state, copy];
}

/** Everything you can do with one verse, opened by the verse itself. */
export default function VerseMenu({
  label,
  reference,
  text,
  attribution,
  link,
  color,
  isPro,
  onColor,
  onNote,
  onSpeak,
  onRefs,
  onOriginal,
  onClose,
}: {
  /** "Acties bij vers 4" */
  label: string;
  reference: string;
  text: string;
  attribution?: string | null;
  /** The address of this verse in the reader. */
  link: () => string;
  color: HighlightColor | null;
  isPro: boolean;
  onColor: (color: HighlightColor | null) => void;
  onNote: () => void;
  /** Absent where the browser has no voice at all. */
  onSpeak?: () => void;
  onRefs: () => void;
  onOriginal: () => void;
  /** `true`: hand the focus back to the verse. */
  onClose: (returnFocus?: boolean) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  const [copied, copyText] = useCopy();
  const [shared, copyLink] = useCopy();

  useEffect(() => {
    const el = box.current;
    el?.focus({ preventScroll: true });
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el?.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });

    // Another verse opens its own menu; anything else just closes this one.
    const onDown = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (el?.contains(target) || target?.closest('[data-verse-open]')) return;
      close.current();
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, []);

  const item = 'bs-nav-row text-left max-md:h-11';
  return (
    <div
      ref={box}
      role="dialog"
      aria-label={label}
      tabIndex={-1}
      onKeyDown={event => {
        event.stopPropagation();
        if (event.key === 'Escape') onClose(true);
      }}
      className={cn(s.pop, 'bs-a-rise left-6 top-[calc(100%+6px)] z-[6] w-[340px] scroll-mb-16 scroll-mt-4 px-2.5 pb-2 pt-2.5 outline-none max-md:left-0 max-md:w-full')}
    >
      <div className="bs-row gap-2 pb-2.5 pl-1.5 pr-0.5">
        <h2 className="bs-h3 flex-1 text-ink">{refLabel(reference)}</h2>
        <button type="button" onClick={() => onClose(true)} aria-label={tr("components.study.VerseMenu.sluiten")} className="bs-icon-btn h-8 w-8">
          <X size={17} aria-hidden />
        </button>
      </div>
      <div role="group" aria-label={tr("components.study.VerseMenu.markeerkleur")} className="flex items-center gap-3 px-1.5 pb-3">
        <HighlightDots value={color} onPick={onColor} />
        <span className="flex-1" />
        {color && (
          <button type="button" onClick={() => onColor(null)} aria-label={tr("components.study.VerseMenu.markering-verwijderen")} title={tr("components.study.VerseMenu.markering-verwijderen")} className="bs-icon-btn -my-0.5 h-8 w-8">
            <Eraser size={18} aria-hidden />
          </button>
        )}
      </div>
      <div className="bs-divider" />
      <div className="grid grid-cols-2 gap-0.5 pt-1.5">
        <button type="button" onClick={onNote} className={item}>
          <NotebookPen size={18} aria-hidden />{tr("components.study.VerseMenu.notitie")}</button>
        {onSpeak && (
          <button type="button" onClick={onSpeak} className={item}>
            <Volume2 size={18} aria-hidden />{tr("components.study.VerseMenu.voorlezen")}</button>
        )}
        <button type="button" onClick={() => void copyText(formatVerseForCopy({ text, reference, attribution }))} className={item}>
          {copied === 'done' ? <Check size={18} strokeWidth={2.8} className="text-teal" aria-hidden /> : <Copy size={18} aria-hidden />}
          {copied === 'done' ? tr("components.study.VerseMenu.gekopieerd") : copied === 'failed' ? tr("components.study.VerseMenu.niet-gelukt") : tr("components.study.VerseMenu.kopieren")}
        </button>
        <button type="button" onClick={() => void copyLink(link())} className={item}>
          {shared === 'done' ? <Check size={18} strokeWidth={2.8} className="text-teal" aria-hidden /> : <Share2 size={18} aria-hidden />}
          {shared === 'done' ? tr("components.study.VerseMenu.link-gekopieerd") : shared === 'failed' ? tr("components.study.VerseMenu.niet-gelukt") : tr("components.study.VerseMenu.delen")}
        </button>
        <button type="button" onClick={onRefs} className={item}>
          <ArrowLeftRight size={18} aria-hidden />{tr("components.study.VerseMenu.verwijzingen")}</button>
        <button type="button" onClick={onOriginal} className={item}>
          <Languages size={18} aria-hidden />
          <span className="flex-1">{tr("components.study.VerseMenu.grondtekst")}</span>
          {!isPro && <span className="bs-tag bs-pro h-[19px] px-1.5 text-[11px]">{tr("components.study.VerseMenu.pro")}</span>}
        </button>
      </div>
      <span className="sr-only" role="status">
        {copied === 'done' ? tr("components.study.VerseMenu.gekopieerd") : shared === 'done' ? tr("components.study.VerseMenu.link-gekopieerd") : copied === 'failed' || shared === 'failed' ? tr("components.study.VerseMenu.kopieren-is-niet-gelukt") : ''}
      </span>
    </div>
  );
}

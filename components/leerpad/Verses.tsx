'use client';

/** Scripture in the reader's own translation and type. */
import React, { createContext, useContext, useState } from 'react';
import Link from 'next/link';
import * as Dialog from '@radix-ui/react-dialog';
import { BookOpen, ChevronDown, Type } from 'lucide-react';
import VersionPicker from '../study/VersionPicker';
import { copyGuardProps, COPY_RESTRICTED_NOTICE, isCopyRestricted } from '../../lib/bibleCopyPolicy';
import { getBibleAttribution } from '../../lib/bible-attribution';
import type { ReadingPreferences } from '../../hooks/useReadingPreferences';
import type { Passage } from '../../lib/leerpad/types';
import { piecesLabel, versePieces } from '../../lib/leerpad/verseNumbering';
import { useChapters } from './data';
import { tapFeel } from './sound';

export interface Reader {
  /** The book a passage without one belongs to. */
  book: string;
  version: string;
  versions: { id: string; name: string; language?: string }[];
  setVersion: (id: string) => void;
  preferences: ReadingPreferences;
  openSettings: () => void;
}

export const ReaderContext = createContext<Reader | null>(null);

export function useReader(): Reader {
  const reader = useContext(ReaderContext);
  if (!reader) throw new Error('ReaderContext is missing');
  return reader;
}

export function passageLabel(p: Passage, book: string): string {
  const to = p.to ?? p.from;
  return `${p.book ?? book} ${p.chapter}:${p.from}${to === p.from ? '' : `-${to}`}`;
}

/** The reference as the reader's translation numbers it. */
function labelIn(version: string, p: Passage, book: string): string {
  return piecesLabel(p.book ?? book, versePieces(version, p, book));
}

function typography(p: ReadingPreferences): string {
  const size: Record<string, string> = { sm: 'text-[15px]', base: 'text-[17px]', lg: 'text-[19px]', xl: 'text-[21px]' };
  const family: Record<string, string> = { sans: 'font-sans', serif: 'font-serif', mono: 'font-mono' };
  const leading: Record<string, string> = { normal: 'leading-[1.6]', relaxed: 'leading-[1.75]', loose: 'leading-[2.1]' };
  const tracking: Record<string, string> = { tight: 'tracking-tight', normal: 'tracking-normal', wide: 'tracking-wide' };
  return [
    size[p.fontSize] ?? size.base,
    family[p.fontFamily] ?? family.serif,
    leading[p.lineHeight] ?? leading.relaxed,
    tracking[p.letterSpacing] ?? tracking.normal,
  ].join(' ');
}

function PassageText({ passage }: { passage: Passage }) {
  const reader = useReader();
  const pieces = versePieces(reader.version, passage, reader.book);
  const { data, failed, retry } = useChapters(reader.version, passage.book ?? reader.book, pieces.map((p) => p.chapter));

  if (failed) {
    return (
      <div className="flex items-center justify-between gap-3">
        <p className="bs-meta">De tekst laadt niet.</p>
        <button type="button" onClick={retry} className="bs-link rounded px-2 py-1">
          Opnieuw
        </button>
      </div>
    );
  }
  if (!data) {
    return (
      <div role="status" aria-label="Bijbeltekst laden" className="space-y-2.5 py-1">
        {[100, 92, 70].map((width) => (
          <div key={width} className="skeleton-pulse h-3.5 rounded bg-line" style={{ width: `${width}%` }} />
        ))}
      </div>
    );
  }
  const verses = pieces.flatMap((p, i) =>
    data[i]
      .filter(([n]) => n >= p.from && n <= p.to)
      .map(([n, text]): [string, string] => [pieces.length > 1 ? `${p.chapter}:${n}` : String(n), text]),
  );
  if (verses.length === 0) return <p className="bs-meta">Deze verzen staan niet in deze vertaling.</p>;

  const restricted = isCopyRestricted(reader.version);
  const guard = copyGuardProps(restricted);
  const attribution = getBibleAttribution(reader.version);
  return (
    <>
      <p {...guard} data-scripture className={`text-scripture ${typography(reader.preferences)} ${guard.className ?? ''}`}>
        {verses.map(([n, text]) => (
          <React.Fragment key={n}>
            {reader.preferences.showVerseNumbers ? (
              <sup className="select-none font-sans text-[11px] font-semibold text-link">{n} </sup>
            ) : null}
            {text.trim()}{' '}
          </React.Fragment>
        ))}
      </p>
      {attribution ? <p className="mt-2 text-[11px] leading-snug text-ink-muted">{attribution}</p> : null}
      {restricted ? <p className="mt-1 text-[11px] leading-snug text-ink-muted">{COPY_RESTRICTED_NOTICE}</p> : null}
    </>
  );
}

/** The verses under one reference, with a note where this translation counts otherwise. */
function PassageBody({ passage }: { passage: Passage }) {
  const { book, version } = useReader();
  const inLesson = passageLabel(passage, book);
  return (
    <>
      <PassageText passage={passage} />
      {labelIn(version, passage, book) !== inLesson ? (
        <p className="bs-small mt-2">In de les: {inLesson}. Deze vertaling telt de verzen anders.</p>
      ) : null}
    </>
  );
}

/** A passage in a white card, with its reference on top. */
export function PassageCard({ passage, className = '' }: { passage: Passage; className?: string }) {
  const { book, version } = useReader();
  return (
    <div className={`bs-card ${className}`}>
      <p className="bs-eyebrow mb-1">{labelIn(version, passage, book)}</p>
      <PassageBody passage={passage} />
    </div>
  );
}

/** Opens the list of translations. */
function VersionButton() {
  const reader = useReader();
  return (
    <VersionPicker versions={reader.versions} current={reader.version} onPick={reader.setVersion}>
      <button type="button" aria-label="Vertaling kiezen" className="bs-btn bs-btn-sm bs-btn-s min-w-0">
        <BookOpen size={16} className="flex-none text-ink-muted" aria-hidden />
        <span className="bs-trunc min-w-0">{reader.versions.find((v) => v.id === reader.version)?.name ?? 'Vertaling'}</span>
        <ChevronDown size={16} className="flex-none text-ink-muted" aria-hidden />
      </button>
    </VersionPicker>
  );
}

/** Translation and type. */
export function ReaderControls() {
  const reader = useReader();
  return (
    <div className="flex min-w-0 max-w-full gap-2">
      <VersionButton />
      <button type="button" aria-label="Lettertype en grootte" onClick={reader.openSettings} className="bs-btn bs-btn-sm bs-btn-s flex-none">
        <Type size={16} className="text-ink-muted" aria-hidden />
        Weergave
      </button>
    </div>
  );
}

/** A reference that opens the verses in a dialog. */
export function PassageChip({ passage }: { passage: Passage }) {
  const reader = useReader();
  const [open, setOpen] = useState(false);
  const label = labelIn(reader.version, passage, reader.book);
  const start = versePieces(reader.version, passage, reader.book)[0];
  const href = `/lezen?${new URLSearchParams({ book: passage.book ?? reader.book, chapter: String(start.chapter), version: reader.version })}`;
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger onClick={tapFeel} className="bs-btn bs-btn-sm bs-btn-s max-w-full">
        <BookOpen size={16} className="flex-none text-ink-muted" aria-hidden />
        <span className="bs-trunc min-w-0">Lees {label}</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="bs-scrim fixed z-[110]">
          <Dialog.Content
            aria-describedby={undefined}
            // Focus the dialog itself, not the translation list.
            onOpenAutoFocus={(e) => {
              e.preventDefault();
              (e.currentTarget as HTMLElement).focus();
            }}
            className="bs bs-modal flex max-h-[80dvh] w-[min(calc(100vw-40px),560px)] flex-col gap-3.5 p-5 !outline-none"
          >
            <div className="flex items-center gap-2">
              <Dialog.Title className="bs-h2 min-w-0 flex-1">{label}</Dialog.Title>
              <VersionButton />
            </div>
            <div className="min-h-0 overflow-y-auto border-t border-line pt-3">
              <PassageBody passage={passage} />
            </div>
            <div className="flex gap-2.5">
              <Link href={href} className="bs-btn bs-btn-s min-w-0 flex-1 px-3">
                Open in de Bijbel
              </Link>
              <Dialog.Close className="bs-btn bs-btn-p min-w-0 flex-1 px-3">Sluiten</Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

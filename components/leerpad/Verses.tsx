'use client';

/** Scripture in the reader's own translation and type. */
import React, { createContext, useContext, useState } from 'react';
import Link from 'next/link';
import * as Dialog from '@radix-ui/react-dialog';
import { BookOpen, ChevronDown, Type } from 'lucide-react';
import VersionPicker from '../study/VersionPicker';
import { btnClass } from '../learn/ui';
import { copyGuardProps, COPY_RESTRICTED_NOTICE, isCopyRestricted } from '../../lib/bibleCopyPolicy';
import { getBibleAttribution } from '../../lib/bible-attribution';
import type { ReadingPreferences } from '../../hooks/useReadingPreferences';
import type { Passage } from '../../lib/leerpad/types';
import { piecesLabel, versePieces } from '../../lib/leerpad/verseNumbering';
import { useChapters } from './data';
import { tapFeel } from './sound';
import { CARD, Eyebrow, FOCUS, TEAL_TEXT } from './ui';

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
  const size: Record<string, string> = { sm: 'text-[length:calc(15.5*var(--u,1px))]', base: 'text-[length:calc(17.5*var(--u,1px))]', lg: 'text-[length:calc(19.5*var(--u,1px))]', xl: 'text-[length:calc(21.5*var(--u,1px))]' };
  const family: Record<string, string> = { sans: 'font-sans', serif: 'font-serif', mono: 'font-mono' };
  const leading: Record<string, string> = { normal: 'leading-[1.6]', relaxed: 'leading-[1.85]', loose: 'leading-[2.1]' };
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
        <p className="text-[length:calc(14*var(--u,1px))] text-ink-muted">De tekst laadt niet.</p>
        <button type="button" onClick={retry} className={`rounded px-2 py-1 text-[length:calc(14*var(--u,1px))] font-bold ${TEAL_TEXT} ${FOCUS}`}>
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
  if (verses.length === 0) return <p className="text-[length:calc(14*var(--u,1px))] text-ink-muted">Deze verzen staan niet in deze vertaling.</p>;

  const restricted = isCopyRestricted(reader.version);
  const guard = copyGuardProps(restricted);
  const attribution = getBibleAttribution(reader.version);
  return (
    <>
      <p {...guard} data-scripture className={`text-scripture ${typography(reader.preferences)} ${guard.className ?? ''}`}>
        {verses.map(([n, text]) => (
          <React.Fragment key={n}>
            {reader.preferences.showVerseNumbers ? (
              <sup className={`select-none font-sans text-[length:calc(11*var(--u,1px))] font-semibold ${TEAL_TEXT}`}>{n} </sup>
            ) : null}
            {text.trim()}{' '}
          </React.Fragment>
        ))}
      </p>
      {attribution ? <p className="mt-2 text-[length:calc(11*var(--u,1px))] leading-snug text-ink-muted">{attribution}</p> : null}
      {restricted ? <p className="mt-1 text-[length:calc(11*var(--u,1px))] leading-snug text-ink-muted">{COPY_RESTRICTED_NOTICE}</p> : null}
    </>
  );
}

/** A passage in a white card, with its reference on top. */
export function PassageCard({ passage }: { passage: Passage }) {
  const { book, version } = useReader();
  const inLesson = passageLabel(passage, book);
  const label = labelIn(version, passage, book);
  return (
    <div className={`${CARD} px-4 pb-4 pt-3.5`}>
      <Eyebrow className="mb-2">{label}</Eyebrow>
      <PassageText passage={passage} />
      {label !== inLesson ? (
        <p className="mt-2 text-[length:calc(12.5*var(--u,1px))] leading-snug text-ink-muted">
          In de les: {inLesson}. Deze vertaling telt de verzen anders.
        </p>
      ) : null}
    </div>
  );
}

/** Translation and type. */
export function ReaderControls() {
  const reader = useReader();
  const name = reader.versions.find((v) => v.id === reader.version)?.name;
  const box = 'flex h-[43px] items-center gap-2 rounded-[12px] border border-line bg-surface px-3 text-[length:calc(14*var(--u,1px))] font-semibold text-ink';
  return (
    <div className="flex gap-2">
      <VersionPicker versions={reader.versions} current={reader.version} onPick={reader.setVersion}>
        <button type="button" aria-label="Vertaling kiezen" className={`${box} min-w-0 flex-1 text-left ${FOCUS}`}>
          <BookOpen size={18} className={`flex-none ${TEAL_TEXT}`} aria-hidden />
          <span className="min-w-0 flex-1 truncate">{name ?? 'Vertaling'}</span>
          <ChevronDown size={18} className="flex-none text-ink-muted" aria-hidden />
        </button>
      </VersionPicker>
      <button type="button" aria-label="Lettertype en grootte" onClick={reader.openSettings} className={`${box} flex-none ${FOCUS}`}>
        <Type size={18} className={TEAL_TEXT} aria-hidden />
        Weergave
      </button>
    </div>
  );
}

/** A reference that opens the verses in a sheet. */
export function PassageChip({ passage }: { passage: Passage }) {
  const reader = useReader();
  const [open, setOpen] = useState(false);
  const label = labelIn(reader.version, passage, reader.book);
  const start = versePieces(reader.version, passage, reader.book)[0];
  const href = `/lezen?${new URLSearchParams({ book: passage.book ?? reader.book, chapter: String(start.chapter), version: reader.version })}`;
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        onClick={tapFeel}
        className={`inline-flex max-w-full items-center gap-2 rounded-[10px] border border-line-strong bg-surface px-3 py-[9px] text-left text-[length:calc(14*var(--u,1px))] font-semibold text-ink ${FOCUS}`}
      >
        <BookOpen size={16} className="flex-none" aria-hidden />
        Lees {label}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[110] bg-black/50" />
        <Dialog.Content
          aria-describedby={undefined}
          // Focus the sheet itself, not the translation list.
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            (e.currentTarget as HTMLElement).focus();
          }}
          className="fixed inset-x-0 bottom-0 z-[111] mx-auto flex max-h-[80dvh] w-full max-w-[560px] flex-col gap-3 rounded-t-[20px] bg-background p-4 pb-[max(12px,env(safe-area-inset-bottom))] text-ink outline-none"
        >
          <Dialog.Title className="sr-only">{label}</Dialog.Title>
          <ReaderControls />
          <div className="min-h-0 overflow-y-auto">
            <PassageCard passage={passage} />
          </div>
          <Dialog.Close className={btnClass('primary')}>Sluiten</Dialog.Close>
          <Link href={href} className={btnClass('text')}>
            Open in de Bijbel
          </Link>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

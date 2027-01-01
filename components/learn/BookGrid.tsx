'use client';

import { tr } from "../../lib/i18n";
import { Check } from 'lucide-react';
import { PathArt } from './art/PathArt';

/**
 * The bible books as tiles: one look for "Kies een bijbelboek" and the
 * bookcase. Presentational only: the caller brings the numbers and the texts.
 */

export interface BookTileData {
  /** Whatever the caller recognises the book by; comes back in `onPick`. */
  id: string;
  title: string;
  /** Drawing name, see `bookArt`. */
  art: string;
  /** The line under the title: "40 lessen", "11 van 50 klaar". */
  line: string;
  /** 0..1. A bar shows between the two, the check at 1. */
  part: number;
  /** The whole tile in words, for a screen reader. Default: title and line. */
  label?: string;
  selected?: boolean;
}

export interface BookLeadData extends BookTileData {
  description: string;
  /** The small label next to the title: "Volg je nu". */
  tag?: string;
}

export interface BookGroupData<T extends BookTileData = BookTileData> {
  name: string;
  /** Beside the group name: "2 van 5 uit". */
  count?: string;
  books: T[];
}

/** The drawing that stands for a book, by its slug (`lib/content/bibleBooks`). */
const BOOK_ART: Record<string, string> = {
  genesis: 'creation',
  exodus: 'sea',
  leviticus: 'temple',
  numeri: 'tent',
  deuteronomium: 'tablets',
  jozua: 'trumpet',
  richteren: 'jug',
  ruth: 'bread',
  '1-samuel': 'lamp',
  '2-samuel': 'harp',
  '1-koningen': 'king',
  '2-koningen': 'prophet',
  '1-kronieken': 'harp',
  '2-kronieken': 'temple',
  ezra: 'wisdom',
  nehemia: 'city',
  esther: 'king',
  job: 'camel',
  psalmen: 'harp',
  spreuken: 'wisdom',
  prediker: 'hourglass',
  hooglied: 'vine',
  jesaja: 'prophet',
  jeremia: 'letter',
  klaagliederen: 'prayer',
  ezechiel: 'temple',
  daniel: 'lion',
  hosea: 'house',
  joel: 'flames',
  amos: 'shepherd',
  obadja: 'city',
  jona: 'whale',
  micha: 'manger',
  nahum: 'lion',
  habakuk: 'prayer',
  zefanja: 'trumpet',
  haggai: 'temple',
  zacharia: 'lamp',
  maleachi: 'prophet',
  mattheus: 'manger',
  markus: 'baptist',
  lukas: 'sower',
  johannes: 'lamp',
  handelingen: 'ship',
  romeinen: 'letter',
  '1-corinthiers': 'runner',
  '2-corinthiers': 'jug',
  galaten: 'vine',
  efeziers: 'armour',
  filippenzen: 'prayer',
  colossenzen: 'creation',
  '1-thessalonicenzen': 'trumpet',
  '2-thessalonicenzen': 'letter',
  '1-timotheus': 'house',
  '2-timotheus': 'runner',
  titus: 'wisdom',
  filemon: 'letter',
  hebreeen: 'tablets',
  jakobus: 'sower',
  '1-petrus': 'shepherd',
  '2-petrus': 'lamp',
  '1-johannes': 'house',
  '2-johannes': 'letter',
  '3-johannes': 'letter',
  judas: 'flames',
  openbaring: 'city',
};

export const bookArt = (slug: string): string => BOOK_ART[slug] ?? 'lamp';

/** The 66 slugs in canonical order; a book's position is its index plus one. */
export const BOOK_SLUGS: readonly string[] = Object.keys(BOOK_ART);

/** The groups under a testament, by canonical position (1-66). */
export const BOOK_GROUPS: { testament: 'oude-testament' | 'nieuwe-testament'; name: string; from: number; to: number }[] = [
  { testament: 'oude-testament', name: tr("components.learn.BookGrid.de-wet"), from: 1, to: 5 },
  { testament: 'oude-testament', name: tr("components.learn.BookGrid.geschiedenis"), from: 6, to: 17 },
  { testament: 'oude-testament', name: tr("components.learn.BookGrid.poezie-en-wijsheid"), from: 18, to: 22 },
  { testament: 'oude-testament', name: tr("components.learn.BookGrid.grote-profeten"), from: 23, to: 27 },
  { testament: 'oude-testament', name: tr("components.learn.BookGrid.kleine-profeten"), from: 28, to: 39 },
  { testament: 'nieuwe-testament', name: tr("components.learn.BookGrid.evangelien-en-handelingen"), from: 40, to: 44 },
  { testament: 'nieuwe-testament', name: tr("components.learn.BookGrid.brieven-van-paulus"), from: 45, to: 57 },
  { testament: 'nieuwe-testament', name: tr("components.learn.BookGrid.andere-brieven-en-openbaring"), from: 58, to: 66 },
];

/** A started book never shows an empty bar, an unfinished one never a full one. */
const width = (part: number) => `${Math.round(Math.min(1, Math.max(0, part)) * 100)}%`;

/** One book in the grid: drawing, title, one line and a bar when it has begun. */
export function BookTile({ book, onPick }: { book: BookTileData; onPick: (id: string) => void }) {
  const done = book.part >= 1;
  const busy = book.part > 0 && !done;
  return (
    <button
      type="button"
      onClick={() => onPick(book.id)}
      aria-label={book.label ?? `${book.title}, ${book.line}`}
      className={`bs-tile !flex h-16 w-full min-w-0 items-center gap-2.5 text-left ${book.selected ? 'bs-on !py-0 !pl-[9px] !pr-[11px]' : '!py-0 !pl-2.5 !pr-3'}`}
    >
      <PathArt name={book.art} size={46} ground={false} still />
      <span className="block min-w-0 flex-1">
        <span className="bs-trunc block font-bold leading-[1.35] text-ink">{book.title}</span>
        <span className="bs-small bs-num block">{book.line}</span>
        {busy ? (
          <span className="bs-bar mt-1 block !h-1.5">
            <i style={{ width: width(book.part) }} />
          </span>
        ) : null}
      </span>
      {done ? (
        <span className="flex h-[22px] w-[22px] flex-none items-center justify-center rounded-full bg-teal text-white">
          <Check size={14} strokeWidth={3} aria-hidden />
        </span>
      ) : null}
    </button>
  );
}

/** A book with a large drawing and its own sentence: "Goed om mee te beginnen", "Mee bezig". */
export function BookLeadTile({ book, onPick }: { book: BookLeadData; onPick: (id: string) => void }) {
  const busy = book.part > 0 && book.part < 1;
  return (
    <button
      type="button"
      onClick={() => onPick(book.id)}
      aria-label={book.label ?? `${book.title}, ${book.line}`}
      className={`bs-tile !flex min-w-0 flex-col text-left ${book.selected ? 'bs-on' : ''}`}
    >
      <PathArt name={book.art} size={112} className="mx-auto mb-2" />
      <span className="flex w-full items-center gap-2">
        <span className="bs-h2 min-w-0 flex-1 text-ink">{book.title}</span>
        {book.tag ? <span className="bs-tag bs-teal">{book.tag}</span> : null}
      </span>
      <span className="bs-meta bs-num block">{book.line}</span>
      <span className="bs-body mt-1.5 block">{book.description}</span>
      {busy ? (
        <span className="mt-auto block w-full pt-2.5">
          <span className="bs-bar bs-sm block">
            <i style={{ width: width(book.part) }} />
          </span>
        </span>
      ) : null}
    </button>
  );
}

/** The large tiles side by side. */
export function BookLeadGrid({ books, onPick }: { books: BookLeadData[]; onPick: (id: string) => void }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(205px,1fr))] gap-3.5 max-sm:grid-cols-1">
      {books.map((book) => (
        <BookLeadTile key={book.id} book={book} onPick={onPick} />
      ))}
    </div>
  );
}

/** One testament: its name with a count, and its groups with a rule beside the name. */
export function BookSection({
  title,
  count,
  groups,
  onPick,
}: {
  title: string;
  /** Beside the title: "39 boeken". */
  count: string;
  groups: BookGroupData[];
  onPick: (id: string) => void;
}) {
  return (
    <section className="mt-[26px]">
      <div className="flex items-baseline gap-2.5">
        <h2 className="bs-h2 text-ink">{title}</h2>
        <span className="bs-meta bs-num">{count}</span>
      </div>
      {groups.map((group) => (
        <div key={group.name} className="mt-3.5">
          <div className="mb-2 flex items-center gap-[13px]">
            <h3 className="bs-h3 text-ink">{group.name}</h3>
            <span aria-hidden className="h-0.5 flex-1 bg-line" />
            {group.count ? <span className="bs-meta bs-num">{group.count}</span> : null}
          </div>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-x-2.5 gap-y-2 max-sm:grid-cols-1">
            {group.books.map((book) => (
              <BookTile key={book.id} book={book} onPick={onPick} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

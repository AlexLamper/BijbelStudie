import { tr } from "./i18n";
import { INTL_LOCALE } from "./i18n/locale";
import { START_BOOK } from './book-mapping';
import type { BibleProgress, BookProgress } from './bibleProgress';
import { toCanonicalDutchBook } from './readChaptersCanon';

/**
 * The pure side of "Je boekenkast" at /profiel/bijbel: where the reader goes on
 * and how the numbers are written. The app counts the same way:
 * `features/profile/domain/bookcase.dart`.
 */

/** A whole number with the language's thousands separator; in Dutch 1189 -> "1.189". */
export function formatShelfCount(n: number): string {
  if (INTL_LOCALE !== 'nl-NL') return Math.max(0, Math.round(n)).toLocaleString(INTL_LOCALE);
  return String(Math.max(0, Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/**
 * The ladder marker's label: whole percents from 10 up, one decimal below that
 * and "<0,1%" for a single chapter. As `formatBiblePercent` in the app.
 */
export function formatBiblePercent(pct: number): string {
  if (INTL_LOCALE !== 'nl-NL') {
    // One decimal below 10, none from there on, always rounded down.
    const shown = pct >= 10 ? Math.floor(pct) : Math.floor(Math.max(0, pct) * 10) / 10;
    const format = (v: number) => new Intl.NumberFormat(INTL_LOCALE, { style: 'percent', maximumFractionDigits: 1 }).format(v / 100);
    return pct > 0 && pct < 0.1 ? `<${format(0.1)}` : format(shown);
  }
  if (pct <= 0) return '0%';
  if (pct < 0.1) return '<0,1%';
  if (pct >= 10) return `${Math.floor(pct)}%`;
  const tenths = Math.floor(pct * 10);
  return tenths % 10 === 0 ? `${tenths / 10}%` : `${Math.floor(tenths / 10)},${tenths % 10}%`;
}

/** The first chapter of `book` not yet read, or 1 once it is finished. */
export function firstUnreadChapter(book: BookProgress): number {
  const read = new Set(book.readChapters);
  for (let n = 1; n <= book.chapters; n++) if (!read.has(n)) return n;
  return 1;
}

/**
 * Where the leeslint lies: the first chapter not yet read at or after the last
 * chapter read, walking the canon forward and wrapping round so the anchor
 * book's earlier chapters count too. A reader who never read anything starts
 * at START_BOOK 1. Null once every chapter is read. As `nextUnreadChapter` in
 * the app.
 */
export function nextUnreadChapter(
  progress: BibleProgress,
  anchor: { book?: string | null; chapter?: number | null } | null,
): { book: BookProgress; chapter: number } | null {
  const books = progress.books;
  const name = (anchor?.book && toCanonicalDutchBook(anchor.book)) || toCanonicalDutchBook(START_BOOK) || START_BOOK;
  const start = Math.max(0, books.findIndex((b) => b.name === name));
  const fromChapter = anchor?.book ? Math.max(1, anchor.chapter ?? 1) : 1;
  for (let step = 0; step <= books.length; step++) {
    const book = books[(start + step) % books.length];
    const read = new Set(book.readChapters);
    const from = step === 0 ? Math.min(fromChapter, Math.max(1, book.chapters)) : 1;
    for (let n = from; n <= book.chapters; n++) if (!read.has(n)) return { book, chapter: n };
  }
  return null;
}

/** Books finished now that were not in `before`. Null: first look, no news. */
export function newlyFinishedBooks(before: string[] | null, progress: BibleProgress): string[] {
  if (!before) return [];
  const seen = new Set(before);
  return progress.books.filter((b) => b.completed && !seen.has(b.name)).map((b) => b.name);
}

/** "Exodus", "Exodus en Ruth", "Exodus, Ruth en Jona", "4 boeken". */
export function joinBookNames(names: string[]): string {
  if (names.length === 0) return '';
  if (names.length === 1) return names[0];
  if (names.length > 3) return tr("lib.bookcase.boeken", { count: names.length });
  return tr("lib.bookcase.en", { join: names.slice(0, -1).join(', '), names: names[names.length - 1] });
}

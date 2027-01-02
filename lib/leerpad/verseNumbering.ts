import { tr } from "../i18n"
import { toBookCode } from "../bookCanon"
import { DEFAULT_BIBLE } from "../i18n/content"
/** Empty in the Dutch build; next.config.ts swaps in lib/i18n/telling/<bible>.json for the own Bible of a language. */
import telling from './telling.json';
/**
 * The lessons count verses the way the Statenvertaling does. The Dutch
 * translations of that line (SV, HSV, OpenVertaling, NBG 1951) agree; the ones in
 * ENGLISH do not: a psalm title is no verse there and some chapters are cut
 * elsewhere. This turns a passage of a lesson into the verses that say the same
 * in the reader's translation.
 *
 * Checked verse by verse against the Leidse Vertaling 1917 and the
 * Canisiusbijbel (Dec 2026). Keep in step with `domain/verse_numbering.dart` in the
 * app repo.
 * An unknown translation keeps the numbers of the lesson.
 *
 * The own Bible of another language (bsb, rv1909, ...) follows its table instead
 * of the rules here, see scripts/i18n/bijbels/telling.py.
 */
import type { Passage } from './types';

/** Verses of one chapter, `from` up to and including `to`. */
export interface VersePiece {
  chapter: number;
  from: number;
  to: number;
}

const ENGLISH = new Set([
  'asv', 'canisiusbijbel', 'coverdale', 'elberfelder_1905', 'geneva',
  'heilige_schrift_1917', 'kjv', 'luther_1912', 'net', 'schlachter', 'web',
]);

/** Psalms whose title is verse 1, and those where it fills verses 1 and 2. */
const TITLE_ONE = new Set([
  3, 4, 5, 6, 7, 8, 9, 12, 13, 18, 19, 20, 21, 22, 30, 31, 34, 36, 38, 39,
  40, 41, 42, 44, 45, 46, 47, 48, 49, 53, 55, 56, 57, 58, 59, 61, 62, 63,
  64, 65, 67, 68, 69, 70, 75, 76, 77, 80, 81, 83, 84, 85, 88, 89, 92, 102,
  108, 140, 142,
]);
const TITLE_TWO = new Set([51, 52, 54, 60]);

/** Last verse the row holds for, chapter and difference in the English numbering, and how many verses extra it ends on. */
type Row = [upTo: number, chapter: number, shift: number, extra?: number];

const MOVED: Record<string, Record<number, Row[]>> = {
  'Exodus': {
    5: [[23, 5, 0], [999, 6, -23]],
    6: [[999, 6, 1]],
  },
  '1 Samuël': {
    20: [[42, 20, 0], [999, 20, -1]],
    24: [[1, 23, 28], [999, 24, -1]],
  },
  '1 Koningen': {
    22: [[43, 22, 0], [999, 22, -1]],
  },
  'Nehemia': {
    8: [[1, 7, 72], [999, 8, -1]],
  },
  'Job': {
    39: [[3, 38, 38], [33, 39, -3], [999, 40, -33]],
    40: [[19, 40, 5], [999, 41, -19]],
    41: [[999, 41, 9]],
  },
  'Prediker': {
    4: [[16, 4, 0], [999, 5, -16]],
    5: [[999, 5, 1]],
  },
  'Jesaja': {
    8: [[22, 8, 0], [999, 9, -22]],
    9: [[999, 9, 1]],
  },
  'Daniël': {
    6: [[1, 5, 30], [999, 6, -1]],
  },
  'Hosea': {
    1: [[11, 1, 0], [999, 2, -11]],
    2: [[999, 2, 1]],
    12: [[1, 11, 11], [999, 12, -1]],
    14: [[1, 13, 15], [999, 14, -1]],
  },
  'Micha': {
    4: [[13, 4, 0], [999, 5, -13]],
    5: [[999, 5, 1]],
  },
  'Johannes': {
    1: [[38, 1, 0], [999, 1, -1]],
  },
  'Handelingen': {
    19: [[39, 19, 0], [999, 19, 0, 1]],
  },
  'Romeinen': {
    7: [[25, 7, 0], [999, 7, -1]],
  },
  '2 Korinthe': {
    13: [[11, 13, 0], [12, 13, 0, 1], [999, 13, 1]],
  },
  '3 Johannes': {
    1: [[14, 1, 0], [999, 1, -1]],
  },
  'Openbaring': {
    12: [[17, 12, 0], [999, 13, -17]],
  },
};

/** NBG 1951 starts Haggaï 2 one verse earlier. */
const NBG_HAGGAI: Record<number, Row[]> = {
  1: [[14, 1, 0], [999, 2, -14]],
  2: [[999, 2, 1]],
};

/** One verse of a lesson in the numbering of `version`. */
function pieceOf(version: string, book: string, chapter: number, verse: number): VersePiece {
  const english = ENGLISH.has(version);
  if (english && book === 'Psalmen') {
    // Two short verses of the Dutch text in one: the last of Psalm 13.
    if (chapter === 13 && verse === 6) return { chapter, from: 5, to: 6 };
    const title = TITLE_ONE.has(chapter) ? 1 : TITLE_TWO.has(chapter) ? 2 : 0;
    // The title itself has no number there: the first verse carries it.
    const v = Math.max(1, verse - title);
    return { chapter, from: v, to: v };
  }
  const rows = english ? MOVED[book]?.[chapter] : version === 'nbg51' && book === 'Haggaï' ? NBG_HAGGAI[chapter] : undefined;
  const row = rows?.find(([upTo]) => verse <= upTo);
  if (!row) return { chapter, from: verse, to: verse };
  const v = verse + row[2];
  return { chapter: row[1], from: v, to: v + (row[3] ?? 0) };
}

/** Book code -> "chapter:verse" in the Statenvertaling -> the same in the own Bible; only what differs. */
const OWN = telling as Record<string, Record<string, string> | undefined>;

function ownPieceOf(book: string, chapter: number, verse: number): VersePiece {
  const moved = OWN[toBookCode(book) ?? ''] ?? {};
  const [c, from] = (moved[`${chapter}:${verse}`] ?? `${chapter}:${verse}`).split(':').map(Number);
  // A verse that is two there: it runs up to where the next one starts.
  const [nc, next] = moved[`${chapter}:${verse + 1}`]?.split(':').map(Number) ?? [];
  return { chapter: c, from, to: nc === c && next - 1 > from ? next - 1 : from };
}

/** The passage in the numbering of `version`: one piece, or two when it runs over the end of a chapter there. */
export function versePieces(version: string, passage: Passage, lessonBook: string): VersePiece[] {
  const book = passage.book ?? lessonBook;
  const pieces: VersePiece[] = [];
  for (let verse = passage.from; verse <= (passage.to ?? passage.from); verse += 1) {
    const next = version === DEFAULT_BIBLE && Object.keys(OWN).length > 0
      ? ownPieceOf(book, passage.chapter, verse)
      : pieceOf(version, book, passage.chapter, verse);
    const last = pieces[pieces.length - 1];
    if (last?.chapter === next.chapter) last.to = Math.max(last.to, next.to);
    else pieces.push(next);
  }
  return pieces;
}

/**
 * The reference above a scene ("Psalm 51:5-8, 12"), written in the numbering of
 * the lesson, as the own Bible of the language has it. The German lessons carry
 * the German book name, so the book of the lesson comes along.
 */
export function ownRef(ref: string, lessonBook: string): string {
  const match = /^(.+?) (\d+)([:,])(\d.*)$/.exec(ref);
  if (!match || Object.keys(OWN).length === 0) return ref;
  const [, name, chapter, colon, verses] = match;
  let shown: number | undefined;
  const rest = verses.replace(/(\d+)(?:-(\d+))?/g, (_, from: string, to?: string) => {
    const pieces = versePieces(DEFAULT_BIBLE, { chapter: Number(chapter), from: Number(from), to: Number(to ?? from) }, lessonBook);
    const first = pieces[0];
    const last = pieces[pieces.length - 1];
    const start = shown === undefined || shown === first.chapter ? `${first.from}` : `${first.chapter}${colon}${first.from}`;
    shown ??= first.chapter;
    const end = last.chapter === first.chapter ? `${last.to}` : `${last.chapter}${colon}${last.to}`;
    return end === `${first.from}` ? start : `${start}-${end}`;
  });
  return `${name} ${shown}${colon}${rest}`;
}

/** "Psalmen 51:1-2", or "Job 38:39-41 en 39:1-2". */
export function piecesLabel(book: string, pieces: VersePiece[]): string {
  return `${book} ${pieces.map((p) => `${p.chapter}:${p.from}${p.from === p.to ? '' : `-${p.to}`}`).join(tr("lib.leerpad.verseNumbering.en"))}`;
}

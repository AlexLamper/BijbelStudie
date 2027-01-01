/**
 * The verse of the day, shared by the website's `/api/bible/daytext` shape and
 * the mobile `/api/v1/daytext` route.
 *
 * Upstream is a third-party service, so every caller treats a failure as "no
 * verse today" rather than an error - the dashboard must still render.
 */

import { SITE_TIME_ZONE } from "./i18n/locale";
import { unstable_cache } from 'next/cache';
import { feastDayVerse } from './christianFeastDays';
import { DEFAULT_BIBLE_NAME, IS_DUTCH_BIBLE } from './i18n/content';
import {
  DAYTEXT_DEFAULT_VERSION,
  dayTextReference,
  parseUpstreamDayText,
  passageFromChapter,
  resolveDayTextVersion,
  withDayTextVersion,
  type DayTextBase,
  type DayTextInVersion,
} from './dailyVerseTranslation';

export type DayText = DayTextBase;

/**
 * The Amsterdam calendar day, `yyyy-mm-dd` - the archive's key.
 *
 * Fixed to the app's own timezone rather than the server's: Vercel runs in UTC,
 * so a verse served at 01:00 Dutch time would otherwise be filed under
 * yesterday.
 */
export function dayKeyNL(date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: SITE_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

/**
 * Upstream's verse with the canonical Dutch book name and reference.
 *
 * Upstream sends English book names ("Ecclesiastes"); the archive and the
 * notification copy are read by Dutch-only clients that link straight to
 * /lezen - the same normalisation `/api/bible/daytext` does inline.
 */
async function toDutchDayText(verse: DayText): Promise<DayText> {
  const { CANONICAL_NL } = await import('./book-mapping');
  const book = CANONICAL_NL[verse.book] ?? verse.book;
  return {
    ...verse,
    book,
    reference: dayTextReference(book, verse.chapter, verse.verse, verse.verseEnd),
  };
}

/**
 * Days this instance has already filed (or is filing). The archive holds one
 * document per day and `$setOnInsert` never changes it again, so every upsert
 * after the first of the day was a database round trip that could not change
 * anything - on the dashboard's and the daytext's read path, for every
 * request. Per instance on purpose: a cold instance files the day once more,
 * which is a harmless no-op, and nothing has to be shared.
 */
const recordedDays = new Set<string>();

/** Test hook: forget which days this instance has filed. */
export function resetRecordedDayTextMemo(): void {
  recordedDays.clear();
}

/**
 * Files today's verse in the shared archive, at most once per day per
 * instance.
 *
 * Best effort on purpose: this runs on the read path of a public endpoint, and
 * a database that is slow or down must not turn "today's verse" into an error.
 * A failed write forgets the day again, so the next request retries.
 */
export async function recordDayText(verse: DayText, date = dayKeyNL()): Promise<void> {
  if (recordedDays.has(date)) return;
  // Claimed before the await, so concurrent requests on one instance do not
  // all race to the same upsert.
  recordedDays.add(date);
  // A long-lived instance would otherwise keep one key per day forever.
  if (recordedDays.size > 7) {
    for (const key of recordedDays) {
      if (key !== date) recordedDays.delete(key);
    }
  }
  try {
    const entry = await toDutchDayText(verse);
    const [{ default: connectMongoDB }, { default: DayTextEntry }] = await Promise.all([
      import('./mongodb'),
      import('../models/DayTextEntry'),
    ]);
    await connectMongoDB();
    const feast = feastDayVerse(date);
    const isFeastVerse = feast?.chapter === verse.chapter && feast?.verse === verse.verse;
    await DayTextEntry.updateOne(
      { date },
      // An ordinary day is written once. A feast day's own verse may overwrite:
      // a day already filed with BijbelAPI's verse (the deploy that added the
      // feast days, or a corpus read that failed that morning) still ends up
      // in "Voorgaande dagen" with the verse of the feast.
      isFeastVerse ? { $set: { date, ...entry } } : { $setOnInsert: { date, ...entry } },
      { upsert: true },
    );
  } catch {
    // No archive entry for today. The card still renders; try again next time.
    recordedDays.delete(date);
  }
}

/** The archive, newest day first. Empty when nothing has been recorded yet. */
export async function readDayTextHistory(limit = 60): Promise<(DayText & { date: string })[]> {
  try {
    const [{ default: connectMongoDB }, { default: DayTextEntry }] = await Promise.all([
      import('./mongodb'),
      import('../models/DayTextEntry'),
    ]);
    await connectMongoDB();
    const rows = await DayTextEntry.find({}, { _id: 0, __v: 0, createdAt: 0, updatedAt: 0 })
      .sort({ date: -1 })
      .limit(Math.min(Math.max(limit, 1), 120))
      .lean();
    // Rows are written once and never updated ($setOnInsert), so a day filed
    // before the corpus swap above still holds whatever upstream said that
    // morning - appended verse and all. Cleaned here rather than migrated:
    // it is a string fix, it costs no round trip, and the row keeps the text
    // that was actually served apart from the part that was never this verse.
    return (rows as unknown as (DayText & { date: string })[]).map((row) => ({
      ...row,
      text: stripAppendedVerse(row.text),
    }));
  } catch {
    return [];
  }
}

/**
 * One verse's (or short passage's) text in one translation, cached across
 * instances.
 *
 * A (translation, book, chapter, verse range) text never changes, so the Data Cache
 * entry is safe for a week - the key carries a version for the day it does,
 * which is why it is at v3: the Statenvertaling's 80 merged verses were split
 * into real ones and a week-old cache entry would have gone on serving
 * "[ (Psalms 55:24) ... ]" to every reader; the args are part of the key, so translations can
 * never bleed into each other. This matters for CPU: NBG51 is a single-file
 * source, and a cold instance would otherwise re-parse the whole translation
 * just to read one verse. A miss THROWS so it is not cached - a chapter that is
 * "not synced yet" must not stay missing for a week.
 */
export async function resolveVerseText(
  versionId: string,
  book: string,
  chapter: number,
  verse: number,
  verseEnd?: number,
): Promise<string> {
  const [{ getChapter }, { CANONICAL_NL }] = await Promise.all([
    import('./local-data'),
    import('./book-mapping'),
  ]);
  // Upstream's English name first, then the canonical Dutch one; getChapter
  // tries each name's own variants as well.
  const names = Array.from(new Set([book, CANONICAL_NL[book]].filter(Boolean) as string[]));
  for (const name of names) {
    const data = await getChapter(versionId, name, chapter);
    const text = passageFromChapter(data?.verses, verse, verseEnd);
    if (text) return text;
  }
  throw new Error('DAYTEXT_VERSE_MISSING');
}

const cachedVerseText = unstable_cache(resolveVerseText, ['daytext-verse-text-v3'], {
  revalidate: 604_800,
});

/**
 * Today's verse in the translation the reader asked for.
 *
 * `requested` goes through the licensing allowlist first; anything not on it,
 * and any verse the translation does not have, returns the Statenvertaling
 * original. Never throws - the card must render.
 */
export async function dayTextInVersion(
  base: DayText,
  requested: string | null | undefined,
): Promise<DayTextInVersion> {
  const versionId = resolveDayTextVersion(requested);
  if (versionId === DAYTEXT_DEFAULT_VERSION) {
    return withDayTextVersion(base, versionId, null);
  }
  try {
    const text = await cachedVerseText(versionId, base.book, base.chapter, base.verse, base.verseEnd);
    return withDayTextVersion(base, versionId, text);
  } catch {
    return withDayTextVersion(base, versionId, null);
  }
}

/**
 * The verse that belongs to a day of the church year (Christmas, Easter,
 * Hervormingsdag, ...), in the shape upstream would have sent it, or null on an
 * ordinary day. Also null when the corpus cannot be read: the day then simply
 * gets BijbelAPI's verse, because the card must render.
 */
async function feastDayText(date: string): Promise<DayText | null> {
  const feast = feastDayVerse(date);
  if (!feast) return null;
  const { book, chapter, verse, verseEnd } = feast;
  try {
    const text = await cachedVerseText(DAYTEXT_DEFAULT_VERSION, book, chapter, verse, verseEnd);
    return {
      text,
      reference: dayTextReference(book, chapter, verse, verseEnd),
      version: DEFAULT_BIBLE_NAME,
      book,
      chapter,
      verse,
      ...(verseEnd !== undefined ? { verseEnd } : {}),
    };
  } catch {
    return null;
  }
}

/**
 * The verse of the day for one Amsterdam calendar day: the feast's own verse on
 * a day of the church year (lib/christianFeastDays.ts), else BijbelAPI's.
 *
 * BijbelAPI picks from its curated pool by date; `seed=<yyyy-mm-dd>` makes
 * both sides agree on which day it is (its server runs in UTC) and, because
 * the date is part of the URL, gives every day its own Data Cache entry - the
 * old date-less URL kept a verse for 24 h from whenever it was first fetched,
 * well into the next day. English book names, as upstream sends them.
 */
export async function fetchUpstreamDayText(date = dayKeyNL()): Promise<DayText | null> {
  const feast = await feastDayText(date);
  if (feast) return feast;

  const res = await fetch(
    `https://bijbelapi.com/api/daytext?version=sv&seed=${encodeURIComponent(date)}`,
    { next: { revalidate: 86400 } }, // one verse per day, and one URL per day
  );
  if (!res.ok) return null;
  const verse = parseUpstreamDayText(await res.json());
  if (!verse) return null;
  return IS_DUTCH_BIBLE ? withCorpusText(verse) : inOwnBible(verse);
}

/** Shown when our own Bible does not have the verse of the day. Same number in every Bible. */
const ALWAYS_THERE = { book: 'John', chapter: 3, verse: 16 };

/**
 * For a build in another language. The Dutch service only says WHICH verse the
 * day is, in the numbering of the Statenvertaling; the number and every word
 * come from this language's own Bible, never from the Dutch text.
 */
async function inOwnBible(upstream: DayText): Promise<DayText | null> {
  const [{ CANONICAL_NL }, { findBook }, { readerBookName }] = await Promise.all([
    import('./book-mapping'),
    import('./chapterStudyRef'),
    import('./content/bibleBooks'),
  ]);
  // The name of the folder on disk: "1 Corinthians" -> "1 Corinthiërs".
  const folder = (name: string) => {
    const found = findBook(CANONICAL_NL[name] ?? name);
    return found ? readerBookName(found) : name;
  };
  for (const at of [await inOwnNumbering(upstream), ALWAYS_THERE]) {
    const { book, chapter, verse, verseEnd } = at as Pick<DayText, 'book' | 'chapter' | 'verse' | 'verseEnd'>;
    try {
      const text = await cachedVerseText(DAYTEXT_DEFAULT_VERSION, folder(book), chapter, verse, verseEnd);
      return {
        text,
        reference: dayTextReference(book, chapter, verse, verseEnd),
        version: DEFAULT_BIBLE_NAME,
        book,
        chapter,
        verse,
        ...(verseEnd !== undefined ? { verseEnd } : {}),
      };
    } catch {
      // Not in this Bible: try the next one.
    }
  }
  return null;
}

/** lib/i18n/telling/<bible>.json lists the verses that carry another number than in the Statenvertaling. */
async function inOwnNumbering(at: DayText): Promise<Pick<DayText, 'book' | 'chapter' | 'verse' | 'verseEnd'>> {
  const [{ CANONICAL_NL }, { toBookCode }, moved] = await Promise.all([
    import('./book-mapping'),
    import('./bookCanon'),
    import(`./i18n/telling/${DAYTEXT_DEFAULT_VERSION}.json`)
      .then((file) => file.default as Record<string, Record<string, string>>)
      .catch((): Record<string, Record<string, string>> => ({})),
  ]);
  const code = toBookCode(CANONICAL_NL[at.book] ?? at.book);
  const numbers = (verse: number) => {
    const to = (code && moved[code]?.[`${at.chapter}:${verse}`]) || `${at.chapter}:${verse}`;
    return to.split(':').map(Number);
  };
  const [chapter, verse] = numbers(at.verse);
  const [endChapter, end] = numbers(at.verseEnd ?? at.verse);
  return { book: at.book, chapter, verse, ...(endChapter === chapter && end > verse ? { verseEnd: end } : {}) };
}

/**
 * Upstream's reference, our own corpus's text for it.
 *
 * BijbelAPI is a separate product with a separate corpus, and its
 * Statenvertaling still carries the versification defect this one was cleaned
 * of: 80 verses with the chapter's next verse appended inside
 * "[ (Psalms 55:24) ... ]". That is what reached the card. So upstream decides
 * WHICH verse the day is - the thing it is for - and this decides what it
 * says, which also makes the card agree with the chapter it taps through to.
 *
 * Falls back to upstream's text whenever our corpus cannot resolve the
 * reference: the card must render, and a verse we do not have is still a verse.
 */
async function withCorpusText(verse: DayText): Promise<DayText> {
  try {
    const text = await cachedVerseText(
      DAYTEXT_DEFAULT_VERSION,
      verse.book,
      verse.chapter,
      verse.verse,
      verse.verseEnd,
    );
    return text ? { ...verse, text } : verse;
  } catch {
    return { ...verse, text: stripAppendedVerse(verse.text) };
  }
}

/**
 * Drops a verse that an import appended to the end of another one, as
 * "[ (Psalms 55:24) ... ]".
 *
 * The last resort, for text no corpus of ours can replace - a reference we do
 * not have, or an archive row written before the swap above existed. What it
 * removes is the NEXT verse, so what is left is exactly the verse the row's
 * own reference names.
 *
 * It requires a chapter:verse reference inside the bracket, which is what
 * makes it safe: translators' own square brackets around supplied words (the
 * KJV's "[(but) he that acknowledgeth the Son]" in 1 John 2:23) carry no such
 * reference and are left alone.
 */
export function stripAppendedVerse(text: string): string {
  if (typeof text !== 'string') return text;
  return text.replace(/\s*\[\s*\([^()]+?\s+\d+:\d+\)[\s\S]*$/, '').trim();
}

/**
 * The verse for any Amsterdam-style `yyyy-mm-dd` day - past, today or future -
 * with Dutch book names. NEVER writes to the archive: a future day is not a
 * day that has been served, and "Voorgaande dagen" must only ever show verses
 * people actually saw. Used by the notification endpoints, which schedule a
 * fortnight ahead. Never throws; null when upstream fails or the date is not a
 * calendar day.
 */
export async function fetchDayTextForDate(date: string): Promise<DayText | null> {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  try {
    const verse = await fetchUpstreamDayText(date);
    return verse ? await toDutchDayText(verse) : null;
  } catch {
    return null;
  }
}

/**
 * Today's verse (English book names, as upstream sends them), filed in the
 * archive on this instance's first fetch of the day.
 */
export async function fetchDayText(): Promise<DayText | null> {
  const verse = await fetchUpstreamDayText();
  if (!verse) return null;

  await recordDayText(verse);
  return verse;
}

/**
 * Today's verse for the app: `/api/v1/daytext` and the `dailyVerse` of
 * `/api/v1/dashboard`.
 *
 * With `requested` (the reader's translation id, `?version=`) the text is
 * swapped and `versionId` + `attribution` added; without it the payload is the
 * plain Statenvertaling one that builds from before the swap expect - they
 * print no licence notice, so they must never be handed NBG51 text.
 */
export async function fetchDayTextFor(
  requested: string | null | undefined,
): Promise<DayText | DayTextInVersion | null> {
  const verse = await fetchDayText();
  if (!verse) return null;
  return requested ? dayTextInVersion(verse, requested) : verse;
}

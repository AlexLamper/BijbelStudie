import { tr } from "./i18n";
import { HAS_DUTCH_FEAST_DAYS } from "./i18n/content";
/**
 * The verse of the day on the days of the Protestant church year.
 *
 * On an ordinary day BijbelAPI picks the verse (lib/mobileDayText.ts). On the
 * days below the verse belongs to the day itself: Luke 2 at Christmas, "Hij is
 * hier niet; want Hij is opgestaan" at Easter. Because the choice is made where
 * the day's reference is decided, the website, the app, both home-screen
 * widgets, the notifications, the winback mail and the dagtekst post all
 * follow without knowing about it.
 *
 * Only references live here, never verse text: the words come from our own
 * corpus, in the reader's translation. Every reference must therefore carry
 * the same number in all translations of `MOBILE_ALLOWED_BIBLES`, because
 * verse numbers are not converted for the daily verse. That rules out, for
 * example, Jesaja 9:5 (9:6 in English), Micha 5:1 and 2 Korinthe 13:13.
 *
 * Pure on purpose: calendar arithmetic on `yyyy-mm-dd`, no clock, no timezone.
 */

export type FeastDayVerse = {
  /** Dutch name of the day, e.g. "Eerste kerstdag". */
  name: string;
  /** English book name, as BijbelAPI sends them; callers make it Dutch. */
  book: string;
  chapter: number;
  verse: number;
  verseEnd?: number;
};

const feast = (
  name: string,
  book: string,
  chapter: number,
  verse: number,
  verseEnd?: number,
): FeastDayVerse => ({ name, book, chapter, verse, ...(verseEnd ? { verseEnd } : {}) });

/** Days with a fixed date, keyed `mm-dd`. */
const FIXED: Record<string, FeastDayVerse> = {
  '01-01': feast(tr("lib.christianFeastDays.nieuwjaarsdag"), 'Psalms', 121, 8),
  '01-06': feast(tr("lib.christianFeastDays.epifanie"), 'Matthew', 2, 11),
  '10-31': feast(tr("lib.christianFeastDays.hervormingsdag"), 'Romans', 1, 17),
  '12-24': feast(tr("lib.christianFeastDays.kerstavond"), 'Luke', 2, 4, 5),
  '12-25': feast(tr("lib.christianFeastDays.eerste-kerstdag"), 'Luke', 2, 6, 7),
  '12-26': feast(tr("lib.christianFeastDays.tweede-kerstdag"), 'Luke', 2, 10, 11),
  '12-31': feast(tr("lib.christianFeastDays.oudjaarsdag"), 'Psalms', 90, 12),
};

/** Days counted from Easter Sunday. */
const FROM_EASTER: Record<number, FeastDayVerse> = {
  [-46]: feast(tr("lib.christianFeastDays.aswoensdag"), 'Joel', 2, 13),
  [-7]: feast(tr("lib.christianFeastDays.palmzondag"), 'Matthew', 21, 9),
  [-3]: feast(tr("lib.christianFeastDays.witte-donderdag"), 'Luke', 22, 19),
  [-2]: feast(tr("lib.christianFeastDays.goede-vrijdag"), 'John', 19, 30),
  [-1]: feast(tr("lib.christianFeastDays.stille-zaterdag"), 'Luke', 23, 53),
  0: feast(tr("lib.christianFeastDays.eerste-paasdag"), 'Matthew', 28, 6),
  1: feast(tr("lib.christianFeastDays.tweede-paasdag"), 'Luke', 24, 32),
  39: feast(tr("lib.christianFeastDays.hemelvaartsdag"), 'Acts', 1, 9),
  49: feast(tr("lib.christianFeastDays.eerste-pinksterdag"), 'Acts', 2, 4),
  50: feast(tr("lib.christianFeastDays.tweede-pinksterdag"), 'Acts', 2, 41),
  56: feast(tr("lib.christianFeastDays.trinitatis"), 'Matthew', 28, 19),
};

/** Days counted from the first Sunday of Advent. */
const FROM_ADVENT: Record<number, FeastDayVerse> = {
  [-7]: feast(tr("lib.christianFeastDays.eeuwigheidszondag"), 'Revelation', 21, 4),
  0: feast(tr("lib.christianFeastDays.eerste-advent"), 'Isaiah', 11, 1),
  7: feast(tr("lib.christianFeastDays.tweede-advent"), 'Isaiah', 40, 3),
  14: feast(tr("lib.christianFeastDays.derde-advent"), 'Isaiah', 7, 14),
  21: feast(tr("lib.christianFeastDays.vierde-advent"), 'Luke', 1, 31),
};

/** Second Wednesday of March. */
const BIDDAG = feast(tr("lib.christianFeastDays.biddag-voor-gewas-en-arbeid"), 'Matthew', 6, 11);
/** First Sunday of October. */
const ISRAELZONDAG = feast(tr("lib.christianFeastDays.israelzondag"), 'Romans', 11, 29);
/** First Wednesday of November. */
const DANKDAG = feast(tr("lib.christianFeastDays.dankdag-voor-gewas-en-arbeid"), '1 Thessalonians', 5, 18);

const DAY_MS = 86_400_000;

/** Easter Sunday (Gregorian) as a UTC midnight timestamp: Meeus/Jones/Butcher. */
function easterUtc(year: number): number {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return Date.UTC(year, Math.floor(n / 31) - 1, (n % 31) + 1);
}

/** The first Sunday of Advent: the fourth Sunday before 25 December. */
function firstAdventUtc(year: number): number {
  const christmas = Date.UTC(year, 11, 25);
  const weekday = new Date(christmas).getUTCDay();
  return christmas - ((weekday === 0 ? 7 : weekday) + 21) * DAY_MS;
}

/**
 * The feast on a `yyyy-mm-dd` calendar day, or null on an ordinary day.
 *
 * Two days can fall together. The fixed dates win (24 December is Kerstavond
 * even when it is also the fourth Sunday of Advent), then biddag and dankdag
 * (biddag over an Ash Wednesday on the same day).
 */
export function feastDayVerse(date: string): FeastDayVerse | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) return null;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const utc = Date.UTC(year, month - 1, day);
  const at = new Date(utc);
  if (at.getUTCMonth() !== month - 1 || at.getUTCDate() !== day) return null;

  const fixed = FIXED[`${match[2]}-${match[3]}`];
  if (fixed) return fixed;

  const weekday = at.getUTCDay();
  if (HAS_DUTCH_FEAST_DAYS) {
    if (month === 3 && weekday === 3 && day >= 8 && day <= 14) return BIDDAG;
    if (month === 10 && weekday === 0 && day <= 7) return ISRAELZONDAG;
    if (month === 11 && weekday === 3 && day <= 7) return DANKDAG;
  }

  return (
    FROM_EASTER[(utc - easterUtc(year)) / DAY_MS] ??
    FROM_ADVENT[(utc - firstAdventUtc(year)) / DAY_MS] ??
    null
  );
}

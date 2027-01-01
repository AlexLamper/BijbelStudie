import { tr } from "./i18n";
import { getBibleAttribution } from './bible-attribution';
import { isCopyRestricted } from './bibleCopyPolicy';
import { DEFAULT_BIBLE, DEFAULT_BIBLE_CODE } from './i18n/content';
import { CONTENT_LANG } from './i18n/locale';

/** Order, short codes and one-liners of the translations. Mirrors the app's version_catalog.dart. */
export type BibleVersion = { id: string; name: string; language?: string };

const LANGUAGES = [CONTENT_LANG, 'en'];
const RANK = [
  'statenvertaling', 'hsv', 'openvertaling', 'nbg51', 'canisiusbijbel', 'heilige_schrift_1917',
  'kjv', 'asv', 'web', 'geneva', 'coverdale',
];
const CODES: Record<string, string> = {
  [DEFAULT_BIBLE]: DEFAULT_BIBLE_CODE,
  statenvertaling: 'SV', nbg51: 'NBG51', canisiusbijbel: 'CANIS', heilige_schrift_1917: 'HS1917', hsv: 'HSV',
  openvertaling: 'OV', bgt: 'BGT', nbv: 'NBV', kjv: 'KJV', asv: 'ASV', web: 'WEB', geneva: 'GNV', coverdale: 'CVD',
  net: 'NET',
};
const LINES: Record<string, string> = {
  statenvertaling: tr("lib.bibleVersions.uit-1637"), hsv: tr("lib.bibleVersions.uit-2010"), openvertaling: tr("lib.bibleVersions.vrij-beschikbaar"), nbg51: tr("lib.bibleVersions.bijbelgenootschap"),
  canisiusbijbel: tr("lib.bibleVersions.katholieke-vertaling"), heilige_schrift_1917: tr("lib.bibleVersions.uit-1917"), nbv: tr("lib.bibleVersions.uit-2004"), bgt: tr("lib.bibleVersions.uit-2014"),
  kjv: tr("lib.bibleVersions.engels-uit-1611"), asv: tr("lib.bibleVersions.engels-uit-1901"), coverdale: tr("lib.bibleVersions.engels-uit-1535"),
};
const LANGUAGE_NAMES: Record<string, string> = { nl: tr("lib.bibleVersions.nederlands"), en: tr("lib.bibleVersions.engels"), de: tr("lib.bibleVersions.duits"), af: tr("lib.bibleVersions.afrikaans") };

export const languageLabel = (v: BibleVersion) => LANGUAGE_NAMES[v.language ?? 'nl'] ?? tr("lib.bibleVersions.andere-taal");
export const versionLine = (v: BibleVersion) => LINES[v.id] ?? languageLabel(v);

/** The badge on the tile: the known code, else initials with the year when it fits in six. */
export function shortCode(v: BibleVersion): string {
  if (CODES[v.id]) return CODES[v.id];
  const words = v.name.replace(/['’]/g, '').split(/[^A-Za-z0-9]+/).filter(Boolean);
  const year = words.filter((w) => /^\d+$/.test(w)).pop() ?? '';
  const code = words.filter((w) => !/^\d+$/.test(w)).map((w) => w[0]).join('').toUpperCase();
  return (code.length + year.length <= 6 ? code + year : code).slice(0, 6) || v.id.slice(0, 6).toUpperCase();
}

/** Dutch first, then the most read first; what is not ranked follows by name. */
export function sortVersions<T extends BibleVersion>(versions: T[]): T[] {
  const place = (list: string[], key: string) => (list.includes(key) ? list.indexOf(key) : list.length);
  return [...versions].sort(
    (a, b) =>
      place(LANGUAGES, a.language ?? 'nl') - place(LANGUAGES, b.language ?? 'nl') ||
      (a.language ?? 'nl').localeCompare(b.language ?? 'nl') ||
      place(RANK, a.id) - place(RANK, b.id) ||
      a.name.localeCompare(b.name),
  );
}

export function versionFacts(id: string): { attribution: string | null; copy: string } {
  return {
    attribution: getBibleAttribution(id),
    copy: isCopyRestricted(id)
      ? tr("lib.bibleVersions.je-kunt-losse-verzen-kopieren-geen")
      : tr("lib.bibleVersions.verzen-en-hoofdstukken-mag-je-kopieren"),
  };
}

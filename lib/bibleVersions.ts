import { getBibleAttribution } from './bible-attribution';
import { isCopyRestricted } from './bibleCopyPolicy';

/** Order, short codes and one-liners of the translations. Mirrors the app's version_catalog.dart. */
export type BibleVersion = { id: string; name: string; language?: string };

const LANGUAGES = ['nl', 'en'];
const RANK = [
  'statenvertaling', 'hsv', 'openvertaling', 'nbg51', 'canisiusbijbel', 'heilige_schrift_1917',
  'kjv', 'asv', 'web', 'geneva', 'coverdale',
];
const CODES: Record<string, string> = {
  statenvertaling: 'SV', nbg51: 'NBG51', canisiusbijbel: 'CANIS', heilige_schrift_1917: 'HS1917', hsv: 'HSV',
  openvertaling: 'OV', bgt: 'BGT', nbv: 'NBV', kjv: 'KJV', asv: 'ASV', web: 'WEB', geneva: 'GNV', coverdale: 'CVD',
  net: 'NET',
};
const LINES: Record<string, string> = {
  statenvertaling: 'Uit 1637', hsv: 'Uit 2010', openvertaling: 'Vrij beschikbaar', nbg51: 'Bijbelgenootschap',
  canisiusbijbel: 'Katholieke vertaling', heilige_schrift_1917: 'Uit 1917', nbv: 'Uit 2004', bgt: 'Uit 2014',
  kjv: 'Engels, uit 1611', asv: 'Engels, uit 1901', coverdale: 'Engels, uit 1535',
};
const LANGUAGE_NAMES: Record<string, string> = { nl: 'Nederlands', en: 'Engels', de: 'Duits', af: 'Afrikaans' };

export const languageLabel = (v: BibleVersion) => LANGUAGE_NAMES[v.language ?? 'nl'] ?? 'Andere taal';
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
      ? 'Je kunt losse verzen kopiëren, geen hele hoofdstukken.'
      : 'Verzen en hoofdstukken mag je kopiëren en delen.',
  };
}

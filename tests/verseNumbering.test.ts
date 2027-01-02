import { afterEach, describe, expect, it, vi } from 'vitest';

const passage = (chapter: number, from: number, to = from) => ({ chapter, from, to });

async function build(locale: string, bible?: string) {
  vi.resetModules();
  vi.stubEnv('NEXT_PUBLIC_SITE_LOCALE', locale);
  // What next.config.ts does for a build in another language.
  if (bible) vi.doMock('../lib/leerpad/telling.json', async () => import(`../lib/i18n/telling/${bible}.json`));
  else vi.doUnmock('../lib/leerpad/telling.json');
  return import('../lib/leerpad/verseNumbering');
}

afterEach(() => vi.unstubAllEnvs());

describe('verse numbers of a lesson in the reader’s Bible', () => {
  it('leaves the Dutch site alone', async () => {
    const { versePieces, ownRef } = await build('nl');
    expect(versePieces('statenvertaling', passage(51, 3, 4), 'Psalmen')).toEqual([{ chapter: 51, from: 3, to: 4 }]);
    expect(versePieces('kjv', passage(51, 3, 4), 'Psalmen')).toEqual([{ chapter: 51, from: 1, to: 2 }]);
    expect(ownRef('Psalm 51:3-4', 'Psalmen')).toBe('Psalm 51:3-4');
  });

  it.each(['bsb', 'rv1909', 'blivre', 'lsg1910'])('follows the table of %s', async (bible) => {
    const locale = { bsb: 'en', rv1909: 'es', blivre: 'pt', lsg1910: 'fr' }[bible]!;
    const { versePieces, ownRef } = await build(locale, bible);
    expect(versePieces(bible, passage(51, 3, 4), 'Psalmen')).toEqual([{ chapter: 51, from: 1, to: 2 }]);
    expect(versePieces(bible, passage(34, 4), 'Psalmen')).toEqual([{ chapter: 34, from: 3, to: 3 }]);
    expect(versePieces(bible, passage(5, 1), 'Micha')).toEqual([{ chapter: 5, from: 2, to: 2 }]);
    expect(versePieces(bible, passage(13, 2, 6), 'Psalmen')).toEqual([{ chapter: 13, from: 1, to: 6 }]);
    expect(ownRef('Psalm 51:3-4', 'Psalmen')).toBe('Psalm 51:1-2');
    expect(ownRef('Micha 5:1', 'Micha')).toBe('Micha 5:2');
  });

  it('knows that Luther 1912 cuts Joël and Maleachi as Hebrew does', async () => {
    const { versePieces, ownRef } = await build('de', 'luther1912');
    expect(versePieces('luther1912', passage(3, 1), 'Joël')).toEqual([{ chapter: 4, from: 1, to: 1 }]);
    expect(versePieces('luther1912', passage(4, 2), 'Maleachi')).toEqual([{ chapter: 3, from: 20, to: 20 }]);
    expect(versePieces('luther1912', passage(51, 3), 'Psalmen')).toEqual([{ chapter: 51, from: 3, to: 3 }]);
    expect(ownRef('Joel 3,1-3', 'Joël')).toBe('Joel 4,1-3');
  });

  it('has a table in next.config.ts for the Bible every language opens with', async () => {
    const config = (await import('fs')).readFileSync('next.config.ts', 'utf8');
    for (const locale of ['de', 'en', 'es', 'pt', 'fr']) {
      vi.resetModules();
      vi.stubEnv('NEXT_PUBLIC_SITE_LOCALE', locale);
      const { DEFAULT_BIBLE } = await import('../lib/i18n/content');
      expect(config).toContain(`${locale}: "${DEFAULT_BIBLE}"`);
    }
  });
});

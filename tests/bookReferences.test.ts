import { describe, expect, it } from 'vitest';
import { canonicalBookName, resolveBookInList, spellOutReference } from '../lib/book-mapping';

describe('abbreviated books', () => {
  it('writes a quiz reference out', () => {
    expect(spellOutReference('Matt. 1:21')).toBe('Mattheüs 1:21');
    expect(spellOutReference('1 Kor. 13:4-7')).toBe('1 Korinthe 13:4-7');
    expect(spellOutReference('Openb. 3:20 - Laodicea')).toBe('Openbaring 3:20 - Laodicea');
    expect(spellOutReference('Psalm 23')).toBe('Psalm 23');
    expect(spellOutReference('Johannes 3:16')).toBe('Johannes 3:16');
  });
  it('leaves what is no reference alone', () => {
    for (const text of ['', 'Matt.', 'Onbekend 3:4', 'Zie de uitleg']) expect(spellOutReference(text)).toBe(text);
  });
  it('finds the book in a translation, without changing full names', () => {
    expect(resolveBookInList('Matt.', ['Genesis', 'Matteüs'])).toBe('Matteüs');
    expect(resolveBookInList('Fil.', ['Filemon', 'Filippenzen'])).toBe('Filippenzen');
    expect(canonicalBookName('Judit')).toBe('Judith');
  });
});

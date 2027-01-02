/**
 * The reading weights in the chapter division of this language's default Bible.
 * Dutch gets BIBLE_CHAPTER_WEIGHTS as it is. Where Joel has four chapters, the
 * Dutch chapter 2 (32 verses) is split after verse 27; where Maleachi has
 * three, the Dutch chapters 3 and 4 are one. The totals stay the same.
 */
import { BIBLE_CHAPTER_WEIGHTS, type BookWeights } from '../data/bible-chapter-weights';
import { chaptersInDefaultBible } from '../i18n/content';

function divided({ code, weights }: BookWeights): readonly number[] {
  if (code === 'JOEL' && chaptersInDefaultBible('joel', weights.length) === 4) {
    const [first, second, third] = weights;
    const head = Math.round((second * 27) / 32);
    return [first, head, second - head, third];
  }
  if (code === 'MAL' && chaptersInDefaultBible('maleachi', weights.length) === 3) {
    const [first, second, third, fourth] = weights;
    return [first, second, third + fourth];
  }
  return weights;
}

export const BOOK_WEIGHTS: readonly BookWeights[] = BIBLE_CHAPTER_WEIGHTS.map((b) => ({ ...b, weights: divided(b) }));

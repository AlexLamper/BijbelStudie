import { bookStudyId, findAnyStudy } from '../bookStudies';
import { findBook } from '../chapterStudyRef';
import { isBookStudy } from './books';

/**
 * Where a link to a study leads now that the study pages are gone: the path,
 * with the book offered when it is not the one being followed. A theme study
 * ("De Bergrede") offers the Bible book it reads from.
 */
export function pathHref(studyId: string): string {
  if (isBookStudy(studyId)) return `/studies?boek=${encodeURIComponent(studyId)}`;
  const book = findBook(findAnyStudy(studyId)?.startBook);
  return book ? `/studies?boek=${encodeURIComponent(bookStudyId(book.slug))}` : '/studies';
}

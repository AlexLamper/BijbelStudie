import { curatedStudies, type CuratedStudy } from '../data/curated-studies';
import { findAnyStudy, CATALOGUE_ENTRIES } from '../bookStudies';
import { SUGGESTIONS, type BibleLevel } from './rules';

/** What a study card on the choice screen shows. */
export interface StudyCard {
  id: string;
  title: string;
  description: string;
  type: string;
  image: string;
  lessonCount: number;
  avgMinutes: number;
  firstLessons: string[];
  /** Lower-cased text the search field matches on. */
  search: string;
}

export const lessonTitle = (title: string) => title.replace(/^\d+\.\s*/, '');

export function minutesOf(study: CuratedStudy): number {
  const total = study.lessons.reduce((sum, lesson) => sum + (lesson.estimatedMinutes ?? 12), 0);
  return Math.max(1, Math.round(total / Math.max(1, study.lessons.length)));
}

export function studyCard(study: CuratedStudy): StudyCard {
  return {
    id: study.id,
    title: study.title,
    description: study.description,
    type: study.type,
    image: study.image,
    lessonCount: study.lessons.length,
    avgMinutes: minutesOf(study),
    firstLessons: study.lessons.slice(0, 3).map((lesson) => lessonTitle(lesson.title)),
    search: [study.title, study.description, ...new Set(study.lessons.map((l) => l.book))].join(' ').toLowerCase(),
  };
}

export function suggestionsFor(level: BibleLevel): StudyCard[] {
  return SUGGESTIONS[level]
    .map((id) => findAnyStudy(id))
    .filter((study): study is CuratedStudy => Boolean(study))
    .map(studyCard);
}

/** Every study that can be chosen: the written ones first, then the bible books. */
export function allStudyCards(): StudyCard[] {
  const written = curatedStudies;
  const writtenIds = new Set(written.map((s) => s.id));
  const rest = CATALOGUE_ENTRIES.map((entry) => entry.study).filter((s) => !writtenIds.has(s.id));
  return [...written, ...rest].map(studyCard);
}

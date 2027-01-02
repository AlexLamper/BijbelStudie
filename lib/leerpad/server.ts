import { promises as fs } from 'fs';
import path from 'path';
import type { Lesson, Part, Step } from './types';
import { HTML_LANG } from '../i18n/locale';
import { ownRef } from './verseNumbering';

/** Written by lessen/bouw.py in the app repository; copied here unchanged. */
const DIR = path.join(process.cwd(), 'lib', 'leerpad', HTML_LANG === 'nl' ? 'lessons' : `lessons.${HTML_LANG}`);

interface Course {
  book: string;
  studyId: string;
  lessons: Record<string, Omit<Lesson, 'book'> & { book?: string }>;
}

const cache = new Map<string, Promise<Course | null>>();

function course(studyId: string): Promise<Course | null> {
  if (!/^[a-z0-9-]+$/.test(studyId)) return Promise.resolve(null);
  let found = cache.get(studyId);
  if (!found) {
    found = fs
      .readFile(path.join(DIR, `${studyId}.json`), 'utf8')
      .then((raw) => JSON.parse(raw) as Course)
      .catch(() => null);
    cache.set(studyId, found);
  }
  return found;
}

/** The interactive lesson of one day, or null: then the classic lesson opens. */
export async function loadLesson(studyId: string, day: number): Promise<Lesson | null> {
  const c = await course(studyId);
  const lesson = c?.lessons[String(day)];
  if (!c || !lesson) return null;
  const book = lesson.book ?? c.book;
  // The scene headings are written in the numbering of the Dutch lesson.
  const steps = lesson.steps.map((s) =>
    s.t === 'journey' ? { ...s, scenes: s.scenes.map((scene) => ({ ...scene, ref: ownRef(scene.ref, book) })) } : s,
  );
  return { ...lesson, steps, book };
}

export interface LessonGuide {
  /** The parts of the book and the one this lesson falls in. */
  outline: { parts: Part[]; current: number } | null;
  scenes: { title: string; ref: string }[];
  facts: { icon: string; label: string; value: string }[];
}

/** What the book button above the path shows. */
export async function loadGuide(studyId: string, day: number): Promise<LessonGuide | null> {
  const c = await course(studyId);
  const lesson = c?.lessons[String(day)];
  if (!c || !lesson) return null;
  const of = <T extends Step['t']>(steps: Step[], t: T) =>
    steps.find((s): s is Extract<Step, { t: T }> => s.t === t);
  let outline: LessonGuide['outline'] = null;
  for (let d = day; d >= 1 && !outline; d -= 1) {
    const step = c.lessons[String(d)] && of(c.lessons[String(d)].steps, 'outline');
    if (!step) continue;
    const at = step.parts.findIndex((p) => {
      const ends = p.range.split('-').map(Number);
      return day >= ends[0] && day <= ends[ends.length - 1];
    });
    outline = { parts: step.parts, current: at < 0 ? step.current : at };
  }
  return {
    outline,
    scenes: (of(lesson.steps, 'journey')?.scenes ?? []).map(({ title, ref }) => ({ title, ref: ownRef(ref, lesson.book ?? c.book) })),
    facts: of(lesson.steps, 'info')?.facts ?? [],
  };
}

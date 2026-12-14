/**
 * "Mijn pad" for a visitor without an account. Nothing is stored here: the
 * browser keeps the progress (guestClient.ts) and sends what is needed. A
 * round travels as a sealed token, so the correct answers stay unreadable.
 */
import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'crypto';
import connectMongoDB from '../mongodb';
import { findAnyStudy } from '../bookStudies';
import { lastSevenDays } from '../streak';
import { isCorrect, seeded, shuffle, toPublic, type Exercise } from './exercises';
import { isBibleLevel, partsOf, passMark, xpGoalFor, ENERGY_PER_DAY, LESSON_QUIZ_SIZE, PRACTICE_SIZE, type BibleLevel, type PathDone } from './rules';
import { LearnError, practiceExercises, sessionTitle, testExercises } from './sessions';
import { partReference, pathFor, withStudy, type LearnState } from './state';
import { lessonTitle, suggestionsFor } from './studies';
import type { CuratedStudy, Lesson } from '../data/curated-studies';

export interface GuestProgress {
  lessons?: number[];
  begun?: number[];
  practice?: number[];
  chests?: number[];
  tests?: number[];
  answered?: number;
  correct?: number;
}

const notFound = () => new LearnError('NOT_FOUND', 404, 'Niet gevonden.');

const numbers = (value: unknown): number[] =>
  Array.isArray(value) ? value.filter((n): n is number => Number.isInteger(n)).slice(0, 400) : [];

function doneOf(progress: GuestProgress): PathDone {
  return {
    lessons: new Set(numbers(progress.lessons)),
    practice: new Set(numbers(progress.practice)),
    chests: new Set(numbers(progress.chests)),
    tests: new Set(numbers(progress.tests)),
  };
}

export function guestState(input: {
  studyId?: string | null;
  level?: string | null;
  progress?: GuestProgress;
  /** Days (YYYY-MM-DD) with a lesson or round in this browser. */
  activeDays?: string[];
}): LearnState {
  const level: BibleLevel = isBibleLevel(input.level) ? input.level : 'stories';
  const active = new Set(Array.isArray(input.activeDays) ? input.activeDays.slice(0, 60) : []);
  const base: LearnState = {
    level,
    suggestions: suggestionsFor(level),
    study: null,
    nodes: [],
    currentId: null,
    top: null,
    lessonsDone: 0,
    nextLesson: null,
    review: { count: 0, cost: 0 },
    energy: { left: ENERGY_PER_DAY, max: ENERGY_PER_DAY, unlimited: false },
    streak: 0,
    reeks: {
      best: 0,
      freezes: 0,
      freezeHolding: false,
      week: lastSevenDays().map((d) => ({ label: d.label, done: active.has(d.key), frozen: false, isToday: d.isToday })),
    },
    xp: 0,
    xpToday: 0,
    xpGoal: xpGoalFor(10),
    finished: null,
  };
  const study = input.studyId ? findAnyStudy(input.studyId) : null;
  if (!study) return base;
  const progress = input.progress ?? {};
  return withStudy(
    base,
    study,
    { done: doneOf(progress), answered: Number(progress.answered) || 0, correct: Number(progress.correct) || 0 },
    new Set(numbers(progress.begun)),
  );
}

/* ---------- sealed rounds ---------- */

function key(): Buffer {
  const secret = process.env.NEXTAUTH_SECRET;
  if (!secret) throw new Error('NEXTAUTH_SECRET is not set');
  return createHash('sha256').update(`learn-guest:${secret}`).digest();
}

export function seal(value: unknown): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key(), iv);
  const body = Buffer.concat([cipher.update(JSON.stringify(value), 'utf8'), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), body]).toString('base64url');
}

export function unseal<T>(token: unknown): T {
  if (typeof token !== 'string' || token.length > 200_000) throw notFound();
  try {
    const raw = Buffer.from(token, 'base64url');
    const decipher = createDecipheriv('aes-256-gcm', key(), raw.subarray(0, 12));
    decipher.setAuthTag(raw.subarray(12, 28));
    return JSON.parse(Buffer.concat([decipher.update(raw.subarray(28)), decipher.final()]).toString('utf8')) as T;
  } catch {
    throw notFound();
  }
}

export async function guestRound(input: {
  kind: unknown;
  studyId?: unknown;
  ref?: unknown;
  progress?: GuestProgress;
}) {
  const kind = input.kind === 'test' || input.kind === 'lesson' ? input.kind : 'practice';
  const study = findAnyStudy(String(input.studyId ?? ''));
  const ref = Number(input.ref);
  if (!study || !Number.isInteger(ref)) throw notFound();

  if (kind !== 'lesson') {
    const node = pathFor(study, doneOf(input.progress ?? {})).find((n) => n.id === `${kind === 'test' ? 't' : 'p'}${ref}`);
    if (!node) throw notFound();
    if (node.state === 'locked') throw new LearnError('LOCKED', 403, 'Rond eerst de stappen hiervoor af.');
  }

  await connectMongoDB();
  const seed = `guest:${study.id}:${ref}:${randomBytes(6).toString('hex')}`;
  const exercises =
    kind === 'test'
      ? await testExercises(null, study, ref, seed)
      : await practiceExercises(null, study, ref, seed, kind === 'lesson' ? LESSON_QUIZ_SIZE : PRACTICE_SIZE);
  if (exercises.length === 0) throw new LearnError('NO_QUESTIONS', 404, 'Er staan nu geen vragen klaar.');

  return {
    token: seal(exercises),
    view: {
      id: `guest-${seed}`,
      kind,
      studyId: study.id,
      ref,
      title: sessionTitle(study, kind, ref),
      exercises: exercises.map(toPublic),
      answered: [] as string[],
    },
    need: kind === 'test' ? passMark(exercises.length) : null,
    opened: kind === 'test' ? openedAfter(study, ref) : null,
  };
}

function openedAfter(study: CuratedStudy, part: number) {
  const next = partsOf(study.lessons.map((l) => l.day))[part];
  if (!next) return null;
  const lesson = study.lessons.find((l) => l.day === next[0]) as Lesson;
  return { title: `Deel ${part + 1} - ${lessonTitle(lesson.title)}`, subtitle: partReference(study, next) };
}

/** Checks one answer. `sealed` lets the browser bring a wrong one back later. */
export function guestAnswer(token: unknown, exerciseId: unknown, answer: unknown) {
  const exercise = unseal<Exercise[]>(token).find((e) => e.id === exerciseId);
  if (!exercise) throw notFound();
  return {
    correct: isCorrect(exercise, answer),
    answer: exercise.answer,
    explanation: exercise.explanation,
    reference: exercise.reference,
    sealed: seal([exercise]),
  };
}

/** A herhaal round out of the questions the browser kept. */
export function guestReview(items: unknown) {
  const list = (Array.isArray(items) ? items : []).slice(0, 5) as { key?: string; sealed?: unknown }[];
  const exercises = list.map((item) => ({ ...unseal<Exercise[]>(item.sealed)[0], id: String(item.key) }));
  if (exercises.length === 0) throw new LearnError('NO_QUESTIONS', 404, 'Er staan nu geen vragen klaar.');
  const seed = randomBytes(6).toString('hex');
  return {
    token: seal(exercises),
    view: {
      id: `guest-review-${seed}`,
      kind: 'review' as const,
      studyId: null,
      ref: null,
      title: sessionTitle(null, 'review', null),
      exercises: shuffle(exercises, seeded(seed)).map(toPublic),
      answered: [] as string[],
    },
    need: null,
    opened: null,
  };
}

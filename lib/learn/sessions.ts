import { tr } from "../i18n";
import connectMongoDB from '../mongodb';
import User from '../../models/User';
import StudyLessonState from '../../models/StudyLessonState.js';
import LearnProgress from '../../models/LearnProgress.js';
import LearnReview from '../../models/LearnReview.js';
import LearnSession from '../../models/LearnSession.js';
import { findAnyStudy } from '../bookStudies';
import type { CuratedStudy, Lesson } from '../data/curated-studies';
import { getLessonContent } from '../data/study-lessons';
import { getChapter } from '../local-data';
import { fetchQuestions, gradeAnswers, isQuizBankConfigured } from '../quizBank';
import { resolvePassage } from '../studyFlow';
import { grantXp } from '../gamification';
import { touchStreak } from '../streakWrite';
import {
  buildRound,
  isCorrect,
  seeded,
  shuffle,
  toPublic,
  type Exercise,
  type PublicExercise,
  type SourceQuestion,
  type SourceVerse,
} from './exercises';
import { nextReview, partsOf, passMark, LESSON_QUIZ_SIZE, PRACTICE_SIZE, REVIEW_SIZE, TEST_SIZE } from './rules';
import { hasEnergy, learnToday, readDay, spendEnergy } from './day';
import { spellOutReference } from '../book-mapping';
import { ASKABLE_REVIEW, countAnswers, rememberMistake } from './review';
import { upsertLessonState } from '../lessonStateWrite';
import { doneFor, partReference, pathFor } from './state';
import { lessonTitle } from './studies';
import { DEFAULT_BIBLE } from '../i18n/content';

export type SessionKind = 'lesson' | 'practice' | 'test' | 'review';

export class LearnError extends Error {
  constructor(
    readonly code: 'NOT_FOUND' | 'LOCKED' | 'ENERGY_EMPTY' | 'NO_QUESTIONS' | 'INCOMPLETE',
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

const notFound = () => new LearnError('NOT_FOUND', 404, tr("lib.learn.sessions.niet-gevonden"));
const outOfEnergy = () =>
  new LearnError('ENERGY_EMPTY', 403, tr("lib.learn.sessions.je-energie-voor-vandaag-is-op"));

const SESSION_MS = 7 * 24 * 60 * 60 * 1000;

interface SessionDoc {
  _id: unknown;
  kind: SessionKind;
  studyId: string | null;
  ref: number | null;
  exercises: Exercise[];
  results: Record<string, boolean>;
  finishedAt: Date | null;
}

export interface SessionView {
  id: string;
  kind: SessionKind;
  studyId: string | null;
  ref: number | null;
  title: string;
  exercises: PublicExercise[];
  /** Exercises already answered, when a round is picked up again. */
  answered: string[];
}

export function sessionTitle(study: CuratedStudy | null, kind: SessionKind, ref: number | null): string {
  if (kind === 'review') return tr("lib.learn.sessions.herhalen");
  if (kind === 'lesson') return tr("lib.learn.sessions.quiz");
  if (kind === 'test') return tr("lib.learn.sessions.tussentoets-deel", { ref: ref });
  const index = study ? study.lessons.findIndex((l) => l.day === ref) : -1;
  return tr("lib.learn.sessions.oefenen-les", { index: index + 1 });
}

function viewOf(doc: SessionDoc): SessionView {
  const study = doc.studyId ? findAnyStudy(doc.studyId) : null;
  return {
    id: String(doc._id),
    kind: doc.kind,
    studyId: doc.studyId,
    ref: doc.ref,
    title: sessionTitle(study, doc.kind, doc.ref),
    exercises: doc.exercises.map(toPublic),
    answered: Object.keys(doc.results ?? {}),
  };
}

async function versesOf(book: string, chapter: number, from: number | null, to: number | null) {
  const data = await getChapter(DEFAULT_BIBLE, book, chapter).catch(() => null);
  const verses = (data?.verses ?? null) as Record<string, string> | null;
  if (!verses) return [] as SourceVerse[];
  const all = Object.keys(verses)
    .map(Number)
    .filter(Number.isFinite)
    .sort((a, b) => a - b)
    .map((verse) => ({ book, chapter, verse, text: String(verses[String(verse)]).trim() }));
  if (from == null) return all;
  const range = all.filter((v) => v.verse >= from && v.verse <= (to ?? from));
  // Too short to make exercises of: take the whole chapter.
  return range.length >= 4 ? range : all;
}

/**
 * The bank's questions about one lesson, with their correct answers. The
 * answers are only ever read here and kept in the session, on the server.
 */
async function questionsFor(
  userId: string | null,
  study: CuratedStudy,
  lesson: Lesson,
  seed: string,
): Promise<SourceQuestion[]> {
  if (!isQuizBankConfigured()) return [];
  const content = getLessonContent(study.id, lesson.day);
  if (content?.quiz?.enabled === false) return [];
  const passage = resolvePassage(lesson, content);
  const result = await fetchQuestions({
    book: passage.book,
    chapter: passage.chapter,
    verseStart: passage.verseStart,
    verseEnd: passage.verseEnd,
    count: 20,
    quizSlugs: content?.quiz?.quizSlugs,
    seed,
  });
  if (!result?.questions.length) return [];

  const graded = await gradeAnswers(
    result.questions.map((q) => ({ id: q.id, answerId: q.answers[0]?.id ?? null })),
  );
  if (!graded) return [];
  const byId = new Map(graded.results.map((r) => [r.id, r]));

  const state = userId
    ? await StudyLessonState.findOne({ userId, studyId: study.id, lessonDay: lesson.day })
        .select('quiz.questionIds')
        .lean<{ quiz?: { questionIds?: string[] } }>()
    : null;
  const asked = new Set(state?.quiz?.questionIds ?? []);

  const all = result.questions.flatMap((q) => {
    const grade = byId.get(q.id);
    if (!grade?.correctAnswerId) return [];
    return [
      {
        id: q.id,
        text: q.text,
        answers: q.answers.map((a) => ({ id: a.id, text: a.text })),
        correctAnswerId: grade.correctAnswerId,
        explanation: grade.explanation,
        reference: q.bibleReference ?? grade.bibleReference ?? null,
      },
    ];
  });

  // Questions about this chapter first, when there are enough of them.
  const near = new RegExp(`\\s${passage.chapter}(:|$)`);
  const about = all.filter((q) => q.reference && near.test(q.reference));
  const pool = about.length >= 3 ? about : all;
  // New questions before the ones the lesson itself asked.
  return [...pool.filter((q) => !asked.has(q.id)), ...pool.filter((q) => asked.has(q.id))];
}

export async function practiceExercises(
  userId: string | null,
  study: CuratedStudy,
  day: number,
  seed: string,
  size = PRACTICE_SIZE,
) {
  const lesson = study.lessons.find((l) => l.day === day);
  if (!lesson) throw notFound();
  const passage = resolvePassage(lesson, getLessonContent(study.id, day));
  const [questions, verses] = await Promise.all([
    questionsFor(userId, study, lesson, seed),
    versesOf(passage.book, passage.chapter, passage.verseStart, passage.verseEnd),
  ]);
  return buildRound(questions, verses, size, seed);
}

export async function testExercises(userId: string | null, study: CuratedStudy, part: number, seed: string) {
  const days = partsOf(study.lessons.map((l) => l.day))[part - 1];
  if (!days) throw notFound();
  const questions: SourceQuestion[] = [];
  const verses: SourceVerse[] = [];
  const perLesson = await Promise.all(
    days.map(async (day) => {
      const lesson = study.lessons.find((l) => l.day === day) as Lesson;
      const passage = resolvePassage(lesson, getLessonContent(study.id, day));
      return {
        questions: await questionsFor(userId, study, lesson, seed),
        verses: await versesOf(passage.book, passage.chapter, passage.verseStart, passage.verseEnd),
      };
    }),
  );
  // Round-robin, so every lesson of the part is asked about.
  const seen = new Set<string>();
  for (let i = 0; i < 20; i++) {
    for (const entry of perLesson) {
      const q = entry.questions[i];
      if (q && !seen.has(q.id)) {
        seen.add(q.id);
        questions.push(q);
      }
    }
  }
  const verseSeen = new Set<string>();
  for (const entry of perLesson) {
    for (const v of entry.verses) {
      const key = `${v.book} ${v.chapter}:${v.verse}`;
      if (!verseSeen.has(key)) {
        verseSeen.add(key);
        verses.push(v);
      }
    }
  }
  return buildRound(shuffle(questions.slice(0, TEST_SIZE), seeded(seed)), verses, TEST_SIZE, seed);
}

async function reviewExercises(userId: string) {
  const rows = await LearnReview.find({ userId, dueDay: { $lte: learnToday() }, ...ASKABLE_REVIEW })
    .sort({ dueDay: 1, createdAt: 1 })
    .limit(REVIEW_SIZE)
    .lean<{ key: string; exercise: Exercise }[]>();
  // The review key is the exercise id inside a review round: it says which
  // item to move on after the answer.
  return rows.map((row) => ({ ...row.exercise, id: row.key }));
}

export async function startSession(
  userId: string,
  isPro: boolean,
  input: { kind: SessionKind; studyId?: string | null; ref?: number | null },
): Promise<SessionView> {
  await connectMongoDB();
  const kind = input.kind;
  const study = kind === 'review' ? null : findAnyStudy(input.studyId ?? '');
  const ref = kind === 'review' ? null : Number(input.ref);
  if (kind !== 'review' && (!study || !Number.isInteger(ref))) throw notFound();

  // A round already begun is picked up again, energy or not.
  const open = await LearnSession.findOne({
    userId,
    kind,
    studyId: study?.id ?? null,
    ref,
    finishedAt: null,
  })
    .sort({ createdAt: -1 })
    .lean<SessionDoc | null>();
  // One from before the missing words went is started afresh instead.
  const stale = open?.exercises.some((e) => e.type === 'word' && !(e.id.replace(/[.$]/g, '_') in (open.results ?? {})));
  if (open && !stale && Object.keys(open.results ?? {}).length > 0) return viewOf(open);

  if (study && kind !== 'lesson') {
    const { done } = await doneFor(userId, study.id);
    const id = kind === 'practice' ? `p${ref}` : `t${ref}`;
    const node = pathFor(study, done).find((n) => n.id === id);
    if (!node) throw notFound();
    if (node.state === 'locked') throw new LearnError('LOCKED', 403, tr("lib.learn.sessions.rond-eerst-de-stappen-hiervoor-af"));
  }
  if (kind !== 'lesson' && !(await hasEnergy(userId, isPro))) throw outOfEnergy();

  const seed = `${userId}:${study?.id ?? 'review'}:${ref}:${Date.now()}`;
  const exercises =
    kind === 'review'
      ? await reviewExercises(userId)
      : kind === 'test'
        ? await testExercises(userId, study as CuratedStudy, ref as number, seed)
        : await practiceExercises(
            userId,
            study as CuratedStudy,
            ref as number,
            seed,
            kind === 'lesson' ? LESSON_QUIZ_SIZE : PRACTICE_SIZE,
          );
  if (exercises.length === 0) {
    throw new LearnError('NO_QUESTIONS', 404, tr("lib.learn.sessions.er-staan-nu-geen-vragen-klaar"));
  }

  if (kind === 'lesson' && study) {
    // So the practice round after this lesson asks other questions first.
    await upsertLessonState(
      { userId, studyId: study.id, lessonDay: ref as number },
      {
        $setOnInsert: { userId, studyId: study.id, lessonDay: ref, startedAt: new Date() },
        $set: {
          'quiz.questionIds': exercises.flatMap((e) => (/^(mc|tf)-/.test(e.id) ? [e.id.replace(/^(mc|tf)-/, '')] : [])),
        },
      },
    );
  }

  await LearnSession.deleteMany({ userId, kind, studyId: study?.id ?? null, ref, finishedAt: null });
  const created = await LearnSession.create({
    userId,
    kind,
    studyId: study?.id ?? null,
    ref,
    exercises,
    results: {},
    expireAt: new Date(Date.now() + SESSION_MS),
  });
  return viewOf(created.toObject() as unknown as SessionDoc);
}

async function sessionOf(userId: string, sessionId: string): Promise<SessionDoc> {
  await connectMongoDB();
  if (!/^[a-f0-9]{24}$/i.test(sessionId)) throw notFound();
  const doc = await LearnSession.findOne({ _id: sessionId, userId }).lean<SessionDoc | null>();
  if (!doc) throw notFound();
  return doc;
}

export async function answerExercise(
  userId: string,
  isPro: boolean,
  sessionId: string,
  exerciseId: string,
  answer: unknown,
) {
  const session = await sessionOf(userId, sessionId);
  const exercise = session.exercises.find((e) => e.id === exerciseId);
  if (!exercise) throw notFound();
  const correct = isCorrect(exercise, answer);

  // Only the first answer counts: it is scored, paid and remembered.
  const field = `results.${exerciseId.replace(/[.$]/g, '_')}`;
  const first = await LearnSession.updateOne(
    { _id: sessionId, userId, [field]: { $exists: false } },
    { $set: { [field]: correct } },
  );
  if (first.modifiedCount > 0) {
    await spendEnergy(userId, isPro, [`s:${sessionId}:${exerciseId}`]);
    if (session.kind === 'review') {
      const row = await LearnReview.findOne({ userId, key: exerciseId }).lean<{ stage: number; studyId: string }>();
      if (row) {
        const next = nextReview(row.stage, correct, learnToday());
        if (next) await LearnReview.updateOne({ userId, key: exerciseId }, { $set: next });
        else await LearnReview.deleteOne({ userId, key: exerciseId });
      }
    } else if (session.studyId) {
      await countAnswers(userId, session.studyId, 1, correct ? 1 : 0);
      if (!correct) await rememberMistake(userId, session.studyId, exercise);
    }
  }

  const { energy } = await readDay(userId, isPro);
  return {
    correct,
    answer: exercise.answer,
    explanation: exercise.explanation,
    reference: exercise.reference && spellOutReference(exercise.reference),
    energy,
  };
}

export interface FinishResult {
  kind: SessionKind;
  score: number;
  total: number;
  passed: boolean;
  passMark: number | null;
  xp: number;
  xpTotal: number;
  streak: number;
  /** Test passed: the part that opened. */
  opened: { title: string; subtitle: string } | null;
}

export async function finishSession(userId: string, isPro: boolean, sessionId: string): Promise<FinishResult> {
  const session = await sessionOf(userId, sessionId);
  const results = session.results ?? {};
  const total = session.exercises.length;
  if (Object.keys(results).length < total) {
    throw new LearnError('INCOMPLETE', 400, tr("lib.learn.sessions.nog-niet-alle-vragen-zijn-beantwoord"));
  }
  const score = Object.values(results).filter(Boolean).length;
  const need = session.kind === 'test' ? passMark(total) : null;
  const passed = need === null || score >= need;
  await LearnSession.updateOne({ _id: sessionId, userId, finishedAt: null }, { $set: { finishedAt: new Date() } });

  let xp = 0;
  let opened: FinishResult['opened'] = null;
  if (session.kind === 'lesson') {
    // The lesson pays the XP and moves the reeks; this only keeps the score.
    await StudyLessonState.updateOne(
      { userId, studyId: session.studyId, lessonDay: session.ref },
      { $set: { 'quiz.score': score, 'quiz.total': total, 'quiz.lastAttemptAt': new Date() }, $inc: { 'quiz.attempts': 1 } },
    );
  } else if (passed && session.studyId && session.kind !== 'review') {
    const list = session.kind === 'practice' ? 'practice' : 'tests';
    await LearnProgress.updateOne(
      { userId, studyId: session.studyId },
      { $setOnInsert: { userId, studyId: session.studyId } },
      { upsert: true },
    );
    // XP once per practice node and per test.
    const first = await LearnProgress.updateOne(
      { userId, studyId: session.studyId, [list]: { $ne: session.ref } },
      { $push: { [list]: session.ref } },
    );
    if (first.modifiedCount > 0) {
      const event = session.kind === 'practice' ? 'practice_round' : 'part_test';
      const grant = await grantXp(userId, event, { isPro }).catch(async (error) => {
        // Not paid: give the claim back, so finishing again pays it.
        await LearnProgress.updateOne({ userId, studyId: session.studyId }, { $pull: { [list]: session.ref } });
        throw error;
      });
      xp = grant.awarded;
    }
    if (session.kind === 'test') {
      const study = findAnyStudy(session.studyId);
      const parts = study ? partsOf(study.lessons.map((l) => l.day)) : [];
      const next = parts[session.ref as number];
      if (study && next) {
        const lesson = study.lessons.find((l) => l.day === next[0]) as Lesson;
        opened = {
          title: tr("lib.learn.sessions.deel", { number: (session.ref as number) + 1, title: lessonTitle(lesson.title) }),
          subtitle: partReference(study, next),
        };
      }
    }
  }

  const streak = session.kind === 'lesson' ? null : await touchStreak(userId, { isPro });
  const user = await User.findById(userId).select('xp').lean<{ xp?: number }>();
  return {
    kind: session.kind,
    score,
    total,
    passed,
    passMark: need,
    xp,
    xpTotal: user?.xp ?? 0,
    streak: streak?.streak ?? 0,
    opened,
  };
}

export async function claimChest(userId: string, isPro: boolean, studyId: string, part: number) {
  await connectMongoDB();
  const study = findAnyStudy(studyId);
  if (!study) throw notFound();
  const { done } = await doneFor(userId, studyId);
  const node = pathFor(study, done).find((n) => n.id === `c${part}`);
  if (!node) throw notFound();
  if (node.state === 'locked') throw new LearnError('LOCKED', 403, tr("lib.learn.sessions.rond-eerst-de-stappen-hiervoor-af"));

  await LearnProgress.updateOne({ userId, studyId }, { $setOnInsert: { userId, studyId } }, { upsert: true });
  const first = await LearnProgress.updateOne(
    { userId, studyId, chests: { $ne: part } },
    { $push: { chests: part } },
  );
  if (first.modifiedCount === 0) return { claimed: false, xp: 0, freezes: 0 };

  const grant = await grantXp(userId, 'path_chest', { isPro }).catch(async (error) => {
    // Not paid: the chest stays claimable.
    await LearnProgress.updateOne({ userId, studyId }, { $pull: { chests: part } });
    throw error;
  });
  await User.updateOne({ _id: userId }, { $inc: { freezeCount: 1 } });
  return { claimed: true, xp: grant.awarded, freezes: 1 };
}

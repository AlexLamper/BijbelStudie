import { bookLabel, refLabel } from "../i18n/books";
import { tr } from "../i18n";
import connectMongoDB from '../mongodb';
import User from '../../models/User';
import StudyProgress from '../../models/StudyProgress.js';
import StudyLessonState from '../../models/StudyLessonState.js';
import LearnProgress from '../../models/LearnProgress.js';
import LearnReview from '../../models/LearnReview.js';
import { findAnyStudy } from '../bookStudies';
import type { CuratedStudy, Lesson } from '../data/curated-studies';
import { getLessonContent } from '../data/study-lessons';
import { createEnrollment, newestActiveEnrollment } from '../studyEnrollmentService';
import { resolvePassage } from '../studyFlow';
import ReadingSession from '../../models/ReadingSession';
import {
  STREAK_FIELDS,
  dayKey,
  frozenDays,
  lastSevenDays,
  streakView,
  weekWindowStart,
  type StreakState,
} from '../streak';
import { normaliseDashes } from '../textFormat';
import { learnToday, readDay, type EnergyView } from './day';
import { ASKABLE_REVIEW } from './review';
import {
  buildPath,
  isBibleLevel,
  nodeStates,
  partsOf,
  xpGoalFor,
  REVIEW_SIZE,
  type BibleLevel,
  type NodeKind,
  type NodeState,
  type PathDone,
} from './rules';
import { lessonTitle, minutesOf, studyCard, suggestionsFor, type StudyCard } from './studies';

export interface LearnNode {
  id: string;
  kind: NodeKind;
  state: NodeState;
  day: number | null;
  part: number;
  /** The card that opens on the node. */
  title: string;
  subtitle: string;
  button: string;
}

export interface LearnState {
  level: BibleLevel;
  suggestions: StudyCard[];
  study: (StudyCard & { totalMinutes: number; finished: boolean }) | null;
  nodes: LearnNode[];
  currentId: string | null;
  /** The banner above the path. */
  top: { eyebrow: string; title: string; day: number | null; done: number; total: number } | null;
  lessonsDone: number;
  /** "Verder waar je was". */
  nextLesson: { day: number; title: string } | null;
  review: { count: number; cost: number };
  energy: EnergyView;
  streak: number;
  /** What the "Je leesreeks" sheet shows. */
  reeks: {
    best: number;
    freezes: number;
    freezeHolding: boolean;
    week: { label: string; done: boolean; frozen: boolean; isToday: boolean }[];
  };
  xp: number;
  xpToday: number;
  xpGoal: number;
  /** After the last node: what to suggest next, and how the study went. */
  finished: { next: StudyCard | null; percentCorrect: number | null; xp: number } | null;
}

export function lessonReference(lesson: Lesson, studyId: string): string {
  const passage = resolvePassage(lesson, getLessonContent(studyId, lesson.day));
  const range = passage.verseRange ? `:${normaliseDashes(passage.verseRange)}` : '';
  return refLabel(`${passage.book} ${passage.chapter}${range}`);
}

/** "Genesis 12 t/m 17" for the lessons of a part. */
export function partReference(study: CuratedStudy, days: number[]): string {
  const lessons = study.lessons.filter((l) => days.includes(l.day));
  if (lessons.length === 0) return study.title;
  const first = lessons[0];
  const last = lessons[lessons.length - 1];
  if (first.book !== last.book) return tr("lib.learn.state.t-m", { ref: refLabel(`${first.book} ${first.chapter}`), ref2: refLabel(`${last.book} ${last.chapter}`) });
  if (first.chapter === last.chapter) return refLabel(`${first.book} ${first.chapter}`);
  return tr("lib.learn.state.t-m", { ref: refLabel(`${first.book} ${first.chapter}`), ref2: last.chapter });
}

/** Finished lessons per study, for the progress in "Kies een bijbelboek". */
export async function lessonsDonePerStudy(userId: string): Promise<Record<string, number>> {
  await connectMongoDB();
  // One row per lesson: (userId, studyId, lessonDay) is unique and the index serves the query.
  const rows = await StudyProgress.find({ userId, studyId: { $type: 'string' }, lessonDay: { $ne: null } })
    .select('studyId -_id')
    .lean<{ studyId: string }[]>();
  const done: Record<string, number> = {};
  for (const { studyId } of rows) done[studyId] = (done[studyId] ?? 0) + 1;
  return done;
}

export async function doneFor(userId: string, studyId: string) {
  const [lessonDays, progress] = await Promise.all([
    StudyProgress.distinct('lessonDay', { userId, studyId }) as Promise<(number | null)[]>,
    LearnProgress.findOne({ userId, studyId }).lean<{
      practice?: number[];
      chests?: number[];
      tests?: number[];
      answered?: number;
      correct?: number;
    } | null>(),
  ]);
  const done: PathDone = {
    lessons: new Set(lessonDays.filter((d): d is number => d != null)),
    practice: new Set(progress?.practice ?? []),
    chests: new Set(progress?.chests ?? []),
    tests: new Set(progress?.tests ?? []),
  };
  return { done, answered: progress?.answered ?? 0, correct: progress?.correct ?? 0 };
}

export function pathFor(study: CuratedStudy, done: PathDone) {
  const days = study.lessons.map((l) => l.day);
  return nodeStates(buildPath(days), done);
}

export async function chooseStudy(userId: string, studyId: string): Promise<boolean> {
  const study = findAnyStudy(studyId);
  if (!study) return false;
  await connectMongoDB();
  await createEnrollment(userId, studyId, {});
  await User.updateOne({ _id: userId }, { $set: { 'preferences.learnStudyId': studyId } });
  return true;
}

export async function readLearnState(
  userId: string,
  isPro: boolean,
  options: { studyId?: string | null; level?: string | null } = {},
): Promise<LearnState> {
  await connectMongoDB();
  const user = await User.findById(userId)
    .select(`xp dailyGoal longestStreak freezeDays preferences.learnStudyId preferences.learnLevel ${STREAK_FIELDS}`)
    .lean<StreakState & {
      xp?: number;
      longestStreak?: number;
      freezeDays?: string[];
      dailyGoal?: { minutes?: number };
      preferences?: { learnStudyId?: string; learnLevel?: string };
    }>();

  const stored = user?.preferences?.learnLevel;
  if (isBibleLevel(options.level) && options.level !== stored) {
    await User.updateOne({ _id: userId }, { $set: { 'preferences.learnLevel': options.level } });
  }
  const level: BibleLevel = isBibleLevel(options.level)
    ? options.level
    : isBibleLevel(stored)
      ? stored
      : 'stories';

  let studyId = options.studyId || user?.preferences?.learnStudyId || null;
  if (!studyId) studyId = (await newestActiveEnrollment(userId))?.studyId ?? null;
  const study = studyId ? findAnyStudy(studyId) : null;

  const today = learnToday();
  const [{ energy, xpToday }, due] = await Promise.all([
    readDay(userId, isPro, today),
    LearnReview.countDocuments({ userId, dueDay: { $lte: today }, ...ASKABLE_REVIEW }),
  ]);
  const reviewCount = Math.min(REVIEW_SIZE, due);

  const view = user ? streakView(user) : null;
  const sessions = await ReadingSession.find({ userId, createdAt: { $gte: weekWindowStart(new Date()) } })
    .select('createdAt')
    .lean<{ createdAt: Date }[]>();
  const read = new Set(sessions.map((s) => dayKey(s.createdAt)));
  // A finished round or lesson moves the streak without a reading session.
  if (user?.lastStreakDate) read.add(new Date(user.lastStreakDate).toISOString().slice(0, 10));
  const frozen = user ? frozenDays(user) : new Set<string>();

  const base: LearnState = {
    level,
    suggestions: suggestionsFor(level),
    study: null,
    nodes: [],
    currentId: null,
    top: null,
    lessonsDone: 0,
    nextLesson: null,
    review: { count: reviewCount, cost: reviewCount },
    energy,
    streak: view?.streak ?? 0,
    reeks: {
      best: Math.max(user?.longestStreak ?? 0, view?.streak ?? 0),
      freezes: view?.freezes ?? 0,
      freezeHolding: view?.freezeHolding ?? false,
      week: lastSevenDays().map((d) => ({
        label: d.label,
        done: read.has(d.key),
        frozen: !read.has(d.key) && frozen.has(d.key),
        isToday: d.isToday,
      })),
    },
    xp: user?.xp ?? 0,
    xpToday,
    xpGoal: xpGoalFor(user?.dailyGoal?.minutes ?? 10),
    finished: null,
  };
  if (!study) return base;

  const progress = await doneFor(userId, study.id);
  const begun = new Set(
    (
      await StudyLessonState.find({ userId, studyId: study.id }).select('lessonDay').lean<{ lessonDay: number }[]>()
    ).map((row) => row.lessonDay),
  );
  return withStudy(base, study, progress, begun);
}

/** `base` with the path of one study filled in. */
export function withStudy(
  base: LearnState,
  study: CuratedStudy,
  { done, answered, correct }: { done: PathDone; answered: number; correct: number },
  begun: Set<number>,
): LearnState {
  const days = study.lessons.map((l) => l.day);
  const parts = partsOf(days);
  const path = pathFor(study, done);
  const count = study.lessons.length;
  const lessonsDone = days.filter((d) => done.lessons.has(d)).length;
  const numberOf = (day: number) => days.indexOf(day) + 1;

  const nodes: LearnNode[] = path.map((node) => {
    const common = { id: node.id, kind: node.kind, state: node.state, day: node.day, part: node.part };
    if (node.kind === 'lesson') {
      const lesson = study.lessons.find((l) => l.day === node.day) as Lesson;
      const button =
        node.state === 'done'
          ? tr("lib.learn.state.les-opnieuw-lezen")
          : begun.has(lesson.day)
            ? tr("lib.learn.state.verder-met-de-les-15-xp")
            : lessonsDone === 0
              ? tr("lib.learn.state.start-je-eerste-les-15-xp")
              : tr("lib.learn.state.start-les-15-xp");
      return {
        ...common,
        title: lessonTitle(lesson.title),
        subtitle: tr("lib.learn.state.les-van-min", { day: numberOf(lesson.day), count: count, id: lessonReference(lesson, study.id), estimatedMinutes: lesson.estimatedMinutes ?? 12 }),
        button,
      };
    }
    if (node.kind === 'practice') {
      return {
        ...common,
        title: tr("lib.learn.state.oefenen-les", { number: numberOf(node.day as number) }),
        subtitle: tr("lib.learn.state.korte-vragen-over-wat-je-net"),
        button: node.state === 'done' ? tr("lib.learn.state.nog-een-keer-oefenen") : tr("lib.learn.state.oefenen-10-xp"),
      };
    }
    if (node.kind === 'chest') {
      return {
        ...common,
        title: tr("lib.learn.state.beloning"),
        subtitle: tr("lib.learn.state.je-hebt-lessen-afgerond", { part: parts[node.part - 1].length }),
        button: node.state === 'done' ? tr("lib.learn.state.beloning-ontvangen") : tr("lib.learn.state.pak-je-beloning"),
      };
    }
    return {
      ...common,
      title: tr("lib.learn.state.test-je-bijbelkennis"),
      subtitle: tr("lib.learn.state.vragen-over-deel-80-goed-om", { part: node.part }),
      button: node.state === 'done' ? tr("lib.learn.state.nog-een-keer") : tr("lib.learn.state.start-de-toets-30-xp"),
    };
  });

  const current = path.find((n) => n.state === 'current') ?? null;
  const upcoming = study.lessons.find((l) => !done.lessons.has(l.day)) ?? null;
  let top: LearnState['top'] = null;
  if (current?.kind === 'test') {
    top = {
      eyebrow: tr("lib.learn.state.deel-bijna-klaar", { part: current.part, upperCase: refLabel(partReference(study, parts[current.part - 1])).toUpperCase() }),
      title: tr("lib.learn.state.test-je-bijbelkennis"),
      day: parts[current.part - 1][0],
      done: lessonsDone,
      total: count,
    };
  } else {
    const lesson = upcoming ?? study.lessons[count - 1];
    const passage = resolvePassage(lesson, getLessonContent(study.id, lesson.day));
    top = {
      eyebrow: current
        ? tr("lib.learn.state.les-van", { day: numberOf(lesson.day), count: count, upperCase: bookLabel(passage.book).toUpperCase(), chapter: passage.chapter })
        : tr("lib.learn.state.van-lessen-afgerond", { count: count, count2: count }),
      title: current ? lessonTitle(lesson.title) : study.title,
      day: lesson.day,
      done: lessonsDone,
      total: count,
    };
  }

  const card = studyCard(study);
  return {
    ...base,
    study: {
      ...card,
      totalMinutes: minutesOf(study) * count,
      finished: !current,
    },
    nodes,
    currentId: current?.id ?? null,
    top,
    lessonsDone,
    nextLesson: upcoming ? { day: upcoming.day, title: lessonTitle(upcoming.title) } : null,
    finished: current
      ? null
      : {
          next: base.suggestions.find((s) => s.id !== study.id) ?? null,
          percentCorrect: answered ? Math.round((correct / answered) * 100) : null,
          xp: base.xp,
        },
  };
}

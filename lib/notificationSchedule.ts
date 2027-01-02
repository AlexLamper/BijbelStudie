/**
 * Content for the app's locally scheduled notifications:
 * `GET /api/v1/notifications/schedule` (contract: lib/notificationScheduleTypes.ts,
 * plan: DAILY_HABIT_PLAN.md §1-2).
 *
 * Two halves. The top of this file is PURE - dates, validation, task choice and
 * copy - and is what tests/notificationSchedule.test.ts covers. The loader at
 * the bottom does the I/O through dynamic imports, so importing this module
 * (from a test, or for the date helpers) never pulls in Mongoose.
 *
 * Copy rules, as in lib/notificationCopy.ts: Dutch, no emoji, no exclamation
 * marks, no "moet", no guilt and no deadline. The morning title is the task,
 * the body the day's verse; the evening is a friendly, specific nudge.
 */

import { refLabel } from "./i18n/books";
import { SITE_TIME_ZONE } from "./i18n/locale";
import { tr } from "./i18n";
import { CHAPTER_COUNTS } from './data/bible-chapter-counts';
import { toCanonicalDutchBook } from './readChaptersCanon';
import { STEP_LABELS, type StepKey } from './studyFlow';
import type {
  NotificationKind,
  NotificationScheduleDay,
  NotificationScheduleResponse,
  ScheduledNotificationContent,
} from './notificationScheduleTypes';

export const DEFAULT_TIME_ZONE = SITE_TIME_ZONE;
export const MAX_SCHEDULE_DAYS = 14;

/** Titles longer than this lose the tail of their variable part, not the task. */
export const SCHEDULE_TITLE_MAX = 48;
/** Android's collapsed notification shows about this much of the body. */
export const SCHEDULE_BODY_MAX = 110;

// ---------------------------------------------------------------------------
// Request parameters
// ---------------------------------------------------------------------------

/** `?days=`, clamped to 1..14. Missing or not a number: 14. */
export function clampScheduleDays(raw: string | null | undefined): number {
  if (raw === null || raw === undefined || raw.trim() === '') return MAX_SCHEDULE_DAYS;
  const n = Number(raw);
  if (!Number.isFinite(n)) return MAX_SCHEDULE_DAYS;
  return Math.min(MAX_SCHEDULE_DAYS, Math.max(1, Math.trunc(n)));
}

/** True for an IANA zone this runtime's Intl knows. */
export function isValidTimeZone(tz: string): boolean {
  if (!tz || tz.length > 64) return false;
  try {
    new Intl.DateTimeFormat('en-CA', { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

/**
 * `?tz=`, or Europe/Amsterdam. An unknown zone falls back rather than failing:
 * a phone with an odd zone string should still get its reminders, and the
 * response echoes the zone actually used.
 */
export function resolveTimeZone(raw: string | null | undefined): string {
  const tz = (raw ?? '').trim();
  return tz && isValidTimeZone(tz) ? tz : DEFAULT_TIME_ZONE;
}

// ---------------------------------------------------------------------------
// Dates
// ---------------------------------------------------------------------------

/** The calendar day `yyyy-mm-dd` of an instant in a zone. */
export function localDateKey(instant: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(instant);
}

/** Days since 1970-01-01 for a `yyyy-mm-dd` key (calendar arithmetic, no zone). */
export function epochDay(dateKey: string): number {
  const [y, m, d] = dateKey.split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86_400_000);
}

function dateKeyFromEpochDay(day: number): string {
  return new Date(day * 86_400_000).toISOString().slice(0, 10);
}

/**
 * `count` consecutive local calendar days, starting with today in `timeZone`.
 * Stepped on the calendar, not by adding 24 h to an instant, so a DST change
 * can never skip or repeat a day.
 */
export function localDates(timeZone: string, count: number, now = new Date()): string[] {
  const start = epochDay(localDateKey(now, timeZone));
  return Array.from({ length: count }, (_, i) => dateKeyFromEpochDay(start + i));
}

/**
 * Deterministic variant choice: consecutive days always get a different
 * variant (for pools of two or more), the same date always the same one.
 */
export function variantIndex(dateKey: string, poolSize: number, salt = 0): number {
  if (poolSize <= 1) return 0;
  const n = (epochDay(dateKey) + salt) % poolSize;
  return n < 0 ? n + poolSize : n;
}

// ---------------------------------------------------------------------------
// Tasks
// ---------------------------------------------------------------------------

export type StudyTask = {
  kind: 'study';
  studyId: string;
  title: string;
  lessonDay: number;
  step: StepKey;
  /** 1-based position of `step` in this lesson's real step list. */
  stepIndex: number;
  stepCount: number;
  /** The whole lesson's estimate (lib/data/curated-studies default 12). */
  lessonMinutes: number;
};

export type ChapterTask = { kind: 'chapter'; book: string; chapter: number };

export type ScheduleTask = StudyTask | ChapterTask | { kind: 'verse' };

export type ScheduleContext = {
  study: StudyTask | null;
  chapter: ChapterTask | null;
  /** The chapter the reader last opened; `chapter` above is the one after it. */
  lastChapter?: { book: string; chapter: number } | null;
  /**
   * The reader's chosen daily goal in minutes (lib/dailyGoal.ts), or null when
   * they never picked one. With a goal, the evening's first variant names it.
   */
  goalMinutes?: number | null;
};

export type ScheduleVerse = NonNullable<NotificationScheduleDay['verse']>;

/**
 * The chapter after the last one read: next chapter, or chapter 1 of the next
 * book. Null past Openbaring 22 or for a book name the canon does not know.
 */
export function nextChapterAfter(book: string, chapter: number): ChapterTask | null {
  const total = CHAPTER_COUNTS[book];
  if (!total || !Number.isInteger(chapter)) return null;
  if (chapter < total) return { kind: 'chapter', book, chapter: Math.max(1, chapter + 1) };
  const books = Object.keys(CHAPTER_COUNTS);
  const next = books[books.indexOf(book) + 1];
  return next ? { kind: 'chapter', book: next, chapter: 1 } : null;
}

/** Priority: study in progress > last chapter read > the verse. */
export function taskForDate(ctx: ScheduleContext): ScheduleTask {
  if (ctx.study) return ctx.study;
  if (ctx.chapter) return ctx.chapter;
  return { kind: 'verse' };
}

/** The app route a task opens. Always one of the app's whitelisted shapes. */
export function routeForTask(task: ScheduleTask): string {
  switch (task.kind) {
    case 'study':
      return `/studie/${encodeURIComponent(task.studyId)}/${task.lessonDay}?stap=${task.step}`;
    case 'chapter':
      return '/read';
    case 'verse':
      return '/dashboard';
  }
}

const ROUTE_WHITELIST = [
  /^\/studie\/[A-Za-z0-9%._~-]+\/\d+\?stap=(intro|context|word|depth|quiz|reflection)$/,
  /^\/read$/,
  /^\/dashboard$/,
];

/** Mirrors the app's go_router whitelist; the tests hold every route to it. */
export function isWhitelistedRoute(route: string): boolean {
  return ROUTE_WHITELIST.some((re) => re.test(route));
}

// ---------------------------------------------------------------------------
// Copy
// ---------------------------------------------------------------------------

/** Cuts at a word boundary and adds an ellipsis; never mid-word. */
export function shorten(text: string, max: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, Math.max(1, max - 1));
  const space = cut.lastIndexOf(' ');
  const head = space > max / 3 ? cut.slice(0, space) : cut;
  return `${head.replace(/[\s.,;:!?·-]+$/, '')}…`;
}

/**
 * Dutch convention: one psalm is "Psalm 23:1", the book is "Psalmen" - so a
 * reference inside a single psalm reads "Psalm", while a range across psalms
 * ("Psalmen 23-24") keeps the book name. Other books pass through unchanged.
 */
export function notificationReference(reference: string): string {
  return reference.replace(/^Psalmen (\d+)(:\d+(?:[-–]\d+)?)?$/, 'Psalm $1$2');
}

/** `“verse…” Reference`, within the body limit. */
export function verseBody(verse: ScheduleVerse): string {
  const reference = notificationReference(verse.reference);
  const room = SCHEDULE_BODY_MAX - reference.length - 3; // two quotes + a space
  return `“${shorten(verse.text, room)}” ${refLabel(reference)}`;
}

/** Minutes left in the lesson from this step on, in fives, at least five. */
export function remainingStudyMinutes(task: StudyTask): number {
  const remaining = Math.max(1, task.stepCount - task.stepIndex + 1);
  const share = (task.lessonMinutes * remaining) / Math.max(1, task.stepCount);
  return Math.max(5, Math.round(share / 5) * 5);
}

function stepsWord(n: number): string {
  return n === 1 ? tr("lib.notificationSchedule.1-stap") : tr("lib.notificationSchedule.stappen", { n: n });
}

type Line = { title: string; body: string };

/** Fits a title by shortening only its variable part. */
function fitTitle(make: (part: string) => string, part: string): string {
  const full = make(part);
  if (full.length <= SCHEDULE_TITLE_MAX) return full;
  const room = SCHEDULE_TITLE_MAX - (full.length - part.length);
  return make(shorten(part, Math.max(8, room)));
}

function morningTitles(task: ScheduleTask): string[] {
  switch (task.kind) {
    case 'study': {
      const label = STEP_LABELS[task.step];
      const n = task.lessonDay;
      return [
        fitTitle((s) => tr("lib.notificationSchedule.les-stap", { s: s, n: n, stepIndex: task.stepIndex, label: label }), task.title),
        fitTitle((s) => tr("lib.notificationSchedule.les", { s: s, n: n, label: label }), task.title),
        fitTitle((s) => tr("lib.notificationSchedule.les-van-stap", { n: n, s: s, stepIndex: task.stepIndex }), task.title),
      ];
    }
    case 'chapter':
      return [
        tr("lib.notificationSchedule.verder-in", { book: task.book, chapter: task.chapter }),
        tr("lib.notificationSchedule.staat-klaar", { book: task.book, chapter: task.chapter }),
        tr("lib.notificationSchedule.vandaag", { book: task.book, chapter: task.chapter }),
      ];
    case 'verse':
      return [tr("lib.notificationSchedule.tekst-van-de-dag"), tr("lib.notificationSchedule.een-vers-voor-vandaag"), tr("lib.notificationSchedule.je-tekst-voor-vandaag")];
  }
}

/** The morning body when there is no verse: a line about the task itself. */
function morningTaskLines(task: ScheduleTask): string[] {
  switch (task.kind) {
    case 'study': {
      const min = remainingStudyMinutes(task);
      return [
        tr("lib.notificationSchedule.stap-van-ongeveer-minuten", { stepIndex: task.stepIndex, stepCount: task.stepCount, step: STEP_LABELS[task.step], min: min }),
        tr("lib.notificationSchedule.je-les-staat-klaar-waar-je", { min: min }),
        tr("lib.notificationSchedule.je-gaat-verder-waar-je-gebleven"),
      ];
    }
    case 'chapter':
      return [
        tr("lib.notificationSchedule.je-gaat-verder-waar-je-gebleven"),
        tr("lib.notificationSchedule.een-hoofdstuk-meer-hoeft-niet"),
        tr("lib.notificationSchedule.lees-zo-ver-als-je-komt"),
      ];
    case 'verse':
      return [
        tr("lib.notificationSchedule.een-vers-om-de-dag-mee"),
        tr("lib.notificationSchedule.even-stil-bij-het-woord"),
        tr("lib.notificationSchedule.een-hoofdstuk-meer-hoeft-niet"),
      ];
  }
}

/**
 * The evening's first variant when the reader has a daily goal: the task as a
 * question, the goal as the reason it is a small one.
 */
function goalEveningLine(task: ScheduleTask, goal: number): Line {
  const rest = tr("lib.notificationSchedule.minuten-en-je-dagdoel-is-binnen", { goal: goal });
  switch (task.kind) {
    case 'study':
      return { title: fitTitle((s) => tr("lib.notificationSchedule.verder-met", { s: s }), task.title), body: tr("lib.notificationSchedule.les-ligt-klaar", { lessonDay: task.lessonDay, rest: rest }) };
    case 'chapter':
      return { title: tr("lib.notificationSchedule.verder-in-2", { book: task.book, chapter: task.chapter }), body: rest };
    case 'verse':
      return { title: tr("lib.notificationSchedule.even-tijd-voor-het-woord"), body: tr("lib.notificationSchedule.minuten-lezen-en-je-dagdoel-is", { goal: goal }) };
  }
}

function eveningLines(task: ScheduleTask, verse: ScheduleVerse | null, goalMinutes?: number | null): Line[] {
  const lines = baseEveningLines(task, verse);
  if (goalMinutes && goalMinutes > 0) lines[0] = goalEveningLine(task, goalMinutes);
  return lines;
}

function baseEveningLines(task: ScheduleTask, verse: ScheduleVerse | null): Line[] {
  switch (task.kind) {
    case 'study': {
      const min = remainingStudyMinutes(task);
      const left = task.stepCount - task.stepIndex + 1;
      const n = task.lessonDay;
      return [
        { title: tr("lib.notificationSchedule.je-les-staat-nog-klaar"), body: tr("lib.notificationSchedule.nog-even-verder-met-les-ongeveer", { title: task.title, n: n, min: min }) },
        { title: tr("lib.notificationSchedule.nog-in-les", { left: stepsWord(left), n: n }), body: tr("lib.notificationSchedule.je-gaat-verder-bij-ongeveer-minuten", { title: task.title, step: STEP_LABELS[task.step], min: min }) },
        { title: fitTitle((s) => tr("lib.notificationSchedule.verder-met", { s: s }), task.title), body: tr("lib.notificationSchedule.les-ligt-klaar-waar-je-stopte", { n: n }) },
      ];
    }
    case 'chapter':
      return [
        { title: tr("lib.notificationSchedule.ligt-nog-open", { book: task.book, chapter: task.chapter }), body: tr("lib.notificationSchedule.tien-minuten-is-genoeg-om-verder") },
        { title: tr("lib.notificationSchedule.nog-een-hoofdstuk"), body: tr("lib.notificationSchedule.staat-klaar-geen-haast", { book: task.book, chapter: task.chapter }) },
        { title: tr("lib.notificationSchedule.verder-in-3", { book: task.book }), body: tr("lib.notificationSchedule.hoofdstuk-wacht-gewoon-op-je", { chapter: task.chapter }) },
      ];
    case 'verse':
      return [
        {
          title: tr("lib.notificationSchedule.even-stil-aan-het-eind-van"),
          body: verse ? tr("lib.notificationSchedule.nog-eens-lezen", { reference: notificationReference(verse.reference) }) : tr("lib.notificationSchedule.een-hoofdstuk-meer-hoeft-niet"),
        },
        { title: tr("lib.notificationSchedule.een-rustig-moment"), body: tr("lib.notificationSchedule.lees-een-hoofdstuk-of-alleen-de") },
        { title: tr("lib.notificationSchedule.je-bijbel-ligt-klaar"), body: tr("lib.notificationSchedule.geen-haast-lees-zo-ver-als") },
      ];
  }
}

function content(kind: NotificationKind, line: Line, route: string): ScheduledNotificationContent {
  return {
    kind,
    title: shorten(line.title, SCHEDULE_TITLE_MAX),
    body: shorten(line.body, SCHEDULE_BODY_MAX),
    route,
  };
}

export function buildMorning(
  task: ScheduleTask,
  verse: ScheduleVerse | null,
  date: string,
): ScheduledNotificationContent {
  const titles = morningTitles(task);
  const title = titles[variantIndex(date, titles.length, 0)];
  let body: string;
  if (verse) {
    body = verseBody(verse);
  } else {
    const lines = morningTaskLines(task);
    body = lines[variantIndex(date, lines.length, 1)];
  }
  return content(task.kind, { title, body }, routeForTask(task));
}

export function buildEvening(
  task: ScheduleTask,
  verse: ScheduleVerse | null,
  date: string,
  goalMinutes?: number | null,
): ScheduledNotificationContent {
  const lines = eveningLines(task, verse, goalMinutes);
  return content(task.kind, lines[variantIndex(date, lines.length, 2)], routeForTask(task));
}

export function buildScheduleDay(
  date: string,
  ctx: ScheduleContext,
  rawVerse: ScheduleVerse | null,
): NotificationScheduleDay {
  const verse = rawVerse ? { ...rawVerse, reference: refLabel(notificationReference(rawVerse.reference)) } : null;
  const task = taskForDate(ctx);
  return {
    date,
    verse,
    morning: buildMorning(task, verse, date),
    evening: buildEvening(task, verse, date, ctx.goalMinutes),
  };
}

export function buildScheduleResponse(input: {
  dates: string[];
  timeZone: string;
  ctx: ScheduleContext;
  verses: (ScheduleVerse | null)[];
  now?: Date;
  habit?: ReadingHabit | null;
}): NotificationScheduleResponse {
  return {
    generatedAt: (input.now ?? new Date()).toISOString(),
    timeZone: input.timeZone,
    days: input.dates.map((date, i) => buildScheduleDay(date, input.ctx, input.verses[i] ?? null)),
    habit: input.habit ?? { minutes: null, days: 0 },
  };
}

// ---------------------------------------------------------------------------
// Reading habit: when this reader usually reads
// ---------------------------------------------------------------------------

export type ReadingHabit = NonNullable<NotificationScheduleResponse['habit']>;

/** Sittings on fewer distinct days than this are not a habit yet. */
export const HABIT_MIN_DAYS = 3;
/** How far back sittings count. */
export const HABIT_LOOKBACK_DAYS = 28;
/** The reminder comes this long before the usual time, so it can be acted on. */
export const HABIT_LEAD_MINUTES = 15;

function minuteOfDay(instant: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(instant);
  const h = Number(parts.find((p) => p.type === 'hour')?.value);
  const m = Number(parts.find((p) => p.type === 'minute')?.value);
  return (Number.isFinite(h) ? h % 24 : 0) * 60 + (Number.isFinite(m) ? m : 0);
}

/**
 * When to remind a reader who reads at these instants, in minutes past local
 * midnight, or null while there is no habit to go on.
 *
 * The first sitting of each day counts (a reader who opens the app three times
 * one evening has one habit, not three), then the median of those minutes,
 * with the day starting at 04:00 so a 23:50 and a 00:20 read sit together.
 * The reminder is [HABIT_LEAD_MINUTES] before that, on the nearest quarter hour. Pure:
 * the loader passes the instants in, tests pass their own.
 */
export function habitFromSittings(instants: Date[], timeZone: string): ReadingHabit {
  const firstPerDay = new Map<string, number>();
  const sorted = [...instants].filter((d) => Number.isFinite(d.getTime())).sort((a, b) => a.getTime() - b.getTime());
  for (const instant of sorted) {
    // Shifting by four hours files a 01:00 read under the evening before.
    const key = localDateKey(new Date(instant.getTime() - 4 * 3_600_000), timeZone);
    if (!firstPerDay.has(key)) {
      const m = minuteOfDay(instant, timeZone);
      firstPerDay.set(key, m < 240 ? m + 1440 : m);
    }
  }
  const days = firstPerDay.size;
  if (days < HABIT_MIN_DAYS) return { minutes: null, days };
  const values = [...firstPerDay.values()].sort((a, b) => a - b);
  const mid = Math.floor(values.length / 2);
  const median = values.length % 2 === 1 ? values[mid] : Math.round((values[mid - 1] + values[mid]) / 2);
  const lead = median - HABIT_LEAD_MINUTES;
  const quarter = Math.round(lead / 15) * 15;
  return { minutes: ((quarter % 1440) + 1440) % 1440, days };
}

// ---------------------------------------------------------------------------
// Loader (I/O). Dynamic imports keep the pure half above test- and client-light.
// ---------------------------------------------------------------------------

type LastReadChapter = { book?: string | null; chapter?: number | null; updatedAt?: Date | string | null };
type LeanUserChapter = {
  lastReadChapter?: LastReadChapter | null;
  dailyGoal?: { minutes?: number | null } | null;
} | null;
type LeanEnrollment = {
  studyId: string;
  status: string;
  currentLessonDay?: number | null;
  currentStep?: string | null;
  lastActivityAt?: Date | string | null;
  completedAt?: Date | string | null;
};

/** Same slack as the resume card's loader (lib/dashboardResumeService.ts ACTIVE_LIMIT). */
const RUNNING_LIMIT = 8;

/**
 * The chapter after the last one read. `lastReadChapter.book` keeps the
 * translation's own spelling, so it is folded onto the canonical Dutch name
 * (the CHAPTER_COUNTS keys, and what the Dutch copy should say) first.
 */
export function chapterTaskFrom(last: LastReadChapter | null | undefined): ChapterTask | null {
  if (!last?.book || typeof last.chapter !== 'number') return null;
  const book = toCanonicalDutchBook(last.book) ?? last.book;
  return nextChapterAfter(book, last.chapter) ?? { kind: 'chapter', book, chapter: last.chapter };
}

/**
 * Two indexed reads in parallel (the user by _id, the running enrollments on
 * {userId, lastActivityAt}). The study is chosen by
 * the resume card's own rule (lib/dashboardResume.ts selectRunningStudies), so
 * a push never names a different study than the dashboard. Everything else is
 * static content in memory.
 */
export async function loadScheduleContext(
  userId: string,
  now: Date = new Date(),
): Promise<ScheduleContext> {
  const [{ default: connectMongoDB }, { default: User }, { default: StudyEnrollment }, resume] = await Promise.all([
    import('./mongodb'),
    import('../models/User'),
    import('../models/StudyEnrollment.js'),
    import('./dashboardResume'),
  ]);
  await connectMongoDB();

  const [user, enrollments] = await Promise.all([
    User.findById(userId).select('lastReadChapter dailyGoal.minutes').lean<LeanUserChapter>(),
    StudyEnrollment.find({ userId, status: 'active' })
      .sort({ lastActivityAt: -1 })
      .limit(RUNNING_LIMIT)
      .select('studyId status currentLessonDay currentStep lastActivityAt completedAt')
      .lean<LeanEnrollment[]>(),
  ]);

  const last = user?.lastReadChapter;
  const chapter = chapterTaskFrom(last);
  const { running, studyIsStale } = resume.selectRunningStudies(
    enrollments ?? [],
    { hasChapter: !!chapter, updatedAt: last?.updatedAt },
    now,
  );
  const study = running[0] && !studyIsStale ? studyTaskFor(running[0], resume.resolveStudyCursor) : null;
  const goal = user?.dailyGoal?.minutes;
  const goalMinutes = typeof goal === 'number' && [5, 10, 15, 20].includes(goal) ? goal : null;

  const lastChapter =
    last?.book && typeof last.chapter === 'number'
      ? { book: toCanonicalDutchBook(last.book) ?? last.book, chapter: last.chapter }
      : null;

  return { study, chapter, lastChapter, goalMinutes };
}

/** The reader's habit from their sittings of the last four weeks (ReadingSession). */
export async function loadReadingHabit(userId: string, timeZone: string, now: Date = new Date()): Promise<ReadingHabit> {
  try {
    const [{ default: connectMongoDB }, { default: ReadingSession }] = await Promise.all([
      import('./mongodb'),
      import('../models/ReadingSession'),
    ]);
    await connectMongoDB();
    const since = new Date(now.getTime() - HABIT_LOOKBACK_DAYS * 86_400_000);
    const rows = await ReadingSession.find({ userId, createdAt: { $gte: since } })
      .sort({ createdAt: -1 })
      .limit(300)
      .select('createdAt')
      .lean<{ createdAt: Date }[]>();
    return habitFromSittings(rows.map((r) => new Date(r.createdAt)), timeZone);
  } catch {
    return { minutes: null, days: 0 };
  }
}

function studyTaskFor(
  { enrollment, study }: { enrollment: LeanEnrollment; study: import('./data/curated-studies').CuratedStudy },
  resolveStudyCursor: typeof import('./dashboardResume').resolveStudyCursor,
): StudyTask | null {
  try {
    // The resume card's cursor: a stored step this lesson lacks resolves to
    // the next step it has, never back to the first.
    const cursor = resolveStudyCursor(study, enrollment.currentLessonDay, enrollment.currentStep);
    if (!cursor || cursor.steps.length === 0) return null;
    const { lesson, steps, step } = cursor;
    return {
      kind: 'study',
      studyId: study.id,
      title: refLabel(study.title),
      lessonDay: lesson.day,
      step,
      stepIndex: steps.indexOf(step) + 1,
      stepCount: steps.length,
      lessonMinutes: lesson.estimatedMinutes ?? 12,
    };
  } catch {
    return null;
  }
}

/** The whole answer for one user. Verses are fetched per date, in parallel, never written. */
/**
 * Kinds the app's content toggles can switch off (`?exclude=study,verse`).
 * Installed app builds may still send `bibleYear` (the removed "Bijbel in een
 * jaar" switch); like any unknown key it is ignored.
 */
export type ExcludableKind = 'study' | 'verse';

export function parseExclude(raw: string | null | undefined): Set<ExcludableKind> {
  const out = new Set<ExcludableKind>();
  for (const part of (raw ?? '').split(',')) {
    const key = part.trim();
    if (key === 'study' || key === 'verse') out.add(key);
  }
  return out;
}

export async function buildNotificationSchedule(
  userId: string,
  options: {
    days: number;
    timeZone: string;
    now?: Date;
    exclude?: Set<ExcludableKind>;
  },
): Promise<NotificationScheduleResponse> {
  const now = options.now ?? new Date();
  const exclude = options.exclude ?? new Set<ExcludableKind>();
  const dates = localDates(options.timeZone, options.days, now);
  const { fetchDayTextForDate } = await import('./mobileDayText');

  const [loaded, verses, habit] = await Promise.all([
    loadScheduleContext(userId, now),
    exclude.has('verse')
      ? Promise.resolve(dates.map(() => null))
      : Promise.all(
          dates.map(async (date): Promise<ScheduleVerse | null> => {
            const v = await fetchDayTextForDate(date);
            return v ? { text: v.text, reference: v.reference, translation: v.version || tr("lib.notificationSchedule.statenvertaling") } : null;
          }),
        ),
    loadReadingHabit(userId, options.timeZone, now),
  ]);
  // A switched-off kind falls through to the next priority (taskForDate).
  const ctx: ScheduleContext = {
    ...loaded,
    study: exclude.has('study') ? null : loaded.study,
  };

  return buildScheduleResponse({ dates, timeZone: options.timeZone, ctx, verses, now, habit });
}

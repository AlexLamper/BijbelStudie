/**
 * "Bijbel in een jaar" persistence (DAILY_HABIT_PLAN.md §4). The only writer of
 * models/BibleYearEnrollment.js; the maths lives in ./progress and ./schedule.
 *
 * LEGACY: the feature was removed from the website and the app. What is left
 * of lib/bibleYear/ only serves app/api/v1/bible-year/** and the v1 last-read
 * auto-tick, for app builds already installed on phones. Delete it (with those
 * routes) once no supported app version calls /api/v1/bible-year any more.
 * The model stays as long as account purge/export (lib/accountPurge.ts,
 * lib/accountArchive.ts) and the badge counts (lib/gamification.ts) need it.
 *
 * Data safety (CLAUDE.md): every write here is a targeted operator -
 *   enrollment  $addToSet / $pull readRefs, $addToSet paidDays ($each, one
 *               findOneAndUpdate returning the old array, so the days it
 *               newly added are exactly the days paid), $inc shiftDays, $set
 *               status / completedAt / lastActivityAt, and `create` for a new run.
 *   user        $addToSet `readChapters.<canonical Dutch book>` (manual tick
 *               only) and XP through lib/gamification.ts `grantXp` ($inc).
 * Nothing is replaced, saved hydrated, or deleted. XP is never taken back.
 */

import { tr } from "../i18n";
import connectMongoDB from '../mongodb';
import BibleYearEnrollment from '../../models/BibleYearEnrollment';
import User from '../../models/User';
import { grantXp } from '../gamification';
import { isSafeBookKey } from '../readingProgress';
import { toCanonicalDutchBook } from '../readChaptersCanon';
import {
  DEFAULT_TIME_ZONE,
  buildBibleYearState,
  daysBetween,
  isBibleComplete,
  isDayRead,
  isValidDateString,
  isValidTimeZone,
  localDateIn,
  parseRefKey,
  readSetFrom,
  refKey,
  refKeysForDay,
  scheduleDaysOnDates,
  scheduledDayNumber,
  shiftForCatchUp,
  toRef,
  validateRefs,
  type BibleYearDayOnDate,
  type BibleYearProgressInput,
} from './progress';
import { SCHEDULE_VERSION, TOTAL_CHAPTERS, getSchedule, isPlanKey, isTrackKey } from './schedule';
import { isStudyPart, studyKey } from './study';
import type {
  BibleYearMode,
  BibleYearMutationResponse,
  BibleYearPlanKey,
  BibleYearRef,
  BibleYearStateResponse,
  BibleYearStatus,
  BibleYearToday,
  BibleYearTrackKey,
} from './types';

/** Furthest start date accepted: a year and a day ahead (matches lib/bibleYear/display.ts). */
export const MAX_START_DAYS_AHEAD = 366;
/** Earliest start date accepted: a year and a day back, so 1 January always fits. */
export const MAX_START_DAYS_BACK = 366;
/** Most chapters one mark request may carry (a whole day is at most a few dozen). */
export const MAX_MARK_REFS = 200;

/** A client error with a Dutch message; routes turn it into `{error, message}`. */
export class BibleYearError extends Error {
  readonly status: number;
  readonly code: string;
  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = 'BibleYearError';
    this.status = status;
    this.code = code;
  }
}

const NO_PLAN = () => new BibleYearError(404, 'NOT_FOUND', tr("lib.bibleYear.service.er-is-geen-leesplan-gevonden"));
const CONFLICT = () => new BibleYearError(409, 'ACTIVE_PLAN', tr("lib.bibleYear.service.je-hebt-al-een-leesplan-lopen"));
const invalid = (message: string) => new BibleYearError(400, 'INVALID_FIELDS', message);

type LeanEnrollment = {
  _id: { toString(): string };
  planKey: BibleYearPlanKey;
  track: BibleYearTrackKey;
  mode?: BibleYearMode | null;
  scheduleVersion: number;
  startDate: string;
  timeZone?: string | null;
  shiftDays?: number | null;
  status: BibleYearStatus;
  readRefs?: string[] | null;
  studyDone?: string[] | null;
  paidDays?: number[] | null;
  completedAt?: Date | null;
};

const ENROLLMENT_FIELDS =
  '_id planKey track mode scheduleVersion startDate timeZone shiftDays status readRefs studyDone paidDays completedAt';

export function toProgressInput(doc: LeanEnrollment): BibleYearProgressInput {
  return {
    id: doc._id.toString(),
    planKey: doc.planKey,
    track: doc.track,
    mode: doc.mode === 'studeren' ? 'studeren' : 'lezen',
    scheduleVersion: doc.scheduleVersion,
    startDate: doc.startDate,
    timeZone: doc.timeZone || DEFAULT_TIME_ZONE,
    shiftDays: doc.shiftDays || 0,
    readRefs: doc.readRefs ?? [],
    studyDone: doc.studyDone ?? [],
    status: doc.status,
    completedAt: doc.completedAt ?? null,
  };
}

function mutationResponse(doc: LeanEnrollment | null, now: Date): BibleYearMutationResponse {
  const state = buildBibleYearState(doc ? toProgressInput(doc) : null, now);
  return { enrollment: state.enrollment, today: state.today };
}

function findActive(userId: string) {
  return BibleYearEnrollment.findOne({ userId, status: 'active' })
    .select(ENROLLMENT_FIELDS)
    .lean<LeanEnrollment | null>();
}

// ---------------------------------------------------------------------------
// Input validation (pure)
// ---------------------------------------------------------------------------

export type ParsedStart = {
  planKey: BibleYearPlanKey;
  track: BibleYearTrackKey;
  mode: BibleYearMode;
  startDate: string;
  timeZone: string;
};

function isMode(v: unknown): v is BibleYearMode {
  return v === 'lezen' || v === 'studeren';
}

/**
 * Validates a start/restart body. The start date lies within a year either
 * side of today in the chosen zone; an earlier one ("1 januari") starts with
 * its past days open. The mode defaults to 'lezen'.
 */
export function parseStartBody(body: unknown, now: Date): ParsedStart {
  const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  if (!isPlanKey(b.planKey)) throw invalid(tr("lib.bibleYear.service.kies-1-jaar-of-2-jaar"));
  if (!isTrackKey(b.track)) throw invalid(tr("lib.bibleYear.service.kies-een-volgorde"));
  if (b.mode !== undefined && !isMode(b.mode)) throw invalid(tr("lib.bibleYear.service.kies-lezen-of-studeren"));
  const timeZone = isValidTimeZone(b.timeZone) ? (b.timeZone as string) : DEFAULT_TIME_ZONE;
  if (!isValidDateString(b.startDate)) throw invalid(tr("lib.bibleYear.service.kies-een-geldige-datum"));
  const today = localDateIn(timeZone, now);
  if (daysBetween(b.startDate, today) > MAX_START_DAYS_BACK) throw invalid(tr("lib.bibleYear.service.kies-een-datum-binnen-een-jaar"));
  if (daysBetween(today, b.startDate) > MAX_START_DAYS_AHEAD) throw invalid(tr("lib.bibleYear.service.kies-een-datum-binnen-een-jaar"));
  return {
    planKey: b.planKey,
    track: b.track,
    mode: isMode(b.mode) ? b.mode : 'lezen',
    startDate: b.startDate,
    timeZone,
  };
}

/** Validates an update body: each field optional, the running plan's value kept when absent. */
export function parseUpdateBody(body: unknown, current: LeanEnrollment, now: Date): ParsedStart {
  const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  const startDate = b.startDate === undefined ? current.startDate : b.startDate;
  // An unchanged start date stands as it is, however far back it now lies.
  const checkAt = startDate === current.startDate ? new Date(`${current.startDate}T12:00:00Z`) : now;
  return parseStartBody(
    {
      planKey: b.planKey ?? current.planKey,
      track: b.track ?? current.track,
      mode: b.mode ?? current.mode ?? 'lezen',
      startDate,
      timeZone: b.timeZone ?? current.timeZone,
    },
    checkAt,
  );
}

/**
 * Days 1..(today - 1) of a plan with this start, as already paid: a start in
 * the past, or a settings change, must not turn the reached days into XP.
 */
export function prepaidDays(start: Pick<ParsedStart, 'startDate' | 'timeZone'>, shiftDays: number, now: Date): number[] {
  const elapsed = daysBetween(start.startDate, localDateIn(start.timeZone, now));
  const today = elapsed + 1 - shiftDays;
  return Array.from({ length: Math.max(0, today - 1) }, (_, i) => i + 1);
}

/** Validates a mark body against the running plan. Returns canonical keys, de-duplicated. */
export function parseMarkBody(
  body: unknown,
  enrollment: Pick<BibleYearProgressInput, 'planKey' | 'track' | 'scheduleVersion'>,
): { keys: string[]; read: boolean } {
  const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  if (typeof b.read !== 'boolean') throw invalid(tr("lib.bibleYear.service.geef-aan-of-het-gelezen-is"));
  if ('refs' in b) {
    if (!Array.isArray(b.refs) || b.refs.length === 0) throw invalid(tr("lib.bibleYear.service.kies-minstens-een-hoofdstuk"));
    if (b.refs.length > MAX_MARK_REFS) throw invalid(tr("lib.bibleYear.service.te-veel-hoofdstukken-tegelijk"));
    const { keys, invalid: bad } = validateRefs(b.refs);
    if (bad.length > 0 || keys.length === 0) throw invalid(tr("lib.bibleYear.service.onbekend-bijbelboek-of-hoofdstuk"));
    return { keys, read: b.read };
  }
  if ('day' in b) {
    const day = typeof b.day === 'number' ? b.day : NaN;
    const keys = refKeysForDay(enrollment, day);
    if (!keys) throw invalid(tr("lib.bibleYear.service.deze-dag-hoort-niet-bij-je"));
    return { keys, read: b.read };
  }
  throw invalid(tr("lib.bibleYear.service.kies-een-hoofdstuk-of-een-dag"));
}

/** `{ day, study, read }`, validated against the running plan; null for any other mark body. */
export function parseStudyMark(
  body: unknown,
  enrollment: Pick<BibleYearProgressInput, 'planKey' | 'track' | 'scheduleVersion'>,
): { key: string; read: boolean } | null {
  const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  if (!('study' in b)) return null;
  if (typeof b.read !== 'boolean') throw invalid(tr("lib.bibleYear.service.geef-aan-of-het-gelezen-is"));
  if (!isStudyPart(b.study)) throw invalid(tr("lib.bibleYear.service.kies-de-uitleg-of-de-vraag"));
  const day = typeof b.day === 'number' ? b.day : NaN;
  if (!refKeysForDay(enrollment, day)) throw invalid(tr("lib.bibleYear.service.deze-dag-hoort-niet-bij-je"));
  return { key: studyKey(day, b.study), read: b.read };
}

// ---------------------------------------------------------------------------
// XP and completion
// ---------------------------------------------------------------------------

type SettleDoc = Pick<
  LeanEnrollment,
  '_id' | 'planKey' | 'track' | 'scheduleVersion' | 'startDate' | 'timeZone' | 'shiftDays' | 'status' | 'readRefs' | 'paidDays'
>;

/** Reached (<= today's scheduled day), fully read days not yet paid. Pure. */
export function dueDays(doc: SettleDoc, now: Date): number[] {
  const today = scheduledDayNumber(
    { ...doc, timeZone: doc.timeZone || DEFAULT_TIME_ZONE, shiftDays: doc.shiftDays || 0 },
    now,
  );
  if (today < 1) return [];
  const schedule = getSchedule(doc.planKey, doc.track, doc.scheduleVersion);
  const paid = new Set(doc.paidDays ?? []);
  // Only validated keys are ever written, so a plain Set is enough here; the
  // completion check re-validates (see below).
  const read = new Set(doc.readRefs ?? []);
  const due: number[] = [];
  for (let d = 1; d <= today; d++) {
    if (!paid.has(d) && isDayRead(schedule.days[d - 1], read)) due.push(d);
  }
  return due;
}

/**
 * Pays `plan_day_read` for every reached, fully read, unpaid day, and
 * completes the plan when all 1189 chapters are in.
 *
 * Reached only: a day read ahead still ticks, but its XP waits until the
 * schedule reaches it (then the next mark, auto-tick or getState pays it) -
 * otherwise "mark everything, restart" would farm a whole plan's XP in two
 * requests. The scan is at most one Set lookup per reached day.
 *
 * Pay-once: one `$addToSet: {paidDays: {$each}}` that returns the array as
 * it was before; the days it newly added are the days paid, whatever other
 * requests did in between, and one grantXp pays them all at once.
 *
 * plan_completed XP is paid for the user's first completed run only (a
 * restarted plan can be finished again, but not for XP again). Returns
 * whether the plan was completed by this call.
 */
export async function settleProgress(
  userId: string,
  doc: SettleDoc,
  now: Date,
  isPro: boolean,
): Promise<{ paidDays: number[]; completed: boolean }> {
  const due = dueDays(doc, now);
  let paidDays: number[] = [];
  if (due.length > 0) {
    const before = await BibleYearEnrollment.findOneAndUpdate(
      { _id: doc._id },
      { $addToSet: { paidDays: { $each: due } } },
      { new: false, projection: { paidDays: 1 } },
    ).lean<{ paidDays?: number[] | null } | null>();
    if (before) {
      const old = new Set(before.paidDays ?? []);
      paidDays = due.filter((d) => !old.has(d));
    }
    if (paidDays.length > 0) {
      try {
        await grantXp(userId, 'plan_day_read', { isPro, multiplier: paidDays.length });
      } catch (error) {
        console.error('[bible-year] plan_day_read XP failed', error);
      }
    }
  }

  const read = doc.readRefs ?? [];
  let completed = false;
  if (doc.status === 'active' && read.length >= TOTAL_CHAPTERS && isBibleComplete(readSetFrom(read))) {
    const result = await BibleYearEnrollment.updateOne(
      { _id: doc._id, status: 'active' },
      { $set: { status: 'completed', completedAt: now, lastActivityAt: now } },
    );
    if (result.modifiedCount === 1) {
      completed = true;
      try {
        // Only one run can be active, so no other run completes concurrently.
        const earlier = await BibleYearEnrollment.countDocuments({
          userId,
          status: 'completed',
          _id: { $ne: doc._id },
        });
        // After the status write, so the badge count (lib/gamification.ts)
        // already includes this plan.
        if (earlier === 0) await grantXp(userId, 'plan_completed', { isPro });
      } catch (error) {
        console.error('[bible-year] plan_completed XP failed', error);
      }
    }
  }
  return { paidDays, completed };
}

// ---------------------------------------------------------------------------
// Service
// ---------------------------------------------------------------------------

/**
 * GET: the running plan, else the most recent completed one (for the
 * "Je hebt de hele Bijbel gelezen" screen), else null. One indexed read:
 * 'active' sorts before 'completed'.
 */
export async function getState(
  userId: string,
  now: Date = new Date(),
  options: { isPro?: boolean } = {},
): Promise<BibleYearStateResponse> {
  await connectMongoDB();
  let doc = await BibleYearEnrollment.findOne({ userId, status: { $in: ['active', 'completed'] } })
    .sort({ status: 1, completedAt: -1 })
    .select(ENROLLMENT_FIELDS)
    .lean<LeanEnrollment | null>();
  // Days read ahead are paid once reached (settleProgress). Pure scan first:
  // no write at all unless a reached, read day is still unpaid.
  if (doc && dueDays(doc, now).length > 0) {
    try {
      const { completed } = await settleProgress(userId, doc, now, Boolean(options.isPro));
      if (completed) doc = { ...doc, status: 'completed', completedAt: now };
    } catch (error) {
      console.error('[bible-year] settling due days failed', error);
    }
  }
  return buildBibleYearState(doc ? toProgressInput(doc) : null, now);
}

/** The dashboard's "Vandaag": null without a running plan. */
export async function getToday(userId: string, now: Date = new Date()): Promise<BibleYearToday | null> {
  return (await getState(userId, now)).today;
}

async function createRun(userId: string, start: ParsedStart, now: Date): Promise<LeanEnrollment> {
  // A new run can only be on day 1 today (the start date is today or later),
  // so "stop, start, tick day 1" is the only XP a fresh run offers. A run that
  // paid XP and was touched in the last 24 hours (e.g. just stopped) means
  // day 1 of this one counts as paid. Costs a real restarter 10 XP at most.
  const recentlyPaid = await BibleYearEnrollment.exists({
    userId,
    updatedAt: { $gte: new Date(now.getTime() - 24 * 60 * 60 * 1000) },
    'paidDays.0': { $exists: true },
  });
  // A start in the past: its reached days are paid up front (no XP), else
  // "restart on 1 January, tick everything" would pay a year of days at once.
  const prepaid = prepaidDays(start, 0, now);
  if (recentlyPaid) prepaid.push(prepaid.length + 1);
  try {
    const created = await BibleYearEnrollment.create({
      userId,
      planKey: start.planKey,
      track: start.track,
      mode: start.mode,
      scheduleVersion: SCHEDULE_VERSION,
      startDate: start.startDate,
      timeZone: start.timeZone,
      shiftDays: 0,
      status: 'active',
      readRefs: [],
      studyDone: [],
      paidDays: prepaid,
      completedAt: null,
      lastActivityAt: now,
    });
    return (typeof created.toObject === 'function' ? created.toObject() : created) as LeanEnrollment;
  } catch (error) {
    // The partial unique index: another request started a plan in between.
    if ((error as { code?: unknown })?.code === 11000) throw CONFLICT();
    throw error;
  }
}

/** POST: 409 when a plan is running. */
export async function start(userId: string, body: unknown, now: Date = new Date()): Promise<BibleYearMutationResponse> {
  const parsed = parseStartBody(body, now);
  await connectMongoDB();
  if (await BibleYearEnrollment.exists({ userId, status: 'active' })) throw CONFLICT();
  return mutationResponse(await createRun(userId, parsed, now), now);
}

/** PATCH: shift, stop, restart or update. */
export async function patch(userId: string, body: unknown, now: Date = new Date()): Promise<BibleYearMutationResponse> {
  const action = body && typeof body === 'object' ? (body as { action?: unknown }).action : undefined;
  if (action !== 'shift' && action !== 'stop' && action !== 'restart' && action !== 'update') {
    throw invalid(tr("lib.bibleYear.service.onbekende-actie"));
  }

  if (action === 'update') {
    await connectMongoDB();
    const active = await findActive(userId);
    if (!active) throw NO_PLAN();
    const next = parseUpdateBody(body, active, now);
    const layoutChanged =
      next.planKey !== active.planKey || next.track !== active.track || next.startDate !== active.startDate;
    // Read chapters stay: progress is per chapter, whatever day holds it now.
    // A new start date starts the shift over; a new layout pays its reached days up front.
    const shiftDays = next.startDate !== active.startDate ? 0 : active.shiftDays || 0;
    const updated = await BibleYearEnrollment.findOneAndUpdate(
      { _id: active._id, status: 'active' },
      {
        $set: {
          planKey: next.planKey,
          track: next.track,
          mode: next.mode,
          startDate: next.startDate,
          timeZone: next.timeZone,
          shiftDays,
          ...(layoutChanged ? { scheduleVersion: SCHEDULE_VERSION } : {}),
          lastActivityAt: now,
        },
        ...(layoutChanged ? { $addToSet: { paidDays: { $each: prepaidDays(next, shiftDays, now) } } } : {}),
      },
      { new: true },
    )
      .select(ENROLLMENT_FIELDS)
      .lean<LeanEnrollment | null>();
    if (!updated) throw NO_PLAN();
    return mutationResponse(updated, now);
  }
  // Validate a restart before anything is abandoned.
  const restartWith = action === 'restart' ? parseStartBody(body, now) : null;
  await connectMongoDB();

  if (action === 'shift') {
    const active = await findActive(userId);
    if (!active) throw NO_PLAN();
    const { shiftBy } = shiftForCatchUp(toProgressInput(active), now);
    if (shiftBy <= 0) return mutationResponse(active, now);
    // Filtered on the shift we computed from, so a double tap cannot shift twice.
    const updated = await BibleYearEnrollment.findOneAndUpdate(
      { _id: active._id, status: 'active', shiftDays: active.shiftDays || 0 },
      { $inc: { shiftDays: shiftBy }, $set: { lastActivityAt: now } },
      { new: true },
    )
      .select(ENROLLMENT_FIELDS)
      .lean<LeanEnrollment | null>();
    return mutationResponse(updated ?? (await findActive(userId)), now);
  }

  if (action === 'stop') {
    const stopped = await BibleYearEnrollment.findOneAndUpdate(
      { userId, status: 'active' },
      { $set: { status: 'abandoned', lastActivityAt: now } },
      { new: true },
    )
      .select(ENROLLMENT_FIELDS)
      .lean<LeanEnrollment | null>();
    if (!stopped) throw NO_PLAN();
    return mutationResponse(stopped, now);
  }

  // restart: abandon the running plan (the document stays), then a new run.
  const abandoned = await BibleYearEnrollment.findOneAndUpdate(
    { userId, status: 'active' },
    { $set: { status: 'abandoned', lastActivityAt: now } },
    { new: false, projection: { _id: 1 } },
  ).lean<{ _id: unknown } | null>();
  try {
    return mutationResponse(await createRun(userId, restartWith as ParsedStart, now), now);
  } catch (error) {
    // A failed create must not leave the reader without their plan. Not on a
    // 409: another request's new run is active then.
    if (abandoned && !(error instanceof BibleYearError)) {
      try {
        await BibleYearEnrollment.updateOne(
          { _id: abandoned._id, status: 'abandoned' },
          { $set: { status: 'active' } },
        );
      } catch (restoreError) {
        console.error('[bible-year] restoring the previous run failed', restoreError);
      }
    }
    throw error;
  }
}

/** `$addToSet` per book onto the user's readChapters, canonical Dutch keys. */
export function readChaptersAddToSet(refs: readonly BibleYearRef[]): Record<string, { $each: number[] }> {
  const byBook = new Map<string, number[]>();
  for (const ref of refs) {
    const book = toCanonicalDutchBook(ref.book) ?? ref.book;
    if (!isSafeBookKey(book)) continue;
    const list = byBook.get(book) ?? [];
    if (!list.includes(ref.chapter)) list.push(ref.chapter);
    byBook.set(book, list);
  }
  const out: Record<string, { $each: number[] }> = {};
  for (const [book, chapters] of byBook) out[`readChapters.${book}`] = { $each: chapters };
  return out;
}

/**
 * POST /mark. Read: $addToSet readRefs, and - it is a manual "Gelezen" - the
 * same chapters onto the user's readChapters, WITHOUT chapter_read XP (the
 * plan pays per day instead). Unread: $pull readRefs only; readChapters, paid
 * days and XP are never taken back.
 */
export async function mark(
  userId: string,
  body: unknown,
  options: { now?: Date; isPro?: boolean } = {},
): Promise<BibleYearMutationResponse> {
  const now = options.now ?? new Date();
  await connectMongoDB();
  const active = await findActive(userId);
  if (!active) throw NO_PLAN();

  // A study part ('studeren'): its own list, no XP and no readChapters.
  const study = parseStudyMark(body, active);
  if (study) {
    const done = await BibleYearEnrollment.findOneAndUpdate(
      { _id: active._id, status: 'active' },
      study.read
        ? { $addToSet: { studyDone: study.key }, $set: { lastActivityAt: now } }
        : { $pull: { studyDone: study.key }, $set: { lastActivityAt: now } },
      { new: true },
    )
      .select(ENROLLMENT_FIELDS)
      .lean<LeanEnrollment | null>();
    if (!done) throw NO_PLAN();
    return mutationResponse(done, now);
  }

  const { keys, read } = parseMarkBody(body, active);

  const updated = await BibleYearEnrollment.findOneAndUpdate(
    { _id: active._id, status: 'active' },
    read
      ? { $addToSet: { readRefs: { $each: keys } }, $set: { lastActivityAt: now } }
      : { $pull: { readRefs: { $in: keys } }, $set: { lastActivityAt: now } },
    { new: true },
  )
    .select(ENROLLMENT_FIELDS)
    .lean<LeanEnrollment | null>();
  if (!updated) throw NO_PLAN();
  if (!read) return mutationResponse(updated, now);

  const refs = keys.map(parseRefKey).filter((r): r is BibleYearRef => r !== null);
  const addToSet = readChaptersAddToSet(refs);
  if (Object.keys(addToSet).length > 0) {
    try {
      await User.updateOne({ _id: userId }, { $addToSet: addToSet });
    } catch (error) {
      // The plan tick stands; readChapters catches up the next time the chapter is opened.
      console.error('[bible-year] readChapters update failed', error);
    }
  }

  const { completed } = await settleProgress(userId, updated, now, Boolean(options.isPro));
  return mutationResponse(completed ? { ...updated, status: 'completed', completedAt: now } : updated, now);
}

/**
 * The reader's auto-tick, called by both last-read routes on every chapter
 * opened. One indexed findOneAndUpdate that matches nothing - and so writes
 * nothing - without a running plan or when the chapter is already ticked;
 * only then the pay/completion check (settleProgress).
 * Never throws: a failure here must not fail the read.
 */
export async function recordBibleYearChapter(
  userId: string,
  bookOrCode: string,
  chapter: unknown,
  options: { now?: Date; isPro?: boolean } = {},
): Promise<void> {
  try {
    const ref = toRef(bookOrCode, chapter);
    if (!ref) return;
    const key = refKey(ref.code, ref.chapter);
    const now = options.now ?? new Date();
    await connectMongoDB();
    const updated = await BibleYearEnrollment.findOneAndUpdate(
      { userId, status: 'active', readRefs: { $ne: key } },
      { $addToSet: { readRefs: key }, $set: { lastActivityAt: now } },
      { new: true },
    )
      .select('_id planKey track scheduleVersion startDate timeZone shiftDays status readRefs paidDays')
      .lean<SettleDoc | null>();
    if (!updated) return;
    await settleProgress(userId, updated, now, Boolean(options.isPro));
  } catch (error) {
    console.error('[bible-year] recording a chapter failed', error);
  }
}

/**
 * The notification schedule's plan lookup (lib/notificationSchedule.ts): one
 * indexed read, then pure schedule lookups per date. Null without a running plan.
 */
export async function getBibleYearDaysOnDates(
  userId: string,
  dates: readonly string[],
): Promise<Map<string, BibleYearDayOnDate> | null> {
  await connectMongoDB();
  const doc = await findActive(userId);
  return doc ? scheduleDaysOnDates(toProgressInput(doc), dates) : null;
}

import { tr } from "./i18n";
import { addDayXp, readDay } from './learn/day';
import { xpGoalFor } from './learn/rules';
import { addMonthXp } from './ranking';
import { recordTrialUsage } from './reverseTrial';
import connectMongoDB from './mongodb';
import User from '../models/User';
import StudyProgress from '../models/StudyProgress.js';
import PlanEnrollment from '../models/PlanEnrollment.js';
import BibleYearEnrollment from '../models/BibleYearEnrollment.js';
import { creditReferrerIfActivated } from './referral';
import { announceBadges, announceStreak } from './friends/milestones';
import { STREAK_FIELDS, streakView } from './streak';
import { recordServerEvent } from './serverAnalytics';

/**
 * XP, levels and badges.
 *
 * The weighting is the argument the feature is built on: finishing a plan day
 * you actually studied is worth six read chapters. Volume is cheap here on
 * purpose - the app should reward understanding a small portion, not covering
 * a large one.
 *
 * Before this existed, `badges` was written in exactly one place (the streak
 * route) and only ever held `streak30/60/90`; the other sixteen ids rendered by
 * components/profile/badges.tsx were unreachable.
 */

export type XpEvent =
  | 'chapter_read'
  | 'plan_day_read'
  | 'plan_day_studied'
  | 'study_lesson'
  | 'study_completed'
  | 'practice_round'
  | 'part_test'
  | 'path_chest'
  | 'plan_completed'
  | 'streak_day'
  | 'note_written'
  | 'onboarding_guide'
  | 'daily_goal';

export const XP_VALUES: Record<XpEvent, number> = {
  chapter_read: 5,
  plan_day_read: 10,
  plan_day_studied: 30,
  study_lesson: 15,
  study_completed: 60,
  practice_round: 10,
  part_test: 30,
  path_chest: 20,
  plan_completed: 150,
  streak_day: 3,
  // Writing something down is real engagement, but it is also the cheapest
  // thing to fake, so it sits below a read chapter's neighbours and is capped
  // per day in lib/noteXp.ts rather than being paid on every save.
  note_written: 8,
  // The app's hands-on guide after signup: mark a verse, swipe to Studie, ask
  // the assistant, open the commentary. Paid once per account, ever - the
  // conditional write in lib/onboardingGuide.ts is what makes it once. Sized
  // to grow a brand-new tree visibly without levelling it up (the guide's own
  // reward card is the celebration, not a second dialog), and kept with the
  // guide's note and chapter under REFERRAL_ACTIVATION_XP (60), so finishing
  // the guide alone never counts as "actually used it" for an inviter.
  onboarding_guide: 40,
  // The daily goal (lib/dailyGoal.ts): paid once per day, the moment the
  // reader's own minutes are in. Small on purpose - the reading that got them
  // there already earned its own XP; this is the "you did what you meant to".
  daily_goal: 10,
};

/** XP that fills the daily goal ring on the path. */
const LEARN_EVENTS: ReadonlySet<XpEvent> = new Set<XpEvent>([
  'study_lesson',
  'study_completed',
  'practice_round',
  'part_test',
  'path_chest',
]);

export const XP_LABELS: Record<XpEvent, string> = {
  chapter_read: tr("lib.gamification.hoofdstuk-gelezen"),
  plan_day_read: tr("lib.gamification.plandag-gelezen"),
  plan_day_studied: tr("lib.gamification.plandag-bestudeerd"),
  study_lesson: tr("lib.gamification.les-afgerond"),
  study_completed: tr("lib.gamification.studie-voltooid"),
  practice_round: tr("lib.gamification.oefenronde"),
  part_test: tr("lib.gamification.tussentoets-gehaald"),
  path_chest: tr("lib.gamification.beloning-op-je-pad"),
  plan_completed: tr("lib.gamification.leesplan-voltooid"),
  streak_day: tr("lib.gamification.dagelijkse-reeks"),
  note_written: tr("lib.gamification.aantekening-gemaakt"),
  onboarding_guide: tr("lib.gamification.rondleiding-afgerond"),
  daily_goal: tr("lib.gamification.dagdoel-gehaald"),
};

/**
 * Events that are paid once per account rather than per action. Left out of
 * the "how do I earn XP" table the app's Groei tab shows: a row the reader can
 * never earn again is not a way to grow the tree.
 */
export const ONE_TIME_XP_EVENTS: ReadonlySet<XpEvent> = new Set<XpEvent>(['onboarding_guide']);

/** Cumulative XP required to reach a level: 100, 300, 600, 1000, 1500, … */
export function xpForLevel(level: number): number {
  if (level <= 1) return 0;
  return 50 * (level - 1) * level;
}

export function levelForXp(xp: number): number {
  let level = 1;
  while (level < 200 && xp >= xpForLevel(level + 1)) level++;
  return level;
}

export type LevelInfo = {
  xp: number;
  level: number;
  xpIntoLevel: number;
  xpForNextLevel: number;
  progressPercentage: number;
};

export function describeLevel(xp: number): LevelInfo {
  const level = levelForXp(xp);
  const floor = xpForLevel(level);
  const ceiling = xpForLevel(level + 1);
  const span = Math.max(1, ceiling - floor);
  return {
    xp,
    level,
    xpIntoLevel: xp - floor,
    xpForNextLevel: ceiling - floor,
    progressPercentage: Math.min(100, Math.round(((xp - floor) / span) * 100)),
  };
}

export type BadgeContext = {
  streak: number;
  xp: number;
  isPro: boolean;
  hasImage: boolean;
  accountCreatedAt?: Date | null;
  studiesCompleted: number;
  plansCompleted: number;
  lessonsCompleted: number;
  /** Completed "Bijbel in een jaar" runs (also counted in plansCompleted). */
  bibleYearsCompleted?: number;
};

/**
 * Which of the badge ids in components/profile/badges.tsx the user has now
 * earned. `verified`, `contributor`, `invite` and `tester` are deliberately
 * absent - those are granted by hand, not by activity.
 */
export function evaluateBadges(ctx: BadgeContext): string[] {
  const earned: string[] = [];

  // Streaks. Not chained with `else if`: a user restored from a backup or
  // crossing two thresholds at once should get both, which the streak route's
  // original chain silently prevented.
  if (ctx.streak >= 30) earned.push('streak30');
  if (ctx.streak >= 60) earned.push('streak60');
  if (ctx.streak >= 90) earned.push('streak90');
  if (ctx.streak >= 120) earned.push('streak120');

  // The `points*` ids predate this system (they were quiz points, and the quiz
  // was removed). Reusing them for XP keeps the profile grid intact.
  if (ctx.xp >= 100) earned.push('points100');
  if (ctx.xp >= 500) earned.push('points500');
  if (ctx.xp >= 1000) earned.push('points1000');

  const completed = ctx.studiesCompleted + ctx.plansCompleted;
  if (completed >= 1) earned.push('completed1');
  if (completed >= 5) earned.push('completed5');
  if (completed >= 10) earned.push('completed10');

  if ((ctx.bibleYearsCompleted ?? 0) >= 1) earned.push('bibleyear');

  if (ctx.lessonsCompleted >= 1) earned.push('firstlesson');
  if (ctx.isPro) earned.push('premium');
  if (ctx.hasImage) earned.push('profilepic');

  if (ctx.accountCreatedAt) {
    const year = 365 * 24 * 60 * 60 * 1000;
    if (Date.now() - new Date(ctx.accountCreatedAt).getTime() >= year) {
      earned.push('anniversary');
    }
  }

  return earned;
}

export type GrantResult = {
  xp: number;
  level: number;
  levelledUp: boolean;
  awarded: number;
  newBadges: string[];
};

/**
 * Completed "Bijbel in een jaar" runs that count toward plansCompleted and
 * the plan badges: at most one. A run can be restarted and "finished" again
 * by ticking every chapter at once, so only the first completion is honest
 * evidence (it is also the only one that pays plan_completed XP,
 * lib/bibleYear/service.ts settleProgress). Without the cap, restart +
 * mark-all would farm completed5/completed10.
 */
export function countedBibleYears(completedRuns: number): number {
  return Math.min(1, Math.max(0, completedRuns || 0));
}

/**
 * Adds XP and re-evaluates badges in one place.
 *
 * The increment uses `$inc` rather than a read-modify-write so two completions
 * landing together cannot cancel each other out; the level is derived from the
 * value the update returns, so it is always consistent with the stored XP even
 * if the two requests interleave.
 *
 * Throws only when nothing was paid. Everything after the increment is allowed
 * to fail on its own, so a caller that claimed something first (a lesson, a
 * round, a chest) can safely give that claim back and let the client retry.
 */
export async function grantXp(
  userId: string,
  event: XpEvent,
  options?: { isPro?: boolean; multiplier?: number },
): Promise<GrantResult> {
  await connectMongoDB();

  const amount = Math.max(0, Math.round(XP_VALUES[event] * (options?.multiplier ?? 1)));

  // Only for the trial recap below; the XP does not wait on it.
  const before = event === 'chapter_read' ? await User.findById(userId).select('reverseTrial').catch(() => null) : null;

  const updated = await User.findByIdAndUpdate(
    userId,
    { $inc: { xp: amount } },
    {
      new: true,
      select: 'xp level badges image createdAt streak referredBy referralClaimedAt referralCreditedAt',
    },
  );
  if (!updated) {
    return { xp: 0, level: 1, levelledUp: false, awarded: 0, newBadges: [] };
  }

  // Chapters read during the reverse trial, for its recap ("je las 12 hoofdstukken").
  if (before?.reverseTrial?.startedAt) {
    void recordTrialUsage(userId, 'chapters', before.toObject().reverseTrial);
  }

  const xp = updated.xp ?? 0;
  const level = levelForXp(xp);
  const levelledUp = level > levelForXp(xp - amount);

  // The Ranglijst counts this month's XP, whoever takes part. Never throws.
  await addMonthXp(String(userId), amount);

  // The daily goal ring on the path counts what was earned there today.
  if (LEARN_EVENTS.has(event)) {
    try {
      await addDayXp(userId, amount);
    } catch (error) {
      console.error('[learn] counting today XP failed', error);
    }
  }

  let newBadges: string[] = [];
  try {
    newBadges = await settleLevelAndBadges(userId, updated, level, Boolean(options?.isPro));
  } catch (error) {
    // The next grant evaluates the same badges again.
    console.error('[gamification] badges after a grant failed', error);
  }

  // Vriendenkring (VRIENDENKRING_PLAN.md §8). This is the right place for both
  // of these because it is the ONLY place badges are awarded, and because both
  // streak routes write the streak to User and then call this with
  // `streak_day` - so `updated.streak` is already the new run and neither
  // route needs its own copy of the rule. The functions never throw; the
  // reader's XP cannot be lost to a feed card.
  await announceBadges(String(userId), newBadges);
  if (event === 'streak_day') await announceStreak(String(userId), updated.streak ?? 0);

  // Retention measurement: one row per level crossed, whichever client earned
  // it. Never throws (lib/serverAnalytics.ts).
  if (levelledUp) await recordServerEvent('level_up', userId, { level });

  return { xp, level, levelledUp, awarded: amount, newBadges };
}

/** After a grant: the stored level, the badges now earned, and the inviter's week of Pro. */
async function settleLevelAndBadges(
  userId: string,
  updated: Parameters<typeof creditReferrerIfActivated>[0] & {
    xp?: number;
    level?: number;
    streak?: number;
    image?: string | null;
    createdAt?: Date | null;
    badges?: string[];
  },
  level: number,
  isPro: boolean,
): Promise<string[]> {
  const [lessonsCompleted, oldPlansCompleted, studiesCompleted, bibleYearsCompleted] = await Promise.all([
    StudyProgress.countDocuments({ userId }),
    PlanEnrollment.countDocuments({ userId, status: 'completed' }),
    StudyProgress.distinct('studyId', { userId, source: 'curated' }).then(
      (ids: unknown[]) => ids.filter(Boolean).length,
    ),
    BibleYearEnrollment.countDocuments({ userId, status: 'completed' }).then(countedBibleYears),
  ]);
  // A finished "Bijbel in een jaar" is a finished leesplan.
  const plansCompleted = oldPlansCompleted + bibleYearsCompleted;

  const earned = evaluateBadges({
    streak: updated.streak ?? 0,
    xp: updated.xp ?? 0,
    isPro,
    hasImage: Boolean(updated.image),
    accountCreatedAt: updated.createdAt,
    studiesCompleted,
    plansCompleted,
    lessonsCompleted,
    bibleYearsCompleted,
  });

  const existing: string[] = updated.badges ?? [];
  const newBadges = earned.filter((id) => !existing.includes(id));

  if (newBadges.length > 0 || (updated.level ?? 1) !== level) {
    await User.findByIdAndUpdate(userId, {
      $set: { level },
      ...(newBadges.length > 0 ? { $addToSet: { badges: { $each: newBadges } } } : {}),
    });
  }

  // An invited friend who has now really used the app earns their inviter a
  // week of Pro. A failure here must never cost the reader the XP they earned.
  try {
    await creditReferrerIfActivated(updated, lessonsCompleted);
  } catch (error) {
    console.error('[referral] crediting the inviter failed', error);
  }

  return newBadges;
}

/** Read-only view used by the profile and the dashboard. */
export async function readProgressSummary(userId: string, isPro: boolean) {
  await connectMongoDB();

  const user = await User.findById(userId).select(
    `xp level badges image createdAt dailyGoal ${STREAK_FIELDS}`,
  );
  if (!user) return null;

  const [lessonsCompleted, oldPlansCompleted, oldPlansActive, studyIds, bibleYearsCompleted, bibleYearsActive, today] =
    await Promise.all([
      StudyProgress.countDocuments({ userId }),
      PlanEnrollment.countDocuments({ userId, status: 'completed' }),
      PlanEnrollment.countDocuments({ userId, status: 'active' }),
      StudyProgress.distinct('studyId', { userId, source: 'curated' }),
      BibleYearEnrollment.countDocuments({ userId, status: 'completed' }).then(countedBibleYears),
      BibleYearEnrollment.countDocuments({ userId, status: 'active' }),
      readDay(userId, isPro),
    ]);
  const plansCompleted = oldPlansCompleted + bibleYearsCompleted;
  const plansActive = oldPlansActive + bibleYearsActive;
  const studiesCompleted = (studyIds as unknown[]).filter(Boolean).length;

  const xp = user.xp ?? 0;
  const streakState = {
    streak: user.streak,
    freezeCount: user.freezeCount,
    freezesUsedInRun: user.freezesUsedInRun,
    lastStreakDate: user.lastStreakDate,
  };
  // Badges are read off the stored number on purpose: a `streak30` earned with
  // a real 30-day run stays earned after the run ends.
  const earned = evaluateBadges({
    streak: user.streak ?? 0,
    xp,
    isPro,
    hasImage: Boolean(user.image),
    accountCreatedAt: user.createdAt,
    studiesCompleted,
    plansCompleted,
    lessonsCompleted,
    bibleYearsCompleted,
  });

  const view = streakView(streakState);

  // Manual badges already on the account must survive the merge.
  const badges = Array.from(new Set([...(user.badges ?? []), ...earned]));

  return {
    ...describeLevel(xp),
    badges,
    // The one streak every surface shows (lib/streak `streakView`), so this
    // summary agrees with /api/v1/dashboard and /api/v1/streak instead of each
    // deciding for itself. Not the stored number: that one still holds a run
    // that died days ago.
    streak: view.streak,
    freezes: view.freezes,
    freezeHolding: view.freezeHolding,
    lessonsCompleted,
    studiesCompleted,
    plansCompleted,
    plansActive,
    // The counters in the web's top bar, the same numbers as on the path.
    today: {
      xp: today.xpToday,
      xpGoal: xpGoalFor(user.dailyGoal?.minutes ?? 10),
      energy: today.energy,
    },
  };
}

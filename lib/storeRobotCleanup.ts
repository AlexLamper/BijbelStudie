import { tr } from "./i18n";
import type mongoose from "mongoose";
import User from "../models/User";
import AnalyticsEvent from "../models/AnalyticsEvent";
import { STORE_ROBOT, isStoreRobot } from "./storeRobots";
import { archiveAndDeleteAccount } from "./accountDeletion";
import { isProtectedAccount } from "./accountArchive";
import { lastActiveAt, type ActivityFields } from "./winback";

/**
 * Deletes the accounts Google's test robots leave behind (lib/storeRobots.ts),
 * a day after they were made. Runs in the daily data-retention cron.
 *
 * A robot is recognised by its address, and a real reader could have one of
 * the same shape. So before anything is deleted the account must also look
 * abandoned: no money, no Pro, no admin, and not used after its first day -
 * unless the address or name says outright that it is a test account. Every
 * deletion goes through archiveAndDeleteAccount, so a copy is kept for 90 days.
 */

const DAY_MS = 86_400_000;

/** What the robots type as their name: the login set in the Play Console. */
const ROBOT_NAME = "testaccount@playstore.com";

export type RobotCandidate = ActivityFields & {
  email?: string | null;
  name?: string | null;
  signupPlatform?: string | null;
  isAdmin?: boolean | null;
  subscribed?: boolean | null;
  storePremium?: boolean | null;
  stripeCustomerId?: string | null;
  firstPaidAt?: Date | string | null;
  storeTrialStartedAt?: Date | string | null;
};

const CANDIDATE_FIELDS =
  "email name signupPlatform isAdmin subscribed storePremium stripeCustomerId firstPaidAt storeTrialStartedAt " +
  "createdAt lastStreakDate platformsSeenAt";

export function isRemovableStoreRobot(u: RobotCandidate, now: Date = new Date()): boolean {
  if (!isStoreRobot(u) || isProtectedAccount(u) || !u.createdAt) return false;
  if (u.subscribed || u.storePremium || u.stripeCustomerId || u.firstPaidAt || u.storeTrialStartedAt) return false;

  const created = new Date(u.createdAt).getTime();
  if (now.getTime() - created < DAY_MS) return false;

  const certain =
    /@cloudtestlabaccounts\.com$/i.test((u.email ?? "").trim()) || (u.name ?? "").trim().toLowerCase() === ROBOT_NAME;
  const last = lastActiveAt(u)?.getTime() ?? created;
  return certain || last - created <= DAY_MS;
}

/** The ids of every robot account that still exists, to keep their use out of the figures. */
export async function storeRobotIds(): Promise<mongoose.Types.ObjectId[]> {
  const rows = await User.find(STORE_ROBOT).select("_id").lean<{ _id: mongoose.Types.ObjectId }[]>();
  return rows.map((row) => row._id);
}

export type StoreRobotCleanupResult = { found: number; deleted: number; kept: number; failed: number };

export async function deleteStoreRobots(now: Date = new Date()): Promise<StoreRobotCleanupResult> {
  const rows = await User.find({ ...STORE_ROBOT, createdAt: { $lte: new Date(now.getTime() - DAY_MS) } })
    .select(CANDIDATE_FIELDS)
    .lean<(RobotCandidate & { _id: mongoose.Types.ObjectId })[]>();

  const result: StoreRobotCleanupResult = { found: rows.length, deleted: 0, kept: 0, failed: 0 };
  for (const row of rows) {
    if (!isRemovableStoreRobot(row, now)) {
      result.kept += 1;
      continue;
    }
    try {
      // Account deletion only unlinks these events and keeps them as product
      // statistics. A robot's page views are not, so they go first.
      await AnalyticsEvent.deleteMany({ userId: row._id });
      await archiveAndDeleteAccount(row, { route: "cron/store-robots", reason: tr("lib.storeRobotCleanup.google-testrobot") });
      result.deleted += 1;
    } catch (error) {
      result.failed += 1;
      console.error(`[store-robots] ${String(row._id)} not deleted`, error);
    }
  }
  return result;
}

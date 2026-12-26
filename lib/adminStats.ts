import connectMongoDB from "./mongodb";
import User from "../models/User";
import Note from "../models/Note";
import ReadingSession from "../models/ReadingSession";
import StudyGroup from "../models/StudyGroup";
import BiblePlan from "../models/BiblePlan";
import { PLANS } from "./pricing";
import { stripeMrrCents, type PriceGroup } from "./stripeMrr";
import { cohortConversion } from "./adminCohorts";
import { NOT_STORE_ROBOT } from "./storeRobots";
import { storeRobotIds } from "./storeRobotCleanup";
import {
  COMPED_ACCESS_FILTER,
  PAYING_STRIPE_FILTER,
  cancelledTrialFilter,
  trialFilter,
} from "./billingFilters";
import {
  fetchRevenueCatOverview,
  isRevenueCatMetricsConfigured,
} from "./revenuecatMetrics";

/**
 * Numbers for /admin.
 *
 * Two things this route used to get wrong, both of which hid a real paying
 * customer:
 *
 *  - "Premium" counted `subscribed: true` only. That is the Stripe flag alone,
 *    so an App Store subscriber (`storePremium`) was invisible, and any account
 *    whose Stripe webhook had not landed showed as free even though Stripe was
 *    charging them. Effective Pro is the same OR that lib/mobilePremium uses for
 *    entitlement, and the Stripe/store split is reported separately.
 *  - MRR was `premiumCount * 9.99`, which prices an annual subscriber as if they
 *    paid monthly. It is now derived from the price each subscriber pays
 *    (lib/stripeMrr), old prices included.
 *
 * Revenue counts only accounts Stripe actually bills. Comped access - the App
 * Store review account, and anything an admin switched to Pro by hand - carries
 * `subscribed: true` with no interval, and the unknown-interval fallback priced
 * that as monthly. So a review account created for Apple was reporting EUR 9,99
 * of monthly income that nobody pays. It is now counted and shown separately, as
 * `users.comped`.
 *
 * App store revenue does not come from Mongo at all. Nothing in the database
 * can price a store subscriber - `storePremium` has no interval and no amount -
 * so the app half of the income is read from RevenueCat, the system of record
 * for it (lib/revenuecatMetrics). `revenue.mrrEur` therefore stays what it has
 * always been, Stripe alone, and `revenue.totalMrrEur` is the figure the page
 * leads with. The total follows the same rule as the Stripe MRR below: when app
 * billing is configured but its half could not be read, the total is null, not
 * the Stripe half relabelled as everything.
 *
 * `possiblyMissedWebhooks` is new and is the number that would have caught the
 * original incident on the dashboard: accounts that have a Stripe customer id
 * but no subscription state at all. Every one of those is a checkout that
 * started and whose result was never written back.
 *
 * ---
 *
 * Why this route is defensive about its own failure, which it was not before:
 *
 *  - The filters above are imported from lib/billingFilters, not from
 *    lib/subscriptionSync where they used to live. lib/subscriptionSync imports
 *    lib/stripe, and lib/stripe throws at module scope when STRIPE_SECRET_KEY is
 *    missing. Importing two constant objects from it therefore made the entire
 *    admin dashboard unreachable - a 500 raised while the module was being
 *    evaluated, before the handler or the admin check ever ran, which no
 *    try/catch in here and no retry in the browser could recover from.
 *  - `connectMongoDB` returns null instead of throwing when it cannot connect.
 *    Ignoring that meant the queries below went into mongoose's buffer and
 *    surfaced ten seconds later as an unhandled "buffering timed out" - an
 *    opaque 500 for what is a database outage. It is now reported as one.
 *  - A single failing count no longer blanks twenty working numbers. Each query
 *    resolves to null on failure and names itself in `degraded`, so the page can
 *    show what it has and say what is missing. Nothing is swallowed: every
 *    failure is logged with its error before the null is returned.
 */

const BILLING_STATUSES = [
  "active",
  "trialing",
  "past_due",
  "unpaid",
  "canceled",
  "paused",
  "incomplete",
  "incomplete_expired",
] as const;

/**
 * Runs one query and, if it fails, records a Dutch label for the dashboard and
 * the real error for the server log. The label is what an admin reads, so it
 * names the figure, not the collection.
 */
async function settle<T>(
  label: string,
  degraded: string[],
  run: () => PromiseLike<T>,
): Promise<T | null> {
  try {
    return await run();
  } catch (error) {
    if (!degraded.includes(label)) degraded.push(label);
    console.error(`[admin/stats] "${label}" failed`, error);
    return null;
  }
}

/** A status plus the JSON body, so both the cookie route and the bearer route
 *  can wrap the same numbers in their own response helper. */
export type AdminPayload = { status: number; body: Record<string, unknown> };

export async function adminStatsPayload(): Promise<AdminPayload> {
  try {
    return await buildStats();
  } catch (error) {
    // Anything that gets here is a fault in this route, not in the caller's
    // session or connection, so it must not be reported to the browser as an
    // HTML error page the client cannot parse. See the message the dashboard
    // shows for a 500.
    console.error("[admin/stats] failed", error);
    return {
      status: 500,
      body: { error: error instanceof Error ? error.message : "Kon statistieken niet berekenen" },
    };
  }
}

async function buildStats(): Promise<AdminPayload> {
  const connection = await connectMongoDB();
  if (!connection) {
    // Without a connection every count below would buffer and then time out one
    // by one. Saying so costs one round trip instead of ten seconds, and tells
    // the admin which of the two possible faults this is.
    return {
      status: 503,
      body: { error: "Geen verbinding met de database. Probeer het over een minuut opnieuw." },
    };
  }

  const now = new Date();
  const start24h = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const start7d = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const start30d = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  /** Entitled through any channel - the same test lib/mobilePremium applies. */
  const effectivePro = {
    $or: [{ subscribed: true }, { storePremium: true }],
  };

  const degraded: string[] = [];
  const q = <T>(label: string, run: () => PromiseLike<T>) => settle(label, degraded, run);

  // Env check, not a request. It decides what a missing app-revenue figure
  // means further down: "there is none to read" or "it could not be read".
  const storeRevenueConfigured = isRevenueCatMetricsConfigured();

  // What Google's test robots read and wrote is not use either.
  const notByRobot = { userId: { $nin: (await q("Google-testrobots", () => storeRobotIds())) ?? [] } };

  // Promise.all is safe here only because `settle` never rejects: every entry
  // resolves, to a number or to null. One dead collection can no longer take the
  // other twenty-two figures down with it.
  const [
    totalUsers,
    stripeSubscribers,
    storeSubscribers,
    effectiveProUsers,
    compedUsers,
    adminUsers,
    usersLast24h,
    usersLast7d,
    usersLast30d,
    totalNotes,
    notesLast7d,
    totalReadingSessions,
    sessionsLast7d,
    totalGroups,
    totalPlans,
    activeStreakUsers,
    monthlySubscribers,
    annualSubscribers,
    weeklySubscribers,
    priceGroups,
    withBillingIssue,
    cancelAtPeriodEnd,
    pausedSubscribers,
    possiblyMissedWebhooks,
    statusCounts,
    storeOverview,
    appleSubscribers,
    googleSubscribers,
    signupPlatformCounts,
    platformUsage,
    storeTrials,
    cohorts,
    trials,
    cancelledTrials,
  ] = await Promise.all([
    q("Totaal gebruikers", () => User.countDocuments(NOT_STORE_ROBOT)),
    q("Stripe-abonnees", () => User.countDocuments(PAYING_STRIPE_FILTER)),
    // Paying only: a store free trial is access, not a subscriber yet.
    q("Store-abonnees", () => User.countDocuments({ storePremium: true, storeTrial: { $ne: true } })),
    q("Pro-toegang", () => User.countDocuments(effectivePro)),
    q("Gratis Pro-toegang", () => User.countDocuments(COMPED_ACCESS_FILTER)),
    q("Beheerders", () => User.countDocuments({ isAdmin: true })),
    q("Nieuw (24 uur)", () => User.countDocuments({ ...NOT_STORE_ROBOT, createdAt: { $gte: start24h } })),
    q("Nieuw (7 dagen)", () => User.countDocuments({ ...NOT_STORE_ROBOT, createdAt: { $gte: start7d } })),
    q("Nieuw (30 dagen)", () => User.countDocuments({ ...NOT_STORE_ROBOT, createdAt: { $gte: start30d } })),
    q("Notities", () => Note.countDocuments({ ...notByRobot, type: { $ne: "highlight" } })),
    q("Notities (7 dagen)", () => Note.countDocuments({ ...notByRobot, type: { $ne: "highlight" }, createdAt: { $gte: start7d } })),
    q("Leessessies", () => ReadingSession.countDocuments(notByRobot)),
    q("Leessessies (7 dagen)", () => ReadingSession.countDocuments({ ...notByRobot, createdAt: { $gte: start7d } })),
    q("Studiegroepen", () => StudyGroup.countDocuments()),
    q("Leesplannen", () => BiblePlan.countDocuments()),
    q("Actieve streaks", () =>
      User.countDocuments({ ...NOT_STORE_ROBOT, streak: { $gte: 1 }, lastStreakDate: { $gte: start7d } })),
    q("Maandabonnees", () =>
      User.countDocuments({ ...PAYING_STRIPE_FILTER, subscriptionInterval: "monthly" })),
    q("Jaarabonnees", () =>
      User.countDocuments({ ...PAYING_STRIPE_FILTER, subscriptionInterval: "annual" })),
    q("Weekabonnees", () =>
      User.countDocuments({ ...PAYING_STRIPE_FILTER, subscriptionInterval: "weekly" })),
    q("MRR via Stripe", () =>
      User.aggregate<PriceGroup>([
        { $match: PAYING_STRIPE_FILTER },
        { $group: { _id: { priceId: "$stripePriceId", interval: "$subscriptionInterval" }, count: { $sum: 1 } } },
      ])),
    // Only while the subscription can still be saved: once Stripe cancelled it
    // the account is simply free (lib/billingJourney.ts says the same).
    q("Betaalproblemen", () =>
      User.countDocuments({
        billingIssueSince: { $ne: null },
        subscriptionStatus: { $nin: ["canceled", "incomplete_expired"] },
      })),
    q("Opzeggingen", () =>
      User.countDocuments({ ...PAYING_STRIPE_FILTER, cancelAtPeriodEnd: true })),
    q("Gepauzeerd", () => User.countDocuments({ pausedUntil: { $gt: now } })),
    // A Stripe customer was created for this account (checkout was started) but
    // nothing ever wrote a subscription state back. Investigate every one.
    q("Betaald zonder Pro", () =>
      User.countDocuments({
        stripeCustomerId: { $exists: true, $ne: null },
        subscribed: { $ne: true },
        subscriptionStatus: null,
        // Checkout opened and never finished: Stripe has no subscription at all.
        checkoutAbandonedAt: { $exists: false },
      })),
    q("Abonnementsstatussen", () =>
      User.aggregate<{ _id: string | null; count: number }>([
        { $match: { subscriptionStatus: { $ne: null } } },
        { $group: { _id: "$subscriptionStatus", count: { $sum: 1 } } },
      ])),
    // The one figure on this page that is not a database read. Skipped entirely
    // when no keys are set, so an unconfigured install does not report itself
    // as broken every time an admin opens the dashboard.
    storeRevenueConfigured
      ? q("App-omzet (RevenueCat)", () => fetchRevenueCatOverview())
      : Promise.resolve(null),
    // Which store a paying app subscriber came through. RevenueCat reports its
    // money as one figure with no store dimension, so these are counts, never
    // euros - splitting the app MRR by headcount would invent a number, and
    // the two stores do not price identically.
    q("App Store-abonnees", () =>
      User.countDocuments({ storePremium: true, storePremiumPlatform: "apple" })),
    q("Play Store-abonnees", () =>
      User.countDocuments({ storePremium: true, storePremiumPlatform: "google" })),
    // Where accounts were made. `unknown` folds in the accounts older than the
    // field (null) with the rare client that did not say.
    q("Aanmeldingen per platform", () =>
      User.aggregate<{ _id: string; total: number; last30d: number }>([
        { $match: NOT_STORE_ROBOT },
        {
          $group: {
            _id: { $ifNull: ["$signupPlatform", "unknown"] },
            total: { $sum: 1 },
            last30d: { $sum: { $cond: [{ $gte: ["$createdAt", start30d] }, 1, 0] } },
          },
        },
      ])),
    // Who used which client in the last 30 days, from platformsSeenAt. One
    // account on two platforms counts on both, so these do not add up to the
    // active total - `multi` says how much overlap there is.
    q("Gebruik per platform", () =>
      User.aggregate<{ ios: number; android: number; web: number; any: number; multi: number }>([
        { $match: NOT_STORE_ROBOT },
        {
          $project: {
            ios: { $cond: [{ $gte: ["$platformsSeenAt.ios", start30d] }, 1, 0] },
            android: { $cond: [{ $gte: ["$platformsSeenAt.android", start30d] }, 1, 0] },
            web: { $cond: [{ $gte: ["$platformsSeenAt.web", start30d] }, 1, 0] },
          },
        },
        { $match: { $expr: { $gt: [{ $add: ["$ios", "$android", "$web"] }, 0] } } },
        {
          $group: {
            _id: null,
            ios: { $sum: "$ios" },
            android: { $sum: "$android" },
            web: { $sum: "$web" },
            any: { $sum: 1 },
            multi: { $sum: { $cond: [{ $gte: [{ $add: ["$ios", "$android", "$web"] }, 2] }, 1, 0] } },
          },
        },
      ])),
    q("Store-proefperiodes", () => User.countDocuments({ storePremium: true, storeTrial: true })),
    // Signup-week cohorts: the conversion figure paywall changes are judged on.
    q("Cohortconversie", () => cohortConversion(now)),
    q("Proefperiodes", () => User.countDocuments(trialFilter(now))),
    q("Opgezegde proefperiodes", () => User.countDocuments(cancelledTrialFilter(now))),
  ]);

  // A *paying* subscriber whose interval was never recorded is still real
  // revenue, so it is priced at the monthly rate rather than dropped. Comped
  // accounts never reach this line - they are excluded by PAYING_STRIPE_FILTER -
  // so the fallback can no longer invent income from an unpaid grant. A non-zero
  // value here is a data gap worth chasing, not a normal state.
  const unknownInterval =
    stripeSubscribers !== null && monthlySubscribers !== null && annualSubscribers !== null && weeklySubscribers !== null
      ? Math.max(0, stripeSubscribers - monthlySubscribers - annualSubscribers - weeklySubscribers)
      : null;

  // Revenue is reported only when every input to it survived. A partial MRR is
  // not a smaller MRR, it is a wrong one, and a wrong revenue figure is worse on
  // this page than a dash.
  const mrrCents = priceGroups === null ? null : stripeMrrCents(priceGroups);

  // The combined figure. Three cases, and the middle one is the reason this is
  // not a plain sum: app billing wired up but unreadable must not quietly
  // render the Stripe half as the whole business.
  const totalMrrCents = !storeRevenueConfigured
    ? mrrCents
    : mrrCents !== null && storeOverview?.mrrCents != null
      ? mrrCents + storeOverview.mrrCents
      : null;

  const paying =
    stripeSubscribers !== null && storeSubscribers !== null
      ? stripeSubscribers + storeSubscribers
      : null;

  // Null rather than an all-zero table when the aggregation itself failed: every
  // status reading "0" is indistinguishable from a quiet product, and this card
  // exists to make a billing problem loud.
  let byStatus: Record<string, number> | null = null;
  if (statusCounts) {
    byStatus = {};
    for (const status of BILLING_STATUSES) byStatus[status] = 0;
    for (const row of statusCounts) {
      if (row._id) byStatus[row._id] = row.count;
    }
  }

  let signupsByPlatform: Record<string, number> | null = null;
  let signupsLast30dByPlatform: Record<string, number> | null = null;
  if (signupPlatformCounts) {
    signupsByPlatform = { ios: 0, android: 0, web: 0, unknown: 0 };
    signupsLast30dByPlatform = { ios: 0, android: 0, web: 0, unknown: 0 };
    for (const row of signupPlatformCounts) {
      const key = row._id in signupsByPlatform ? row._id : "unknown";
      signupsByPlatform[key] += row.total;
      signupsLast30dByPlatform[key] += row.last30d;
    }
  }
  const usage = platformUsage
    ? (platformUsage[0] ?? { ios: 0, android: 0, web: 0, any: 0, multi: 0 })
    : null;

  return {
    status: 200,
    body: {
    // Empty on a healthy response. Anything in here is a figure the page must
    // show as unknown rather than as zero.
    degraded,
    users: {
      total: totalUsers,
      // Everyone who has access, however they got it.
      premium: effectiveProUsers,
      // Everyone somebody actually pays for. This is the subscriber number.
      paying,
      stripeSubscribers,
      storeSubscribers,
      // In a store free trial right now: Pro access, not yet revenue.
      storeTrials,
      // Every running trial (Stripe and stores), and how many already cancelled.
      trials,
      trialsCancelled: cancelledTrials,
      // Access granted without payment: the App Store review account, admin
      // grants. Reported so it is visible, never folded into revenue.
      comped: compedUsers,
      admins: adminUsers,
      newLast24h: usersLast24h,
      newLast7d: usersLast7d,
      newLast30d: usersLast30d,
      activeStreak: activeStreakUsers,
      // Paid conversion of everyone who signed up since CONVERSION_START
      // (lib/adminCohorts), the same figure as `cohorts.sinceStart`. It used to
      // divide by every account ever made. Comped access and running trials are
      // not payers; null means unknown, never 0%.
      premiumPercent: cohorts?.sinceStart.percent ?? null,
    },
    billing: {
      byStatus,
      withBillingIssue,
      cancelAtPeriodEnd,
      paused: pausedSubscribers,
      possiblyMissedWebhooks,
      monthlySubscribers,
      annualSubscribers,
      weeklySubscribers,
      unknownInterval,
    },
    revenue: {
      // Stripe alone, unchanged. Both halves are also reported on their own, so
      // the dashboard can show where a total came from.
      mrrEur: mrrCents === null ? null : Math.round(mrrCents) / 100,
      arrEur: mrrCents === null ? null : Math.round(mrrCents * 12) / 100,
      // Every channel. This is the number the page leads with.
      totalMrrEur: totalMrrCents === null ? null : Math.round(totalMrrCents) / 100,
      totalArrEur: totalMrrCents === null ? null : Math.round(totalMrrCents * 12) / 100,
      // Retained for the existing card; it is the weekly list price, not an
      // average of what subscribers actually pay.
      priceEur: PLANS.weekly.amountCents / 100,
      annualPriceEur: PLANS.annual.amountCents / 100,
      // App Store + Play, straight from RevenueCat. `configured` false means no
      // keys are set, which is why every figure beside it is null; with keys
      // set, null means the read failed and `degraded` names it.
      store: {
        configured: storeRevenueConfigured,
        mrrEur: storeOverview?.mrrCents == null ? null : storeOverview.mrrCents / 100,
        revenueEur: storeOverview?.revenueCents == null ? null : storeOverview.revenueCents / 100,
        revenuePeriod: storeOverview?.revenuePeriod ?? null,
        activeSubscriptions: storeOverview?.activeSubscriptions ?? null,
        activeTrials: storeOverview?.activeTrials ?? null,
        currency: storeOverview?.currency ?? null,
        updatedAt: storeOverview?.updatedAt ?? null,
        // Headcount per store, from our own database. Counts, not amounts: see
        // the query above. `unknownPlatform` is a real case worth seeing - an
        // older purchase recorded before the platform was stored, or a webhook
        // that set storePremium without one.
        subscribersApple: appleSubscribers,
        subscribersGoogle: googleSubscribers,
        unknownPlatform:
          storeSubscribers === null || appleSubscribers === null || googleSubscribers === null
            ? null
            : Math.max(0, storeSubscribers - appleSubscribers - googleSubscribers),
      },
    },
    platforms: {
      signups: signupsByPlatform,
      signupsLast30d: signupsLast30dByPlatform,
      active30d: usage
        ? { ios: usage.ios, android: usage.android, web: usage.web, any: usage.any, multi: usage.multi }
        : null,
    },
    // Signup-to-paid by signup week (lib/adminCohorts). `recentD35Percent` is
    // the number to hold against the conversion target.
    cohorts,
    content: {
      notes: totalNotes,
      notesLast7d,
      readingSessions: totalReadingSessions,
      sessionsLast7d,
      groups: totalGroups,
      plans: totalPlans,
    },
    },
  };
}

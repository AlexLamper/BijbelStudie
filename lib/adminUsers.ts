import mongoose from "mongoose";
import { lastActiveAt } from "./winback";
import connectMongoDB from "./mongodb";
import User from "../models/User";
import Note from "../models/Note";

import type { AdminPayload } from "./adminStats";
import { proRingGrant } from "./progressTree/proRing";
import { isProtectedAccount } from "./accountArchive";
import { archiveAndDeleteAccount } from "./accountDeletion";
import { normaliseEmail } from "./userLookup";
import { MAX_COMP_MONTHS, compedProExpiry } from "./compedPro";
import { MAX_COMP_WEEKS, compedWeekExpiry, type ProGiftSpan } from "./proGift";
import { JOURNEY_FIELDS, billingJourney } from "./billingJourney";
import { isSegment, segmentFilter } from "./adminSegments";
import { NOT_STORE_ROBOT, isStoreRobot } from "./storeRobots";

/**
 * The user list behind /beheer/gebruikers and /api/v1/admin/users.
 *
 * Both callers pass the raw query values; the clamping and the regex escaping
 * live here so neither route can forget them.
 */
export async function adminUsersPayload(params: {
  search?: string | null;
  limit?: string | number | null;
  /** One of lib/adminSegments; unknown values are ignored. */
  segment?: string | null;
  /** Just this account. */
  id?: string | null;
}): Promise<AdminPayload> {
  await connectMongoDB();

  const search = (params.search || "").trim();
  const requestedLimit =
    typeof params.limit === "string" ? parseInt(params.limit, 10) : Number(params.limit ?? 100);
  const limit = Math.min(
    Math.max(Number.isFinite(requestedLimit) ? Math.trunc(requestedLimit) : 100, 1),
    500,
  );

  if (params.id && !mongoose.isValidObjectId(params.id)) {
    return { status: 400, body: { error: "Ongeldig ID" } };
  }

  // The segment first: it may carry its own $or, so the search goes in $and.
  const filter: Record<string, unknown> = isSegment(params.segment) ? { ...segmentFilter(params.segment) } : {};
  if (params.id) filter._id = params.id;
  // The lists match the figures, which leave Google's test robots out. A search
  // still finds one, with its label.
  if (!params.id && !search) Object.assign(filter, NOT_STORE_ROBOT);
  if (search) {
    const safe = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.$and = [{ $or: [{ name: { $regex: safe, $options: "i" } }, { email: { $regex: safe, $options: "i" } }] }];
  }

  const users = await User.find(filter)
    .select(
      "name email image streak lastStreakDate preferences.onboardingCompleted " +
        "signupPlatform platformsSeenAt storeCancelled " +
        // Everything lib/billingJourney reads, so the step each account is on is
        // derived here once instead of guessed from chips on the screen.
        JOURNEY_FIELDS
    )
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();

  const ids = users.map((u) => u._id);
  // Highlights are free and unlimited, so they are counted apart from notes.
  const noteCounts = await Note.aggregate<{ _id: unknown; notes: number; highlights: number }>([
    { $match: { userId: { $in: ids } } },
    {
      $group: {
        _id: "$userId",
        notes: { $sum: { $cond: [{ $eq: ["$type", "highlight"] }, 0, 1] } },
        highlights: { $sum: { $cond: [{ $eq: ["$type", "highlight"] }, 1, 0] } },
      },
    },
  ]);
  const noteMap = new Map(noteCounts.map((n) => [String(n._id), n]));

  const now = new Date();

  return {
    status: 200,
    body: {
    users: users.map((u) => ({
      _id: String(u._id),
      /**
       * The one field that answers "waar staat deze gebruiker nu?" - derived
       * from the same function the per-account detail endpoint uses, so the
       * chip in the list and the panel behind it can never disagree. No price
       * is passed: the amount comes from Stripe, and that is a per-account
       * lookup (lib/adminBilling).
       */
      journey: (() => {
        const journey = billingJourney(u as Parameters<typeof billingJourney>[0], { now });
        return {
          stage: journey.stage,
          label: journey.label,
          explanation: journey.explanation,
          channel: journey.channel,
          hasPaid: journey.hasPaid,
          willCharge: journey.willCharge,
          nextChargeAt: journey.nextChargeAt,
          accessUntil: journey.accessUntil,
          interval: journey.plan.interval,
          trialKind: journey.trial.kind,
          trialEndsAt: journey.trial.endsAt,
          issues: journey.issues,
        };
      })(),
      name: u.name,
      email: u.email,
      image: u.image,
      isAdmin: !!u.isAdmin,
      subscribed: !!u.subscribed,
      // Effective Pro, matching lib/mobilePremium: an App Store subscriber is a
      // paying customer too, and the list showed them as free.
      isPro: !!(u.subscribed || u.storePremium || u.isAdmin),
      storePremium: !!u.storePremium,
      // Pro without anyone paying: the App Store review account, or an admin
      // grant. Shown so it is never mistaken for a subscriber.
      isComped: !!u.subscribed && !u.storePremium && !u.stripeSubscriptionId && !u.subscriptionStatus,
      // Set only on a time-limited grant; lib/compedPro.ts ends it on this date.
      compedProUntil: u.compedProUntil ?? null,
      compSource: u.compSource ?? null,
      storePremiumPlatform: u.storePremiumPlatform ?? null,
      storePremiumInterval: u.storePremiumInterval ?? null,
      storePremiumExpiresAt: u.storePremiumExpiresAt ?? null,
      storeTrial: !!u.storeTrial,
      storeCancelled: !!u.storeCancelled,
      subscriptionStatus: u.subscriptionStatus ?? null,
      subscriptionInterval: u.subscriptionInterval ?? null,
      currentPeriodEnd: u.currentPeriodEnd ?? null,
      cancelAtPeriodEnd: !!u.cancelAtPeriodEnd,
      hasBillingIssue: !!u.billingIssueSince,
      // A Stripe customer with no subscription state is a checkout whose result
      // was never written back. Surfaced so it is visible per account.
      needsReconcile: !!u.stripeCustomerId && !u.subscribed && !u.subscriptionStatus,
      streak: u.streak || 0,
      createdAt: u.createdAt,
      lastStreakDate: u.lastStreakDate,
      // "Laatst actief": the newest sign of use on any client - the app or the
      // website, not only a reading day (lastStreakDate moved only when a
      // chapter counted towards the streak, so it lagged for most readers).
      lastActiveAt:
        lastActiveAt({
          platformsSeenAt: u.platformsSeenAt ?? null,
          lastStreakDate: u.lastStreakDate ?? null,
          createdAt: u.createdAt ?? null,
        })?.toISOString() ?? null,
      hasStripe: !!u.stripeCustomerId,
      onboardingCompleted: !!u.preferences?.onboardingCompleted,
      noteCount: noteMap.get(String(u._id))?.notes ?? 0,
      highlightCount: noteMap.get(String(u._id))?.highlights ?? 0,
      isStoreRobot: isStoreRobot(u as { email?: string; signupPlatform?: string }),
      // Null on accounts made before this was recorded - "unknown", not "web".
      signupPlatform: u.signupPlatform ?? null,
      // Last use per client; a missing key means never seen there.
      platformsSeenAt: {
        ios: u.platformsSeenAt?.ios ?? null,
        android: u.platformsSeenAt?.android ?? null,
        web: u.platformsSeenAt?.web ?? null,
      },
    })),
    },
  };
}

/** The only two flags an admin may flip by hand. Anything else is ignored. */
const ALLOWED_FIELDS = ["isAdmin", "subscribed"] as const;
type AllowedField = (typeof ALLOWED_FIELDS)[number];

/**
 * PATCH one account. [callerEmail] is the signed-in admin, used for the two
 * self-harm guards (you cannot demote or delete yourself).
 */
export async function updateAdminUserPayload(
  id: string,
  body: Record<string, unknown>,
  callerEmail: string,
): Promise<AdminPayload> {
  if (!mongoose.isValidObjectId(id)) {
    return { status: 400, body: { error: "Ongeldig ID" } };
  }

  const update: Partial<Record<AllowedField, boolean>> = {};
  for (const key of ALLOWED_FIELDS) {
    if (typeof body[key] === "boolean") update[key] = body[key] as boolean;
  }

  // A time-limited Pro grant. It is `subscribed: true` like the manual toggle,
  // plus the end date the daily sweep in lib/compedPro.ts acts on.
  let compedProUntil: Date | null | undefined;
  let compSource: "forever" | "admin_month" | null | undefined;
  let compWeeks = 0;
  let gift: { span: ProGiftSpan; count: number } | undefined;
  if (body.compMonths !== undefined) {
    const months = Number(body.compMonths);
    if (!Number.isInteger(months) || months < 1 || months > MAX_COMP_MONTHS) {
      return { status: 400, body: { error: "Ongeldige periode" } };
    }
    update.subscribed = true;
    compedProUntil = compedProExpiry(months);
    compSource = "admin_month";
    gift = { span: "month", count: months };
  } else if (body.compWeeks !== undefined) {
    compWeeks = Number(body.compWeeks);
    if (!Number.isInteger(compWeeks) || compWeeks < 1 || compWeeks > MAX_COMP_WEEKS) {
      return { status: 400, body: { error: "Ongeldige periode" } };
    }
    update.subscribed = true;
    // The same label as the month: a gift from /beheer with an end date. The
    // date itself follows below, it depends on a gift that may be running.
    compSource = "admin_month";
    gift = { span: "week", count: compWeeks };
  } else if (update.subscribed !== undefined) {
    // Both plain toggles end the grant: switching Pro off revokes it, switching
    // it on by hand is the open-ended grant it has always been - "Pro voor
    // altijd" for friends and family, on purpose, so /beheer stops warning.
    compedProUntil = null;
    compSource = update.subscribed ? "forever" : null;
  }

  if (Object.keys(update).length === 0) {
    return { status: 400, body: { error: "Geen geldige velden om bij te werken" } };
  }

  await connectMongoDB();

  const target = await User.findById(id).select("email isAdmin subscribed compedProUntil storePremium");
  if (!target) return { status: 404, body: { error: "Gebruiker niet gevonden" } };

  if (target.email === callerEmail && update.isAdmin === false) {
    return { status: 400, body: { error: "Je kunt je eigen admin-rechten niet intrekken" } };
  }

  if (compWeeks > 0) {
    // Pro without an end date must not get one from a week.
    if (target.subscribed && !target.compedProUntil) {
      return { status: 400, body: { error: "Dit account heeft al Pro zonder einddatum" } };
    }
    compedProUntil = compedWeekExpiry(compWeeks, target.subscribed ? target.compedProUntil : null);
  }

  // Taken before the grant lands: only the transition to Pro equips the gold
  // ring, never a re-grant of an account that already is Pro.
  const before = {
    subscribed: !!target.subscribed,
    isAdmin: !!target.isAdmin,
    storePremium: !!target.storePremium,
  };

  Object.assign(target, update);
  await target.save();

  // Explicit-path writes, apart from the save(): `levensboom` is not in the
  // selection above, and this must not be able to touch the rest of the choice.
  const set: Record<string, unknown> = {};
  const ring = proRingGrant(before, { ...before, ...update });
  if (ring) Object.assign(set, ring);
  if (compedProUntil !== undefined) set.compedProUntil = compedProUntil;
  const unset: Record<string, ""> = {};
  if (compSource) set.compSource = compSource;
  else if (compSource === null) unset.compSource = "";
  // The reader gets the gift screen once; any other change to Pro by hand takes
  // back one that was not opened yet.
  if (gift) set.proGiftNotice = { ...gift, grantedAt: new Date() };
  else if (update.subscribed !== undefined) unset.proGiftNotice = "";
  // Pro switched on or off by hand, or a month granted: a gift either way, so
  // this account never gets the older-account reverse trial afterwards.
  if (update.subscribed !== undefined) set.proGiftedAt = new Date();
  if (Object.keys(set).length > 0 || Object.keys(unset).length > 0) {
    await User.updateOne(
      { _id: target._id },
      { ...(Object.keys(set).length > 0 ? { $set: set } : {}), ...(Object.keys(unset).length > 0 ? { $unset: unset } : {}) },
    );
  }

  return {
    status: 200,
    body: {
      user: {
        _id: String(target._id),
        isAdmin: !!target.isAdmin,
        subscribed: !!target.subscribed,
        compedProUntil: compedProUntil !== undefined ? compedProUntil : (target.compedProUntil ?? null),
        ...(compSource !== undefined ? { compSource } : {}),
      },
    },
  };
}

/** DELETE one account and its notes. */
export async function deleteAdminUserPayload(
  id: string,
  callerEmail: string,
): Promise<AdminPayload> {
  if (!mongoose.isValidObjectId(id)) {
    return { status: 400, body: { error: "Ongeldig ID" } };
  }

  await connectMongoDB();

  const target = await User.findById(id).select("email isAdmin");
  if (!target) return { status: 404, body: { error: "Gebruiker niet gevonden" } };

  // Case-insensitive: the session email and the stored one can differ in case.
  if (normaliseEmail(String(target.email ?? "")) === normaliseEmail(callerEmail)) {
    return { status: 400, body: { error: "Je kunt jezelf niet verwijderen" } };
  }

  // An admin account never goes through here. Take the admin role away first
  // if you really mean it; lib/accountArchive.ts describes the 2026-09-08 loss
  // this guard exists for.
  if (isProtectedAccount(target)) {
    return {
      status: 403,
      body: { error: "Beheerdersaccounts kun je niet via het beheer verwijderen. Haal eerst de beheerdersrol weg." },
    };
  }

  // Copy first, then the same removal as the self-service deletes - all inside
  // lib/accountDeletion.ts. A failed copy aborts the delete (surfaces as a 500).
  const archive = await archiveAndDeleteAccount(
    { _id: target._id, email: target.email, isAdmin: target.isAdmin },
    { route: "admin", actor: callerEmail },
  );

  return { status: 200, body: { ok: true, archiveId: archive.archiveId } };
}

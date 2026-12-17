import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/adminGuard";
import User from "../../../../models/User";

/**
 * GET /api/admin/trials - who started a free trial in the last 60 days, newest
 * first, for "Proefperiodes" on /beheer (Alex, 31 Oct: "see if someone started
 * their 7 day free trial").
 *
 * Three kinds of trial exist and this card used to show only two, which is how
 * an account could be Pro off a running trial and appear nowhere on the
 * dashboard (Alex, Nov 2026):
 *  - `reverse`: the free Pro days every new account gets (lib/reverseTrial.ts).
 *    No card is ever asked for, so this one CANNOT turn into a payment - it
 *    ends and the account drops to free. `reverseTrial.startedAt`.
 *  - `stripe`: the 7-day trial taken at checkout, with a card or mandate on
 *    file, so it does become a charge. `proTrialUsedAt`.
 *  - `store`: an App Store / Play Store trial, billed by the store.
 *    `storeTrialStartedAt`, set by the RevenueCat webhook / sync.
 *
 * Status per row: still running, paying since, or stopped without paying.
 *
 * Each invite row also carries `invitedBy` (whose code that account entered),
 * and `since` is the start of the latest week, not of the first Pro.
 */
export const dynamic = "force-dynamic";

const DAY = 864e5;

type Row = {
  _id: unknown;
  name?: string;
  email?: string;
  storeTrialStartedAt?: Date | null;
  storeTrial?: boolean;
  storePremium?: boolean;
  storePremiumPlatform?: "apple" | "google" | null;
  storePremiumExpiresAt?: Date | null;
  firstPaidAt?: Date | null;
  proTrialUsedAt?: Date | null;
  subscribed?: boolean;
  subscriptionStatus?: string | null;
  currentPeriodEnd?: Date | null;
  compedProUntil?: Date | null;
  stripeSubscriptionId?: string | null;
  reverseTrial?: {
    startedAt?: Date | null;
    endsAt?: Date | null;
    endedAt?: Date | null;
    voidedAt?: Date | null;
    days?: string[] | null;
  } | null;
};

export type TrialRow = {
  id: string;
  name: string;
  email: string;
  startedAt: string;
  platform: "apple" | "google" | "web";
  /** Which of the three trials this is - and so whether money can follow. */
  kind: "reverse" | "stripe" | "store";
  status: "trial" | "paying" | "stopped";
  /** End of the trial while it runs, else null. */
  endsAt: string | null;
};

export async function GET() {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  const since = new Date(Date.now() - 60 * DAY);
  const now = new Date();
  const users = await User.find({
    $or: [
      { storeTrialStartedAt: { $gte: since } },
      { proTrialUsedAt: { $gte: since } },
      { "reverseTrial.startedAt": { $gte: since } },
    ],
  })
    .select(
      "name email storeTrialStartedAt storeTrial storePremium storePremiumPlatform storePremiumExpiresAt " +
        "firstPaidAt proTrialUsedAt subscribed subscriptionStatus currentPeriodEnd compedProUntil " +
        "stripeSubscriptionId reverseTrial",
    )
    .lean<Row[]>();

  const rows: TrialRow[] = [];
  for (const u of users) {
    const base = { id: String(u._id), name: u.name ?? "", email: u.email ?? "" };
    if (u.storeTrialStartedAt && u.storeTrialStartedAt >= since) {
      // The end date counts too: the flags only move on a RevenueCat webhook,
      // and a missed one left trials "running" weeks after they ended (Marcel,
      // Play trial 8-15 Nov, still listed on 1 Dec).
      const storeEnd = u.storePremiumExpiresAt ? new Date(u.storePremiumExpiresAt) : null;
      const inTrial = !!(u.storePremium && u.storeTrial) && (!storeEnd || storeEnd.getTime() > now.getTime());
      const paying = !inTrial && !!u.storePremium && !!u.firstPaidAt && u.firstPaidAt >= u.storeTrialStartedAt;
      rows.push({
        ...base,
        kind: "store",
        startedAt: u.storeTrialStartedAt.toISOString(),
        platform: u.storePremiumPlatform === "google" ? "google" : "apple",
        status: inTrial ? "trial" : paying ? "paying" : "stopped",
        endsAt: inTrial && u.storePremiumExpiresAt ? new Date(u.storePremiumExpiresAt).toISOString() : null,
      });
    }
    if (u.proTrialUsedAt && u.proTrialUsedAt >= since) {
      const inTrial =
        u.subscriptionStatus === "trialing" && (!u.currentPeriodEnd || new Date(u.currentPeriodEnd).getTime() > now.getTime());
      rows.push({
        ...base,
        kind: "stripe",
        startedAt: u.proTrialUsedAt.toISOString(),
        platform: "web",
        status: inTrial ? "trial" : u.subscribed ? "paying" : "stopped",
        endsAt: inTrial && u.currentPeriodEnd ? new Date(u.currentPeriodEnd).toISOString() : null,
      });
    }
    const reverse = u.reverseTrial;
    const reverseStart = reverse?.startedAt ? new Date(reverse.startedAt) : null;
    // A voided trial is one that should never have started (the account turned
    // out to have Pro of its own), so it is not a trial anyone had.
    if (reverseStart && reverseStart >= since && !reverse?.voidedAt) {
      const ends = reverse?.endsAt ? new Date(reverse.endsAt) : (u.compedProUntil ? new Date(u.compedProUntil) : null);
      // Only "running" while the account really has Pro from it right now. The
      // reverse trial is switched off, so a trial that never reached its third
      // day has no end date and used to read "running" forever (39 of them on
      // 1 Dec 2026, most already free).
      const comp = u.compedProUntil ? new Date(u.compedProUntil) : null;
      const inTrial =
        !reverse?.endedAt && !!ends && ends.getTime() > now.getTime() && !!u.subscribed && !!comp && comp.getTime() > now.getTime();
      // Paid after the free days: a Stripe subscription or a store purchase
      // that began once the trial had started.
      const paying = !inTrial && !!u.firstPaidAt && u.firstPaidAt >= reverseStart;
      rows.push({
        ...base,
        kind: "reverse",
        startedAt: reverseStart.toISOString(),
        platform: "web",
        status: inTrial ? "trial" : paying ? "paying" : "stopped",
        endsAt: inTrial && ends ? ends.toISOString() : null,
      });
    }
  }
  rows.sort((a, b) => b.startedAt.localeCompare(a.startedAt));

  // Trials are switched off (lib/promo.ts, lib/reverseTrialRules.ts), so only
  // the ones still running are listed: the list empties itself as they end.
  const running = rows.filter((r) => r.status === "trial");

  // What takes the card's place: Pro through a friend's invite link.
  const invited = await User.find({
    subscribed: true,
    compedProUntil: { $gt: now },
    $or: [
      { compSource: "referral" },
      // Weeks granted before the label existed: no source and at most a week
      // (plus a stacked week) to go - an admin month runs far longer.
      { compSource: { $exists: false }, compedProUntil: { $gt: now, $lte: new Date(now.getTime() + 15 * DAY) } },
    ],
  })
    .select("name email compedProUntil proGiftedAt referredBy")
    .sort({ compedProUntil: 1 })
    .limit(200)
    .lean<{ _id: unknown; name?: string; email?: string; compedProUntil?: Date | null; proGiftedAt?: Date | null; referredBy?: unknown }[]>();

  // Whose code each of them entered, so the card can say "uitgenodigd door X".
  // One extra query for the whole list; an account that only RECEIVED friends
  // (the inviter) has no referredBy and simply shows no name.
  const inviterIds = Array.from(new Set(invited.map((u) => (u.referredBy ? String(u.referredBy) : "")).filter(Boolean)));
  const inviterRows = inviterIds.length
    ? await User.find({ _id: { $in: inviterIds } }).select("name email").lean<{ _id: unknown; name?: string; email?: string }[]>()
    : [];
  const inviterName = new Map(inviterRows.map((u) => [String(u._id), (u.name ?? "").trim() || u.email || ""]));

  const invites = invited.map((u) => ({
    id: String(u._id),
    name: u.name ?? "",
    email: u.email ?? "",
    // The start of the LATEST week: every new week overwrites `proGiftedAt`,
    // so this is not when the account first had Pro.
    since: u.proGiftedAt ? new Date(u.proGiftedAt).toISOString() : null,
    endsAt: u.compedProUntil ? new Date(u.compedProUntil).toISOString() : null,
    invitedBy: u.referredBy ? inviterName.get(String(u.referredBy)) || null : null,
  }));

  return NextResponse.json({
    rows: running,
    invites,
    counts: {
      running: running.length,
      invites: invites.length,
    },
  });
}

import User from "../models/User";

/**
 * Standing account rules, applied by the nightly cron and the "Synchroniseren"
 * button on /beheer (Alex, Dec 2026). The lists live in Vercel env vars, not
 * in this public repo, because they are friends' and family's email addresses.
 *
 *  - OWNER_EMAILS: Alex's own accounts. Admin, and Pro forever.
 *  - FOREVER_PRO_EMAILS: friends, family and the App Store review account.
 *    Pro forever, labelled "forever" so /beheer never warns about them.
 *  - Older invite-link weeks, granted before `compSource` existed, get their
 *    "referral" label back so they show on the "Pro via uitnodiging" card.
 *
 * Never touches an account that pays through a store or an entitled Stripe
 * subscription: a grant must not stack on (or later cut) something billed.
 */

const ENTITLED_STRIPE = ["active", "trialing", "past_due", "paused"];

function emailList(raw: string | undefined): string[] {
  return (raw ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export type AccountRulesResult = {
  owners: number;
  forever: number;
  referralsLabelled: number;
  /** Open reverse trials closed now that the trial is switched off. */
  reverseTrialsClosed: number;
  /** Listed addresses with no account behind them, so a typo is visible. */
  notFound: string[];
};

export async function applyAccountRules(now: Date = new Date()): Promise<AccountRulesResult> {
  const owners = emailList(process.env.OWNER_EMAILS);
  const forever = Array.from(new Set([...owners, ...emailList(process.env.FOREVER_PRO_EMAILS)]));
  const result: AccountRulesResult = { owners: 0, forever: 0, referralsLabelled: 0, reverseTrialsClosed: 0, notFound: [] };

  if (owners.length > 0) {
    const r = await User.updateMany({ email: { $in: owners }, isAdmin: { $ne: true } }, { $set: { isAdmin: true } });
    result.owners = r.modifiedCount ?? 0;
  }

  if (forever.length > 0) {
    const found = await User.find({ email: { $in: forever } }).select("email").lean<{ email?: string }[]>();
    const have = new Set(found.map((u) => (u.email ?? "").toLowerCase()));
    result.notFound = forever.filter((e) => !have.has(e));

    const r = await User.updateMany(
      {
        email: { $in: forever },
        storePremium: { $ne: true },
        subscriptionStatus: { $nin: ENTITLED_STRIPE },
        $or: [{ subscribed: { $ne: true } }, { compSource: { $ne: "forever" } }, { compedProUntil: { $ne: null } }],
      },
      { $set: { subscribed: true, compedProUntil: null, compSource: "forever", proGiftedAt: now } },
    );
    result.forever = r.modifiedCount ?? 0;
  }

  // Invite weeks from before the label existed: a running comp with no source
  // on an account that claimed a code, or whose code someone claimed.
  const unlabelled = await User.find({
    subscribed: true,
    compedProUntil: { $gt: now },
    compSource: { $exists: false },
    storePremium: { $ne: true },
  })
    .select("_id referralClaimedAt")
    .lean<{ _id: unknown; referralClaimedAt?: Date | null }[]>();
  if (unlabelled.length > 0) {
    const inviters = new Set(
      (
        await User.find({ referredBy: { $in: unlabelled.map((u) => u._id) } })
          .select("referredBy")
          .lean<{ referredBy?: unknown }[]>()
      ).map((u) => String(u.referredBy)),
    );
    const ids = unlabelled.filter((u) => u.referralClaimedAt || inviters.has(String(u._id))).map((u) => u._id);
    if (ids.length > 0) {
      const r = await User.updateMany({ _id: { $in: ids } }, { $set: { compSource: "referral" } });
      result.referralsLabelled = r.modifiedCount ?? 0;
    }
  }

  // The reverse trial is switched off (lib/reverseTrialRules.ts), so a trial
  // that never reached its third active day can no longer end by itself, and
  // `trialSummary` kept reporting it to the clients as "active". Void every one
  // that no longer gives Pro: no trial UI, no recap, off the /beheer list.
  const closed = await User.updateMany(
    {
      "reverseTrial.startedAt": { $exists: true },
      "reverseTrial.endedAt": { $exists: false },
      "reverseTrial.voidedAt": { $exists: false },
      $or: [{ compedProUntil: null }, { compedProUntil: { $lte: now } }, { compSource: { $in: ["forever", "referral", "admin_month"] } }],
    },
    { $set: { "reverseTrial.voidedAt": now } },
  );
  result.reverseTrialsClosed = closed.modifiedCount ?? 0;

  // A payment problem on a subscription Stripe has since cancelled is over.
  await User.updateMany(
    { billingIssueSince: { $ne: null }, subscriptionStatus: { $in: ["canceled", "incomplete_expired"] } },
    { $set: { billingIssueSince: null } },
  );

  return result;
}

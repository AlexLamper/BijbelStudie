import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/adminGuard";
import connectMongoDB from "../../../../lib/mongodb";
import { reconcileStorePremium } from "../../../../lib/revenuecatSync";
import { applyAccountRules } from "../../../../lib/accountRules";
import { expireCompedPro } from "../../../../lib/compedPro";
import User from "../../../../models/User";
import { reconcileUserFromStripe } from "../../../../lib/subscriptionSync";

/**
 * POST /api/admin/store-sync - re-read RevenueCat for every account the
 * database holds as App Store / Play Store Pro and write back what is true.
 * The "Synchroniseren" button on /beheer. Runs only when Alex presses it
 * (Dec 2026: no automatic nightly store/account pass).
 */
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function POST() {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;
  if (!process.env.REVENUECAT_REST_API_KEY) {
    return NextResponse.json({ error: "REVENUECAT_REST_API_KEY ontbreekt" }, { status: 500 });
  }
  await connectMongoDB();
  const result = await reconcileStorePremium({ all: true });
  const rules = await applyAccountRules();
  // Gifts past their end date on accounts that have not been back since.
  const gifts = await expireCompedPro();

  // Stripe customers with no status written back ("Betaald, geen Pro"): ask
  // Stripe once, which either repairs a missed webhook or marks the checkout
  // as abandoned (lib/subscriptionSync.ts).
  const open = await User.find({
    stripeCustomerId: { $exists: true, $ne: null },
    subscribed: { $ne: true },
    subscriptionStatus: null,
    checkoutAbandonedAt: { $exists: false },
  })
    .select("_id")
    .limit(25)
    .lean<{ _id: unknown }[]>();
  let stripeChecked = 0;
  for (const u of open) {
    await reconcileUserFromStripe(String(u._id)).catch(() => null);
    stripeChecked += 1;
  }

  return NextResponse.json({ ok: true, ...result, rules, gifts, stripeChecked });
}

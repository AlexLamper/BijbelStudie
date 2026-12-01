import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/adminGuard";
import connectMongoDB from "../../../../lib/mongodb";
import { reconcileStorePremium } from "../../../../lib/revenuecatSync";
import { applyAccountRules } from "../../../../lib/accountRules";

/**
 * POST /api/admin/store-sync - re-read RevenueCat for every account the
 * database holds as App Store / Play Store Pro and write back what is true.
 * The "Synchroniseer met RevenueCat" button on /beheer. The nightly cron on
 * /api/internal/reconcile-subscriptions does the same for ended periods.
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
  return NextResponse.json({ ok: true, ...result, rules });
}

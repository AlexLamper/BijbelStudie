import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/adminGuard";
import { clampLimit, paymentLog } from "../../../../lib/adminPayments";

/**
 * The payment log for /beheer/betalingen. The list itself lives in
 * lib/adminPayments so the app's bearer-authenticated
 * /api/v1/admin/payments shows exactly the same rows; this route is the
 * website's cookie-authenticated door to them.
 */
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  const limit = clampLimit(new URL(request.url).searchParams.get("limit"));
  return NextResponse.json(await paymentLog(limit));
}

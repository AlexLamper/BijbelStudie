import { type NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../../lib/authOptions';
import { getLivePrices } from '../../../lib/livePricing';
import { PRICE_ARM_COOKIE, PRICE_ARM_COOKIE_MAX_AGE, PRICE_TEST_ID, priceArmCookieValue } from '../../../lib/priceTest';
import { resolvePriceArm } from '../../../lib/priceTestServer';

export const dynamic = 'force-dynamic';

/**
 * GET /api/pricing - what Stripe charges this reader for each plan right now,
 * for every price on /abonnement and in the Pro offer (lib/pricing.ts
 * `annualDeal`).
 *
 * Per reader since the price test (lib/priceTest.ts): the answer carries the
 * reader's arm, decided here - from the account, or the guest cookie this
 * response sets - and the prices of that arm. Hence `private`: a shared cache
 * would hand one reader's price to the next.
 */
export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  const resolved = await resolvePriceArm({
    email: session?.user?.email ?? null,
    cookie: req.cookies.get(PRICE_ARM_COOKIE)?.value ?? null,
  });
  const prices = await getLivePrices(resolved.arm);

  const response = NextResponse.json(
    { ...prices, arm: resolved.arm, priceTest: resolved.running ? PRICE_TEST_ID : null },
    { headers: { 'Cache-Control': 'private, no-store' } },
  );
  if (resolved.cookie) {
    response.cookies.set(PRICE_ARM_COOKIE, priceArmCookieValue(resolved.cookie), {
      path: '/',
      maxAge: PRICE_ARM_COOKIE_MAX_AGE,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
    });
  }
  return response;
}

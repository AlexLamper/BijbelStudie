import { resolveUser } from '../../../../lib/apiAuth';
import { corsPreflight, jsonV1 } from '../../../../lib/apiV1';
import { PRICE_ARMS, PRICE_TEST_ID } from '../../../../lib/priceTest';
import { resolvePriceArm } from '../../../../lib/priceTestServer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function OPTIONS() {
  return corsPreflight();
}

/**
 * GET /api/v1/price-test?subject=<install id> - which RevenueCat offering the
 * app shows (the price test, lib/priceTest.ts).
 *
 * Signed in: the account's arm, assigned and stored on the first call - the
 * same arm the website uses. A guest: the arm their install id hashes to; the
 * first signed-in call with the same install id stores exactly that arm, so
 * signing up never changes the price a reader was just shown.
 *
 * `offering: null` = the current offering. `running: false` = the test is not
 * splitting readers in the app (PRICE_TEST_APP off, or a winner set).
 */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const subject = (url.searchParams.get('subject') || '').trim().slice(0, 80) || null;

  let userId: string | null = null;
  try {
    userId = (await resolveUser(req))?.id ?? null;
  } catch {
    // An expired token is a guest here: the price must still load.
  }

  const resolved = await resolvePriceArm({ userId, subject, surface: 'app' });
  return jsonV1(
    {
      test: PRICE_TEST_ID,
      running: resolved.running,
      arm: resolved.arm,
      offering: PRICE_ARMS[resolved.arm].rcOffering,
    },
    { headers: { 'Cache-Control': 'private, no-store' } },
  );
}

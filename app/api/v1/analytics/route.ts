import { requireUser } from '../../../../lib/apiAuth';
import { corsPreflight, handleV1Error, jsonV1 } from '../../../../lib/apiV1';
import connectMongoDB from '../../../../lib/mongodb';
import AnalyticsEvent from '../../../../models/AnalyticsEvent';
import { isEventName, sanitizeProps } from '../../../../lib/analyticsSchema';
import { isPriceTestEvent, priceTestProps } from '../../../../lib/priceTest';
import { resolvePriceArm } from '../../../../lib/priceTestServer';
import { hitLimit } from '../../../../lib/sharedLimit';
import { LIMITS } from '../../../../lib/limits';

/**
 * Funnel events from the mobile app.
 *
 * The web sink at /api/analytics authenticates with a NextAuth session cookie,
 * which the Flutter client does not have - it carries a bearer JWT. Rather than
 * loosening the web route's auth, the mobile surface gets its own endpoint on
 * the /api/v1 contract it already speaks.
 *
 * The security model is the shared one: event names and every property value
 * come from the fixed allowlist in lib/analyticsSchema.ts, so no client-chosen
 * text is ever persisted. Unlike the web route this one requires a valid user,
 * so there is no anonymous write path and no need for IP rate limiting.
 */

export const dynamic = 'force-dynamic';

const MAX_EVENTS_PER_REQUEST = 20;

export async function OPTIONS() {
  return corsPreflight();
}

export async function POST(req: Request) {
  try {
    const auth = await requireUser(req);

    const body = await req.json().catch(() => null);
    const incoming = Array.isArray(body) ? body : [body];

    if (incoming.length === 0 || incoming[0] === null) {
      return jsonV1({ accepted: 0 });
    }
    if (incoming.length > MAX_EVENTS_PER_REQUEST) {
      return jsonV1({ error: 'TOO_MANY_EVENTS' }, { status: 400 });
    }

    await connectMongoDB();
    if (!(await hitLimit(LIMITS.analyticsGlobalDay, 'all', incoming.length)).allowed) {
      return jsonV1({ accepted: 0 });
    }

    const now = new Date();
    const docs = [];

    // The price test in the app (lib/priceTest.ts): the account's arm, only
    // while the test runs in the app. An arm the app sent itself is replaced,
    // so a client can never file a purchase under another arm.
    let testStamp: Record<string, string> = {};
    if (incoming.some((item) => typeof item === 'object' && item !== null && isPriceTestEvent(String((item as Record<string, unknown>).name)))) {
      const resolved = await resolvePriceArm({ userId: auth.id, surface: 'app', assign: false });
      if (resolved.running && resolved.assigned) testStamp = priceTestProps(resolved.arm);
    }

    for (const item of incoming) {
      if (typeof item !== 'object' || item === null) continue;
      const { name, props } = item as Record<string, unknown>;
      if (!isEventName(name)) continue;

      docs.push({
        name,
        // Identity comes from the verified token, never from the payload.
        userId: auth.id,
        anonId: null,
        props: sanitizeProps(
          name,
          isPriceTestEvent(name) && typeof props === 'object' && props !== null && !Array.isArray(props)
            ? { ...(props as Record<string, unknown>), arm: undefined, price_test: undefined, ...testStamp }
            : isPriceTestEvent(name)
              ? testStamp
              : props,
        ),
        occurredAt: now,
      });
    }

    if (docs.length > 0) {
      await AnalyticsEvent.insertMany(docs, { ordered: false });
    }

    return jsonV1({ accepted: docs.length });
  } catch (error) {
    return handleV1Error(error);
  }
}

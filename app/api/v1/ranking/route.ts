import { tr } from "../../../../lib/i18n";
import { requireUser } from '../../../../lib/apiAuth';
import { corsPreflight, errorV1, handleV1Error, jsonV1 } from '../../../../lib/apiV1';
import { checkRateLimit } from '../../../../lib/mobileRateLimit';
import { readRanking, setParticipation } from '../../../../lib/ranking';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** It names the caller, so no proxy or browser may keep it. */
const PRIVATE = { headers: { 'Cache-Control': 'private, no-store' } };

export async function OPTIONS() {
  return corsPreflight();
}

function tooMany(key: string, limit: number) {
  return checkRateLimit(key, limit, 60).allowed
    ? null
    : errorV1('RATE_LIMITED', 429, tr("app.api.v1.ranking.route.even-rustig-aan-probeer-het-zo"));
}

/** GET /api/v1/ranking?period=month|all - the top of the list and the caller's own place. */
export async function GET(req: Request) {
  try {
    const auth = await requireUser(req);
    const refused = tooMany(`ranking:get:${auth.id}`, 60);
    if (refused) return refused;
    const period = new URL(req.url).searchParams.get('period') ?? 'month';
    if (period !== 'month' && period !== 'all') {
      return errorV1('INVALID_PERIOD', 400, tr("app.api.v1.ranking.route.kies-month-of-all"));
    }
    return jsonV1(await readRanking(auth.id, period), PRIVATE);
  } catch (error) {
    return handleV1Error(error);
  }
}

/** PATCH { participate } - take part in the list, or be in it for nobody. */
export async function PATCH(req: Request) {
  try {
    const auth = await requireUser(req);
    const refused = tooMany(`ranking:set:${auth.id}`, 20);
    if (refused) return refused;
    const body = (await req.json().catch(() => null)) as { participate?: unknown } | null;
    if (typeof body?.participate !== 'boolean') {
      return errorV1('INVALID_PARTICIPATE', 400, tr("app.api.v1.ranking.route.participate-is-true-of-false"));
    }
    await setParticipation(auth.id, body.participate);
    return jsonV1({ participating: body.participate }, PRIVATE);
  } catch (error) {
    return handleV1Error(error);
  }
}

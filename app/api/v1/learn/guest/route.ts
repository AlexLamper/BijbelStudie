import { errorV1, jsonV1 } from '../../../../../lib/apiV1';
import { guestAnswer, guestReview, guestRound, guestState } from '../../../../../lib/learn/guest';
import { learnErrorResponse } from '../../../../../lib/learn/http';
import { clientIp, consume } from '../../../../../lib/rateLimit';

export const dynamic = 'force-dynamic';

const RULE = { scope: 'learn-guest', limit: 300, windowMs: 10 * 60 * 1000 };

/** POST { action } - the path for a visitor without an account. Stores nothing. */
export async function POST(req: Request) {
  if (consume(RULE, clientIp(req)).limited) {
    return errorV1('RATE_LIMITED', 429, 'Even rustig aan. Probeer het zo weer.');
  }
  try {
    const body = (await req.json().catch(() => ({}))) ?? {};
    if (body.action === 'state') return jsonV1(guestState(body));
    if (body.action === 'round') return jsonV1(body.kind === 'review' ? guestReview(body.items) : await guestRound(body));
    if (body.action === 'answer') return jsonV1(guestAnswer(body.token, body.exerciseId, body.answer));
    return errorV1('INVALID_FIELDS', 400, 'Onbekende actie');
  } catch (error) {
    return learnErrorResponse(error);
  }
}

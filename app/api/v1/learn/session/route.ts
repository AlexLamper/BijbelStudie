import { tr } from "../../../../../lib/i18n";
import { requireUser } from '../../../../../lib/apiAuth';
import { corsPreflight, errorV1, jsonV1 } from '../../../../../lib/apiV1';
import { learnErrorResponse } from '../../../../../lib/learn/http';
import { startSession } from '../../../../../lib/learn/sessions';

export const dynamic = 'force-dynamic';

export async function OPTIONS() {
  return corsPreflight();
}

/** POST { kind: 'lesson'|'practice'|'test'|'review', studyId?, ref? } - a new round. */
export async function POST(req: Request) {
  try {
    const auth = await requireUser(req);
    const body = (await req.json().catch(() => ({}))) ?? {};
    if (!['lesson', 'practice', 'test', 'review'].includes(body.kind)) {
      return errorV1('INVALID_FIELDS', 400, tr("app.api.v1.learn.session.route.onbekende-ronde"));
    }
    return jsonV1(
      await startSession(auth.id, auth.isPro, { kind: body.kind, studyId: body.studyId, ref: body.ref }),
    );
  } catch (error) {
    return learnErrorResponse(error);
  }
}

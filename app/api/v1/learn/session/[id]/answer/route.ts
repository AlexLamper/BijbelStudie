import { tr } from "../../../../../../../lib/i18n";
import { requireUser } from '../../../../../../../lib/apiAuth';
import { corsPreflight, errorV1, jsonV1 } from '../../../../../../../lib/apiV1';
import { learnErrorResponse } from '../../../../../../../lib/learn/http';
import { answerExercise } from '../../../../../../../lib/learn/sessions';

export const dynamic = 'force-dynamic';

export async function OPTIONS() {
  return corsPreflight();
}

/** POST { exerciseId, answer } - graded at once. */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const auth = await requireUser(req);
    const { id } = await params;
    const body = (await req.json().catch(() => ({}))) ?? {};
    if (typeof body.exerciseId !== 'string' || body.answer === undefined) {
      return errorV1('MISSING_FIELDS', 400, tr("app.api.v1.learn.session.id.answer.route.exerciseid-en-answer-zijn-verplicht"));
    }
    return jsonV1(await answerExercise(auth.id, auth.isPro, id, body.exerciseId, body.answer));
  } catch (error) {
    return learnErrorResponse(error);
  }
}

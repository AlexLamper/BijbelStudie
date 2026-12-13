import { requireUser } from '../../../../../../../lib/apiAuth';
import { corsPreflight, jsonV1 } from '../../../../../../../lib/apiV1';
import { learnErrorResponse } from '../../../../../../../lib/learn/http';
import { finishSession } from '../../../../../../../lib/learn/sessions';

export const dynamic = 'force-dynamic';

export async function OPTIONS() {
  return corsPreflight();
}

/** POST - score, XP and streak of a completed round. Safe to repeat. */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const auth = await requireUser(req);
    const { id } = await params;
    return jsonV1(await finishSession(auth.id, auth.isPro, id));
  } catch (error) {
    return learnErrorResponse(error);
  }
}

import { requireUser } from '../../../../../lib/apiAuth';
import { corsPreflight, jsonV1 } from '../../../../../lib/apiV1';
import { learnErrorResponse } from '../../../../../lib/learn/http';
import { claimChest } from '../../../../../lib/learn/sessions';

export const dynamic = 'force-dynamic';

export async function OPTIONS() {
  return corsPreflight();
}

/** POST { studyId, part } - the reward after a full part, once. */
export async function POST(req: Request) {
  try {
    const auth = await requireUser(req);
    const body = (await req.json().catch(() => ({}))) ?? {};
    return jsonV1(await claimChest(auth.id, auth.isPro, String(body.studyId ?? ''), Number(body.part)));
  } catch (error) {
    return learnErrorResponse(error);
  }
}

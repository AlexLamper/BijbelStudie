import { tr } from "../../../../lib/i18n";
import { requireUser } from '../../../../lib/apiAuth';
import { corsPreflight, errorV1, handleV1Error, jsonV1 } from '../../../../lib/apiV1';
import { chooseStudy, readLearnState } from '../../../../lib/learn/state';

export const dynamic = 'force-dynamic';

export async function OPTIONS() {
  return corsPreflight();
}

/**
 * GET /api/v1/learn?level=&studyId= - "Mijn pad": the chosen study's path, the
 * counters above it, the review card and the three suggested studies. `level`
 * is the onboarding answer, which lives on the device until it is sent here.
 */
export async function GET(req: Request) {
  try {
    const auth = await requireUser(req);
    const params = new URL(req.url).searchParams;
    return jsonV1(
      await readLearnState(auth.id, auth.isPro, {
        studyId: params.get('studyId'),
        level: params.get('level'),
      }),
    );
  } catch (error) {
    return handleV1Error(error);
  }
}

/** POST { studyId } - follow this study. */
export async function POST(req: Request) {
  try {
    const auth = await requireUser(req);
    const body = (await req.json().catch(() => ({}))) ?? {};
    const studyId = typeof body.studyId === 'string' ? body.studyId : '';
    if (!(await chooseStudy(auth.id, studyId))) return errorV1('NOT_FOUND', 404, tr("app.api.v1.learn.route.onbekende-studie"));
    return jsonV1(await readLearnState(auth.id, auth.isPro, { studyId }));
  } catch (error) {
    return handleV1Error(error);
  }
}

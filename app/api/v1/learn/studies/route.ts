import { corsPreflight, jsonV1 } from '../../../../../lib/apiV1';
import { allStudyCards } from '../../../../../lib/learn/studies';

export async function OPTIONS() {
  return corsPreflight();
}

/** GET /api/v1/learn/studies - every study card, for "Laat alle studies zien". */
export async function GET() {
  return jsonV1({ studies: allStudyCards() });
}

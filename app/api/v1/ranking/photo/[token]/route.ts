import { corsPreflight, errorV1 } from '../../../../../../lib/apiV1';
import { openId } from '../../../../../../lib/ranking';
import { GET as avatar } from '../../../avatars/[userId]/route';

export const runtime = 'nodejs';

export async function OPTIONS() {
  return corsPreflight();
}

/**
 * GET /api/v1/ranking/photo/:token - the same photo as /api/v1/avatars/:userId,
 * for a list that must not give the account id away. As public and as cacheable.
 */
export async function GET(req: Request, { params }: { params: Promise<{ token: string }> }) {
  const userId = openId((await params).token);
  if (!userId) return errorV1('NOT_FOUND', 404);
  return avatar(req, { params: Promise.resolve({ userId }) });
}

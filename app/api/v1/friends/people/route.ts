import { tr } from "../../../../../lib/i18n";
import { requireUser } from '../../../../../lib/apiAuth';
import { corsPreflight, errorV1, jsonV1 } from '../../../../../lib/apiV1';
import { searchPeople } from '../../../../../lib/friends/service';
import { checkRateLimit } from '../../../../../lib/mobileRateLimit';
import { PRIVATE, handleFriendsError } from '../_shared';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function OPTIONS() {
  return corsPreflight();
}

/**
 * GET /api/v1/friends/people?q=&limit=&cursor=
 *
 * Find people by name, or browse. Without `q`: friends of friends first, then
 * other findable users, so the list is never empty. Never includes the caller,
 * blocks in either direction, or anyone who switched findability off.
 *
 * Throttled per account, because a name search is the one friends route that
 * lets a caller enumerate accounts: 60 calls a minute (typing with a debounce
 * fits easily; a scraper does not). In-process like the other friends limits
 * (lib/mobileRateLimit), so the true ceiling is instances x 60.
 */
export async function GET(req: Request) {
  try {
    const auth = await requireUser(req);
    const limit = checkRateLimit(`friends:people:${auth.id}`, 60, 60);
    if (!limit.allowed) {
      return errorV1('RATE_LIMITED', 429, tr("app.api.v1.friends.people.route.even-rustig-aan-probeer-het-zo"));
    }
    const params = new URL(req.url).searchParams;
    return jsonV1(
      await searchPeople(auth.id, {
        q: params.get('q'),
        limit: params.get('limit'),
        cursor: params.get('cursor'),
      }),
      PRIVATE,
    );
  } catch (error) {
    return handleFriendsError(error);
  }
}

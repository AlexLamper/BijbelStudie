import { tr } from "../../../../../lib/i18n";
import type { NextRequest } from 'next/server';
import connectMongoDB from '../../../../../lib/mongodb';
import User from '../../../../../models/User';
import { corsPreflight, errorV1, handleV1Error, jsonV1 } from '../../../../../lib/apiV1';
import { rotateRefreshToken } from '../../../../../lib/mobileTokens';
import { signAccessToken } from '../../../../../lib/mobileJwt';
import { serialiseUser } from '../../../../../lib/mobileAuthFlow';
import { claimsStorePro, toAuthUser, touched } from '../../../../../lib/apiAuth';
import { appPlatformFor, recordPlatformSeen } from '../../../../../lib/clientPlatform';

export const runtime = 'nodejs';

export async function OPTIONS() {
  return corsPreflight();
}

export async function POST(req: NextRequest) {
  try {
    const { refreshToken } = await req.json();
    if (!refreshToken || typeof refreshToken !== 'string') {
      return errorV1('MISSING_FIELDS', 400, tr("app.api.v1.auth.refresh.route.refreshtoken-is-verplicht"));
    }

    await connectMongoDB();
    const result = await rotateRefreshToken(refreshToken);

    if (!result.ok) {
      // A replay means the whole family has just been revoked. The client must
      // treat this as "signed out everywhere" and send the user to login -
      // retrying with a stored token will only fail again.
      if (result.reason === 'replayed') {
        return errorV1(
          'REFRESH_TOKEN_REPLAYED',
          401,
          tr("app.api.v1.auth.refresh.route.sessie-ingetrokken-uit-veiligheidsoverwegingen-l"),
        );
      }
      return errorV1('INVALID_REFRESH_TOKEN', 401, tr("app.api.v1.auth.refresh.route.sessie-verlopen-log-opnieuw-in"));
    }

    const doc = await User.findById(result.userId);
    if (!doc) return errorV1('INVALID_REFRESH_TOKEN', 401);

    // A refresh is the app being opened or kept in use, so it counts as "seen"
    // on the platform the login was made from.
    // A token from before the platform was stored says 'unknown': fall back to
    // the app's header or the account's own app history.
    await recordPlatformSeen(
      result.userId,
      result.platform === 'unknown' ? appPlatformFor(req, doc) : result.platform,
    );

    // Also the first request of a day for most app sessions: count the trial day here.
    const user = toAuthUser(await touched(doc, () => User.findById(result.userId), null, claimsStorePro(req)));
    const { accessToken, expiresIn } = await signAccessToken({
      userId: user.id,
      email: user.email,
      isPro: user.isPro,
    });

    return jsonV1({
      accessToken,
      refreshToken: result.refreshToken,
      expiresIn,
      user: serialiseUser(user),
    });
  } catch (error) {
    return handleV1Error(error);
  }
}

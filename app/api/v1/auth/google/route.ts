import { tr } from "../../../../../lib/i18n";
import type { NextRequest } from 'next/server';
import connectMongoDB from '../../../../../lib/mongodb';
import { corsPreflight, errorV1, handleV1Error, jsonV1 } from '../../../../../lib/apiV1';
import { checkRateLimit, clientIp } from '../../../../../lib/mobileRateLimit';
import { issueSession } from '../../../../../lib/mobileAuthFlow';
import { normalisePlatform } from '../../../../../lib/mobileTokens';
import { verifyGoogleIdToken } from '../../../../../lib/oauthVerify';
import User from '../../../../../models/User';
import { provisionOAuthUser } from '../../../../../lib/oauthUsers';

export const runtime = 'nodejs';

export async function OPTIONS() {
  return corsPreflight();
}

export async function POST(req: NextRequest) {
  try {
    const limit = checkRateLimit(`google:${clientIp(req)}`, 20, 15 * 60);
    if (!limit.allowed) {
      return errorV1('RATE_LIMITED', 429, tr("app.api.v1.auth.google.route.probeer-het-over-s-opnieuw", { retryAfterSeconds: limit.retryAfterSeconds }));
    }

    const { idToken, platform, deviceName } = await req.json();
    if (!idToken || typeof idToken !== 'string') {
      return errorV1('MISSING_FIELDS', 400, tr("app.api.v1.auth.google.route.idtoken-is-verplicht"));
    }

    const identity = await verifyGoogleIdToken(idToken);
    if (!identity) {
      return errorV1('INVALID_TOKEN', 401, tr("app.api.v1.auth.google.route.google-token-is-ongeldig"));
    }
    if (!identity.email) {
      return errorV1('NO_EMAIL', 422, tr("app.api.v1.auth.google.route.google-gaf-geen-e-mailadres-terug"));
    }

    await connectMongoDB();

    // Find, link (case-insensitively, so a website account registered as
    // `Bob@x.com` is recognised as the same person signing in as `bob@x.com`)
    // or create - atomically, so a racing first login cannot 500. Linking by
    // verified email is safe because Google asserts the address.
    const user = await provisionOAuthUser({
      provider: 'google',
      providerId: identity.sub,
      email: identity.email,
      name: identity.name || identity.email.split('@')[0],
      signupPlatform: normalisePlatform(platform),
    });

    // The Google picture lives in `providerImage`. It only becomes `image` when
    // the user has no photo of their own: `image` empty, or still equal to the
    // previous Google picture. An uploaded avatar (UserAvatar) makes `image` a
    // /api/v1/avatars URL, which matches neither, so it is never overwritten.
    // Targeted, best-effort update: a failure here must not block the login.
    if (identity.picture && user.providerImage !== identity.picture) {
      try {
        await User.updateOne({ _id: user._id }, { $set: { providerImage: identity.picture } });
        if (!user.image || user.image === user.providerImage) {
          await User.updateOne({ _id: user._id }, { $set: { image: identity.picture } });
          user.image = identity.picture;
        }
        user.providerImage = identity.picture;
      } catch (error) {
        console.error('google providerImage update failed', error);
      }
    }

    return jsonV1(await issueSession(user, { platform, deviceName }));
  } catch (error) {
    return handleV1Error(error);
  }
}

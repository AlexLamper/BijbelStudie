import { signAccessToken } from './mobileJwt';
import { issueRefreshToken, normalisePlatform, type Platform } from './mobileTokens';
import { toAuthUser, touched, type AuthUser } from './apiAuth';
import User from '../models/User';
import { recordPlatformSeen } from './clientPlatform';

/**
 * Shared "you are logged in now" step for every /api/v1/auth/* route, so the
 * six of them cannot drift in what they return.
 */

export type SessionPayload = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  user: ReturnType<typeof serialiseUser>;
};

/**
 * `proExpiresAt` should always be a Date (schema-typed), but a legacy row - or
 * one written by a script that bypassed mongoose - can still hold a raw
 * string. A truthy-but-unparseable value is the dangerous case: it survives a
 * `user.proExpiresAt ? …` check and then throws `RangeError: Invalid time
 * value` out of `toISOString()`, which `handleV1Error` turns into a 500. That
 * is one bad field 500-ing *every* login for that account while registration,
 * which never has the field set, keeps working.
 */
function isoOrNull(value: Date | string | null | undefined): string | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

export function serialiseUser(user: AuthUser) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    image: user.image,
    isPro: user.isPro,
    proSource: user.proSource,
    proExpiresAt: isoOrNull(user.proExpiresAt),
    isAdmin: user.isAdmin,
    // Additive, so installed builds keep parsing: the reverse trial
    // (lib/reverseTrialRules.ts `trialSummary`, null on older accounts) and the
    // limits this account has right now, which the app mirrors in its UI. The
    // routes enforce the same object.
    trial: user.trial,
    limits: user.limits,
    // Additive too: a gift to unpack, null almost always.
    proGift: user.proGift,
  };
}

type UserDocLike = Parameters<typeof toAuthUser>[0];

export async function issueSession(
  doc: UserDocLike,
  options?: { platform?: unknown; deviceName?: unknown },
): Promise<SessionPayload> {
  // A brand-new account starts its reverse trial here, so the very first
  // response already says Pro (lib/reverseTrial.ts).
  const user = toAuthUser(await touched(doc, () => User.findById(doc._id)));
  const { accessToken, expiresIn } = await signAccessToken({
    userId: user.id,
    email: user.email,
    isPro: user.isPro,
  });
  const platform = normalisePlatform(options?.platform) as Platform;
  const { refreshToken } = await issueRefreshToken({
    userId: user.id,
    platform,
    deviceName: typeof options?.deviceName === 'string' ? options.deviceName.slice(0, 120) : undefined,
  });
  await recordPlatformSeen(user.id, platform);

  return { accessToken, refreshToken, expiresIn, user: serialiseUser(user) };
}

export function isValidEmail(value: unknown): value is string {
  return typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

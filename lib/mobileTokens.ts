import { createHash, randomBytes, randomUUID } from 'crypto';
import RefreshToken from '../models/RefreshToken';

/**
 * Refresh-token issue / rotate / revoke, with replay detection.
 *
 * The whole point of a refresh token over a long-lived access token is that a
 * stolen one can be *detected*. That only works if rotation is mandatory and a
 * second presentation of an already-rotated token is treated as theft, not as
 * a retry. See `rotateRefreshToken` below.
 */

/**
 * How long a refresh token lives without being used. Every refresh rotates it
 * into a new one with a fresh 400 days, so this is a sliding window: an app
 * that is opened at least once a year never asks its reader to sign in again.
 * It was 90 days.
 */
export const REFRESH_TOKEN_TTL_DAYS = 400;

/**
 * How long after a rotation the token it replaced may still be presented once
 * more, provided its successor was never used.
 *
 * Without it, every ordinary mishap looked like theft and revoked the whole
 * family - the reader was signed out:
 *  - the refresh response was lost (timeout, tunnel, app killed mid-request):
 *    the server had rotated, the phone still held the old token;
 *  - two refreshes left the phone at once (two isolates, a widget, a resume
 *    racing a 401) with the same token: the second one lost.
 * Both present a token that was rotated but whose successor has never been
 * used. That is answered by retiring the unused successor and issuing a new
 * one. A successor that HAS been used means two parties hold the chain, and
 * that is still treated as a replay: the family is revoked.
 */
export const ROTATION_GRACE_MS = 7 * 24 * 60 * 60 * 1000;

export type Platform = 'ios' | 'android' | 'web' | 'unknown';

export function hashRefreshToken(raw: string): string {
  return createHash('sha256').update(raw).digest('hex');
}

export function normalisePlatform(value: unknown): Platform {
  return value === 'ios' || value === 'android' || value === 'web' ? value : 'unknown';
}

function expiryDate(): Date {
  return new Date(Date.now() + REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000);
}

export async function issueRefreshToken(params: {
  userId: string;
  family?: string;
  platform?: Platform;
  deviceName?: string;
}): Promise<{ refreshToken: string; family: string; tokenHash: string }> {
  // 256 bits of entropy, opaque. Never a JWT: an opaque token cannot be
  // "read" by the client and cannot outlive its database row.
  const refreshToken = randomBytes(32).toString('base64url');
  const tokenHash = hashRefreshToken(refreshToken);
  const family = params.family ?? randomUUID();

  await RefreshToken.create({
    userId: params.userId,
    tokenHash,
    family,
    platform: params.platform ?? 'unknown',
    deviceName: params.deviceName,
    expiresAt: expiryDate(),
  });

  return { refreshToken, family, tokenHash };
}

export type RotateFailure = 'unknown' | 'expired' | 'replayed';

// `reason?: undefined` on the success arm keeps the property readable without a
// cast: this repo compiles with `strict: false`, where discriminated-union
// narrowing on a boolean literal is not reliable enough to lean on.
export type RotateResult =
  | { ok: true; userId: string; refreshToken: string; family: string; platform: Platform; reason?: undefined }
  | { ok: false; reason: RotateFailure };

/**
 * Exchanges a refresh token for a fresh one.
 *
 * The claim on the presented token is one atomic update, so two requests
 * racing with the same token cannot both rotate it; the loser goes through the
 * grace path (`rotateWithinGrace`) instead of tripping replay detection.
 *
 * A token that was revoked by logout, by a password change or by a replay
 * (no successor, or a successor that has been used) revokes the entire family
 * and the caller must log in again: either the client replayed an old token
 * (a bug) or someone else is holding a copy (theft).
 */
export async function rotateRefreshToken(rawToken: string): Promise<RotateResult> {
  const tokenHash = hashRefreshToken(rawToken);
  const now = new Date();

  const current = await RefreshToken.findOne({ tokenHash });
  if (!current) return { ok: false, reason: 'unknown' };

  if (!current.revokedAt) {
    if (current.expiresAt.getTime() <= now.getTime()) return { ok: false, reason: 'expired' };

    // The successor is written first and the claim names it, so the claim and
    // the link to the successor are one atomic step: a failure in between can
    // never leave a revoked token without a successor, which the next attempt
    // would read as a replay.
    const issued = await issueRefreshToken({
      userId: current.userId.toString(),
      family: current.family,
      platform: normalisePlatform(current.platform),
      deviceName: current.deviceName,
    });
    const claimed = await RefreshToken.findOneAndUpdate(
      { _id: current._id, revokedAt: null },
      { $set: { revokedAt: now, lastUsedAt: now, replacedByHash: issued.tokenHash } },
      { new: true },
    );
    if (claimed) {
      return {
        ok: true,
        userId: current.userId.toString(),
        refreshToken: issued.refreshToken,
        family: issued.family,
        platform: normalisePlatform(current.platform),
      };
    }
    // Another request rotated it a moment ago: drop ours and answer this one
    // as the retry it is (grace path below).
    await RefreshToken.deleteOne({ tokenHash: issued.tokenHash });
  }

  const existing = await RefreshToken.findOne({ tokenHash });
  if (!existing) return { ok: false, reason: 'unknown' };

  const graced = await rotateWithinGrace(existing, now);
  if (graced) return graced;

  await revokeFamily(existing.family);
  return { ok: false, reason: 'replayed' };
}

type TokenRow = {
  _id: unknown;
  userId: { toString(): string };
  family: string;
  platform?: string;
  deviceName?: string;
  revokedAt?: Date | null;
  replacedByHash?: string | null;
};

/**
 * The second presentation of a rotated token, answered as a retry when that is
 * what it is - see `ROTATION_GRACE_MS`. Null when it is not, and the caller
 * treats it as a replay.
 */
async function rotateWithinGrace(existing: TokenRow, now: Date): Promise<RotateResult | null> {
  // Revoked by logout, a password change or a replay: never a retry.
  if (!existing.replacedByHash || !existing.revokedAt) return null;
  if (now.getTime() - new Date(existing.revokedAt).getTime() > ROTATION_GRACE_MS) return null;

  // Issue the replacement first, then retire the successor in one atomic
  // step that also links it to the replacement - only if nobody has used it
  // yet. Two retries racing here cannot both win with the same successor.
  const issued = await issueRefreshToken({
    userId: existing.userId.toString(),
    family: existing.family,
    platform: normalisePlatform(existing.platform),
    deviceName: existing.deviceName,
  });
  const successor = await RefreshToken.findOneAndUpdate(
    {
      tokenHash: existing.replacedByHash,
      revokedAt: null,
      lastUsedAt: null,
      expiresAt: { $gt: now },
    },
    { $set: { revokedAt: now, replacedByHash: issued.tokenHash } },
    { new: true },
  );
  if (!successor) {
    await RefreshToken.deleteOne({ tokenHash: issued.tokenHash });
    // Used, revoked or gone. One exception: a successor that was itself just
    // retired by this same grace path (two retries racing) - follow the chain
    // one step, so the loser of that race is not signed out either. A used
    // token always carries `lastUsedAt`; one retired here never does.
    const retired = await RefreshToken.findOne({ tokenHash: existing.replacedByHash });
    if (retired?.replacedByHash && retired.revokedAt && !retired.lastUsedAt) {
      return rotateWithinGrace(retired as TokenRow, now);
    }
    return null;
  }

  await RefreshToken.updateOne(
    { _id: existing._id },
    { $set: { replacedByHash: issued.tokenHash, lastUsedAt: now } },
  );
  return {
    ok: true,
    userId: existing.userId.toString(),
    refreshToken: issued.refreshToken,
    family: issued.family,
    platform: normalisePlatform(existing.platform),
  };
}

export async function revokeRefreshToken(rawToken: string): Promise<void> {
  await RefreshToken.updateOne(
    { tokenHash: hashRefreshToken(rawToken), revokedAt: null },
    { $set: { revokedAt: new Date() } },
  );
}

export async function revokeFamily(family: string): Promise<void> {
  await RefreshToken.updateMany({ family, revokedAt: null }, { $set: { revokedAt: new Date() } });
}

/**
 * Signs every app session of an account out: after a password change or
 * reset. The refresh tokens are what keep an app signed in, so revoking them
 * ends each session at its next refresh (the access token in hand runs out on
 * its own within the hour).
 */
export async function revokeAllForUser(userId: string): Promise<void> {
  await RefreshToken.updateMany({ userId, revokedAt: null }, { $set: { revokedAt: new Date() } });
}

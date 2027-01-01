import { tr } from "./i18n";
import { getServerSession } from 'next-auth';
import { expireOwnCompIfDue } from './compedPro';
import { appPlatformFor, recordPlatformSeen } from './clientPlatform';
import { authOptions } from './authOptions';
import connectMongoDB from './mongodb';
import User from '../models/User';
import { isAdminEmail } from './adminEmails';
import { findUserByEmail } from './userLookup';
import { verifyAccessToken } from './mobileJwt';
import { resolveIsPro, resolveProSource, resolveProExpiresAt, type ProSource } from './mobilePremium';
import type { Limits } from './entitlements';
import { pendingProGift, type ProGift, type ProGiftNotice } from './proGift';
import {
  accountLimits,
  isCompOnly,
  isNothing,
  trialState,
  trialSummary,
  type ReverseTrialFields,
  type TrialAccountFields,
  type TrialSummary,
} from './reverseTrialRules';
import { touchReverseTrial } from './reverseTrial';

/**
 * One caller-resolution helper for both clients.
 *
 * The website sends a NextAuth session cookie; the mobile apps send
 * `Authorization: Bearer <access jwt>`. Handlers that call `resolveUser` work
 * for either, which is what lets `/api/v1/*` reuse the same business logic
 * without the website's routes changing at all.
 */

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  isAdmin: boolean;
  isPro: boolean;
  proSource: ProSource;
  proExpiresAt: Date | null;
  /** The reverse trial as the clients see it; null on an account without one. */
  trial: TrialSummary | null;
  /** Pro given from /beheer that the reader has not opened yet (lib/proGift.ts). */
  proGift: ProGift | null;
  /** What this account may do right now - Pro, free, or free with a personal limit. */
  limits: Limits;
  /** The stored trial, for `recordTrialUsage` - lets it skip the query outside a trial. */
  reverseTrial: ReverseTrialFields | null;
};

export class UnauthorizedError extends Error {
  readonly status = 401;
  constructor(message = tr("lib.apiAuth.unauthorized")) {
    super(message);
    this.name = 'UnauthorizedError';
  }
}

type UserDoc = {
  _id: { toString(): string };
  name?: string;
  email?: string;
  image?: string;
  isAdmin?: boolean;
  subscribed?: boolean;
  storePremium?: boolean;
  storePremiumPlatform?: 'apple' | 'google' | null;
  storePremiumExpiresAt?: Date | null;
  compedProUntil?: Date | null;
  createdAt?: Date | null;
  stripeSubscriptionId?: string | null;
  subscriptionStatus?: string | null;
  reverseTrial?: ReverseTrialFields | null;
  proGiftNotice?: ProGiftNotice | null;
};

/** A hydrated mongoose document reads its nested paths through getters; plain data is safer to pass around. */
function plainTrial(doc: UserDoc): ReverseTrialFields | null {
  const source = doc as UserDoc & { toObject?: () => UserDoc };
  const plain = typeof source.toObject === 'function' ? source.toObject() : doc;
  const trial = plain.reverseTrial;
  return trial && trial.startedAt ? { ...trial, days: trial.days ? [...trial.days] : trial.days } : null;
}

export function toAuthUser(doc: UserDoc, now: Date = new Date()): AuthUser {
  const email = doc.email ?? '';
  const adminByEmail = isAdminEmail(email);
  const isPro = resolveIsPro(doc, adminByEmail);
  const trial = plainTrial(doc);
  let proSource = resolveProSource(doc, adminByEmail);
  // A comp that exists because of the reverse trial is not a web purchase:
  // labelled `trial`, the app may offer to buy, and must not say "via web".
  if (proSource === 'stripe' && isCompOnly(doc) && trialState(trial, now) === 'active') proSource = 'trial';
  return {
    id: doc._id.toString(),
    name: doc.name ?? '',
    email,
    image: doc.image ?? null,
    isAdmin: Boolean(doc.isAdmin) || adminByEmail,
    isPro,
    proSource,
    proExpiresAt: resolveProExpiresAt(doc),
    trial: trialSummary(trial, isPro, now),
    proGift: pendingProGift(doc, now),
    limits: accountLimits(trial, isPro, now),
    reverseTrial: trial,
  };
}

/**
 * Counts today as an active trial day (and starts or closes the trial) before
 * the caller's entitlement is read, so the first request after midnight
 * already sees the right answer. Returns the document to use: the same one,
 * or a fresh read when something was written - once per active day at most.
 */
export async function touched<T extends UserDoc>(
  doc: T,
  reload: () => Promise<T | null>,
  platform: 'web' | null = null,
  storeProClaimed = false,
): Promise<T> {
  // Every field the rules read (lib/reverseTrialRules.ts TrialAccountFields),
  // as plain data: a hydrated document answers through getters.
  const source = doc as T & { toObject?: () => Record<string, unknown> };
  const plain = (typeof source.toObject === 'function' ? source.toObject() : doc) as TrialAccountFields & {
    _id: unknown;
  };
  const plan = await touchReverseTrial(
    { ...plain, _id: doc._id, reverseTrial: plainTrial(doc), storeProClaimed },
    { platform },
  );
  if (isNothing(plan)) return doc;
  return (await reload()) ?? doc;
}

/**
 * `X-Bs-Store-Pro: 1`: the app's store SDK reports an active subscription or
 * store trial. Read only to withhold or void the reverse trial for a reader
 * whose store purchase has not reached us yet (lib/reverseTrialRules.ts
 * `storeProClaimed`); it never grants anything.
 */
export const STORE_PRO_HEADER = 'x-bs-store-pro';

export function claimsStorePro(req: Request): boolean {
  return req.headers.get(STORE_PRO_HEADER) === '1';
}

function bearerToken(req: Request): string | null {
  const header = req.headers.get('authorization') ?? '';
  if (!header.toLowerCase().startsWith('bearer ')) return null;
  const token = header.slice(7).trim();
  return token.length > 0 ? token : null;
}

/**
 * Returns the caller, or null. Never logs the token.
 */
export async function resolveUser(req: Request): Promise<AuthUser | null> {
  const token = bearerToken(req);

  if (token) {
    const claims = await verifyAccessToken(token);
    if (!claims) return null;
    await connectMongoDB();
    let doc = await User.findById(claims.sub);
    if (!doc) return null;
    // An ended gift stops here, on read (no daily job for it).
    if (await expireOwnCompIfDue(doc)) doc = (await User.findById(claims.sub)) ?? doc;
    // Every app request counts as "seen" (throttled to one write an hour per
    // platform). Before Dec 2026 only a token refresh did, and a refresh with
    // an "unknown" platform did nothing - why "Laatst actief" lagged for app
    // readers.
    await recordPlatformSeen(doc._id, appPlatformFor(req, doc));
    return toAuthUser(await touched(doc, () => User.findById(claims.sub), null, claimsStorePro(req)));
  }

  // Fall back to the website's cookie session so a handler can be shared.
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return null;
  await connectMongoDB();
  // The session callback (lib/authOptions.ts) has already touched the trial
  // for this website visit.
  // Case-insensitive, like the session callback: a Google sign-in may differ in
  // casing from the stored address.
  let doc = await findUserByEmail(session.user.email);
  if (doc && (await expireOwnCompIfDue(doc))) doc = (await User.findById(doc._id)) ?? doc;
  return doc ? toAuthUser(doc) : null;
}

export async function requireUser(req: Request): Promise<AuthUser> {
  const user = await resolveUser(req);
  if (!user) throw new UnauthorizedError();
  return user;
}

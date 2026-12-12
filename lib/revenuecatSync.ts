import mongoose from 'mongoose';
import User from '../models/User';
import type { PremiumUserFields } from './mobilePremium';
import { proRingGrant } from './progressTree/proRing';

/**
 * RevenueCat -> MongoDB entitlement sync.
 *
 * The contract that makes this work at all: RevenueCat's `app_user_id` IS the
 * Mongo `User._id`. The app calls `Purchases.logIn(user.id)` right after login
 * for exactly that reason. If the two ever drift, every purchase validates at
 * Apple, succeeds in the app, and silently fails to unlock anything on the
 * server.
 */

export const PRO_ENTITLEMENT_ID = process.env.REVENUECAT_PRO_ENTITLEMENT_ID ?? 'pro';

// Shape of GET /v1/subscribers/{id}. `entitlements` is a flat map keyed by
// entitlement identifier and includes EXPIRED entitlements too - there is no
// `active` sub-object (that is the SDK's CustomerInfo, not the REST API).
// Activeness has to be derived from the dates, and the store lives on the
// matching subscription, not on the entitlement.
type SubscriberEntitlement = {
  expires_date?: string | null;
  grace_period_expires_date?: string | null;
  product_identifier?: string | null;
};

type SubscriberResponse = {
  subscriber?: {
    entitlements?: Record<string, SubscriberEntitlement | undefined>;
    subscriptions?: Record<
      string,
      | { store?: string | null; period_type?: string | null; unsubscribe_detected_at?: string | null }
      | undefined
    >;
    non_subscriptions?: Record<string, Array<{ store?: string | null }> | undefined>;
  };
};

export type StorePremiumPatch = {
  storePremium: boolean;
  storePremiumPlatform: 'apple' | 'google' | null;
  storePremiumExpiresAt: Date | null;
  /**
   * The entitlement is a free trial (RevenueCat `period_type` "trial").
   * Optional so older callers and tests that predate trials keep compiling;
   * absent means "not a trial".
   */
  storeTrial?: boolean;
  /** Auto-renewal is off. Absent when the source cannot say. */
  storeCancelled?: boolean;
  /** monthly / annual, read from the product id. Null when it is neither. */
  storePremiumInterval?: 'weekly' | 'monthly' | 'annual' | null;
};

const NO_STORE_PREMIUM: StorePremiumPatch = {
  storePremium: false,
  storePremiumPlatform: null,
  storePremiumExpiresAt: null,
  storeTrial: false,
  storePremiumInterval: null,
};

/**
 * The plan a store product id stands for. Google reports
 * `subscriptionId:basePlanId`, Apple the bare id; both carry the app's own
 * `bijbelstudie_pro_monthly` / `bijbelstudie_pro_yearly` naming.
 */
export function intervalFromProductId(productId: string | null | undefined): 'weekly' | 'monthly' | 'annual' | null {
  if (!productId) return null;
  const id = productId.toLowerCase();
  if (id.includes('year') || id.includes('annual')) return 'annual';
  if (id.includes('month')) return 'monthly';
  if (id.includes('week')) return 'weekly';
  return null;
}

function parseDate(value: string | null | undefined): Date | null {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

/**
 * Latest moment the entitlement grants access, or null for a lifetime grant.
 * A billing grace period extends access past `expires_date`.
 */
function accessUntil(ent: SubscriberEntitlement): Date | null {
  if (!ent.expires_date) return null;
  const expires = parseDate(ent.expires_date);
  const grace = parseDate(ent.grace_period_expires_date);
  if (grace && (!expires || grace > expires)) return grace;
  return expires;
}

/** Pure parse of a v1 subscriber response, exported for tests. */
export function storePremiumFromSubscriber(
  data: SubscriberResponse,
  now: Date = new Date(),
): StorePremiumPatch {
  const subscriber = data.subscriber;
  const ent = subscriber?.entitlements?.[PRO_ENTITLEMENT_ID];
  if (!ent) return { ...NO_STORE_PREMIUM };

  const until = accessUntil(ent);
  // An unparseable expires_date counts as expired, never as lifetime.
  const unparseable = Boolean(ent.expires_date) && !until;
  const active = !unparseable && (until === null || until > now);
  if (!active) return { ...NO_STORE_PREMIUM };

  const productId = ent.product_identifier ?? '';
  const subscription = subscriber?.subscriptions?.[productId];
  const store = subscription?.store ?? subscriber?.non_subscriptions?.[productId]?.at(-1)?.store;

  return {
    storePremium: true,
    storePremiumPlatform: storeToPlatform(store),
    storePremiumExpiresAt: until,
    storeTrial: (subscription?.period_type ?? '').toLowerCase() === 'trial',
    storePremiumInterval: intervalFromProductId(productId),
    // Set once the reader turns off auto-renewal; access runs on until expiry.
    storeCancelled: Boolean(subscription?.unsubscribe_detected_at),
  };
}

function storeToPlatform(store: string | null | undefined): 'apple' | 'google' | null {
  if (!store) return null;
  const s = store.toLowerCase();
  if (s.includes('app_store') || s.includes('mac_app_store')) return 'apple';
  if (s.includes('play_store')) return 'google';
  return null;
}

/** Authoritative read: RevenueCat's live subscriber object. */
export async function fetchStorePremiumFromRevenueCat(
  appUserId: string,
): Promise<StorePremiumPatch> {
  const apiKey = process.env.REVENUECAT_REST_API_KEY;
  if (!apiKey) throw new Error('REVENUECAT_REST_API_KEY is not set');

  const res = await fetch(
    `https://api.revenuecat.com/v1/subscribers/${encodeURIComponent(appUserId)}`,
    { headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' } },
  );
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`RevenueCat API ${res.status}: ${text.slice(0, 500)}`);
  }

  return storePremiumFromSubscriber((await res.json()) as SubscriberResponse);
}

export type RevenueCatWebhookEvent = {
  id?: string;
  type?: string;
  app_user_id?: string;
  entitlement_ids?: string[] | null;
  expiration_at_ms?: number | null;
  store?: string | null;
  /** "TRIAL", "INTRO", "NORMAL", "PROMOTIONAL" on purchase/renewal events. */
  period_type?: string | null;
  product_id?: string | null;
};

/**
 * Fallback for when no REST key is configured (local dev). Conservative:
 * grants only on an unambiguous purchase signal, revokes on EXPIRATION, and
 * returns null ("no opinion") for everything else rather than guessing.
 */
export function inferStorePremiumFromEvent(
  event: RevenueCatWebhookEvent,
): StorePremiumPatch | null {
  const type = event.type;
  const hasPro = (event.entitlement_ids ?? []).includes(PRO_ENTITLEMENT_ID);

  if (type === 'TEST') return null;
  if (type === 'EXPIRATION') {
    return { ...NO_STORE_PREMIUM };
  }

  const grantTypes = new Set([
    'INITIAL_PURCHASE',
    'RENEWAL',
    'NON_RENEWING_PURCHASE',
    'UNCANCELLATION',
    'PRODUCT_CHANGE',
    'TEMPORARY_ENTITLEMENT_GRANT',
  ]);

  if (type && grantTypes.has(type) && hasPro) {
    const ms = event.expiration_at_ms;
    return {
      storePremium: true,
      storePremiumPlatform: storeToPlatform(event.store) ?? 'apple',
      storePremiumExpiresAt: typeof ms === 'number' && ms > 0 ? new Date(ms) : null,
      storeTrial: (event.period_type ?? '').toUpperCase() === 'TRIAL',
      storePremiumInterval: intervalFromProductId(event.product_id),
    };
  }

  return null;
}

export async function applyStorePremium(
  appUserId: string,
  patch: StorePremiumPatch,
): Promise<void> {
  if (!mongoose.Types.ObjectId.isValid(appUserId)) {
    // Not a Mongo _id: the app is logging into RevenueCat with the wrong id.
    throw new Error(`Invalid app_user_id (expected a Mongo ObjectId): ${appUserId}`);
  }

  const _id = new mongoose.Types.ObjectId(appUserId);

  // Read before write: the write below runs on every purchase, restore and
  // launch-time reconciliation, and only the false -> true transition to Pro
  // equips the gold ring (lib/progressTree/proRing.ts). Explicit paths and
  // `.lean()`, for the same reason as lib/subscriptionSync: an unrelated
  // corrupt field must never be able to block an entitlement write.
  const before = await User.findById(_id)
    .select('subscribed storePremium isAdmin storeTrialStartedAt firstPaidAt')
    .lean<PremiumUserFields & { storeTrialStartedAt?: Date | null; firstPaidAt?: Date | null }>();
  if (!before) {
    throw new Error(`User not found for app_user_id: ${appUserId}`);
  }

  await User.updateOne(
    { _id },
    {
      $set: {
        storePremium: patch.storePremium,
        storePremiumPlatform: patch.storePremiumPlatform,
        storePremiumExpiresAt: patch.storePremiumExpiresAt,
        storeTrial: patch.storePremium && patch.storeTrial === true,
        ...(patch.storeCancelled !== undefined ? { storeCancelled: patch.storeCancelled } : {}),
        ...(patch.storePremiumInterval !== undefined && patch.storePremium
          ? { storePremiumInterval: patch.storePremiumInterval }
          : {}),
        ...funnelDates(before, patch),
        ...proRingGrant(before, { ...before, storePremium: patch.storePremium }),
      },
    },
  );
  // NOTE: `subscribed` (Stripe) is deliberately left alone. Effective Pro is
  // the OR of the two - see lib/mobilePremium.ts.
}

/**
 * The write-once funnel dates a patch implies: the first trial and the first
 * paid period. Exported for tests. Never overwrites an existing date, so a
 * renewal, restore or reconciliation cannot move a cohort's conversion day.
 */
export function funnelDates(
  before: { storeTrialStartedAt?: Date | null; firstPaidAt?: Date | null },
  patch: StorePremiumPatch,
  now: Date = new Date(),
): { storeTrialStartedAt?: Date; firstPaidAt?: Date } {
  const out: { storeTrialStartedAt?: Date; firstPaidAt?: Date } = {};
  if (!patch.storePremium) return out;
  if (patch.storeTrial === true) {
    if (!before.storeTrialStartedAt) out.storeTrialStartedAt = now;
  } else if (!before.firstPaidAt) {
    out.firstPaidAt = now;
  }
  return out;
}

export async function syncStorePremiumForAppUser(
  appUserId: string,
  webhookEvent?: RevenueCatWebhookEvent,
): Promise<void> {
  if (process.env.REVENUECAT_REST_API_KEY) {
    await applyStorePremium(appUserId, await fetchStorePremiumFromRevenueCat(appUserId));
    return;
  }
  if (webhookEvent) {
    const inferred = inferStorePremiumFromEvent(webhookEvent);
    if (inferred) await applyStorePremium(appUserId, inferred);
  }
}

export type StoreReconcileResult = {
  scanned: number;
  /** Accounts whose stored store state no longer matched RevenueCat. */
  repaired: number;
  failed: number;
  changes: { userId: string; email: string; before: string; after: string }[];
  errors: { userId: string; error: string }[];
};

function describeStore(state: { storePremium?: boolean | null; storeTrial?: boolean | null; storePremiumExpiresAt?: Date | null }): string {
  if (!state.storePremium) return 'geen store-Pro';
  const end = state.storePremiumExpiresAt ? new Date(state.storePremiumExpiresAt).toISOString().slice(0, 10) : 'zonder einddatum';
  return `${state.storeTrial ? 'proef' : 'betaald'} tot ${end}`;
}

/**
 * Store-side twin of the Stripe reconcile, run from the /beheer button (Alex, Dec 2026: Marcel's
 * Play trial ended on 15 Nov and the account was still Pro on 1 Dec, because a
 * missed RevenueCat webhook was the only thing that could ever clear it).
 *
 * Re-reads RevenueCat for every account the database still holds as store-Pro
 * whose period has passed, or that is still marked as a trial - a trial whose
 * conversion webhook went missing would otherwise read "running" forever.
 * `all` re-reads every store-Pro account, for the manual button on /beheer.
 */
export async function reconcileStorePremium(
  opts: { all?: boolean; now?: Date; max?: number } = {},
): Promise<StoreReconcileResult> {
  const now = opts.now ?? new Date();
  const max = opts.max ?? 500;
  const filter = opts.all
    ? { storePremium: true }
    : {
        storePremium: true,
        $or: [{ storePremiumExpiresAt: { $lt: now } }, { storeTrial: true }],
      };

  const users = await User.find(filter)
    .select('_id email storePremium storeTrial storePremiumExpiresAt')
    .limit(max)
    .lean<{ _id: unknown; email?: string; storePremium?: boolean; storeTrial?: boolean; storePremiumExpiresAt?: Date | null }[]>();

  const result: StoreReconcileResult = { scanned: 0, repaired: 0, failed: 0, changes: [], errors: [] };
  for (const u of users) {
    const userId = String(u._id);
    result.scanned += 1;
    try {
      const patch = await fetchStorePremiumFromRevenueCat(userId);
      const before = describeStore(u);
      const after = describeStore({ ...patch, storeTrial: patch.storePremium && patch.storeTrial === true });
      const sameEnd =
        (u.storePremiumExpiresAt ? new Date(u.storePremiumExpiresAt).getTime() : null) ===
        (patch.storePremiumExpiresAt ? patch.storePremiumExpiresAt.getTime() : null);
      if (before === after && sameEnd) continue;
      await applyStorePremium(userId, patch);
      result.repaired += 1;
      if (result.changes.length < 50) result.changes.push({ userId, email: u.email ?? '', before, after });
    } catch (error) {
      result.failed += 1;
      if (result.errors.length < 25) {
        result.errors.push({ userId, error: error instanceof Error ? error.message : String(error) });
      }
    }
  }
  return result;
}

/**
 * Writes one store payment into the log (models/Payment).
 *
 * Only the events that move money are recorded: a first purchase, a renewal
 * and a one-off. Cancellations, expirations and billing-issue notices change
 * access, not the ledger, and the entitlement sync above already handles them.
 *
 * Deliberately total: every failure is swallowed after being logged. A payment
 * that cannot be written down must never cost the reader their entitlement -
 * the sync is what unlocks Pro, this is bookkeeping for the admin screen, and
 * returning 500 here would have RevenueCat retry a delivery whose entitlement
 * half already succeeded.
 *
 * `price_in_purchased_currency` is preferred over `price`: the first is what
 * the store actually charged, the second is RevenueCat's conversion into the
 * project's display currency.
 */
export async function recordStorePayment(event: {
  id?: string;
  type?: string;
  app_user_id?: string;
  original_app_user_id?: string;
  product_id?: string | null;
  store?: string | null;
  period_type?: string | null;
  environment?: string | null;
  currency?: string | null;
  price?: number | null;
  price_in_purchased_currency?: number | null;
  purchased_at_ms?: number | null;
  event_timestamp_ms?: number | null;
}): Promise<void> {
  const PAID_EVENTS = new Set(['INITIAL_PURCHASE', 'RENEWAL', 'NON_RENEWING_PURCHASE']);
  if (!event.id || !PAID_EVENTS.has(String(event.type ?? ''))) return;

  try {
    const { default: Payment } = await import('../models/Payment');

    const appUserId = event.app_user_id ?? event.original_app_user_id ?? '';
    let userName = '';
    let userEmail = '';
    let userId: mongoose.Types.ObjectId | null = null;
    if (mongoose.Types.ObjectId.isValid(appUserId)) {
      userId = new mongoose.Types.ObjectId(appUserId);
      const user = await User.findById(userId)
        .select('name email')
        .lean<{ name?: string; email?: string } | null>();
      userName = user?.name ?? '';
      userEmail = user?.email ?? '';
    }

    const amount = event.price_in_purchased_currency ?? event.price ?? null;
    const paidAtMs = event.purchased_at_ms ?? event.event_timestamp_ms ?? Date.now();

    await Payment.create({
      provider: 'revenuecat',
      eventId: event.id,
      paidAt: new Date(paidAtMs),
      amountCents: typeof amount === 'number' ? Math.round(amount * 100) : null,
      currency: event.currency ?? null,
      eventType: event.type ?? '',
      store: event.store ?? '',
      productId: event.product_id ?? '',
      periodType: event.period_type ?? '',
      environment: event.environment ?? '',
      appUserId,
      userId,
      userName,
      userEmail,
    });
  } catch (error) {
    // A duplicate is the normal case on a retried delivery, not a problem.
    if ((error as { code?: number }).code === 11000) return;
    console.error('[revenuecat] payment could not be recorded', error);
  }
}

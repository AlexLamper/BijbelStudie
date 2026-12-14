/**
 * The payment log on /beheer and in the app's beheer screen: every payment
 * that came in, newest first, with the date, the amount, what it was for and
 * who paid it.
 *
 * Two sources, because the money arrives in two places and only one of them
 * can be asked after the fact:
 *
 *  - **Stripe** (the website). Read live, per call. Stripe keeps every charge
 *    it ever made, including the ones that failed, and answers for them in one
 *    request - so there is nothing to mirror into Mongo and nothing that can
 *    drift. The plan a charge paid for comes off its invoice when it has one.
 *  - **App Store / Google Play**, through RevenueCat, two ways. Its API is
 *    asked for the transactions of every account that ever touched a store
 *    (lib/revenuecatTransactions), and the webhook writes each payment down as
 *    it arrives (models/Payment). The stored rows cover a deleted account and
 *    an API that is down; the API covers every delivery that never landed. A
 *    payment both know about is listed once.
 *
 * Neither source is allowed to take the other down: a failing Stripe call
 * still leaves the store rows listed, and the other way round, with the
 * failure named in `degraded` so the page can say what is missing instead of
 * showing a short list as if it were complete.
 */

import connectMongoDB from "./mongodb";
import Payment from "../models/Payment";
import { intervalFromProductId } from "./revenuecatSync";
import User from "../models/User";
import {
  fetchStoreTransactions,
  isRevenueCatHistoryConfigured,
  RevenueCatAccessError,
  type StoreTransaction,
} from "./revenuecatTransactions";

export type PaymentSource = "stripe" | "app_store" | "play_store" | "store";

export type PaymentStatus = "paid" | "refunded" | "failed" | "pending";

export interface PaymentRow {
  /** Stable per row, so a list can key on it. */
  id: string;
  /** ISO 8601, UTC. */
  paidAt: string;
  /** Minor units of [currency], as charged. Null when the store sent none. */
  amountCents: number | null;
  currency: string;
  status: PaymentStatus;
  source: PaymentSource;
  /** Dutch, one line: what this payment was for. */
  description: string;
  /** Who paid, as far as the source knows. Either may be empty. */
  name: string;
  email: string;
  /** A test purchase (RevenueCat SANDBOX): no money changed hands. */
  sandbox: boolean;
}

export interface PaymentLog {
  payments: PaymentRow[];
  /** Dutch names of the sources that could not be read. Empty when healthy. */
  degraded: string[];
  /** ISO 8601 of the oldest store row held, or null when there is none. */
  storePaymentsSince: string | null;
}

const DEFAULT_LIMIT = 100;
const MAX_LIMIT = 250;

export function clampLimit(raw: unknown): number {
  const value = typeof raw === "string" ? Number(raw) : typeof raw === "number" ? raw : NaN;
  if (!Number.isFinite(value)) return DEFAULT_LIMIT;
  return Math.min(MAX_LIMIT, Math.max(1, Math.round(value)));
}

/** "Pro jaarlijks", "Pro maandelijks", or null when the id says neither. */
function planLabel(interval: "weekly" | "monthly" | "annual" | null): string | null {
  if (interval === "annual") return "Pro jaarlijks";
  if (interval === "monthly") return "Pro maandelijks";
  if (interval === "weekly") return "Pro wekelijks";
  return null;
}

/* -- Stripe ------------------------------------------------------------- */

type StripeLike = {
  charges: {
    list: (params: Record<string, unknown>) => Promise<{ data: StripeCharge[] }>;
  };
};

type StripeInvoiceLine = {
  description?: string | null;
  price?: { recurring?: { interval?: string | null } | null; nickname?: string | null } | null;
};

type StripeCharge = {
  id: string;
  created: number;
  amount: number;
  amount_refunded?: number | null;
  currency: string;
  paid?: boolean;
  refunded?: boolean;
  status?: string | null;
  description?: string | null;
  billing_details?: { name?: string | null; email?: string | null } | null;
  receipt_email?: string | null;
  invoice?: string | { lines?: { data?: StripeInvoiceLine[] } | null } | null;
};

/**
 * What a Stripe charge paid for, in Dutch.
 *
 * The invoice knows best: its line carries the price, and the price its
 * recurrence, so "Pro jaarlijks" can be said rather than guessed from the
 * amount - which stops being reliable the moment a reader is on an older or a
 * price-test amount (lib/priceTest). Stripe's own `description` is the
 * fallback, translated, because "Subscription update" on a Dutch page is not
 * an answer to "wat is er betaald".
 */
export function describeStripeCharge(charge: StripeCharge): string {
  const invoice = typeof charge.invoice === "object" && charge.invoice ? charge.invoice : null;
  const line = invoice?.lines?.data?.[0] ?? null;
  const interval = line?.price?.recurring?.interval;
  const plan = planLabel(interval === "year" ? "annual" : interval === "month" ? "monthly" : interval === "week" ? "weekly" : null);

  const event = (charge.description ?? "").toLowerCase();
  const occasion = event.includes("creation")
    ? "nieuw abonnement"
    : event.includes("update")
      ? "verlenging"
      : null;

  if (plan && occasion) return `${plan} · ${occasion}`;
  if (plan) return plan;
  if (line?.price?.nickname) return line.price.nickname;
  if (line?.description) return line.description;
  if (occasion) return occasion === "nieuw abonnement" ? "Nieuw abonnement" : "Verlenging";
  return charge.description?.trim() || "Betaling";
}

function stripeStatus(charge: StripeCharge): PaymentStatus {
  if (charge.status === "failed") return "failed";
  if (charge.status === "pending") return "pending";
  if (charge.refunded || (charge.amount_refunded ?? 0) >= charge.amount) return "refunded";
  return "paid";
}

export function mapStripeCharge(charge: StripeCharge): PaymentRow {
  return {
    id: charge.id,
    paidAt: new Date(charge.created * 1000).toISOString(),
    amountCents: charge.amount,
    currency: (charge.currency || "eur").toUpperCase(),
    status: stripeStatus(charge),
    source: "stripe",
    description: describeStripeCharge(charge),
    name: charge.billing_details?.name?.trim() ?? "",
    email: (charge.billing_details?.email ?? charge.receipt_email ?? "").trim(),
    sandbox: false,
  };
}

async function stripePayments(limit: number): Promise<PaymentRow[]> {
  // Imported here, not at module scope: lib/stripe throws without
  // STRIPE_SECRET_KEY, and a module-scope throw takes the whole admin page
  // down before the handler runs (the incident lib/adminStats describes).
  const { default: stripe } = (await import("./stripe")) as unknown as { default: StripeLike };
  const result = await stripe.charges.list({ limit, expand: ["data.invoice"] });
  return result.data.map(mapStripeCharge);
}

/* -- App stores --------------------------------------------------------- */

type PaymentDoc = {
  _id: { toString(): string };
  eventId?: string;
  paidAt?: Date | string;
  amountCents?: number | null;
  currency?: string | null;
  eventType?: string;
  store?: string;
  productId?: string;
  periodType?: string;
  environment?: string;
  userName?: string;
  userEmail?: string;
};

/** "App Store · Pro jaarlijks · verlenging", as far as the event says. */
export function describeStorePayment(doc: PaymentDoc): string {
  const plan = planLabel(intervalFromProductId(doc.productId)) ?? doc.productId ?? "Pro";
  const occasion =
    doc.eventType === "INITIAL_PURCHASE"
      ? "nieuw abonnement"
      : doc.eventType === "RENEWAL"
        ? "verlenging"
        : doc.eventType === "NON_RENEWING_PURCHASE"
          ? "eenmalige aankoop"
          : null;
  const trial = doc.periodType === "TRIAL" ? "proefperiode" : null;
  return [plan, trial ?? occasion].filter(Boolean).join(" · ");
}

function storeSource(store: string | undefined): PaymentSource {
  if (store === "APP_STORE" || store === "MAC_APP_STORE") return "app_store";
  if (store === "PLAY_STORE") return "play_store";
  return "store";
}

export function mapStorePayment(doc: PaymentDoc): PaymentRow {
  const paidAt = doc.paidAt ? new Date(doc.paidAt) : new Date(0);
  return {
    id: `rc_${doc.eventId || doc._id.toString()}`,
    paidAt: paidAt.toISOString(),
    amountCents: typeof doc.amountCents === "number" ? doc.amountCents : null,
    currency: (doc.currency || "eur").toUpperCase(),
    // A store webhook only ever reports a purchase that went through.
    status: doc.periodType === "TRIAL" ? "pending" : "paid",
    source: storeSource(doc.store),
    description: describeStorePayment(doc),
    name: doc.userName?.trim() ?? "",
    email: doc.userEmail?.trim() ?? "",
    sandbox: doc.environment === "SANDBOX",
  };
}

const SAME_PAYMENT_MS = 5 * 60 * 1000;

/**
 * The API's transactions that the webhook did not already write down: same
 * account, same moment. Exported for tests.
 */
export function missingFromStored(
  transactions: StoreTransaction[],
  docs: { appUserId?: string; paidAt?: Date | string }[],
): StoreTransaction[] {
  return transactions.filter(
    (tx) =>
      !docs.some(
        (doc) =>
          doc.appUserId === tx.appUserId &&
          doc.paidAt !== undefined &&
          Math.abs(new Date(doc.paidAt).getTime() - tx.purchasedAt) < SAME_PAYMENT_MS,
      ),
  );
}

export function mapStoreTransaction(
  tx: StoreTransaction,
  who: { name?: string; email?: string } | undefined,
): PaymentRow {
  const plan = planLabel(intervalFromProductId(tx.productId)) ?? (tx.productId || "Pro");
  return {
    id: `rctx_${tx.id}`,
    paidAt: new Date(tx.purchasedAt).toISOString(),
    amountCents: tx.amountCents,
    currency: tx.currency,
    status: "paid",
    source: tx.store,
    description: `${plan} · ${tx.first ? "nieuw abonnement" : "verlenging"}`,
    name: who?.name?.trim() ?? "",
    email: who?.email?.trim() ?? "",
    sandbox: tx.sandbox,
  };
}

/** Store payments RevenueCat knows of that are not in models/Payment. */
async function historyPayments(limit: number): Promise<PaymentRow[]> {
  if (!isRevenueCatHistoryConfigured()) return [];
  const connection = await connectMongoDB();
  if (!connection) throw new Error("Geen databaseverbinding");

  const users = await User.find({
    $or: [
      { storePremium: true },
      { storePremiumPlatform: { $in: ["apple", "google"] } },
      { storeTrialStartedAt: { $ne: null } },
      { firstPaidAt: { $ne: null } },
    ],
  })
    .select("_id name email")
    .limit(500)
    .lean<{ _id: { toString(): string }; name?: string; email?: string }[]>();
  const byId = new Map(users.map((user) => [user._id.toString(), user]));

  // Accounts the webhook has booked before may have dropped every flag above.
  const booked = (await Payment.distinct("appUserId")) as string[];
  const ids = [...new Set([...byId.keys(), ...booked])].filter((id) => /^[a-f0-9]{24}$/i.test(id));

  const transactions = await fetchStoreTransactions(ids);
  const docs = await Payment.find({ appUserId: { $in: ids } })
    .select("appUserId paidAt userName userEmail")
    .lean<(PaymentDoc & { appUserId?: string })[]>();

  return missingFromStored(transactions, docs)
    .map((tx) => {
      const stored = docs.find((doc) => doc.appUserId === tx.appUserId);
      return mapStoreTransaction(
        tx,
        byId.get(tx.appUserId) ?? { name: stored?.userName, email: stored?.userEmail },
      );
    })
    .sort((a, b) => b.paidAt.localeCompare(a.paidAt))
    .slice(0, limit);
}

async function storePayments(limit: number): Promise<{ rows: PaymentRow[]; since: string | null }> {
  const connection = await connectMongoDB();
  if (!connection) throw new Error("Geen databaseverbinding");

  const [docs, oldest] = await Promise.all([
    Payment.find({}).sort({ paidAt: -1 }).limit(limit).lean<PaymentDoc[]>(),
    Payment.findOne({}).sort({ paidAt: 1 }).select("paidAt").lean<{ paidAt?: Date } | null>(),
  ]);

  return {
    rows: docs.map(mapStorePayment),
    since: oldest?.paidAt ? new Date(oldest.paidAt).toISOString() : null,
  };
}

/* -- The log ------------------------------------------------------------ */

/**
 * All sources, merged and sorted newest first, cut to [limit].
 *
 * Each source is asked for the full [limit] on its own: the merge then holds
 * the newest [limit] payments overall, whichever side they came from, instead
 * of half of each.
 */
export async function paymentLog(limit = DEFAULT_LIMIT): Promise<PaymentLog> {
  const degraded: string[] = [];

  const [stripe, store, history] = await Promise.all([
    stripePayments(limit).catch((error) => {
      console.error("[adminPayments] Stripe charges could not be read", error);
      degraded.push("Stripe-betalingen");
      return [] as PaymentRow[];
    }),
    storePayments(limit).catch((error) => {
      console.error("[adminPayments] store payments could not be read", error);
      degraded.push("App Store- en Play-betalingen");
      return { rows: [] as PaymentRow[], since: null };
    }),
    historyPayments(limit).catch((error) => {
      console.error("[adminPayments] RevenueCat history could not be read", error);
      degraded.push(
        error instanceof RevenueCatAccessError
          ? "eerdere app-betalingen (de RevenueCat-sleutel mist leesrecht op klantgegevens)"
          : "eerdere app-betalingen uit RevenueCat",
      );
      return [] as PaymentRow[];
    }),
  ]);

  const payments = [...stripe, ...store.rows, ...history]
    .sort((a, b) => b.paidAt.localeCompare(a.paidAt))
    .slice(0, limit);

  return { payments, degraded, storePaymentsSince: store.since };
}

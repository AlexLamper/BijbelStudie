/**
 * Every App Store / Play transaction RevenueCat knows about, for the payment
 * log (lib/adminPayments).
 *
 * The webhook only writes down what it manages to deliver from the day the log
 * exists. When it pointed at a dead domain nothing arrived at all, and the page
 * showed Stripe only. This asks RevenueCat instead, so the history is there
 * whether or not a delivery ever landed.
 *
 * RevenueCat has no "all transactions" endpoint: it is customer -> subscriptions
 * -> transactions, so the caller names the accounts that ever had something to
 * do with a store.
 *
 * Needs REVENUECAT_PROJECT_ID and REVENUECAT_V2_API_KEY, and the key needs read
 * access to "Customer information" (subscriptions), which the metrics-only key
 * of lib/revenuecatMetrics does not have by default.
 */

const API = "https://api.revenuecat.com";
const TIMEOUT_MS = 8000;
const CACHE_TTL_MS = 5 * 60 * 1000;
/** Well under the 480 requests a minute the customer endpoints allow. */
const CONCURRENCY = 5;

export interface StoreTransaction {
  /** The store's own transaction id. */
  id: string;
  appUserId: string;
  purchasedAt: number;
  amountCents: number;
  currency: string;
  store: "app_store" | "play_store";
  productId: string;
  /** The first paid transaction of its subscription; later ones are renewals. */
  first: boolean;
  sandbox: boolean;
}

type Money = { currency?: string | null; gross?: number | null } | null | undefined;

export type RcSubscription = { id: string; store?: string | null; environment?: string | null };

export type RcTransaction = {
  id: string;
  purchased_at: number;
  product_store_identifier?: string | null;
  revenue_in_local_currency?: Money;
  revenue_in_usd?: Money;
};

type RcList<T> = { items?: T[] | null; next_page?: string | null };

export class RevenueCatAccessError extends Error {}

export function isRevenueCatHistoryConfigured(): boolean {
  return Boolean(process.env.REVENUECAT_PROJECT_ID && process.env.REVENUECAT_V2_API_KEY);
}

/** Pure, exported for tests. Trials carry no money and are not payments. */
export function toStoreTransactions(
  appUserId: string,
  subscription: RcSubscription,
  transactions: RcTransaction[],
): StoreTransaction[] {
  const store = subscription.store;
  if (store !== "app_store" && store !== "mac_app_store" && store !== "play_store") return [];

  const paid = transactions
    .map((tx) => {
      const money = tx.revenue_in_local_currency ?? tx.revenue_in_usd;
      return { tx, cents: Math.round((money?.gross ?? 0) * 100), currency: money?.currency || "EUR" };
    })
    .filter((row) => row.cents > 0)
    .sort((a, b) => a.tx.purchased_at - b.tx.purchased_at);

  return paid.map(({ tx, cents, currency }, index) => ({
    id: tx.id,
    appUserId,
    purchasedAt: tx.purchased_at,
    amountCents: cents,
    currency: currency.toUpperCase(),
    store: store === "play_store" ? "play_store" : "app_store",
    productId: tx.product_store_identifier ?? "",
    first: index === 0,
    sandbox: subscription.environment === "sandbox",
  }));
}

async function list<T>(path: string, apiKey: string): Promise<T[]> {
  const items: T[] = [];
  let next: string | null = path;
  // next_page is a path on the same host. The cap only guards against a loop.
  for (let page = 0; next && page < 20; page++) {
    const res: Response = await fetch(new URL(next, API), {
      headers: { Authorization: `Bearer ${apiKey}`, Accept: "application/json" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });
    // A customer RevenueCat has never heard of simply has no purchases.
    if (res.status === 404) return items;
    if (res.status === 401 || res.status === 403) {
      throw new RevenueCatAccessError(`RevenueCat ${res.status}: ${(await res.text()).slice(0, 300)}`);
    }
    if (!res.ok) throw new Error(`RevenueCat ${res.status}: ${(await res.text()).slice(0, 300)}`);
    const body = (await res.json()) as RcList<T>;
    items.push(...(body.items ?? []));
    next = body.next_page ?? null;
  }
  return items;
}

let cache: { at: number; key: string; data: Promise<StoreTransaction[]> } | null = null;

/** Tests only. */
export function clearRevenueCatTransactionsCache(): void {
  cache = null;
}

async function fetchAll(appUserIds: string[]): Promise<StoreTransaction[]> {
  const project = encodeURIComponent(process.env.REVENUECAT_PROJECT_ID!);
  const apiKey = process.env.REVENUECAT_V2_API_KEY!;
  const base = `/v2/projects/${project}`;
  const out: StoreTransaction[] = [];

  for (let i = 0; i < appUserIds.length; i += CONCURRENCY) {
    await Promise.all(
      appUserIds.slice(i, i + CONCURRENCY).map(async (appUserId) => {
        const subscriptions = await list<RcSubscription>(
          `${base}/customers/${encodeURIComponent(appUserId)}/subscriptions?limit=100`,
          apiKey,
        );
        for (const subscription of subscriptions) {
          if (!["app_store", "mac_app_store", "play_store"].includes(subscription.store ?? "")) continue;
          const transactions = await list<RcTransaction>(
            `${base}/subscriptions/${encodeURIComponent(subscription.id)}/transactions?limit=100`,
            apiKey,
          );
          out.push(...toStoreTransactions(appUserId, subscription, transactions));
        }
      }),
    );
  }
  return out;
}

/** All transactions of these accounts, cached for five minutes. */
export function fetchStoreTransactions(appUserIds: string[]): Promise<StoreTransaction[]> {
  const key = [...appUserIds].sort().join(",");
  if (cache && cache.key === key && Date.now() - cache.at < CACHE_TTL_MS) return cache.data;
  const data = fetchAll(appUserIds);
  cache = { at: Date.now(), key, data };
  // A failure is not worth remembering for five minutes.
  data.catch(() => {
    cache = null;
  });
  return data;
}

// Server only: talks to Stripe with the secret key.
import { CONTROL_ARM, PRICE_ARMS, stripePriceIdFor, type PriceArmId } from "./priceTest"
import type { BillingInterval } from "./pricing"
import { BRAND } from "./i18n/brand";

/**
 * The Stripe price of a plan (lib/priceTest.ts, lib/pricing.ts).
 *
 * Order: the environment variable (`STRIPE_WEEKLY_PRICE_ID`,
 * `STRIPE_ANNUAL_PRICE_ID_V2`), then the active price with the plan's lookup
 * key in Stripe, then create it: on the Pro product (found through any legacy
 * price variable), today's amount, weekly or yearly, with the lookup key. So
 * a price change needs nothing in the Stripe dashboard.
 *
 * Creating twice is harmless: a lookup key is unique, a second simultaneous
 * create is refused and the price is read back. Cached per process. Null when
 * Stripe cannot be reached; checkout then refuses rather than charge a price
 * the page did not show.
 *
 * lib/stripe is imported lazily: it throws at module scope without
 * STRIPE_SECRET_KEY (see lib/livePricing.ts).
 */

/**
 * Lookup keys of the prices sold today (weekly + yearly, 11 Dec 2026). One
 * price per plan for every arm: the price test ended, both arms charge the
 * same (lib/priceTest.ts), so the arm is not part of the key.
 */
const LOOKUP_KEYS: Record<BillingInterval, string> = {
  weekly: "bijbelstudie_pro_weekly",
  annual: "bijbelstudie_pro_annual_7999",
}

const RECURRENCE: Record<BillingInterval, "week" | "year"> = {
  weekly: "week",
  annual: "year",
}

export function armLookupKey(_arm: PriceArmId, interval: BillingInterval): string {
  return LOOKUP_KEYS[interval]
}

/** A price on the Pro product, to find the product by: any legacy one that is set. */
function legacyProPriceId(): string | undefined {
  for (const key of PRICE_ARMS[CONTROL_ARM].legacyStripeEnv) {
    if (process.env[key]) return process.env[key]
  }
  return undefined
}

/** Metadata key on a test price naming its arm. */
export const PRICE_ARM_METADATA = "bijbelstudie_price_arm"

const TIMEOUT_MS = 4000
const FAILURE_RETRY_MS = 60 * 1000

const resolved = new Map<string, string>()
const pending = new Map<string, Promise<string | null>>()
const failedAt = new Map<string, number>()

function withTimeout<T>(promise: Promise<T>): Promise<T | null> {
  return Promise.race([promise, new Promise<null>((resolve) => setTimeout(() => resolve(null), TIMEOUT_MS))])
}

async function findOrCreate(arm: PriceArmId, interval: BillingInterval): Promise<string | null> {
  const { default: stripe } = await import("./stripe")
  const lookupKey = armLookupKey(arm, interval)
  const found = await stripe.prices.list({ lookup_keys: [lookupKey], active: true, limit: 1 })
  if (found.data[0]) return found.data[0].id

  const legacyId = legacyProPriceId()
  if (!legacyId) return null
  const legacy = await stripe.prices.retrieve(legacyId)
  const product = typeof legacy.product === "string" ? legacy.product : legacy.product.id

  try {
    const created = await stripe.prices.create({
      product,
      currency: legacy.currency,
      unit_amount: PRICE_ARMS[CONTROL_ARM].cents[interval],
      recurring: { interval: RECURRENCE[interval], interval_count: 1 },
      lookup_key: lookupKey,
      nickname: `${BRAND.name} Pro ${interval === "annual" ? "Jaarlijks" : "Wekelijks"}`,
      metadata: { interval },
    })
    console.log(`[priceTest] Created Stripe price ${created.id} for ${arm}/${interval}`)
    return created.id
  } catch (error) {
    // Lost a race with another instance: the price exists now.
    const again = await stripe.prices.list({ lookup_keys: [lookupKey], active: true, limit: 1 })
    if (again.data[0]) return again.data[0].id
    throw error
  }
}

export async function resolveArmPriceId(arm: PriceArmId, interval: BillingInterval): Promise<string | null> {
  const fromEnv = stripePriceIdFor(arm, interval)
  if (fromEnv) return fromEnv
  if (!process.env.STRIPE_SECRET_KEY) return null

  // One price per plan for every arm (see LOOKUP_KEYS).
  const key = interval
  const cached = resolved.get(key)
  if (cached) return cached
  if (Date.now() - (failedAt.get(key) ?? 0) < FAILURE_RETRY_MS) return null

  let inFlight = pending.get(key)
  if (!inFlight) {
    inFlight = findOrCreate(arm, interval)
      .catch((error) => {
        console.error(`[priceTest] Could not resolve the Stripe price for ${arm}/${interval}`, error)
        return null
      })
      .then((id) => {
        if (id) resolved.set(key, id)
        else failedAt.set(key, Date.now())
        return id
      })
      .finally(() => pending.delete(key))
    pending.set(key, inFlight)
  }
  return withTimeout(inFlight)
}

/** Both plans of the arm have a Stripe price (or got one just now). Control always. */
export async function armSellableOnWeb(arm: PriceArmId): Promise<boolean> {
  if (arm === CONTROL_ARM) return true
  const [weekly, annual] = await Promise.all([resolveArmPriceId(arm, "weekly"), resolveArmPriceId(arm, "annual")])
  return Boolean(weekly && annual)
}

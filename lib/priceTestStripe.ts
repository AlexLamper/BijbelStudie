// Server only: talks to Stripe with the secret key.
import { CONTROL_ARM, PRICE_ARMS, stripePriceIdFor, type PriceArmId } from "./priceTest"
import type { BillingInterval } from "./pricing"

/**
 * The Stripe price of a price-test arm's plan (lib/priceTest.ts).
 *
 * Order: the environment variable (`STRIPE_PRICE_ID_LAGER`, ...), then the
 * price with this arm's lookup key in Stripe, then - for a test arm only -
 * create it: same product and recurrence as today's price for that plan, the
 * arm's amount, the lookup key, and `bijbelstudie_price_arm` in its metadata.
 * So switching the test on needs nothing in the Stripe dashboard.
 *
 * Creating twice is harmless: a lookup key is unique, a second simultaneous
 * create is refused and the price is read back. Cached per process. Null when
 * Stripe cannot be reached; callers then treat the arm as not sellable and
 * show the control prices.
 *
 * lib/stripe is imported lazily: it throws at module scope without
 * STRIPE_SECRET_KEY (see lib/livePricing.ts).
 */

const LOOKUP_KEYS: Record<BillingInterval, string> = {
  monthly: "bijbelstudie_pro_monthly",
  annual: "bijbelstudie_pro_annual",
}

export function armLookupKey(arm: PriceArmId, interval: BillingInterval): string {
  return `${LOOKUP_KEYS[interval]}_${arm}`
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

  const controlId = stripePriceIdFor(CONTROL_ARM, interval)
  if (!controlId) return null
  const control = await stripe.prices.retrieve(controlId)
  if (!control.recurring) return null
  const product = typeof control.product === "string" ? control.product : control.product.id

  try {
    const created = await stripe.prices.create({
      product,
      currency: control.currency,
      unit_amount: PRICE_ARMS[arm].cents[interval],
      recurring: { interval: control.recurring.interval, interval_count: control.recurring.interval_count },
      lookup_key: lookupKey,
      nickname: `Prijstest ${arm} - ${interval === "annual" ? "jaarlijks" : "maandelijks"}`,
      metadata: { [PRICE_ARM_METADATA]: arm, interval },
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
  if (arm === CONTROL_ARM || !process.env.STRIPE_SECRET_KEY) return null

  const key = `${arm}:${interval}`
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
  const [monthly, annual] = await Promise.all([resolveArmPriceId(arm, "monthly"), resolveArmPriceId(arm, "annual")])
  return Boolean(monthly && annual)
}

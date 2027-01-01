/**
 * The Pro price test: which price a reader is offered, and how that is
 * decided. Pure and client-safe. The server half (reading and storing a
 * reader's arm) is lib/priceTestServer.ts.
 *
 * Two arms. Same plans, same features, only the amount differs:
 *
 *              website (Stripe)                app (App Store / Google Play)
 *   controle   €4,99 / week   €79,99 / jaar    €4,99 / week, €79,99 / jaar, today's offering
 *   lager      (historical)                    €9,99 / maand, €79,99 / jaar, offering `prijs_lager`
 *
 * 11 Dec 2026: the plans changed to weekly + yearly on every platform, which
 * ended the test (PRICE_TEST_WINNER=controle). The `lager` arm stays defined
 * so readers and purchases already attributed to it still read back; it is
 * never handed out again while a winner is set. The monthly plan is no longer
 * sold; existing monthly subscribers keep their Stripe price (`legacyStripeEnv`
 * keeps their purchases attributed).
 *
 * BijbelStudie is the premium product of the two and its price fits; the
 * question here is only whether a noticeably lower price earns more in the
 * end. ~20% lower, not 5-10%: a difference that small would need far more
 * readers than BijbelStudie has before it could be told apart from chance.
 *
 * How a reader gets an arm:
 *  - once per test, at random (weighted), then never again: stored on the
 *    account (`User.priceTests`) and in a cookie for guests, so the same reader
 *    sees the same price on every visit, on the website and in the app;
 *  - a guest's cookie arm is adopted by the account on sign-up.
 *
 * Switches (environment):
 *  - `PRICE_TEST=on`            run the test on the website (default off: everybody `controle`)
 *  - `PRICE_TEST_APP=on`        also in the app (needs the RevenueCat offering, docs/prijstest.md)
 *  - `PRICE_TEST_WINNER=<arm>`  end the test: everybody gets that arm
 *  - `PRICE_TEST_WEIGHTS=1,1`   share of new readers per arm, in arm order
 *
 * Legal note (lib/pricing.ts): every arm shows exactly what it charges, with
 * its billing period. Nothing here is a "was" price or a reduction claim.
 */

import { tr } from "./i18n"
import { euro, type BillingInterval, type Plan } from "./pricing"

/** Changing this starts a new test: everybody is assigned again. */
export const PRICE_TEST_ID = "bs-prijs-1"

export const PRICE_ARM_IDS = ["controle", "lager"] as const
export type PriceArmId = (typeof PRICE_ARM_IDS)[number]

export const CONTROL_ARM: PriceArmId = "controle"

export interface PriceArm {
  id: PriceArmId
  label: string
  weight: number
  /** Website list prices in cents; Stripe's own amount wins once it is read. */
  cents: Record<BillingInterval, number>
  /** Environment variables holding the Stripe price id, first one set wins. */
  stripeEnv: Record<BillingInterval, string[]>
  /**
   * Variables of prices this arm sold before (the monthly plan, the
   * €89,99 / €69,99 yearly). Never sold again; only read to attribute an
   * existing subscription to its arm.
   */
  legacyStripeEnv: string[]
  /**
   * App store prices in cents, as set in App Store Connect / Play Console.
   * Only for the beheer report's estimate: the app always shows the store's
   * own price string. `monthly` is the plan older app versions still show.
   */
  appCents: Partial<Record<BillingInterval | "monthly", number>>
  /** RevenueCat offering the app shows; null = the current offering. */
  rcOffering: string | null
  /** Suffix of this arm's store product ids; empty for today's products. */
  productSuffix: string
}

export const PRICE_ARMS: Readonly<Record<PriceArmId, PriceArm>> = {
  controle: {
    id: "controle",
    label: "Controle (huidige prijs)",
    weight: 1,
    cents: { weekly: 499, annual: 7999 },
    // Unset is fine: the price is then found by its lookup key, or created
    // (lib/priceTestStripe.ts).
    stripeEnv: {
      weekly: ["STRIPE_WEEKLY_PRICE_ID"],
      annual: ["STRIPE_ANNUAL_PRICE_ID_V2"],
    },
    legacyStripeEnv: ["STRIPE_PRICE_ID", "NEXT_PUBLIC_STRIPE_PRICE_ID", "STRIPE_ANNUAL_PRICE_ID", "NEXT_PUBLIC_STRIPE_ANNUAL_PRICE_ID"],
    appCents: { weekly: 499, monthly: 1299, annual: 7999 },
    rcOffering: null,
    productSuffix: "",
  },
  lager: {
    id: "lager",
    label: "Lager (€7,99 / €69,99, beëindigd)",
    weight: 1,
    // Same as control since the test ended; see the note at the top.
    cents: { weekly: 499, annual: 7999 },
    stripeEnv: {
      weekly: ["STRIPE_WEEKLY_PRICE_ID"],
      annual: ["STRIPE_ANNUAL_PRICE_ID_V2"],
    },
    legacyStripeEnv: ["STRIPE_PRICE_ID_LAGER", "STRIPE_ANNUAL_PRICE_ID_LAGER"],
    appCents: { monthly: 999, annual: 7999 },
    rcOffering: "prijs_lager",
    productSuffix: "_lager",
  },
}

export const PRICE_ARM_COOKIE = "bs_prijs"
export const PRICE_ARM_COOKIE_MAX_AGE = 60 * 60 * 24 * 365

/** Events that carry the arm (lib/analyticsSchema.ts allows `arm` + `price_test` on these). */
export const PRICE_TEST_EVENTS = [
  "pricing_viewed",
  "plan_selected",
  "checkout_started",
  "checkout_completed",
  "checkout_abandoned",
  "purchase_cancelled",
  "purchase_failed",
  "paywall_dismissed",
  "trial_started",
] as const

const ARM_SET = new Set<string>(PRICE_ARM_IDS)
const TEST_EVENT_SET = new Set<string>(PRICE_TEST_EVENTS)

export function isPriceTestEvent(name: string): boolean {
  return TEST_EVENT_SET.has(name)
}

export function readPriceArm(value: unknown): PriceArmId | null {
  return typeof value === "string" && ARM_SET.has(value) ? (value as PriceArmId) : null
}

/** The arm in a `bs_prijs` cookie (`<test id>.<arm>`), or null for another test. */
export function readPriceArmCookie(value: string | null | undefined): PriceArmId | null {
  if (!value) return null
  const dot = value.lastIndexOf(".")
  if (dot <= 0 || value.slice(0, dot) !== PRICE_TEST_ID) return null
  return readPriceArm(value.slice(dot + 1))
}

export function priceArmCookieValue(arm: PriceArmId): string {
  return `${PRICE_TEST_ID}.${arm}`
}

export interface PriceTestConfig {
  web: boolean
  app: boolean
  winner: PriceArmId | null
  weights: Record<PriceArmId, number>
}

function on(value: string | undefined): boolean {
  return ["on", "1", "true", "aan", "yes"].includes((value || "").trim().toLowerCase())
}

export function readPriceTestConfig(env: Record<string, string | undefined> = process.env): PriceTestConfig {
  const weights = Object.fromEntries(PRICE_ARM_IDS.map((id) => [id, PRICE_ARMS[id].weight])) as Record<PriceArmId, number>
  const raw = (env.PRICE_TEST_WEIGHTS || "").split(",").map((part) => Number.parseFloat(part.trim()))
  if (raw.length === PRICE_ARM_IDS.length && raw.every((n) => Number.isFinite(n) && n >= 0) && raw.some((n) => n > 0)) {
    PRICE_ARM_IDS.forEach((id, index) => {
      weights[id] = raw[index]
    })
  }
  return {
    web: on(env.PRICE_TEST),
    app: on(env.PRICE_TEST_APP),
    winner: readPriceArm((env.PRICE_TEST_WINNER || "").trim().toLowerCase()),
    weights,
  }
}

export type PriceTestSurface = "web" | "app"

export function priceTestRunning(config: PriceTestConfig, surface: PriceTestSurface): boolean {
  if (config.winner) return false
  return surface === "web" ? config.web : config.app
}

/** FNV-1a, 32 bit, as a number in [0, 1). Same everywhere, every run. */
export function unitHash(input: string): number {
  let hash = 0x811c9dc5
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index)
    hash = Math.imul(hash, 0x01000193)
  }
  return (hash >>> 0) / 0x100000000
}

/** Weighted and deterministic: the same subject always gets the same arm of this test. */
export function assignPriceArm(
  subject: string,
  weights: Record<PriceArmId, number>,
  allowed: readonly PriceArmId[] = PRICE_ARM_IDS,
): PriceArmId {
  const pool = allowed.filter((id) => (weights[id] ?? 0) > 0)
  if (pool.length === 0) return CONTROL_ARM
  const total = pool.reduce((sum, id) => sum + weights[id], 0)
  let point = unitHash(`${PRICE_TEST_ID}:${subject}`) * total
  for (const id of pool) {
    point -= weights[id]
    if (point < 0) return id
  }
  return pool[pool.length - 1]
}

/** What a reader is offered: control while the test is off, the winner once decided. */
export function effectivePriceArm(assigned: PriceArmId | null, config: PriceTestConfig, surface: PriceTestSurface): PriceArmId {
  if (config.winner) return config.winner
  if (!priceTestRunning(config, surface)) return CONTROL_ARM
  return assigned ?? CONTROL_ARM
}

/** The Stripe price id of an arm's plan, or undefined when it is not configured. */
export function stripePriceIdFor(
  arm: PriceArmId,
  interval: BillingInterval,
  env: Record<string, string | undefined> = process.env,
): string | undefined {
  for (const key of PRICE_ARMS[arm].stripeEnv[interval]) {
    if (env[key]) return env[key]
  }
  return undefined
}

/** An arm can be sold on the website once both its Stripe prices are set. */
export function armReadyOnWeb(arm: PriceArmId, env: Record<string, string | undefined> = process.env): boolean {
  if (arm === CONTROL_ARM) return true
  return Boolean(stripePriceIdFor(arm, "weekly", env) && stripePriceIdFor(arm, "annual", env))
}

/** The arm a Stripe price id belongs to, or null when none is configured with it. */
export function armForStripePrice(
  priceId: string | null | undefined,
  env: Record<string, string | undefined> = process.env,
): PriceArmId | null {
  if (!priceId) return null
  // Legacy variables first: since the test ended both arms share the new
  // variables, so only an old price can tell the arms apart.
  for (const arm of PRICE_ARM_IDS) {
    if (PRICE_ARMS[arm].legacyStripeEnv.some((key) => env[key] === priceId)) return arm
  }
  for (const arm of PRICE_ARM_IDS) {
    for (const interval of ["weekly", "annual"] as const) {
      if (PRICE_ARMS[arm].stripeEnv[interval].some((key) => env[key] === priceId)) return arm
    }
  }
  return null
}

/**
 * What a Stripe subscriber is charged per period, by the price they hold:
 * the prices sold before 11 Dec 2026 by their variables, today's by
 * interval. Null when the price is unknown and the interval says nothing.
 */
const LEGACY_CENTS: Record<string, number> = {
  STRIPE_PRICE_ID: 999,
  NEXT_PUBLIC_STRIPE_PRICE_ID: 999,
  STRIPE_ANNUAL_PRICE_ID: 8999,
  NEXT_PUBLIC_STRIPE_ANNUAL_PRICE_ID: 8999,
  STRIPE_PRICE_ID_LAGER: 799,
  STRIPE_ANNUAL_PRICE_ID_LAGER: 6999,
}

export function paidCentsForStripePrice(
  priceId: string | null | undefined,
  interval: string | null | undefined,
  env: Record<string, string | undefined> = process.env,
): number | null {
  if (priceId) {
    for (const [key, cents] of Object.entries(LEGACY_CENTS)) {
      if (env[key] === priceId) return cents
    }
  }
  if (interval === "weekly") return PRICE_ARMS[CONTROL_ARM].cents.weekly
  if (interval === "annual") return PRICE_ARMS[CONTROL_ARM].cents.annual
  if (interval === "monthly") return LEGACY_CENTS.STRIPE_PRICE_ID
  return null
}

/** The arm of a store product, by id suffix; today's products are the control arm. */
export function armForStoreProduct(productId: string | null | undefined): PriceArmId {
  const id = (productId || "").toLowerCase().split(":")[0]
  for (const arm of PRICE_ARM_IDS) {
    const suffix = PRICE_ARMS[arm].productSuffix
    if (suffix && id.endsWith(suffix)) return arm
  }
  return CONTROL_ARM
}

/**
 * The two plans of an arm in lib/pricing.ts's shape, so every helper there
 * (perWeek, effectivePerMonth, ...) works on test prices unchanged.
 */
export function plansForArm(arm: PriceArmId, live?: Partial<Record<BillingInterval, number | null | undefined>>): Record<BillingInterval, Plan> {
  const cents = PRICE_ARMS[arm].cents
  const weekly = live?.weekly ?? cents.weekly
  const annual = live?.annual ?? cents.annual
  return {
    annual: {
      interval: "annual",
      amountCents: annual,
      billedLabel: tr("lib.pricing.per-jaar-in-een-keer-gefactureerd", { bedrag: euro(annual) }),
      priceIdEnv: PRICE_ARMS[arm].stripeEnv.annual[PRICE_ARMS[arm].stripeEnv.annual.length - 1],
    },
    weekly: {
      interval: "weekly",
      amountCents: weekly,
      billedLabel: tr("lib.pricing.per-week-wekelijks-gefactureerd", { bedrag: euro(weekly) }),
      priceIdEnv: PRICE_ARMS[arm].stripeEnv.weekly[PRICE_ARMS[arm].stripeEnv.weekly.length - 1],
    },
  }
}

/** Props added to every price-test event (allowlisted in lib/analyticsSchema.ts). */
export function priceTestProps(arm: PriceArmId): { price_test: string; arm: PriceArmId } {
  return { price_test: PRICE_TEST_ID, arm }
}

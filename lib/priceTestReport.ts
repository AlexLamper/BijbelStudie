import connectMongoDB from "./mongodb"
import AnalyticsEvent from "../models/AnalyticsEvent"
import { CONTROL_ARM, PRICE_ARM_IDS, PRICE_ARMS, PRICE_TEST_ID, type PriceArmId } from "./priceTest"

/**
 * The price test per arm (lib/priceTest.ts): who saw the prices, who bought,
 * and - the number that decides it - "jaarwaarde per bezoeker": every
 * purchase counted at one year of its plan at that arm's price (monthly x 12,
 * annual once), divided by the visitors. An estimate, but the same estimate
 * for both arms, which is all a comparison needs. A lower price nearly always
 * converts better; this says whether it converts enough better to earn more.
 *
 * Read only from AnalyticsEvent: every test event carries `props.price_test`
 * and `props.arm`.
 */

export type PriceTestPlatform = "web" | "app"

export interface PriceArmRow {
  arm: PriceArmId
  label: string
  platform: PriceTestPlatform
  visitors: number
  checkouts: number
  buyers: number
  monthly: number
  annual: number
  conversionRate: number
  yearValueCents: number
  yearValuePerVisitorCents: number
  vsControl: { valueLift: number | null; chanceBetter: number | null } | null
}

export interface PriceTestReport {
  testId: string
  since: Date | null
  rows: PriceArmRow[]
  neededPerArm: number
  enoughData: boolean
}

/** Rough visitors per arm for an 80%-power test of a 30% relative lift at this base rate. */
export function visitorsNeeded(baseRatePct: number, relativeLift = 0.3): number {
  const p1 = Math.max(0.001, Math.min(0.999, baseRatePct / 100))
  const p2 = Math.min(0.999, p1 * (1 + relativeLift))
  const z = 1.96 + 0.84
  const pBar = (p1 + p2) / 2
  return Math.ceil((z * z * 2 * pBar * (1 - pBar)) / ((p2 - p1) * (p2 - p1)))
}

/** Standard normal CDF (Abramowitz-Stegun 7.1.26). */
export function normalCdf(x: number): number {
  const t = 1 / (1 + (0.3275911 * Math.abs(x)) / Math.SQRT2)
  const y =
    1 -
    ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
      t *
      Math.exp(-(x * x) / 2)
  return x >= 0 ? (1 + y) / 2 : (1 - y) / 2
}

/** Chance B's true conversion beats A's (Beta posteriors, normal approximation). Null under 20 visitors. */
export function chanceBetter(a: { conversions: number; visitors: number }, b: { conversions: number; visitors: number }): number | null {
  if (a.visitors < 20 || b.visitors < 20) return null
  const post = (k: number, n: number) => {
    const alpha = 1 + k
    const beta = 1 + Math.max(0, n - k)
    return {
      mean: alpha / (alpha + beta),
      variance: (alpha * beta) / ((alpha + beta) ** 2 * (alpha + beta + 1)),
    }
  }
  const pa = post(a.conversions, a.visitors)
  const pb = post(b.conversions, b.visitors)
  return Math.round(normalCdf((pb.mean - pa.mean) / Math.sqrt(pa.variance + pb.variance)) * 1000) / 10
}

export function yearValueOf(arm: PriceArmId, platform: PriceTestPlatform, interval: string): number {
  const cents = platform === "web" ? PRICE_ARMS[arm].cents : PRICE_ARMS[arm].appCents
  const c = cents as Partial<Record<"weekly" | "monthly" | "annual", number>>
  if (interval === "weekly") return (c.weekly ?? 0) * 52
  if (interval === "monthly") return (c.monthly ?? 0) * 12
  return c.annual ?? 0
}

interface Bucket {
  _id: { name: string; arm: string; platform: PriceTestPlatform; interval: string | null }
  people: string[]
  first: Date
}

export async function getPriceTestReport(testId: string = PRICE_TEST_ID): Promise<PriceTestReport> {
  await connectMongoDB()
  const buckets = (await AnalyticsEvent.aggregate([
    {
      $match: {
        name: { $in: ["pricing_viewed", "checkout_started", "checkout_completed"] },
        "props.price_test": testId,
      },
    },
    {
      $group: {
        _id: {
          name: "$name",
          arm: "$props.arm",
          platform: { $cond: [{ $eq: ["$props.platform", "web"] }, "web", "app"] },
          interval: { $ifNull: ["$props.interval", null] },
        },
        people: { $addToSet: { $ifNull: [{ $toString: "$userId" }, "$anonId"] } },
        first: { $min: "$occurredAt" },
      },
    },
  ])) as Bucket[]

  let since: Date | null = null
  const rows: PriceArmRow[] = []

  for (const platform of ["web", "app"] as const) {
    for (const arm of PRICE_ARM_IDS) {
      const mine = buckets.filter((bucket) => bucket._id.arm === arm && bucket._id.platform === platform)
      for (const bucket of mine) if (!since || bucket.first < since) since = bucket.first
      const people = (name: string, interval?: string) => {
        const set = new Set<string>()
        for (const bucket of mine) {
          if (bucket._id.name !== name) continue
          if (interval && bucket._id.interval !== interval) continue
          for (const who of bucket.people) if (who) set.add(who)
        }
        return set.size
      }
      const visitors = people("pricing_viewed")
      const monthly = people("checkout_completed", "monthly")
      const annual = people("checkout_completed", "annual")
      const buyers = people("checkout_completed")
      const yearValueCents = monthly * yearValueOf(arm, platform, "monthly") + annual * yearValueOf(arm, platform, "annual")
      rows.push({
        arm,
        label: PRICE_ARMS[arm].label,
        platform,
        visitors,
        checkouts: people("checkout_started"),
        buyers,
        monthly,
        annual,
        conversionRate: visitors > 0 ? Math.round((buyers / visitors) * 1000) / 10 : 0,
        yearValueCents,
        yearValuePerVisitorCents: visitors > 0 ? Math.round(yearValueCents / visitors) : 0,
        vsControl: null,
      })
    }
  }

  for (const row of rows) {
    if (row.arm === CONTROL_ARM) continue
    const control = rows.find((other) => other.arm === CONTROL_ARM && other.platform === row.platform)
    if (!control) continue
    row.vsControl = {
      valueLift:
        control.yearValuePerVisitorCents > 0
          ? Math.round(((row.yearValuePerVisitorCents - control.yearValuePerVisitorCents) / control.yearValuePerVisitorCents) * 1000) / 10
          : null,
      chanceBetter: chanceBetter(
        { conversions: control.buyers, visitors: control.visitors },
        { conversions: row.buyers, visitors: row.visitors },
      ),
    }
  }

  const controlWeb = rows.find((row) => row.platform === "web" && row.arm === CONTROL_ARM)
  const neededPerArm = visitorsNeeded(controlWeb && controlWeb.conversionRate > 0 ? controlWeb.conversionRate : 2)
  const enoughData = rows.filter((row) => row.platform === "web").every((row) => row.visitors >= neededPerArm)

  return { testId, since, rows, neededPerArm, enoughData }
}

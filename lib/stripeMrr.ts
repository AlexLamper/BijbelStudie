import { paidCentsForStripePrice } from "./priceTest";
import { LEGACY_MONTHLY_CENTS } from "./pricing";

/** Paying Stripe accounts that share one price. */
export type PriceGroup = {
  _id: { priceId?: string | null; interval?: string | null };
  count: number;
};

/**
 * What one subscription brings in per month, in cents, at the price that
 * subscriber actually pays. Prices changed on 11 Dec 2026 and nobody was
 * migrated, so the interval alone says too little: a yearly subscriber from
 * before that date pays EUR 89,99, not today's EUR 79,99.
 */
export function monthlyCentsFor(
  priceId: string | null | undefined,
  interval: string | null | undefined,
  env: Record<string, string | undefined> = process.env,
): number {
  const cents = paidCentsForStripePrice(priceId, interval, env) ?? LEGACY_MONTHLY_CENTS;
  if (interval === "annual") return Math.round(cents / 12);
  if (interval === "weekly") return Math.round((cents * 52) / 12);
  return cents;
}

export function stripeMrrCents(
  groups: PriceGroup[],
  env: Record<string, string | undefined> = process.env,
): number {
  return groups.reduce((sum, g) => sum + g.count * monthlyCentsFor(g._id.priceId, g._id.interval, env), 0);
}

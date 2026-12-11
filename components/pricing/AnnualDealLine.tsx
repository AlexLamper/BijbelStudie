import { euro, type AnnualDeal } from "../../lib/pricing"

/**
 * "€259,48 (52 x weekprijs) → €79,99 per jaar - bespaar 69%, €6,67 per maand".
 *
 * The struck-through amount is 52 weekly payments at today's weekly
 * price, never a former price, and it always carries that label - see
 * `annualDeal` in lib/pricing.ts for why. Renders nothing without a deal.
 */
export default function AnnualDealLine({ deal, className = "" }: { deal: AnnualDeal | null; className?: string }) {
  if (!deal) return null
  return (
    <span className={`block tabular-nums ${className}`}>
      <span className="line-through decoration-1">{euro(deal.weeklyTimesFiftyTwoCents)}</span>{" "}
      <span className="text-ink-faint">(52 x weekprijs)</span>{" "}
      <span aria-hidden>→</span>
      <span className="sr-only">nu</span> <span className="font-semibold text-ink">{euro(deal.annualCents)} per jaar</span>
      {" - "}bespaar {deal.savePercent}%, {euro(deal.perMonthCents)} per maand
    </span>
  )
}

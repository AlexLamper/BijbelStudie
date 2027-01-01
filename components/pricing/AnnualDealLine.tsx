import { tr, rich } from "../../lib/i18n";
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
      {rich(tr("components.pricing.AnnualDealLine.bespaar-per-maand"), { span: <span className="line-through decoration-1">{euro(deal.weeklyTimesFiftyTwoCents)}</span>, span2: <span className="text-ink-faint">{tr("components.pricing.AnnualDealLine.52-x-weekprijs")}</span>, span3: <span aria-hidden>→</span>, span4: <span className="sr-only">{tr("components.pricing.AnnualDealLine.nu")}</span>, span5: <span className="font-semibold text-ink">{rich(tr("components.pricing.AnnualDealLine.per-jaar"), { annualCents: euro(deal.annualCents) })}</span>, savePercent: deal.savePercent, perMonthCents: euro(deal.perMonthCents) })}</span>
  )
}

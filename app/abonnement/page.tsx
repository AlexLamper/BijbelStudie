import { tr } from "../../lib/i18n";
import { Suspense } from "react"
import { Check } from "lucide-react"
import AppShell from "../../components/shell/AppShell"
import { proLine } from "../../lib/pricing"
import PricingPlans, { PricingSkeleton } from "./PricingPlans"
import FaqAccordion from "./FaqAccordion"
import { ABONNEMENT_FAQ } from "./content"

/**
 * /abonnement - a server component around one client island.
 *
 * What Pro is on the left (server-rendered, in the HTML for every visitor and
 * crawler), the plan choice and the one button on the right (PricingPlans.tsx,
 * the only part that needs the browser). Under 1100 px the columns stack with
 * the choice first.
 *
 * The FAQ sits below that first screen. It stays on the page because it is the
 * copy Google indexes this URL for and the text the FAQPage node in layout.tsx
 * describes (app/abonnement/content.ts) - the markup must never describe text
 * the page does not show.
 */

/** The five lines that say most, taken from lib/pricing.ts and never reworded here. */
const POINTS = [
  proLine("commentaries", "short") ?? proLine("crossrefs", "short"),
  proLine("original"),
  proLine("ai"),
  proLine("notes", "short"),
  proLine("energy", "short"),
].filter((line) => line !== null)

function AboutPro() {
  return (
    <section aria-labelledby="abonnement-titel" className="min-w-0">
      <h1 id="abonnement-titel" className="bs-h1 text-ink [text-wrap:balance]">{tr("app.abonnement.page.onderzoek-de-bijbel-en-begrijp-wat")}</h1>
      <p className="bs-body mt-2 !text-ink-muted">{tr("app.abonnement.page.met-pro-bestudeer-je-elk-gedeelte")}</p>
      <ul className="mt-[30px] flex flex-col gap-[18px]">
        {POINTS.map((point) => (
          <li key={point} className="flex items-center gap-[14px]">
            <span aria-hidden className="flex h-[30px] w-[30px] flex-none items-center justify-center rounded-full bg-teal-soft" style={{ color: "var(--accent-ink)" }}>
              <Check size={17} strokeWidth={2.8} />
            </span>
            <span className="bs-h3 !font-semibold text-ink">{point}</span>
          </li>
        ))}
      </ul>
      <p className="bs-meta mt-[30px] border-t border-line-strong pt-5">{tr("app.abonnement.page.altijd-gratis-alle-vertalingen-alle-begeleide")}</p>
    </section>
  )
}

function Faq() {
  return (
    <section aria-labelledby="veelgestelde-vragen" className="mx-auto mt-10 max-w-[1080px]">
      <h2 id="veelgestelde-vragen" className="bs-h2 text-ink">{tr("app.abonnement.page.veelgestelde-vragen-over-het-abonnement")}</h2>
      <div className="mt-4">
        <FaqAccordion items={ABONNEMENT_FAQ} />
      </div>
    </section>
  )
}

export default function SubscribePage() {
  return (
    <AppShell title={tr("app.abonnement.page.abonnement")} active="" ownHeading>
      <div className="mx-auto grid min-h-full max-w-[1080px] items-center pb-6 [grid-template-columns:minmax(0,1fr)] min-[1100px]:gap-[88px] min-[1100px]:[grid-template-columns:minmax(0,1fr)_minmax(0,520px)] max-[1099px]:max-w-[520px] max-[1099px]:gap-10">
        <AboutPro />
        {/* Second in the document, first on a narrow screen: the choice and
            the button come before the reading. */}
        <div className="min-w-0 max-[1099px]:order-first">
          <Suspense fallback={<PricingSkeleton />}>
            <PricingPlans />
          </Suspense>
        </div>
      </div>
      <Faq />
    </AppShell>
  )
}

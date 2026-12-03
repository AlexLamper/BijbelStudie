import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import AppShell from "../../../components/shell/AppShell"
import {
  BACK_LINK,
  CARD_SUBTITLE,
  CARD_TITLE,
  DANGER,
  GOOD,
  HUE_VARS,
  PANEL,
  ROW_LINE,
  TABLE_HEAD,
  WARN,
} from "../../../components/admin/adminSurface"
import { paymentLog, type PaymentRow } from "../../../lib/adminPayments"

export const dynamic = "force-dynamic"

/**
 * /beheer/betalingen - every payment that came in, newest first.
 *
 * Four columns and nothing else: when, how much, what for, and who. The
 * dashboard on /beheer answers "how is the product doing" with counts and an
 * MRR derived from them; this answers "what came in", which no derived figure
 * can - a renewal at an old price, a refund, a failed SEPA debit and a
 * sandbox purchase all look identical in a subscriber count.
 *
 * The rows themselves come from lib/adminPayments, which the app's beheer
 * screen reads through /api/v1/admin/payments, so both show the same list.
 * The admin guard is app/beheer/layout.tsx.
 */
export default async function PaymentsPage() {
  const log = await paymentLog(100)
  const paid = log.payments.filter((row) => row.status === "paid" && !row.sandbox)
  const totals = new Map<string, number>()
  for (const row of paid) {
    if (row.amountCents === null) continue
    totals.set(row.currency, (totals.get(row.currency) ?? 0) + row.amountCents)
  }

  return (
    <AppShell title="Betalingen" active="/beheer">
      <div className={`flex flex-col gap-4 ${HUE_VARS}`}>
        <div>
          <Link href="/beheer" className={BACK_LINK}>
            <ChevronLeft size={15} aria-hidden /> Beheer
          </Link>
          <p className="mt-1 text-[12.5px] text-ink-muted">
            De laatste {log.payments.length} betalingen, nieuwste eerst.
            {totals.size > 0
              ? ` Geslaagd in deze lijst: ${[...totals].map(([currency, cents]) => money(cents, currency)).join(" · ")}.`
              : ""}
          </p>
        </div>

        {log.degraded.length > 0 && (
          <p className={`p-4 text-[12.5px] ${PANEL}`} style={{ color: DANGER }}>
            Niet geladen: {log.degraded.join(", ")}. De lijst hieronder is daarom niet compleet.
          </p>
        )}

        <section className={`p-4 sm:p-[17px] ${PANEL}`}>
          <h2 className={CARD_TITLE}>Alle betalingen</h2>
          <p className={CARD_SUBTITLE}>
            Website-betalingen komen rechtstreeks uit Stripe, inclusief mislukte en terugbetaalde. App Store- en
            Play-betalingen worden vastgelegd zodra RevenueCat ze meldt
            {log.storePaymentsSince
              ? `, vanaf ${new Date(log.storePaymentsSince).toLocaleDateString("nl-NL", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}`
              : "; er is er nog geen binnengekomen"}
            . Een aankoop met &lsquo;test&rsquo; erachter is een sandbox-aankoop (TestFlight of Play-test): daar is geen
            geld mee gemoeid.
          </p>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[720px] text-[13px]">
              <thead>
                <tr className={`border-b ${ROW_LINE} ${TABLE_HEAD}`}>
                  <th className="py-2 pr-3">Datum</th>
                  <th className="py-2 pr-3 text-right">Bedrag</th>
                  <th className="py-2 pr-3">Waarvoor</th>
                  <th className="py-2 pr-3">Wie</th>
                  <th className="py-2">Via</th>
                </tr>
              </thead>
              <tbody>
                {log.payments.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-4 text-center text-ink-muted">
                      Nog geen betalingen.
                    </td>
                  </tr>
                ) : (
                  log.payments.map((row) => (
                    <tr key={row.id} className={`border-b ${ROW_LINE} text-ink-body`}>
                      <td className="py-2 pr-3 whitespace-nowrap tabular-nums">{when(row.paidAt)}</td>
                      <td
                        className="py-2 pr-3 text-right font-semibold tabular-nums"
                        style={{ color: amountColour(row) }}
                      >
                        {row.amountCents === null ? "-" : money(row.amountCents, row.currency)}
                      </td>
                      <td className="py-2 pr-3 text-ink">
                        {row.description}
                        {row.status !== "paid" && (
                          <span className="ml-2 text-[11.5px] font-semibold" style={{ color: statusColour(row.status) }}>
                            {statusLabel(row.status)}
                          </span>
                        )}
                        {row.sandbox && <span className="ml-2 text-[11.5px] text-ink-faint">test</span>}
                      </td>
                      <td className="py-2 pr-3">
                        <span className="block text-ink">{row.name || "Onbekend"}</span>
                        {row.email && <span className="block text-[12px] text-ink-muted">{row.email}</span>}
                      </td>
                      <td className="py-2 whitespace-nowrap text-ink-muted">{sourceLabel(row.source)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AppShell>
  )
}

function money(cents: number, currency: string): string {
  return (cents / 100).toLocaleString("nl-NL", { style: "currency", currency })
}

function when(iso: string): string {
  return new Date(iso).toLocaleString("nl-NL", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

function sourceLabel(source: PaymentRow["source"]): string {
  switch (source) {
    case "stripe":
      return "Website (Stripe)"
    case "app_store":
      return "App Store"
    case "play_store":
      return "Google Play"
    default:
      return "App"
  }
}

function statusLabel(status: PaymentRow["status"]): string {
  switch (status) {
    case "refunded":
      return "terugbetaald"
    case "failed":
      return "mislukt"
    case "pending":
      return "nog niet betaald"
    default:
      return ""
  }
}

function statusColour(status: PaymentRow["status"]): string {
  return status === "failed" ? DANGER : WARN
}

/** Only money that actually arrived is green; the rest stays plain ink. */
function amountColour(row: PaymentRow): string | undefined {
  if (row.status === "paid" && !row.sandbox) return GOOD
  if (row.status === "failed") return DANGER
  return undefined
}

import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import AppShell from "../../../components/shell/AppShell"
import {
  BACK_LINK,
  CARD_SUBTITLE,
  CARD_TITLE,
  HUE_VARS,
  PANEL,
  ROW_LINE,
  TABLE_HEAD,
} from "../../../components/admin/adminSurface"
import { euro } from "../../../lib/pricing"
import {
  CONTROL_ARM,
  PRICE_ARM_IDS,
  PRICE_ARMS,
  PRICE_TEST_ID,
  priceTestRunning,
  readPriceTestConfig,
} from "../../../lib/priceTest"
import { getPriceTestReport, type PriceArmRow } from "../../../lib/priceTestReport"
import { armSellableOnWeb } from "../../../lib/priceTestStripe"

export const dynamic = "force-dynamic"

/**
 * /beheer/prijstest - the Pro price test (lib/priceTest.ts), per arm. The
 * admin guard is app/beheer/layout.tsx. Decide on "jaarwaarde per bezoeker",
 * not on conversion: the cheaper arm nearly always converts better.
 */
export default async function PriceTestPage() {
  const config = readPriceTestConfig()
  const [report, ready] = await Promise.all([
    getPriceTestReport(),
    Promise.all(PRICE_ARM_IDS.map(async (id) => [id, await armSellableOnWeb(id)] as const)).then((rows) => new Map(rows)),
  ])
  const web = report.rows.filter((row) => row.platform === "web")
  const app = report.rows.filter((row) => row.platform === "app")
  const status = config.winner
    ? `Afgerond: iedereen krijgt ${PRICE_ARMS[config.winner].label}`
    : priceTestRunning(config, "web")
      ? `Loopt op de website${config.app ? " en in de app" : ""}`
      : "Uit: iedereen krijgt de huidige prijs"
  const totalWeight = PRICE_ARM_IDS.reduce((sum, id) => sum + config.weights[id], 0)

  return (
    <AppShell title="Prijstest" active="/beheer">
      <div className={`flex flex-col gap-4 ${HUE_VARS}`}>
        <div>
          <Link href="/beheer" className={BACK_LINK}>
            <ChevronLeft size={15} aria-hidden /> Beheer
          </Link>
          <p className="mt-1 text-[13px] text-ink-muted">
            Test {PRICE_TEST_ID} · {status}
            {report.since ? ` · eerste meting ${report.since.toLocaleDateString("nl-NL")}` : ""}
          </p>
        </div>

        <section className={`p-4 sm:p-[17px] ${PANEL}`}>
          <h2 className={CARD_TITLE}>Genoeg data?</h2>
          <p className={CARD_SUBTITLE}>
            {report.enoughData
              ? "Ja: beide groepen hebben genoeg bezoekers op de website."
              : `Nog niet. Om een verschil van ~30% in conversie betrouwbaar te zien heeft elke groep ongeveer ${report.neededPerArm.toLocaleString("nl-NL")} bezoekers van de prijzen nodig. Beslis niet eerder op een paar aankopen.`}
          </p>
        </section>

        <ArmTable title="Website (Stripe)" rows={web} />
        {(config.app || app.some((row) => row.visitors > 0)) && <ArmTable title="App (App Store en Google Play)" rows={app} />}

        <section className={`p-4 sm:p-[17px] ${PANEL}`}>
          <h2 className={CARD_TITLE}>Groepen en instellingen</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[560px] text-[13px]">
              <thead>
                <tr className={`border-b ${ROW_LINE} ${TABLE_HEAD}`}>
                  <th className="py-2 pr-3">Groep</th>
                  <th className="py-2 pr-3 text-right">Website</th>
                  <th className="py-2 pr-3 text-right">App</th>
                  <th className="py-2 pr-3 text-right">Aandeel</th>
                  <th className="py-2 pr-3">Stripe</th>
                  <th className="py-2">App-offering</th>
                </tr>
              </thead>
              <tbody>
                {PRICE_ARM_IDS.map((id) => {
                  const arm = PRICE_ARMS[id]
                  return (
                    <tr key={id} className={`border-b ${ROW_LINE} text-ink-body`}>
                      <td className="py-[9px] pr-3 font-semibold text-ink">{arm.label}</td>
                      <td className="py-[9px] pr-3 text-right tabular-nums">
                        {euro(arm.cents.weekly)} / {euro(arm.cents.annual)}
                      </td>
                      <td className="py-[9px] pr-3 text-right tabular-nums">
                        {arm.appCents.weekly ? euro(arm.appCents.weekly) : euro(arm.appCents.monthly ?? 0)} / {euro(arm.appCents.annual ?? 0)}
                      </td>
                      <td className="py-[9px] pr-3 text-right tabular-nums">
                        {totalWeight > 0 ? `${Math.round((config.weights[id] / totalWeight) * 100)}%` : "-"}
                      </td>
                      <td className="py-[9px] pr-3">{ready.get(id) ? "Klaar" : "Niet bereikbaar"}</td>
                      <td className="py-[9px] font-mono text-[12px]">{arm.rcOffering ?? "huidige"}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className={`${CARD_SUBTITLE} mt-3`}>
            Aanzetten: PRICE_TEST=on (website), PRICE_TEST_APP=on (app, pas als offering prijs_lager in RevenueCat staat).
            Verdeling: PRICE_TEST_WEIGHTS=1,1. Afronden: PRICE_TEST_WINNER=lager of controle - bestaande abonnees houden
            de prijs waarmee ze begonnen. Zie docs/prijstest.md.
          </p>
        </section>
      </div>
    </AppShell>
  )
}

function pct(value: number | null): string {
  if (value === null) return "-"
  return `${value > 0 ? "+" : ""}${value.toLocaleString("nl-NL", { maximumFractionDigits: 1 })}%`
}

function ArmTable({ title, rows }: { title: string; rows: PriceArmRow[] }) {
  const leader = [...rows].sort((a, b) => b.yearValuePerVisitorCents - a.yearValuePerVisitorCents)[0]
  return (
    <section className={`p-4 sm:p-[17px] ${PANEL}`}>
      <h2 className={CARD_TITLE}>{title}</h2>
      <p className={CARD_SUBTITLE}>
        Bezoekers en kopers zijn personen. Jaarwaarde = elke aankoop als een jaar van dat plan (maand x 12). &lsquo;Kans
        beter&rsquo;: de kans dat de conversie echt hoger is dan bij controle - pas boven 95% (of onder 5%) overtuigend.
      </p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[760px] text-[13px]">
          <thead>
            <tr className={`border-b ${ROW_LINE} ${TABLE_HEAD}`}>
              <th className="py-2 pr-3">Groep</th>
              <th className="py-2 pr-3 text-right">Bezoekers</th>
              <th className="py-2 pr-3 text-right">Naar betalen</th>
              <th className="py-2 pr-3 text-right">Kopers (maand/jaar)</th>
              <th className="py-2 pr-3 text-right">Conversie</th>
              <th className="py-2 pr-3 text-right">Kans beter</th>
              <th className="py-2 pr-3 text-right">Jaarwaarde / bezoeker</th>
              <th className="py-2 text-right">vs controle</th>
            </tr>
          </thead>
          <tbody>
            {rows.every((row) => row.visitors === 0) ? (
              <tr>
                <td colSpan={8} className="py-4 text-center text-ink-muted">
                  Nog geen bezoekers in de test.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={`${row.platform}-${row.arm}`} className={`border-b ${ROW_LINE} text-ink-body tabular-nums`}>
                  <td className="py-[9px] pr-3 font-semibold text-ink">
                    {row.label}
                    {leader && leader.arm === row.arm && row.visitors > 0 && row.arm !== CONTROL_ARM ? " ★" : ""}
                  </td>
                  <td className="py-[9px] pr-3 text-right">{row.visitors.toLocaleString("nl-NL")}</td>
                  <td className="py-[9px] pr-3 text-right">{row.checkouts.toLocaleString("nl-NL")}</td>
                  <td className="py-[9px] pr-3 text-right">
                    {row.buyers} ({row.monthly}/{row.annual})
                  </td>
                  <td className="py-[9px] pr-3 text-right font-semibold text-ink">
                    {row.conversionRate.toLocaleString("nl-NL")}%
                  </td>
                  <td className="py-[9px] pr-3 text-right">
                    {row.vsControl?.chanceBetter == null ? "-" : `${row.vsControl.chanceBetter.toLocaleString("nl-NL")}%`}
                  </td>
                  <td className="py-[9px] pr-3 text-right font-semibold text-ink">{euro(row.yearValuePerVisitorCents)}</td>
                  <td className="py-[9px] text-right">{row.vsControl ? pct(row.vsControl.valueLift) : "-"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

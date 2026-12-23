"use client"

import Link from "next/link"
import { CARD, InfoRow, OUTLINE_BUTTON, PRIMARY_BUTTON, SectionTitle, TEAL_TEXT } from "./ui"

/** The membership section of /profiel, in the same card as the rest of the page. */

export interface BillingInfo {
  source: "stripe" | "apple" | "google" | "admin" | null
  interval: string | null
  currentPeriodEnd: string | null
  cancelAtPeriodEnd: boolean
  storeExpiresAt: string | null
  isPaused: boolean
  pausedUntil: string | null
}

const fmtDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" }) : null

function planLabel(b: BillingInfo | null, isAdmin: boolean): string {
  if (isAdmin || b?.source === "admin") return "Beheerderstoegang"
  const via = b?.source === "apple" ? " · App Store" : b?.source === "google" ? " · Google Play" : ""
  if (b?.interval === "annual" || b?.interval === "yearly") return `Jaarlijks${via}`
  if (b?.interval === "monthly") return `Maandelijks${via}`
  if (b?.interval === "weekly") return `Wekelijks${via}`
  return via ? `Pro${via}` : "Pro"
}

const BODY = "mt-1 text-[13px] leading-[1.55] text-ink-muted lg:text-[14px]"
const TITLE = "text-[16px] font-bold leading-[1.35] text-ink lg:text-[18px]"

/** The word that follows PRO in the header pill, as the app writes it. */
export function proChipWord(billing: BillingInfo | null, isAdmin: boolean): string {
  if (isAdmin || billing?.source === "admin") return "beheerder"
  if (billing?.source === "stripe") return "via web"
  if (billing?.source === "apple") return "via App Store"
  if (billing?.source === "google") return "via Google Play"
  return "actief"
}

export function ProMembershipPanel({ billing, isAdmin }: { billing: BillingInfo | null; isAdmin: boolean }) {
  const renew = billing?.storeExpiresAt ?? billing?.currentPeriodEnd ?? null
  const renewLabel = billing?.isPaused
    ? "Gepauzeerd tot"
    : billing?.cancelAtPeriodEnd
      ? "Loopt af op"
      : "Verlengt op"
  const renewValue = billing?.isPaused ? fmtDate(billing.pausedUntil) : fmtDate(renew)

  const showRenew = !isAdmin && !!renewValue

  return (
    <section aria-label="Lidmaatschap">
      <SectionTitle>Lidmaatschap</SectionTitle>
      <div className={`${CARD} p-4 lg:p-6`}>
        <div className="flex items-baseline gap-3">
          <p className={`flex-1 ${TITLE}`}>
            BijbelStudie <span className={TEAL_TEXT}>Pro</span>
          </p>
          <span className={`text-[13px] font-semibold ${TEAL_TEXT}`}>{isAdmin ? "Beheerder" : "Actief"}</span>
        </div>
        <p className={BODY}>
          {isAdmin
            ? "Als beheerder heb je toegang tot alle Pro-functies."
            : "Commentaren, de grondtekst en alle studiehulpmiddelen staan voor je open."}
        </p>

        <dl className="m-0 mt-2">
          <InfoRow label="Abonnement" value={planLabel(billing, isAdmin)} last={!showRenew} />
          {showRenew && renewValue && <InfoRow label={renewLabel} value={renewValue} last />}
        </dl>

        {!isAdmin && (
          <Link href="/abonnement" className={`${OUTLINE_BUTTON} mt-2`}>
            Abonnement beheren
          </Link>
        )}
      </div>
    </section>
  )
}

export function FreeMembershipPanel() {
  return (
    <section aria-label="Lidmaatschap">
      <SectionTitle>Lidmaatschap</SectionTitle>
      <div className={`${CARD} p-4 lg:p-6`}>
        <p className={TITLE}>
          BijbelStudie <span className="font-semibold text-ink-muted">Gratis</span>
        </p>
        <p className={BODY}>Upgrade naar Pro voor commentaren, de grondtekst en meer studiehulpmiddelen.</p>
        <Link href="/abonnement" className={`${PRIMARY_BUTTON} mt-4`}>
          Upgrade naar Pro
        </Link>
      </div>
    </section>
  )
}

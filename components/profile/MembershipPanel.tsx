"use client"

import Link from "next/link"
import { btn } from "../kit/Btn"

/** The membership card of /profiel. */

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
    <section aria-label="Lidmaatschap" className="bs-card">
      <div className="flex items-center gap-2">
        <h2 className="bs-h3 flex-1 text-ink">Lidmaatschap</h2>
        <span className="bs-tag bs-pro">PRO</span>
        <span className="bs-meta font-bold !text-link">{isAdmin ? "Beheerder" : "Actief"}</span>
      </div>
      <p className="bs-body mt-1.5">
        {isAdmin
          ? "Als beheerder heb je toegang tot alle Pro-functies."
          : "Commentaren, de grondtekst en alle studiehulpmiddelen staan voor je open."}
      </p>
      <dl className="bs-rows mb-3 mt-1">
        <Row label="Abonnement" value={planLabel(billing, isAdmin)} />
        {showRenew && renewValue && <Row label={renewLabel} value={renewValue} />}
      </dl>
      {!isAdmin && (
        <Link href="/abonnement" className={btn("s", "md", true)}>
          Abonnement beheren
        </Link>
      )}
    </section>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex py-[9px]">
      <dt className="bs-meta flex-1">{label}</dt>
      <dd className="bs-meta font-bold !text-ink">{value}</dd>
    </div>
  )
}

export function FreeMembershipPanel() {
  return (
    <section aria-label="Lidmaatschap" className="bs-card">
      <div className="flex items-baseline">
        <h2 className="bs-h3 flex-1 text-ink">Lidmaatschap</h2>
        <span className="bs-meta">Gratis</span>
      </div>
      <p className="bs-body mb-3.5 mt-1.5">Upgrade naar Pro voor commentaren, de grondtekst en meer studiehulpmiddelen.</p>
      <Link href="/abonnement" className={btn("p", "md", true)}>
        Upgrade naar Pro
      </Link>
    </section>
  )
}

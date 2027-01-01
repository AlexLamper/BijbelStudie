"use client"

import { INTL_LOCALE } from "../../lib/i18n/locale";
import { tr } from "../../lib/i18n";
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
  iso ? new Date(iso).toLocaleDateString(INTL_LOCALE, { day: "numeric", month: "long", year: "numeric" }) : null

function planLabel(b: BillingInfo | null, isAdmin: boolean): string {
  if (isAdmin || b?.source === "admin") return tr("components.profile.MembershipPanel.beheerderstoegang")
  const via = b?.source === "apple" ? " · App Store" : b?.source === "google" ? " · Google Play" : ""
  if (b?.interval === "annual" || b?.interval === "yearly") return tr("components.profile.MembershipPanel.jaarlijks", { via: via })
  if (b?.interval === "monthly") return tr("components.profile.MembershipPanel.maandelijks", { via: via })
  if (b?.interval === "weekly") return tr("components.profile.MembershipPanel.wekelijks", { via: via })
  return via ? tr("components.profile.MembershipPanel.pro", { via: via }) : tr("components.profile.MembershipPanel.pro-2")
}

/** The word that follows PRO in the header pill, as the app writes it. */
export function proChipWord(billing: BillingInfo | null, isAdmin: boolean): string {
  if (isAdmin || billing?.source === "admin") return tr("components.profile.MembershipPanel.beheerder-2")
  if (billing?.source === "stripe") return tr("components.profile.MembershipPanel.via-web")
  if (billing?.source === "apple") return "via App Store"
  if (billing?.source === "google") return "via Google Play"
  return tr("components.profile.MembershipPanel.actief-2")
}

export function ProMembershipPanel({ billing, isAdmin }: { billing: BillingInfo | null; isAdmin: boolean }) {
  const renew = billing?.storeExpiresAt ?? billing?.currentPeriodEnd ?? null
  const renewLabel = billing?.isPaused
    ? tr("components.profile.MembershipPanel.gepauzeerd-tot")
    : billing?.cancelAtPeriodEnd
      ? tr("components.profile.MembershipPanel.loopt-af-op")
      : tr("components.profile.MembershipPanel.verlengt-op")
  const renewValue = billing?.isPaused ? fmtDate(billing.pausedUntil) : fmtDate(renew)

  const showRenew = !isAdmin && !!renewValue

  return (
    <section aria-label={tr("components.profile.MembershipPanel.lidmaatschap")} className="bs-card">
      <div className="flex items-center gap-2">
        <h2 className="bs-h3 flex-1 text-ink">{tr("components.profile.MembershipPanel.lidmaatschap")}</h2>
        <span className="bs-tag bs-pro">{tr("components.profile.MembershipPanel.pro-3")}</span>
        <span className="bs-meta font-bold !text-link">{isAdmin ? tr("components.profile.MembershipPanel.beheerder") : tr("components.profile.MembershipPanel.actief")}</span>
      </div>
      <p className="bs-body mt-1.5">
        {isAdmin
          ? tr("components.profile.MembershipPanel.als-beheerder-heb-je-toegang-tot")
          : tr("components.profile.MembershipPanel.commentaren-de-grondtekst-en-alle-studiehulpmidd")}
      </p>
      <dl className="bs-rows mb-3 mt-1">
        <Row label={tr("components.profile.MembershipPanel.abonnement")} value={planLabel(billing, isAdmin)} />
        {showRenew && renewValue && <Row label={renewLabel} value={renewValue} />}
      </dl>
      {!isAdmin && (
        <Link href="/abonnement" className={btn("s", "md", true)}>{tr("components.profile.MembershipPanel.abonnement-beheren")}</Link>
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
    <section aria-label={tr("components.profile.MembershipPanel.lidmaatschap")} className="bs-card">
      <div className="flex items-baseline">
        <h2 className="bs-h3 flex-1 text-ink">{tr("components.profile.MembershipPanel.lidmaatschap")}</h2>
        <span className="bs-meta">{tr("components.profile.MembershipPanel.gratis")}</span>
      </div>
      <p className="bs-body mb-3.5 mt-1.5">{tr("components.profile.MembershipPanel.upgrade-naar-pro-voor-commentaren-de")}</p>
      <Link href="/abonnement" className={btn("p", "md", true)}>{tr("components.profile.MembershipPanel.upgrade-naar-pro")}</Link>
    </section>
  )
}

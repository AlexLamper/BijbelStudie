"use client"

import { useEffect, useState } from "react"
import { AlertTriangle, Clock, CreditCard, Gift, Info } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "../ui/dialog"
import { Skeleton } from "../kit/primitives"
import { DANGER, HUE_VARS, INSET, WARN, relativeTime, tint } from "./adminSurface"

export type ClientPlatform = "ios" | "android" | "web"

export const PLATFORM_LABEL: Record<ClientPlatform, string> = { ios: "iOS", android: "Android", web: "Web" }

export const INTERVAL_LABEL: Record<"weekly" | "monthly" | "annual", string> = { weekly: "Wekelijks", monthly: "Maandelijks", annual: "Jaarlijks" }

/** A neutral chip. */
export const FLAG =
  "inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-line-soft px-[7px] py-[2px] text-[10.5px] font-semibold text-ink-muted"

export interface AdminUser {
  _id: string
  name: string
  email: string
  image?: string
  isAdmin: boolean
  subscribed: boolean
  isPro: boolean
  /** Pro without payment - review account or admin grant. Not a subscriber. */
  isComped: boolean
  /** End of a time-limited grant; null when the grant is open-ended. */
  compedProUntil: string | null
  /** Why a comp has Pro: "forever" (friends/family), "admin_month", "referral". */
  compSource?: "forever" | "admin_month" | "referral" | null
  storePremium: boolean
  storePremiumPlatform: "apple" | "google" | null
  subscriptionStatus: string | null
  subscriptionInterval: "weekly" | "monthly" | "annual" | null
  currentPeriodEnd: string | null
  cancelAtPeriodEnd: boolean
  hasBillingIssue: boolean
  /** Stripe customer exists but no subscription state was ever written back. */
  needsReconcile: boolean
  streak: number
  createdAt: string
  lastStreakDate?: string | null
  /** Newest sign of use on any client (lib/winback.ts lastActiveAt). */
  lastActiveAt?: string | null
  hasStripe: boolean
  onboardingCompleted: boolean
  noteCount: number
  highlightCount?: number;
  isStoreRobot?: boolean;
  /** Null on accounts made before this was recorded. */
  signupPlatform: ClientPlatform | "unknown" | null
  /** Last use per client; null = never seen there. */
  platformsSeenAt?: Record<ClientPlatform, string | null>
  /** The step this account is on, from lib/billingJourney. */
  journey: JourneySummary
}

export type BillingStage =
  | "free" | "reverse_trial" | "free_after_reverse_trial" | "comped_until" | "comped_open" | "admin"
  | "stripe_trial" | "stripe_active" | "stripe_canceling" | "stripe_paused" | "stripe_past_due"
  | "stripe_payment_failed" | "stripe_canceled" | "store_trial" | "store_active" | "store_lapsed"

export interface BillingIssue {
  code: string
  level: "warn" | "error"
  message: string
}

export interface JourneySummary {
  stage: BillingStage
  label: string
  explanation: string
  channel: "stripe" | "apple" | "google" | "comp" | "reverse_trial" | "admin" | null
  hasPaid: boolean
  willCharge: boolean
  nextChargeAt: string | null
  accessUntil: string | null
  interval: "weekly" | "monthly" | "annual" | null
  trialKind: "reverse" | "stripe" | "store" | null
  trialEndsAt: string | null
  issues: BillingIssue[]
}

export interface InvoiceLine {
  id: string
  status: string | null
  amountPaidCents: number
  amountDueCents: number
  currency: string
  createdAt: string
  isTrialInvoice: boolean
  hostedUrl: string | null
}

export interface BillingReport {
  user: { id: string; name: string | null; email: string | null; createdAt: string | null }
  journey: JourneySummary & { plan: { interval: "weekly" | "monthly" | "annual" | null; priceId: string | null; biller: string | null }; trial: { kind: string | null; startedAt: string | null; endsAt: string | null; over: boolean; daysUsed: number | null }; firstPaidAt: string | null }
  fields: Record<string, unknown>
  stripe: {
    configured: boolean
    mode: string
    customerId: string | null
    subscription: {
      id: string
      status: string
      priceId: string | null
      amountCents: number | null
      currency: string | null
      interval: "weekly" | "monthly" | "annual" | null
      trialStart: string | null
      trialEnd: string | null
      currentPeriodEnd: string | null
      cancelAtPeriodEnd: boolean
      hasPaymentMethod: boolean
      collectionPaused: boolean
    } | null
    invoices: InvoiceLine[]
    totalPaidCents: number | null
    error: string | null
  }
  /** Who invited this account and whom it invited. Absent on an older server. */
  referral?: ReferralReport
}

export interface ReferralReport {
  code: string | null
  invitedBy: { id: string; name: string | null; email: string | null; claimedAt: string | null; code: string | null } | null
  invited: { id: string; name: string | null; email: string | null; claimedAt: string | null; creditedAt: string | null; createdAt: string | null }[]
  invitedTotal: number
  invitedCredited: number
}

export function euros(cents: number | null | undefined, currency = "EUR"): string {
  if (cents === null || cents === undefined) return "-"
  return `${currency === "EUR" ? "€" : `${currency} `}${(cents / 100).toFixed(2).replace(".", ",")}`
}

export function formatDate(d?: string): string {
  if (!d) return "-"
  const date = new Date(d)
  const datePart = date.toLocaleDateString("nl-NL", { day: "numeric", month: "short", year: "numeric" })
  const timePart = date.toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" })
  return `${datePart}, ${timePart}`
}

export function shortDate(d: string): string {
  return new Date(d).toLocaleDateString("nl-NL", { day: "numeric", month: "short" }).toUpperCase()
}

/**
 * One account, opened by clicking it anywhere in /beheer. Mount it with the id
 * of the clicked user; null keeps it closed.
 */
export function UserDetailDialog({ userId, onClose }: { userId: string | null; onClose: () => void }) {
  return (
    <Dialog open={userId !== null} onOpenChange={open => !open && onClose()}>
      <DialogContent className={`max-h-[85dvh] max-w-2xl grid-cols-[minmax(0,1fr)] overflow-y-auto ${HUE_VARS}`}>
        {userId && <UserDetail key={userId} userId={userId} />}
      </DialogContent>
    </Dialog>
  )
}

function UserDetail({ userId }: { userId: string }) {
  const [user, setUser] = useState<AdminUser | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let alive = true
    fetch(`/api/admin/users/${userId}`, { cache: "no-store" })
      .then(async res => {
        const data = await res.json().catch(() => ({}))
        if (!alive) return
        if (!res.ok || !data.users?.[0]) setError(data?.error || "Gebruiker niet gevonden")
        else setUser(data.users[0] as AdminUser)
      })
      .catch(() => alive && setError("Netwerkfout"))
    return () => {
      alive = false
    }
  }, [userId])

  if (!user) {
    return (
      <>
        <DialogTitle className="text-[16px]">Gebruiker</DialogTitle>
        <DialogDescription className="text-[13px]">{error ?? "Laden..."}</DialogDescription>
      </>
    )
  }

  const lastActive = user.lastActiveAt ?? user.lastStreakDate
  const seen = (Object.keys(PLATFORM_LABEL) as ClientPlatform[]).filter(p => user.platformsSeenAt?.[p])

  return (
    <>
      <div className="min-w-0 pr-6">
        <DialogTitle className="break-words text-[17px] text-ink">{user.name || "Naamloos"}</DialogTitle>
        <DialogDescription className="mt-1 break-all text-[12.5px]">
          <a href={`mailto:${user.email}`} className="text-teal hover:underline">{user.email}</a>
        </DialogDescription>
      </div>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
        <Field label="Abonnement" value={user.isAdmin ? "Admin" : user.isPro ? (user.isComped ? "Pro (gratis)" : "Pro") : "Gratis"} />
        <Field label="Account aangemaakt" value={formatDate(user.createdAt)} />
        <Field label="Laatst actief" value={lastActive ? relativeTime(lastActive) : "onbekend"} />
        <Field label="Reeks" value={`${user.streak} dagen`} />
        <Field label="Notities" value={String(user.noteCount)} />
        <Field label="Onboarding" value={user.onboardingCompleted ? "afgerond" : "niet afgerond"} />
        <Field
          label="Aangemaakt via"
          value={user.signupPlatform && user.signupPlatform !== "unknown" ? PLATFORM_LABEL[user.signupPlatform] : "onbekend"}
        />
        <Field
          label="Gebruikt op"
          value={seen.length ? seen.map(p => `${PLATFORM_LABEL[p]} (${relativeTime(user.platformsSeenAt![p]!)})`).join(", ") : "onbekend"}
        />
        {user.compedProUntil && <Field label="Cadeau-Pro tot" value={formatDate(user.compedProUntil)} />}
      </dl>
      <div className="border-t border-line pt-3">
        <BillingPanel userId={user._id} />
      </div>
      <a href={`/beheer/gebruikers?q=${encodeURIComponent(user.email)}`} className="text-[13px] font-semibold text-teal hover:underline">
        Beheren in Gebruikersbeheer →
      </a>
    </>
  )
}

/**
 * Everything about one account's money, fetched on open.
 *
 * The Stripe half is a live read, which is why it is not in the list: it
 * confirms what the derived step claims against the invoices Stripe actually
 * issued. A missing Stripe key or an unreachable Stripe shows as a line of
 * text, never as an empty panel.
 */
export function BillingPanel({ userId }: { userId: string }) {
  const [report, setReport] = useState<BillingReport | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let alive = true
    setReport(null)
    setError(null)
    fetch(`/api/admin/users/${userId}/billing`)
      .then(async res => {
        const data = await res.json().catch(() => ({}))
        if (!alive) return
        if (!res.ok) setError(data?.error || "Kon de betaalgegevens niet laden")
        else setReport(data as BillingReport)
      })
      .catch(() => alive && setError("Netwerkfout"))
    return () => {
      alive = false
    }
  }, [userId])

  if (error) {
    return <p className="text-[12.5px]" style={{ color: DANGER }}>{error}</p>
  }
  if (!report) {
    return (
      <div className="space-y-2">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    )
  }

  const j = report.journey
  const sub = report.stripe.subscription
  const paidInvoices = report.stripe.invoices.filter(i => i.amountPaidCents > 0)

  return (
    <div className="flex flex-col gap-3">
      {/* What is happening, in one sentence. The answer to the question an
          admin actually opened this for. */}
      <div className={`${INSET} flex items-start gap-2 px-3 py-2.5`}>
        <Info size={14} className="mt-[2px] flex-none text-ink-muted" aria-hidden />
        <p className="text-[12.5px] leading-relaxed text-ink-body">{j.explanation}</p>
      </div>

      {j.issues.length > 0 && (
        <ul className="flex flex-col gap-1.5">
          {j.issues.map(issue => (
            <li
              key={issue.code}
              className="flex items-start gap-2 rounded-[10px] px-3 py-2 text-[12.5px] leading-relaxed"
              style={{
                backgroundColor: tint(issue.level === "error" ? DANGER : WARN, 10),
                color: issue.level === "error" ? DANGER : WARN,
              }}
            >
              <AlertTriangle size={13} className="mt-[2px] flex-none" aria-hidden />
              <span>{issue.message}</span>
            </li>
          ))}
        </ul>
      )}

      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-4">
        <Field label="Stap" value={j.label} />
        <Field
          label="Gekozen abonnement"
          value={
            j.plan.interval
              ? `${INTERVAL_LABEL[j.plan.interval]}${sub?.amountCents != null ? ` · ${euros(sub.amountCents, sub.currency ?? "EUR")}` : ""}`
              : "geen"
          }
        />
        <Field
          label="Betaald"
          value={
            j.firstPaidAt
              ? `ja, sinds ${shortDate(j.firstPaidAt)}`
              : report.stripe.totalPaidCents
                ? `ja, ${euros(report.stripe.totalPaidCents)}`
                : "nee"
          }
        />
        <Field
          label={j.willCharge ? "Volgende afschrijving" : "Toegang tot"}
          value={
            j.willCharge
              ? j.nextChargeAt
                ? formatDate(j.nextChargeAt)
                : "onbekend"
              : j.accessUntil
                ? formatDate(j.accessUntil)
                : "-"
          }
        />
        <Field label="Kanaal" value={j.channel ?? "geen"} />
        <Field
          label="Proefperiode"
          value={
            j.trial.kind
              ? `${j.trial.kind === "reverse" ? "gratis dagen" : j.trial.kind === "stripe" ? "Stripe" : "store"}${
                  j.trial.startedAt ? ` vanaf ${shortDate(j.trial.startedAt)}` : ""
                }${j.trial.over ? " (voorbij)" : j.trial.endsAt ? ` tot ${shortDate(j.trial.endsAt)}` : ""}`
              : "geen"
          }
        />
        <Field
          label="Kaart/mandaat"
          value={sub ? (sub.hasPaymentMethod ? "ja" : "nee - er kan niets worden afgeschreven") : "n.v.t."}
        />
        <Field label="Stripe-status" value={sub ? `${sub.status} (${report.stripe.mode})` : "geen abonnement"} />
      </dl>

      {report.referral && <ReferralSection referral={report.referral} />}

      {/* The money itself. A trial's EUR 0,00 invoice is marked, because it is
          what makes "heeft betaald" look true when nothing was collected. */}
      <div>
        <h4 className="flex items-center gap-1.5 text-[12.5px] font-bold text-ink">
          <CreditCard size={13} aria-hidden /> Facturen in Stripe
        </h4>
        {report.stripe.error ? (
          <p className="mt-1 text-[12px]" style={{ color: WARN }}>{report.stripe.error}</p>
        ) : report.stripe.invoices.length === 0 ? (
          <p className="mt-1 text-[12px] text-ink-muted">
            {report.stripe.customerId
              ? "Stripe heeft geen facturen voor deze klant."
              : "Dit account is nooit een Stripe-klant geworden - er is dus ook nooit iets afgeschreven."}
          </p>
        ) : (
          <ul className="mt-1.5 flex flex-col gap-1">
            {report.stripe.invoices.map(inv => (
              <li key={inv.id} className="flex flex-wrap items-center gap-2 text-[12px] tabular-nums text-ink-body">
                <Clock size={11} className="flex-none text-ink-faint" aria-hidden />
                <span className="text-ink-muted">{shortDate(inv.createdAt)}</span>
                <span className="font-semibold">{euros(inv.amountPaidCents, inv.currency)}</span>
                <span className={FLAG}>{(inv.status ?? "?").toUpperCase()}</span>
                {inv.isTrialInvoice && <span className={FLAG}>PROEF, GEEN BEDRAG</span>}
                {inv.hostedUrl && (
                  <a href={inv.hostedUrl} target="_blank" rel="noreferrer" className="text-teal hover:underline">
                    bekijk
                  </a>
                )}
              </li>
            ))}
          </ul>
        )}
        {paidInvoices.length === 0 && report.stripe.invoices.length > 0 && (
          <p className="mt-1.5 text-[12px] text-ink-muted">
            Geen enkele factuur is met een bedrag betaald - er is tot nu toe niets geïnd.
          </p>
        )}
      </div>
    </div>
  )
}

/**
 * "Uitnodigingen" in the billing panel: who invited this account, and whom it
 * invited. Answers "hoe komt deze persoon aan Pro via een link?" - a week for
 * entering someone's code, and a week for every friend who entered theirs
 * (at most four a month, lib/referralRules). Hidden when the account has
 * nothing to do with invites.
 */
function ReferralSection({ referral }: { referral: ReferralReport }) {
  const who = (p: { name: string | null; email: string | null }) => p.name?.trim() || p.email || "onbekend"
  if (!referral.invitedBy && referral.invitedTotal === 0) return null
  return (
    <div>
      <h4 className="flex items-center gap-1.5 text-[12.5px] font-bold text-ink">
        <Gift size={13} aria-hidden /> Uitnodigingen
      </h4>
      <p className="mt-1 text-[12px] text-ink-body">
        {referral.invitedBy
          ? `Uitgenodigd door ${who(referral.invitedBy)}${referral.invitedBy.claimedAt ? ` op ${shortDate(referral.invitedBy.claimedAt)}` : ""} - daarmee kreeg dit account een week Pro.`
          : "Heeft zelf geen code ingevuld."}
      </p>
      {referral.invitedTotal > 0 && (
        <>
          <p className="mt-1 text-[12px] text-ink-body">
            {referral.invitedTotal} {referral.invitedTotal === 1 ? "vriend heeft" : "vrienden hebben"} de code van dit account ingevuld; voor {referral.invitedCredited} is de week voor dit account verwerkt
            (maximaal 4 per 30 dagen, en niets bij een betalend account).
          </p>
          <ul className="mt-1.5 flex flex-col gap-1">
            {referral.invited.map(f => (
              <li key={f.id} className="flex flex-wrap items-center gap-2 text-[12px] text-ink-body">
                <Clock size={11} className="flex-none text-ink-faint" aria-hidden />
                <span className="text-ink-muted">{f.claimedAt ? shortDate(f.claimedAt) : "-"}</span>
                <span className="font-semibold">{who(f)}</span>
                <span className={FLAG}>{f.creditedAt ? "WEEK VERWERKT" : "NOG NIET VERWERKT"}</span>
              </li>
            ))}
          </ul>
          {referral.invitedTotal > referral.invited.length && (
            <p className="mt-1 text-[12px] text-ink-muted">En nog {referral.invitedTotal - referral.invited.length} oudere.</p>
          )}
        </>
      )}
    </div>
  )
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-[10.5px] font-semibold uppercase tracking-wide text-ink-faint">{label}</dt>
      <dd className="mt-[2px] break-words text-[12.5px] text-ink-body">{value}</dd>
    </div>
  )
}

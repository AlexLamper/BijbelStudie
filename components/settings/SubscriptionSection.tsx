"use client"

import { INTL_LOCALE } from "../../lib/i18n/locale";
import { tr, rich } from "../../lib/i18n";
import { useEffect, useState } from "react"
import { Loader2, CreditCard, PauseCircle, ArrowRight } from "lucide-react"
import { SkeletonBlock } from "../ui/skeletons"
import { PathArt } from "../learn/art/PathArt"
import { effectivePerMonth, euro, LEGACY_MONTHLY_CENTS } from "../../lib/pricing"
import { CONTROL_ARM, plansForArm, readPriceArm } from "../../lib/priceTest"
import { track, trackNow } from "../../lib/analytics"

/**
 * This panel sits on the /instellingen surface card, which follows the theme.
 * (It used to sit on a dark landscape, which is where the pale #FCD34D and
 * #FCA5A5 text came from - unreadable on white.)
 */
/** Error text. */
const DANGER_TEXT = "text-red-700 dark:text-red-400"

/** A quiet button on the card. */
const GHOST_BUTTON = "bs-btn bs-btn-s bs-btn-sm"

/** One row of the panel: the facts on the left, the one control on the right. */
const ROW = "flex flex-col gap-3 py-[14px] sm:flex-row sm:items-center sm:gap-4"

interface BillingState {
  /** ENTITLED, from any channel - Stripe, an app store, or an admin grant. */
  subscribed: boolean
  /** Which channel entitles them. Only "stripe" is billable from the website. */
  source: "stripe" | "apple" | "google" | "admin" | null
  /** Billed by us through Stripe. The portal, pause and cancel need this. */
  stripeSubscribed: boolean
  /** When an app-store entitlement lapses, if the store told us. */
  storeExpiresAt: string | null
  status: string | null
  interval: "weekly" | "monthly" | "annual" | null
  /** Price-test arm of the price they pay (lib/priceTest.ts); null = today's price. */
  priceArm?: string | null
  /** What they are charged per period, in cents (their own price, maybe an older one). */
  amountCents?: number | null
  currentPeriodEnd: string | null
  cancelAtPeriodEnd: boolean
  hasBillingIssue: boolean
  isPaused: boolean
  pausedUntil: string | null
}

/** What to call the store an entitlement came from, in Dutch. */
const STORE_LABEL: Record<"apple" | "google", string> = {
  apple: tr("components.settings.SubscriptionSection.de-app-store"),
  google: tr("components.settings.SubscriptionSection.google-play"),
}

const REASONS: { value: string; label: string }[] = [
  { value: "too_expensive",      label: tr("components.settings.SubscriptionSection.te-duur") },
  { value: "not_using",          label: tr("components.settings.SubscriptionSection.ik-gebruik-het-te-weinig") },
  { value: "missing_features",   label: tr("components.settings.SubscriptionSection.ik-mis-functies") },
  { value: "technical_problems", label: tr("components.settings.SubscriptionSection.technische-problemen") },
  { value: "temporary_break",    label: tr("components.settings.SubscriptionSection.ik-neem-even-pauze") },
  { value: "other",              label: tr("components.settings.SubscriptionSection.anders") },
]

function formatDate(value: string | null): string {
  if (!value) return ""
  return new Date(value).toLocaleDateString(INTL_LOCALE, {
    day: "numeric", month: "long", year: "numeric",
  })
}

/**
 * Subscription management. The cancel API existed but nothing in the app ever
 * called it, so the only way to stop paying was to contact support - which
 * reads as a dark pattern and generates chargebacks.
 *
 * Cancelling is two clicks and nothing gates it: Dutch and EU consumer rules
 * require ending a subscription to be no harder than starting one. The pause
 * offer and the reason question sit next to the cancel button rather than in
 * front of it - they are retention mechanisms, not steps in the flow - and the
 * reason is explicitly optional. A paused subscriber can cancel too; hiding the
 * button from them left the portal as their only exit.
 *
 * Every amount on this surface comes from lib/pricing.ts and not one word of
 * the wording has ever moved when it was restyled: the billed label, the
 * effective monthly figure and the saving are all derived there, where the EU
 * price-indication rules are answered once.
 *
 * What this panel calls "subscribed" is the ENTITLEMENT, not the Stripe flag.
 * /api/subscription/billing-state used to answer with the raw `subscribed`
 * field, which only Stripe writes, so a reader who bought Pro in the app
 * (RevenueCat -> `storePremium`) or an admin/comped account was told here that
 * they had no active subscription while the navbar badge, /profiel and every
 * paywall in the app read them as Pro. The route resolves it with
 * `resolveIsPro` now - the same helper lib/authOptions and /api/v1/me use - and
 * reports the channel in `source`, which is what the branch below keys the
 * Stripe-only controls off.
 *
 * The layout pass that grouped /instellingen changed three things here and
 * nothing else: the plan and its date read as a labelled list in that page's
 * row rhythm instead of as a paragraph, the reason radios are a real
 * fieldset/legend in two columns rather than a loose <p> over six labels, and
 * the confirmation - the one destructive step on the page - is a marked block
 * at reading size rather than a stack of 12px type. Every string, every
 * handler and every endpoint is untouched.
 */
export function SubscriptionSection() {
  const [state, setState] = useState<BillingState | null>(null)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [stage, setStage] = useState<"idle" | "confirm" | "done">("idle")
  const [reason, setReason] = useState<string>("")
  const [feedback, setFeedback] = useState("")
  const [error, setError] = useState("")

  const load = () => {
    // Best-effort reconcile first, then read local billing snapshot.
    fetch("/api/subscription/status")
      .catch(() => null)
      .then(() => fetch("/api/subscription/billing-state"))
      .then(r => (r.ok ? r.json() : null))
      .then(d => { if (d && !d.error) setState(d) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const openPortal = async () => {
    setBusy(true)
    try {
      const res = await fetch("/api/subscription/portal", { method: "POST" })
      const data = await res.json()
      if (data.url) window.location.assign(data.url)
      else { setError(data.error || tr("components.settings.SubscriptionSection.kon-het-portaal-niet-openen")); setBusy(false) }
    } catch {
      setError(tr("components.settings.SubscriptionSection.kon-het-portaal-niet-openen"))
      setBusy(false)
    }
  }

  const pause = async (months: number) => {
    setBusy(true)
    setError("")
    try {
      const res = await fetch("/api/subscription/pause", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ months }),
      })
      if (!res.ok) throw new Error((await res.json())?.error || tr("components.settings.SubscriptionSection.pauzeren-mislukt"))
      trackNow("subscription_paused", { months: String(months) })
      setStage("idle")
      load()
    } catch (e) {
      setError(e instanceof Error ? e.message : tr("components.settings.SubscriptionSection.pauzeren-mislukt"))
    } finally {
      setBusy(false)
    }
  }

  const confirmCancel = async () => {
    setBusy(true)
    setError("")
    try {
      const res = await fetch("/api/subscription/cancel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason, feedback }),
      })
      if (!res.ok) throw new Error((await res.json())?.error || tr("components.settings.SubscriptionSection.opzeggen-mislukt"))
      setStage("done")
      load()
    } catch (e) {
      setError(e instanceof Error ? e.message : tr("components.settings.SubscriptionSection.opzeggen-mislukt"))
    } finally {
      setBusy(false)
    }
  }

  if (loading) {
    return (
      <div className="pt-[14px]" role="status" aria-label={tr("components.settings.SubscriptionSection.abonnement-laden")}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <SkeletonBlock className={"h-3.5 w-52"} />
            <SkeletonBlock className={"h-3 w-36"} />
            <SkeletonBlock className={"h-3 w-44"} />
          </div>
          <SkeletonBlock className={"h-9 w-52 rounded-lg"} />
        </div>
        <div className="mt-5 border-t border-line-soft pt-4">
          <SkeletonBlock className={"h-3 w-40"} />
        </div>
      </div>
    )
  }

  if (!state?.subscribed) {
    return (
      <div className="content-in flex items-center gap-4 pt-[14px] max-sm:flex-wrap">
        <PathArt name="chestClosed" size={60} ground={false} />
        <p className="bs-body flex-1">{tr("components.settings.SubscriptionSection.je-hebt-op-dit-moment-geen")}</p>
        <a href="/abonnement?source=nav" className="bs-btn bs-btn-p">{tr("components.settings.SubscriptionSection.bekijk-pro")}<ArrowRight size={16} strokeWidth={2.4} aria-hidden />
        </a>
      </div>
    )
  }

  /* Pro, but not through us.
     `subscribed` above is the entitlement; everything below this point is the
     Stripe subscription we bill, pause and cancel. An account that is Pro
     through an app store or an admin grant has none of that, so it gets the
     facts and no controls it cannot use - offering the Stripe portal to an App
     Store subscriber opens a customer record with no subscription in it, and
     "Abonnement opzeggen" would cancel nothing while looking like it had.
     Gated on `stripeSubscribed`, not on `source`: an account that somehow has
     both must keep its exit from the one it actually pays for. */
  if (!state.stripeSubscribed) {
    const store = state.source === "apple" || state.source === "google" ? state.source : null

    return (
      <div className="content-in flex items-center gap-4 pt-[14px]">
        <PathArt name="chestOpen" size={60} ground={false} />
        <div className="min-w-0 flex-1">
          <p className="font-bold text-ink">
            {store
              ? tr("components.settings.SubscriptionSection.bijbelstudie-pro-via", { store: STORE_LABEL[store] })
              : tr("components.settings.SubscriptionSection.bijbelstudie-pro-via-je-account")}
          </p>
          <p className="bs-meta mt-0.5">
            {store
              ? tr("components.settings.SubscriptionSection.je-pro-toegang-komt-uit-je", { store: STORE_LABEL[store] })
              : tr("components.settings.SubscriptionSection.je-hebt-volledige-toegang-tot-alle")}
          </p>
          {store && state.storeExpiresAt && (
            <p className="bs-meta mt-0.5">{rich(tr("components.settings.SubscriptionSection.loopt-door-tot"), { storeExpiresAt: formatDate(state.storeExpiresAt) })}
            </p>
          )}
        </div>
      </div>
    )
  }

  const plans = plansForArm(readPriceArm(state.priceArm) ?? CONTROL_ARM)
  // Their own tariff: an existing subscriber keeps the price they took
  // (monthly €9,99, yearly €89,99), which is no longer what PLANS sells.
  const ownCents = state.amountCents ?? (state.interval === "annual" ? plans.annual.amountCents : state.interval === "weekly" ? plans.weekly.amountCents : LEGACY_MONTHLY_CENTS)
  const ownPeriod = state.interval === "annual" ? tr("components.settings.SubscriptionSection.per-jaar-in-een-keer-gefactureerd") : state.interval === "weekly" ? tr("components.settings.SubscriptionSection.per-week-wekelijks-gefactureerd") : tr("components.settings.SubscriptionSection.per-maand-maandelijks-gefactureerd")
  const plan = { billedLabel: `${euro(ownCents)} ${ownPeriod}` }

  return (
    <div className="content-in">
      {/* What you have now. The lines and their wording are untouched - only
          the row they sit in changed, so the plan reads on the left and its one
          control ends at the same right edge as every other control on the
          page. */}
      <div className={ROW}>
        <PathArt name="chestOpen" size={60} ground={false} />
        <div className="min-w-0 flex-1">
          <p className="font-bold text-ink">{rich(tr("components.settings.SubscriptionSection.bijbelstudie-pro"), { maandelijks: state.interval === "annual" ? tr("components.settings.SubscriptionSection.jaarlijks") : state.interval === "weekly" ? tr("components.settings.SubscriptionSection.wekelijks") : tr("components.settings.SubscriptionSection.maandelijks") })}
          </p>
          <p className="bs-meta mt-0.5">{plan.billedLabel}</p>
          {state.cancelAtPeriodEnd ? (
            <p className="bs-meta mt-0.5 !text-warn">{rich(tr("components.settings.SubscriptionSection.loopt-af-op"), { currentPeriodEnd: formatDate(state.currentPeriodEnd) })}
            </p>
          ) : state.currentPeriodEnd ? (
            <p className="bs-meta mt-0.5">{rich(tr("components.settings.SubscriptionSection.volgende-verlenging-op"), { currentPeriodEnd: formatDate(state.currentPeriodEnd) })}
            </p>
          ) : null}
        </div>

        <div className="flex flex-shrink-0 items-center sm:justify-end">
          <button onClick={openPortal} disabled={busy} className={GHOST_BUTTON}>
            <CreditCard size={16} aria-hidden />{tr("components.settings.SubscriptionSection.facturen-en-betaalgegevens")}</button>
        </div>
      </div>

      {error && (
        <p className={`mt-4 text-xs ${DANGER_TEXT}`}>{error}</p>
      )}

      {/* Cancellation. Stays available while paused: a paused subscriber must
          be able to end the subscription outright without going to Stripe. */}
      {!state.cancelAtPeriodEnd && (
        <div className="border-t border-line pt-[14px]">
          {stage === "idle" && (
            <button
              onClick={() => { setStage("confirm"); track("cancel_flow_opened") }}
              className="bs-link !text-ink-muted"
            >{tr("components.settings.SubscriptionSection.abonnement-opzeggen")}</button>
          )}

          {/* The one destructive step on this page, so it is marked as its own
              block on a darker ground and set at reading size rather than at
              12px. Not one word of it moved. */}
          {stage === "confirm" && (
            <div className="bs-a-rise space-y-4">
              <div>
                <h3 className="bs-h3 text-ink">{tr("components.settings.SubscriptionSection.abonnement-opzeggen")}</h3>
                <p className="bs-body mt-1 max-w-[640px]">{rich(tr("components.settings.SubscriptionSection.de-opzegging-gaat-in-aan-het"), { currentPeriodEnd: formatDate(state.currentPeriodEnd) })}</p>
              </div>

              {/* Optional, and labelled as such. Requiring feedback would make
                  cancelling harder than subscribing, which is what the rules
                  forbid; the answer rate matters less than the exit staying
                  open. A real fieldset/legend, so the six radios are one named
                  group instead of six unrelated controls under a paragraph. */}
              <fieldset className="min-w-0">
                <legend className="bs-meta !font-semibold">{tr("components.settings.SubscriptionSection.wil-je-ons-vertellen-waarom-optioneel")}</legend>
                <div className="mt-2 grid gap-y-1.5 sm:grid-cols-2 sm:gap-x-6">
                  {REASONS.map(r => (
                    <label key={r.value} className="flex cursor-pointer items-center gap-2.5 text-[13.5px] text-ink-body">
                      <input
                        type="radio"
                        name="cancel-reason"
                        value={r.value}
                        checked={reason === r.value}
                        onChange={() => setReason(r.value)}
                        className="h-[18px] w-[18px] accent-[#0D9488]"
                      />
                      {r.label}
                    </label>
                  ))}
                </div>
              </fieldset>

              <textarea
                value={feedback}
                onChange={e => setFeedback(e.target.value.slice(0, 1000))}
                placeholder={tr("components.settings.SubscriptionSection.wil-je-er-iets-aan-toevoegen")}
                aria-label={tr("components.settings.SubscriptionSection.toelichting-bij-het-opzeggen")}
                rows={3}
                className="bs-field block text-[14.5px] text-ink"
              />

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={confirmCancel}
                  disabled={busy}
                  className="bs-btn bs-btn-bad"
                >
                  {rich(tr("components.settings.SubscriptionSection.definitief-opzeggen"), { spin: busy && <Loader2 size={14} aria-hidden className="animate-spin" /> })}</button>
                <button
                  onClick={() => setStage("idle")}
                  className="bs-btn bs-btn-t"
                >{tr("components.settings.SubscriptionSection.toch-niet")}</button>
              </div>

              {/* Save offer, beside the exit rather than in front of it, and
                  deliberately styled quieter than the cancel button. */}
              {!state.isPaused && (
                <div className="space-y-3 border-t border-line pt-4">
                  <div className="flex items-start gap-2.5">
                    <PauseCircle size={20} aria-hidden className="mt-0.5 flex-shrink-0 text-teal" />
                    <div className="min-w-0">
                      <p className="bs-h3 text-ink">{tr("components.settings.SubscriptionSection.liever-even-pauzeren")}</p>
                      <p className="bs-meta mt-0.5">{tr("components.settings.SubscriptionSection.je-betaalt-tijdens-de-pauze-niets")}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {[1, 2, 3].map(m => (
                      <button key={m} onClick={() => pause(m)} disabled={busy} className={GHOST_BUTTON}>
                        {rich(tr("components.settings.SubscriptionSection.pauzeren"), { m: m, maanden: m === 1 ? tr("components.settings.SubscriptionSection.maand") : tr("components.settings.SubscriptionSection.maanden") })}</button>
                    ))}
                  </div>

                  {state.interval === "monthly" && ownCents * 12 > plans.annual.amountCents && (
                    <p className="bs-meta">{rich(tr("components.settings.SubscriptionSection.te-duur-op-het-jaarplan-betaal"), { annual: effectivePerMonth(plans.annual), amountCents: euro(ownCents * 12 - plans.annual.amountCents) })}</p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Outside the block above on purpose: the reload after cancelling flips
          cancelAtPeriodEnd, which used to unmount this confirmation unread. */}
      {stage === "done" && (
        <p role="status" className="bs-body bs-a-rise border-t border-line pt-[14px]">{rich(tr("components.settings.SubscriptionSection.je-abonnement-is-opgezegd-je-houdt"), { currentPeriodEnd: formatDate(state.currentPeriodEnd) })}</p>
      )}
    </div>
  )
}

export default SubscriptionSection

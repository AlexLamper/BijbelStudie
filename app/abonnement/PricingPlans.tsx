"use client"

/**
 * The interactive half of /abonnement: the two plan cards, the one button and
 * the checkout it starts. The left column (heading, what Pro includes) and the FAQ are server components in page.tsx, so they are in the
 * HTML for every visitor and crawler and never wait for the session check.
 *
 * A card only SELECTS a plan; the single button starts the checkout for the
 * selected one. The checkout call, the sign-up redirect and the `?plan=`
 * resume are the same code paths as before (lib/startCheckout.ts).
 */

import { tr, rich } from "../../lib/i18n";
import Link from "next/link"
import { Check, Loader2 } from "lucide-react"
import { useSession } from "next-auth/react"
import { useState, useEffect, useCallback } from "react"
import { useToast } from "../../hooks/use-toast"
import { useRouter, useSearchParams } from "next/navigation"
import {
  PLANS,
  RECOMMENDED,
  annualDeal,
  euro,
  type AnnualDeal,
  type BillingInterval,
} from "../../lib/pricing"
import { useLivePricesState } from "../../hooks/useLivePrices"
import AnnualDealLine from "../../components/pricing/AnnualDealLine"
import { PathArt } from "../../components/learn/art/PathArt"
import { signupForCheckoutHref, startCheckout as requestCheckout } from "../../lib/startCheckout"
import { track, trackNow } from "../../lib/analytics"
import { INTL_LOCALE } from "../../lib/i18n/locale"
import { Skeleton } from "../../components/kit/primitives"

/** What /api/trial answers. */
interface TrialStatus {
  signedIn: boolean
  isPro: boolean
  eligible: boolean
  trialDays: number
}

/** "€ 89,99": this page sets the amounts large, with the space Dutch typography puts after the sign. */
function spaced(amount: string): string {
  return INTL_LOCALE === "nl-NL" ? amount.replace("€", "€ ") : amount
}

const PLAN_COPY: Record<BillingInterval, { name: string; period: string }> = {
  annual: { name: tr("app.abonnement.PricingPlans.jaarlijks"), period: tr("app.abonnement.PricingPlans.per-jaar") },
  weekly: { name: tr("app.abonnement.PricingPlans.wekelijks"), period: tr("app.abonnement.PricingPlans.per-week") },
}

/** The filled or empty circle at the head of a plan card. Also marks the current plan for a Pro reader. */
function RadioMark({ selected }: { selected: boolean }) {
  return (
    <span
      aria-hidden
      className={`flex h-6 w-6 flex-none items-center justify-center rounded-full ${
        selected ? "bg-teal text-white" : "border-2 border-line-strong bg-surface"
      }`}
    >
      {selected && <Check size={14} strokeWidth={3} />}
    </span>
  )
}

function PlanOption({
  interval,
  amountCents,
  deal,
  selected,
  disabled,
  onSelect,
}: {
  interval: BillingInterval
  /** What this plan costs per period - the live Stripe price when known. */
  amountCents: number
  /** The yearly-vs-weekly comparison, from live prices only; null hides it. */
  deal: AnnualDeal | null
  selected: boolean
  disabled: boolean
  onSelect: () => void
}) {
  const copy = PLAN_COPY[interval]
  return (
    <label
      className={`bs-tile relative !flex w-full cursor-pointer items-center gap-[14px] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#0D9488] ${
        selected ? "bs-on !px-[17px] !py-[15px]" : "!px-[18px] !py-4"
      }`}
    >
      <input
        type="radio"
        name="abonnement-plan"
        value={interval}
        checked={selected}
        disabled={disabled}
        onChange={onSelect}
        className="sr-only"
      />

      {/* Stays on Jaarlijks whichever card is selected: it compares the two
          tariffs, it does not describe the selection. */}
      {interval === "annual" && deal && (
        <span className="bs-tag bs-pro absolute -top-3 right-4">{rich(tr("app.abonnement.PricingPlans.bespaar"), { savePercent: deal.savePercent, span: <span className="sr-only">{tr("app.abonnement.PricingPlans.ten-opzichte-van-wekelijks-betalen")}</span> })}
        </span>
      )}

      <RadioMark selected={selected} />

      <span className="min-w-0 flex-1">
        <span className="bs-h3 block text-ink">{copy.name}</span>
        {interval === "annual" ? (
          <AnnualDealLine deal={deal} className="bs-meta mt-0.5" />
        ) : (
          <span className="bs-meta mt-0.5 block">{tr("app.abonnement.PricingPlans.wekelijks-opzegbaar")}</span>
        )}
      </span>

      <span className="flex-none text-right">
        <span className="bs-h1 block tabular-nums text-ink">{spaced(euro(amountCents))}</span>
        <span className="bs-meta block">{copy.period}</span>
      </span>
    </label>
  )
}

/** Stands in for the plan column only - the left column and the FAQ are server-rendered and never wait. */
export function PricingSkeleton() {
  return (
    <div role="status" aria-label={tr("app.abonnement.PricingPlans.abonnement-laden")} className="flex w-full flex-col gap-[14px]">
      <Skeleton className="h-[22px] w-[116px]" />
      <Skeleton className="h-[91px] !rounded-[16px]" />
      <Skeleton className="h-[72px] !rounded-[16px]" />
      <Skeleton className="h-12 !rounded-[12px]" />
      <Skeleton className="mx-auto h-4 w-64" />
    </div>
  )
}

/** What a reader who already has Pro sees instead of the choice. */
function CurrentPlan() {
  return (
    <div className="w-full">
      <PathArt name="chestOpen" size={128} className="mx-auto mb-1.5" />
      <h2 className="bs-h2 mb-[14px] text-center text-ink">{tr("app.abonnement.PricingPlans.je-huidige-plan")}</h2>
      <div className="bs-tile bs-on !flex cursor-default items-center gap-[14px] !px-[19px] !py-[17px]">
        <RadioMark selected />
        <div className="min-w-0 flex-1">
          <p className="bs-h3 text-ink">{tr("app.abonnement.PricingPlans.bijbelstudie-pro")}</p>
          <p className="bs-meta">{tr("app.abonnement.PricingPlans.actief-op-dit-account")}</p>
        </div>
        <span className="bs-tag bs-pro">{tr("app.abonnement.PricingPlans.pro")}</span>
      </div>
      <p className="bs-meta mt-[14px] text-center">{rich(tr("app.abonnement.PricingPlans.facturen-pauzeren-of-opzeggen"), { link: <Link href="/instellingen?sectie=abonnement#instelling-abonnement" className="bs-link !text-[13px]">{tr("app.abonnement.PricingPlans.instellingen-abonnement")}</Link> })}
      </p>
    </div>
  )
}

export default function PricingPlans() {
  const { data: session, status } = useSession()
  const { toast } = useToast()
  const router = useRouter()
  const searchParams = useSearchParams()

  const sourceParam = searchParams.get("source")
  const planParam = searchParams.get("plan")
  const resumePlan: BillingInterval | null =
    planParam === "weekly" || planParam === "annual" ? planParam : planParam === "monthly" ? "weekly" : null

  const [selected, setSelected] = useState<BillingInterval>(resumePlan ?? RECOMMENDED)
  const [busy, setBusy] = useState(false)

  const signedIn = Boolean(session)
  // During the reverse trial the session says Pro, but nothing has been
  // bought: the plans stay on offer, with a line saying how the days run.
  const inReverseTrial = Boolean(session?.user?.proIsTrial)
  const sessionPro = Boolean(session?.user?.isSubscribed) && !inReverseTrial

  // The live Stripe prices of this reader's price-test arm (lib/priceTest.ts).
  // The cards wait for them, so no reader sees the control price flash by;
  // the constants only stand in when the request fails.
  const { prices: live, loaded: pricesLoaded } = useLivePricesState()
  const amounts: Record<BillingInterval, number> = {
    annual: live?.annual?.amountCents ?? PLANS.annual.amountCents,
    weekly: live?.weekly?.amountCents ?? PLANS.weekly.amountCents,
  }
  const deal = annualDeal(live?.weekly, live?.annual)
  const trialDaysLeft = session?.user?.trial
    ? Math.max(0, session.user.trial.daysTotal - session.user.trial.daysUsed)
    : 0

  // /api/trial runs the same checks as app/api/checkout (lib/trialEligibility.ts)
  // and the same `resolveIsPro` as the session, so one request answers both
  // "is this reader Pro after all" (the session can be older than a purchase)
  // and "will the checkout include the trial". Only asked for a signed-in
  // reader the session does not already call Pro: a guest's answer is a
  // constant (a new account has never had a trial; the check that binds is
  // the checkout's, after sign-up), and a Pro reader is not offered anything.
  const needsLookup = signedIn && !sessionPro
  const [trial, setTrial] = useState<TrialStatus | null>(null)
  const [checking, setChecking] = useState(needsLookup)
  useEffect(() => {
    if (!needsLookup) { setChecking(false); return }
    let cancelled = false
    setChecking(true)
    fetch("/api/trial", { cache: "no-store" })
      .then((res) => (res.ok ? (res.json() as Promise<TrialStatus>) : null))
      .catch(() => null)
      .then((data) => {
        if (cancelled) return
        setTrial(data)
        setChecking(false)
      })
    return () => { cancelled = true }
  }, [needsLookup])

  const isPro = sessionPro || (Boolean(trial?.isPro) && !inReverseTrial)
  // A failed lookup promises nothing: the button falls back to "Start met Pro".
  // A guest is promised nothing either. That used to be `true` - a new account
  // had never had a trial - but there is no trial any more (lib/promo.ts), and
  // a guest cannot be shown an offer that sign-up would not honour.
  const offersTrial = !isPro && signedIn && Boolean(trial?.eligible)

  useEffect(() => {
    // Wait for the prices too: /api/pricing assigns the price-test arm (and
    // sets its cookie) that the ingest route stamps on this event.
    if (status === "loading" || !pricesLoaded) return
    const allowed = [
      "sidebar_cta", "paywall_commentary", "paywall_ai", "paywall_plan", "nav", "direct", "landing",
      "personal_limit", "trial_recap",
    ]
    track("pricing_viewed", {
      source: sourceParam && allowed.includes(sourceParam) ? sourceParam : "direct",
      logged_in: session ? "yes" : "no",
    })
  }, [session, status, sourceParam, pricesLoaded])

  const startCheckout = useCallback(async (interval: BillingInterval) => {
    setBusy(true)
    try {
      trackNow("checkout_started", { interval })
      await requestCheckout(interval)
    } catch (err) {
      toast({
        title: tr("app.abonnement.PricingPlans.er-ging-iets-mis"),
        description:
          err instanceof Error && !(err instanceof TypeError)
            ? err.message
            : tr("app.abonnement.PricingPlans.afrekenen-mislukt-controleer-je-verbinding-en"),
        variant: "destructive",
      })
      setBusy(false)
    }
  }, [toast])

  const handleContinue = useCallback(() => {
    track("plan_selected", { interval: selected, logged_in: session ? "yes" : "no" })

    if (!session) {
      trackNow("signup_for_checkout", { interval: selected })
      router.push(signupForCheckoutHref(selected))
      return
    }

    void startCheckout(selected)
  }, [selected, session, router, startCheckout])

  // Back from sign-up with `?plan=`: carry on into the checkout the guest asked for.
  useEffect(() => {
    if (!session || checking || isPro) return
    if (!resumePlan) return
    if (busy) return

    router.replace("/abonnement")
    void startCheckout(resumePlan)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session, checking, isPro, resumePlan])

  if (status === "loading" || checking || !pricesLoaded) return <PricingSkeleton />
  if (isPro) return <CurrentPlan />

  return (
    <div className="w-full">
      <PathArt name="chestClosed" size={128} className="mx-auto mb-1.5" />
      <h2 id="kies-je-plan" className="bs-h2 text-center text-ink">{tr("app.abonnement.PricingPlans.kies-je-plan")}</h2>

      {inReverseTrial && (
        <p className="bs-meta mt-3 rounded-[12px] bg-teal-tint px-[14px] py-[11px] !text-ink-body">{rich(tr("app.abonnement.PricingPlans.je-gebruikt-nu-je-gratis-pro"), { dag: trialDaysLeft > 0
            ? tr("app.abonnement.PricingPlans.nog-waarop-je-bijbelstudie-opent", { dagen: trialDaysLeft === 1 ? tr("app.abonnement.PricingPlans.1-dag") : tr("app.abonnement.PricingPlans.dagen", { trialDaysLeft: trialDaysLeft }) })
            : tr("app.abonnement.PricingPlans.vandaag-is-je-laatste-dag") })}</p>
      )}

      <div role="radiogroup" aria-labelledby="kies-je-plan" className="mt-5 flex flex-col gap-[14px]">
        {(["annual", "weekly"] as const).map((interval) => (
          <PlanOption
            key={interval}
            interval={interval}
            amountCents={amounts[interval]}
            deal={deal}
            selected={selected === interval}
            disabled={busy}
            onSelect={() => setSelected(interval)}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={handleContinue}
        disabled={busy}
        aria-busy={busy}
        className="bs-btn bs-btn-p bs-btn-lg bs-btn-full mt-5"
      >
        {busy && <Loader2 size={18} strokeWidth={2.4} aria-hidden className="animate-spin" />}
        {offersTrial ? tr("app.abonnement.PricingPlans.probeer-dagen-gratis", { trialDays: trial?.trialDays }) : tr("app.abonnement.PricingPlans.start-met-pro")}
      </button>

      <p className="bs-meta mt-3 text-center">
        {rich(tr("app.abonnement.PricingPlans.altijd-opzegbaar-prijzen-incl-btw"), { nbsp: offersTrial && <>{tr("app.abonnement.PricingPlans.vandaag-0")}</> })}</p>
    </div>
  )
}

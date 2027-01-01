"use client"

import { INTL_LOCALE } from "../../lib/i18n/locale";
import { tr, rich } from "../../lib/i18n";
import * as DialogPrimitive from "@radix-ui/react-dialog"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCallback, useEffect, useState } from "react"
import { Check, Loader2, X } from "lucide-react"

import {
  PLANS,
  PRO_FEATURES,
  proLine,
  type ProLine,
  RECOMMENDED,
  annualDeal,
  euro,
  type BillingInterval,
} from "../../lib/pricing"
import type { ProFeature } from "../../lib/entitlements"
import { PRO_OFFER_EVENT, type ProOfferRequest, type ProOfferSurface } from "../../lib/proOffer"
import { signupForCheckoutHref, startCheckout } from "../../lib/startCheckout"
import { track, trackNow } from "../../lib/analytics"
import { useLivePrices } from "../../hooks/useLivePrices"
import AnnualDealLine from "./AnnualDealLine"

/** What /api/trial answers. */
interface TrialStatus {
  signedIn: boolean
  isPro: boolean
  eligible: boolean
  trialDays: number
}

/**
 * One answer per page load. Eligibility only changes through a checkout, and a
 * checkout leaves the page, so there is nothing to invalidate - and the Stripe
 * lookup behind it is not something to repeat on every paywall.
 */
let statusPromise: Promise<TrialStatus | null> | null = null

function fetchTrialStatus(): Promise<TrialStatus | null> {
  if (!statusPromise) {
    statusPromise = fetch("/api/trial", { cache: "no-store" })
      .then((res) => (res.ok ? (res.json() as Promise<TrialStatus>) : null))
      .catch(() => null)
      .then((status) => {
        // A failed lookup must not stick for the rest of the visit.
        if (!status) statusPromise = null
        return status
      })
  }
  return statusPromise
}

/** What /api/v1/reverse-trial answers, as far as the offer uses it. */
interface PersonalStatus {
  isPro: boolean
  limits: { limitedFeature: ProFeature | null } | null
  personal: { feature: ProFeature; headline: string | null; limitLine: string } | null
}

/**
 * The reader's own reverse-trial numbers, once per page load: they are frozen
 * when the trial ends, and the offer only leads with them after that.
 */
let personalPromise: Promise<PersonalStatus | null> | null = null

function fetchPersonal(): Promise<PersonalStatus | null> {
  if (!personalPromise) {
    personalPromise = fetch("/api/v1/reverse-trial", { cache: "no-store" })
      .then((res) => (res.ok ? (res.json() as Promise<PersonalStatus>) : null))
      .catch(() => null)
  }
  return personalPromise
}

/** Which feature a gate belongs to, to tell a personal limit from the normal one. */
const SURFACE_FEATURE: Partial<Record<ProOfferSurface, ProFeature>> = {
  ai_limit: "ai",
  note_limit: "notes",
  original_text: "study",
  commentary: "study",
  crossrefs: "study",
  tts: "audio",
  lessons: "studies",
}

/**
 * The PRO_FEATURES lines that belong to a feature, so a reader whose top
 * feature is the AI sees the AI line first, not a generic list.
 */
const FEATURE_LINES: Record<ProFeature, ProLine[]> = {
  studies: [],
  ai: ["ai"],
  notes: ["notes"],
  study: ["commentaries", "original", "crossrefs"],
  audio: ["audio"],
}

/** Energy is what a free account runs out of on the path, so it leads there. */
const STUDIES_LINE = tr("components.pricing.ProOfferDialog.onbeperkte-energie-om-te-oefenen")

function featuresFirst(feature: ProFeature | null): string[] {
  if (!feature) return PRO_FEATURES.slice(0, 4)
  const lead = [
    ...(feature === "studies" ? [STUDIES_LINE] : []),
    ...FEATURE_LINES[feature].flatMap((id) => proLine(id) ?? []),
  ]
  return [...lead, ...PRO_FEATURES.filter((line) => !lead.includes(line))].slice(0, 4)
}

/** The close controls appear after this long (Alex: the X fades in after about 3 seconds). */
const CLOSE_DELAY_MS = 3000

/** "30 september" - the day the first payment is taken if the trial runs out. */
function dayAfterTrial(days: number): string {
  const date = new Date(Date.now() + days * 86_400_000)
  return date.toLocaleDateString(INTL_LOCALE, { day: "numeric", month: "long" })
}

/**
 * The Pro offer, raised at the moment a reader reaches for something Pro: a
 * limit they just hit, a Pro control they just tapped (lib/proOffer.ts).
 *
 * Since 20 November 2026 it offers a purchase and nothing else: "Word Pro voor
 * EUR x", and Stripe charges at checkout. There is no proefperiode any more
 * (lib/promo.ts). Not a line of this component needed changing for that, which
 * is the whole point of the arrangement described below: the trial branches are
 * still here, they simply never run, because `eligible` comes from the server
 * and the server now says no to everyone.
 *
 * While the trial existed, the dialog offered it the way an app store would:
 * pick a plan, EUR 0 due today, and the first payment following automatically
 * when the week ended unless the reader cancelled - stated next to the button
 * with the date and the amount. Whether the trial applies is decided by the server
 * (app/api/checkout via lib/trialEligibility.ts); /api/trial only tells this
 * dialog what the checkout is going to do, so the promise on screen and the
 * charge cannot disagree. Once per account, ever: someone who already had the
 * trial - from the landing banner, the pricing page or here - is offered Pro
 * at the normal price instead.
 *
 * No countdown and no "alleen vandaag": the trial is always available to a new
 * account, so a deadline would be false (UCPD Annex I, point 7).
 *
 * Mounted once, in the root layout.
 */
export default function ProOfferDialog() {
  const router = useRouter()
  const [request, setRequest] = useState<ProOfferRequest | null>(null)
  const [status, setStatus] = useState<TrialStatus | null>(null)
  const [loadingStatus, setLoadingStatus] = useState(false)
  const [interval, setPlanInterval] = useState<BillingInterval>(RECOMMENDED)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [personal, setPersonal] = useState<PersonalStatus | null>(null)
  const [canClose, setCanClose] = useState(false)
  const live = useLivePrices()

  useEffect(() => {
    const onOffer = (event: Event) => {
      const detail = (event as CustomEvent<ProOfferRequest>).detail
      if (!detail) return
      setError(null)
      setBusy(false)
      setRequest(detail)
      setLoadingStatus(true)
      void Promise.all([fetchTrialStatus(), fetchPersonal()]).then(([next, mine]) => {
        setStatus(next)
        setPersonal(next?.signedIn ? mine : null)
        setLoadingStatus(false)
        // A gate that refused because of the reader's PERSONAL limit, not the
        // normal free one: counted per feature.
        const feature = SURFACE_FEATURE[detail.surface]
        if (feature && mine?.limits?.limitedFeature === feature && !mine.isPro) {
          track("personal_limit_hit", { feature })
        }
      })
    }
    window.addEventListener(PRO_OFFER_EVENT, onOffer)
    return () => window.removeEventListener(PRO_OFFER_EVENT, onOffer)
  }, [])

  // The offer can always be closed, but the close controls fade in after a
  // moment, so the reader takes in what they were offered first.
  useEffect(() => {
    if (!request) {
      setCanClose(false)
      return
    }
    const timer = window.setTimeout(() => setCanClose(true), CLOSE_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [request])

  // A reader who already has Pro reached a gate on a stale session (the page
  // was open when they upgraded). There is nothing to sell them; a reload
  // picks up the new session.
  useEffect(() => {
    if (request && status?.isPro) setRequest(null)
  }, [request, status])

  const close = useCallback(() => {
    if (!busy && canClose) setRequest(null)
  }, [busy, canClose])

  const trialDays = status?.trialDays ?? 7
  // A guest is offered the trial too: a new account has never had one, and the
  // checkout after sign-up checks it for real.
  const offersTrial = !loadingStatus && (status?.eligible ?? false)
  // Live Stripe prices; the constants only stand in until they arrive.
  const amountCents = (key: BillingInterval) => live?.[key]?.amountCents ?? PLANS[key].amountCents
  const deal = annualDeal(live?.weekly, live?.annual)
  const plan = { ...PLANS[interval], amountCents: amountCents(interval) }
  const billedLabel = (key: BillingInterval) =>
    key === "annual" ? tr("components.pricing.ProOfferDialog.per-jaar-in-een-keer-gefactureerd", { prijs: euro(amountCents(key)) }) : tr("components.pricing.ProOfferDialog.per-week-wekelijks-gefactureerd", { prijs: euro(amountCents(key)) })
  // After the reverse trial the offer leads with the reader's own top feature
  // and numbers ("Je stelde 9 vragen aan de AI in 3 dagen"), not a generic pitch.
  const mine = personal && !personal.isPro ? personal.personal : null

  const handleContinue = async () => {
    if (!request) return
    // The lookup failed: let the pricing page sort it out rather than guess
    // whether this is a guest.
    if (!status) {
      router.push(`/abonnement?source=${request.surface}`)
      setRequest(null)
      return
    }
    if (!status.signedIn) {
      router.push(signupForCheckoutHref(interval))
      setRequest(null)
      return
    }
    setBusy(true)
    setError(null)
    try {
      trackNow("checkout_started", { interval })
      await startCheckout(interval)
    } catch (err) {
      setError(
        err instanceof Error && !(err instanceof TypeError)
          ? err.message
          : tr("components.pricing.ProOfferDialog.afrekenen-mislukt-controleer-je-verbinding-en"),
      )
      setBusy(false)
    }
  }

  return (
    // After onboarding the offer stays hidden until the account is known: a
    // reader who already has Pro must never see it, not even for a moment.
    <DialogPrimitive.Root open={request !== null && !(request.surface === "onboarding" && (loadingStatus || status?.isPro))} onOpenChange={(open) => { if (!open) close() }}>
      <DialogPrimitive.Portal>
        {/* Above the note dialog (z-100/101) and the lesson window's header:
            the offer can be raised from inside either, and whatever the reader
            was doing stays open underneath. */}
        <DialogPrimitive.Overlay
          className="fixed inset-0 z-[130] bg-black/50
            data-[state=open]:animate-in data-[state=open]:fade-in-0
            data-[state=closed]:animate-out data-[state=closed]:fade-out-0
            motion-reduce:animate-none"
        />
        <DialogPrimitive.Content
          aria-describedby="pro-offer-summary"
          onEscapeKeyDown={(event) => { if (!canClose) event.preventDefault() }}
          onPointerDownOutside={(event) => { if (!canClose) event.preventDefault() }}
          className="bs-modal fixed left-1/2 top-1/2 z-[131] flex max-h-[calc(100dvh-40px)] w-[calc(100%-40px)] max-w-[440px]
            -translate-x-1/2 -translate-y-1/2 flex-col overflow-y-auto !pb-[18px] outline-none
            data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95
            motion-reduce:animate-none"
        >
          <DialogPrimitive.Close
            aria-label={tr("components.pricing.ProOfferDialog.sluiten")}
            aria-hidden={!canClose}
            tabIndex={canClose ? 0 : -1}
            disabled={busy || !canClose}
            className={`bs-icon-btn absolute right-3 top-3 !transition-opacity !duration-500 motion-reduce:!transition-none ${
              canClose ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <X size={20} aria-hidden />
          </DialogPrimitive.Close>

          <p className="bs-eyebrow">{tr("components.pricing.ProOfferDialog.bijbelstudie-pro")}</p>

          {/* The title waits for /api/trial rather than flipping from one
              promise to the other in front of the reader. */}
          <DialogPrimitive.Title className="bs-h1 mt-[5px] pr-9 text-ink">
            {loadingStatus ? (
              <>
                <span className="sr-only">{tr("components.pricing.ProOfferDialog.bijbelstudie-pro")}</span>
                <span className="block h-7 w-3/4 animate-pulse rounded bg-sunken" aria-hidden />
              </>
            ) : mine?.headline ? (
              `${mine.headline}.`
            ) : offersTrial ? (
              tr("components.pricing.ProOfferDialog.probeer-pro-dagen-gratis", { trialDays: trialDays })
            ) : request?.surface === "onboarding" ? (
              // The app's onboarding paywall title, one colour throughout.
              tr("components.pricing.ProOfferDialog.begin-direct-met-bijbelstudie")
            ) : (
              tr("components.pricing.ProOfferDialog.ga-verder-met-pro")
            )}
          </DialogPrimitive.Title>

          <p id="pro-offer-summary" className="bs-body mt-[5px] !text-ink-muted">
            {request?.reason ?? tr("components.pricing.ProOfferDialog.alles-om-een-gedeelte-grondig-te")}
          </p>
          {mine && !loadingStatus && (
            <p className="bs-body mt-[5px] !text-ink-muted">{rich(tr("components.pricing.ProOfferDialog.gratis-houd-je-met-pro-heb"), { limitLine: mine.limitLine, gratis: offersTrial ? tr("components.pricing.ProOfferDialog.en-de-eerste-dagen-zijn-gratis", { trialDays: trialDays }) : "" })}</p>
          )}

          {/* The full list lives on /abonnement ("Alles over Pro" below); a
              dialog raised mid-task only needs the headline reasons, not all
              eight - the first four cover what most readers reach for, and
              the reader's own top feature goes first. */}
          <ul className="mt-4 flex flex-col gap-2">
            {featuresFirst(mine?.feature ?? null).map((feature) => (
              <li key={feature} className="bs-body flex gap-[10px]">
                <Check size={18} strokeWidth={2.8} aria-hidden className="mt-0.5 flex-shrink-0 text-teal" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <fieldset className="mt-[18px] flex min-w-0 flex-col gap-[10px]">
            <legend className="sr-only">{tr("components.pricing.ProOfferDialog.kies-je-plan")}</legend>
            {(["annual", "weekly"] as const).map((key) => {
              const selected = interval === key
              return (
                <label
                  key={key}
                  className={`bs-tile !flex w-full cursor-pointer gap-3 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#0D9488] ${selected ? "bs-on" : ""}`}
                >
                  <input
                    type="radio"
                    name="pro-offer-plan"
                    value={key}
                    checked={selected}
                    onChange={() => setPlanInterval(key)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden
                    className={`mt-px h-[22px] w-[22px] flex-none rounded-full bg-surface ${selected ? "border-[6px] border-teal" : "border-2 border-line-strong"}`}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="bs-h3 text-ink">{key === "annual" ? tr("components.pricing.ProOfferDialog.jaarlijks") : tr("components.pricing.ProOfferDialog.wekelijks")}</span>
                      {key === "annual" && deal && <span className="bs-tag bs-teal">{rich(tr("components.pricing.ProOfferDialog.bespaar"), { savePercent: deal.savePercent })}</span>}
                    </span>
                    {key === "annual" && deal ? (
                      <AnnualDealLine deal={deal} className="bs-meta mt-0.5" />
                    ) : (
                      <span className="bs-meta mt-0.5 block tabular-nums">{billedLabel(key)}</span>
                    )}
                  </span>
                </label>
              )
            })}
          </fieldset>

          <button
            type="button"
            onClick={handleContinue}
            disabled={busy || loadingStatus}
            className="bs-btn bs-btn-p bs-btn-lg bs-btn-full mt-4 flex-none"
          >
            {busy && <Loader2 size={18} strokeWidth={2.4} className="animate-spin" aria-hidden />}
            {offersTrial ? tr("components.pricing.ProOfferDialog.start-dagen-gratis", { trialDays: trialDays }) : tr("components.pricing.ProOfferDialog.word-pro-voor", { amountCents: euro(plan.amountCents) })}
          </button>

          {/* The terms of the trial, beside the button that starts it: what is
              paid today, what is paid when and how much, and how to stop it. */}
          {!loadingStatus && (
            <p className="bs-small mt-[10px] text-center tabular-nums !leading-[1.55]">
              {offersTrial ? (
                <>{rich(tr("components.pricing.ProOfferDialog.vandaag-betaal-je-0-je-kiest"), { trialDays: dayAfterTrial(trialDays), amountCents: euro(plan.amountCents), week: interval === "annual" ? tr("components.pricing.ProOfferDialog.jaar") : tr("components.pricing.ProOfferDialog.week") })}</>
              ) : (
                <>{rich(tr("components.pricing.ProOfferDialog.het-abonnement-verlengt-automatisch-tot-je"), { interval: billedLabel(interval) })}</>
              )}
            </p>
          )}

          {error && (
            <p role="alert" className="mt-2 text-center text-[12.5px] text-danger">
              {error}
            </p>
          )}

          <div className="mt-[10px] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={close}
              disabled={busy || !canClose}
              aria-hidden={!canClose}
              tabIndex={canClose ? 0 : -1}
              className={`bs-btn bs-btn-t bs-btn-sm -ml-[14px] !text-ink-muted !transition-opacity !duration-500 motion-reduce:!transition-none ${
                canClose ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              {mine ? tr("components.pricing.ProOfferDialog.gratis-verder") : tr("components.pricing.ProOfferDialog.niet-nu")}
            </button>
            <Link
              href={`/abonnement?source=${mine ? "personal_limit" : (request?.surface ?? "direct")}`}
              onClick={() => setRequest(null)}
              className="bs-btn bs-btn-t bs-btn-sm -mr-[14px]"
            >{tr("components.pricing.ProOfferDialog.alles-over-pro")}</Link>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

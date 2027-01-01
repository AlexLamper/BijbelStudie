import { tr } from "../../../lib/i18n";
import { type NextRequest, NextResponse } from "next/server"
import stripe from "../../../lib/stripe"
import { getServerSession } from "next-auth"
import { authOptions } from "../../../lib/authOptions"
import connectMongoDB from "../../../lib/mongodb"
import User from "../../../models/User"
import { PRO_TRIAL_DAYS } from "../../../lib/promo"
import { resolveTrialEligibility } from "../../../lib/trialEligibility"
import { CONTROL_ARM, PRICE_ARM_COOKIE, PRICE_TEST_ID, stripePriceIdFor, type PriceArmId } from "../../../lib/priceTest"
import { resolvePriceArm } from "../../../lib/priceTestServer"
import { resolveArmPriceId } from "../../../lib/priceTestStripe"
import { tooMany } from '../../../lib/writeGuard';
import { LIMITS } from '../../../lib/limits';
import { BRAND } from "../../../lib/i18n/brand";

/**
 * Creates a Stripe Checkout session for the signed-in user.
 *
 * Two things this route deliberately does NOT accept from the client:
 *
 *  - a price id. It previously took `priceId` straight from the request body and
 *    passed it to Stripe, which let any caller subscribe at any price that
 *    existed in the account - including archived, discounted or €0 test prices.
 *    The client now sends only `interval`, and the price id is resolved from
 *    server configuration.
 *  - a customer id. It previously took `customerId` from the body and attached
 *    the checkout session to it, which let a caller bind a subscription to
 *    another person's Stripe customer and read their billing details through the
 *    returned session. The customer is now derived from the session user alone.
 */

const ALLOWED_ORIGIN = BRAND.origin

const corsHeaders = {
  "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
  "Access-Control-Allow-Methods": tr("app.api.checkout.route.post-options"),
  "Access-Control-Allow-Headers": tr("app.api.checkout.route.content-type"),
  "Access-Control-Allow-Credentials": "true",
}

export async function OPTIONS() {
  return new NextResponse(null, { headers: corsHeaders })
}

type Interval = "weekly" | "annual"

/**
 * "monthly" is no longer sold (11 Dec 2026). An old page or a stale link that
 * still sends it gets the weekly plan, which the page it lands on shows.
 */
function readInterval(value: unknown): Interval | null {
  if (value === "weekly" || value === "annual") return value
  if (value === "monthly") return "weekly"
  return null
}

/**
 * Server-side price resolution, per price-test arm (lib/priceTest.ts). The
 * control arm prefers the non-public variables and falls back to the
 * NEXT_PUBLIC_ ones the pricing page already uses, as before.
 */
async function priceIdFor(arm: PriceArmId, interval: Interval): Promise<string | undefined> {
  if (arm === CONTROL_ARM) return stripePriceIdFor(CONTROL_ARM, interval)
  // resolvePriceArm only hands out an arm whose prices resolve, so null here
  // is a Stripe hiccup; refuse rather than charge a price the page did not show.
  return (await resolveArmPriceId(arm, interval)) ?? undefined
}

function json(body: unknown, status = 200) {
  const response = NextResponse.json(body, { status })
  Object.entries(corsHeaders).forEach(([key, value]) => response.headers.set(key, value))
  return response
}

export async function POST(req: NextRequest) {
  try {
    // Authentication first: an anonymous checkout would create a subscription
    // with no account to attach the entitlement to.
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) {
      return json({ error: tr("app.api.checkout.route.niet-ingelogd"), code: "unauthenticated" }, 401)
    }

    const body = await req.json().catch(() => ({}))
    const interval = readInterval((body as { interval?: unknown }).interval)

    if (!interval) {
      return json({ error: tr("app.api.checkout.route.ongeldig-abonnement"), code: "bad_interval" }, 400)
    }

    const limited = await tooMany([[LIMITS.billingAccountHour, session.user.email]])
    if (limited) return limited

    // The price test: the arm comes from the account (or the guest cookie it
    // adopts), never from the request body - nobody can pick the cheaper arm.
    const priceArm = await resolvePriceArm({
      email: session.user.email,
      cookie: req.cookies.get(PRICE_ARM_COOKIE)?.value ?? null,
    })
    const priceId = await priceIdFor(priceArm.arm, interval)
    const testMetadata: Record<string, string> = priceArm.running
      ? { priceTest: PRICE_TEST_ID, priceArm: priceArm.arm }
      : {}
    if (!priceId) {
      console.error(`[checkout] No price configured for interval "${interval}"`)
      return json({ error: tr("app.api.checkout.route.configuratiefout"), code: "no_price" }, 500)
    }

    // Guard against a test price being used with a live key and vice versa - the
    // resulting Stripe error is otherwise very hard to read.
    const apiKeyMode = process.env.STRIPE_SECRET_KEY?.startsWith("sk_test_") ? "test" : "live"
    const price = await stripe.prices.retrieve(priceId)
    const priceMode = price.livemode ? "live" : "test"
    if ((apiKeyMode === "live") !== (priceMode === "live")) {
      console.error("[checkout] Stripe key/price mode mismatch")
      return json({ error: tr("app.api.checkout.route.configuratiefout"), code: "mode_mismatch" }, 500)
    }

    await connectMongoDB()
    const user = await User.findOne({ email: session.user.email })
    if (!user) {
      return json({ error: tr("app.api.checkout.route.gebruiker-niet-gevonden"), code: "no_user" }, 404)
    }

    // Refuse to start a second subscription for someone who already has one.
    if (user.subscribed && user.stripeSubscriptionId) {
      return json({ error: tr("app.api.checkout.route.je-hebt-al-een-actief-abonnement"), code: "already_subscribed" }, 409)
    }

    // Resolve (or create) the Stripe customer from the session user only.
    let stripeCustomerId: string | undefined = user.stripeCustomerId || undefined

    if (stripeCustomerId) {
      // A customer created in the other mode will not resolve; replace it rather
      // than failing the checkout.
      try {
        const existing = await stripe.customers.retrieve(stripeCustomerId)
        if (existing.deleted) stripeCustomerId = undefined
      } catch {
        stripeCustomerId = undefined
      }
    }

    if (!stripeCustomerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        name: user.name,
        metadata: { userId: user._id.toString() },
      })
      stripeCustomerId = customer.id

      // `updateOne` on the one field, not `user.save()`.
      //
      // This line is where the readChapters corruption came from. Saving the
      // whole hydrated document to store a single id made Mongoose serialise the
      // `readChapters` Map wholesale, and its own schema path `$*` went into the
      // update as a literal key - which then made every later full save of that
      // user throw. Writing the field we actually changed cannot touch anything
      // else, and it is the same discipline the billing writes already follow
      // (see the note in app/api/verify-subscription).
      await User.updateOne({ _id: user._id }, { $set: { stripeCustomerId: customer.id } })
      user.stripeCustomerId = customer.id
    }

    const origin = ALLOWED_ORIGIN

    // The free trial, which since 20 November 2026 nobody gets: there is no
    // proefperiode any more (lib/promo.ts `TRIALS_ENABLED`). The call stays
    // because lib/trialEligibility.ts is the one place that decides, so this
    // route and /api/trial can never put a different promise on the screen than
    // the one Stripe is asked to keep. It returns false for every account while
    // trials are off, and the session below is created without
    // `trial_period_days` - the first charge happens straight away.
    const trialEligible = await resolveTrialEligibility(user, stripeCustomerId)

    const stripeSession = await stripe.checkout.sessions.create({
      payment_method_types: ["card", "ideal", "bancontact", "sepa_debit"],
      line_items: [{ price: priceId, quantity: 1 }],
      mode: "subscription",
      // Dutch route names. These used to point at /success and /canceled, which
      // only resolved via a redirect.
      success_url: `${origin}/succes?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/geannuleerd?interval=${interval}`,
      customer: stripeCustomerId,
      allow_promotion_codes: true,
      billing_address_collection: "required",
      // Carried into the subscription so the webhook can resolve the account
      // even before stripeCustomerId has been written locally.
      subscription_data: {
        metadata: { userId: user._id.toString(), interval, ...testMetadata },
        // No `trial_period_days`. While trials were on, this is where the
        // "7 dagen gratis" promise was actually kept; now nothing is free and
        // Stripe charges the full amount at checkout. `trialEligible` is always
        // false (see above) - kept in a condition rather than deleted so
        // switching trials back on in lib/promo.ts needs no change here.
        ...(trialEligible ? { trial_period_days: PRO_TRIAL_DAYS } : {}),
      },
      metadata: { userId: user._id.toString(), interval, ...testMetadata },
      // Supports the 14-day withdrawal right: the customer actively agrees to
      // the terms, and Stripe stores the acceptance against the session, which
      // is where that evidence needs to live.
      //
      // Opt-in via env because Stripe rejects the whole session unless a Terms
      // of Service URL is set in Dashboard -> Settings -> Public details. Set
      // that URL to https://www.bijbelstudie.io/algemene-voorwaarden, then set
      // STRIPE_REQUIRE_TOS_CONSENT=true. Enabling it before the URL exists would
      // break live checkout.
      ...(process.env.STRIPE_REQUIRE_TOS_CONSENT === "true"
        ? { consent_collection: { terms_of_service: "required" as const } }
        : {}),
    })

    return json({ sessionId: stripeSession.id, url: stripeSession.url })
  } catch (error) {
    console.error("[checkout] Error creating checkout session:", error)
    // Never return the raw Stripe error to the browser - it can carry account
    // and configuration detail.
    return json({ error: tr("app.api.checkout.route.kon-de-betaling-niet-starten"), code: "stripe_error" }, 500)
  }
}

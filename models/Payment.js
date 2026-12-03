import mongoose from "mongoose";

/**
 * Money that came in through an app store, one row per payment.
 *
 * Stripe is NOT in here. Stripe keeps every charge it ever made and answers
 * for them in one call, so the payment log reads those live (lib/adminPayments)
 * rather than keeping a second copy that could drift. The stores are the other
 * way round: RevenueCat's webhook is the only moment this server ever hears
 * about an App Store or Play payment, and nothing in `User` records the
 * amount - `storePremium` has a platform and an expiry and no money at all.
 * Unless the delivery is written down as it arrives, that half of the income
 * leaves no trace here.
 *
 * `eventId` is RevenueCat's own event id, unique so a retried delivery cannot
 * book the same payment twice - the same guarantee WebhookEvent gives the
 * entitlement sync.
 */
const PaymentSchema = new mongoose.Schema(
  {
    provider: { type: String, required: true, enum: ["revenuecat"], default: "revenuecat" },
    eventId: { type: String, required: true },

    /** When the reader paid, as the store reported it. */
    paidAt: { type: Date, required: true },

    /**
     * What the reader was charged, in cents of [currency]. RevenueCat sends
     * the amount in the currency they paid in; `price` alone is converted to
     * the project's display currency, so both are kept and the log shows the
     * one the store actually took.
     */
    amountCents: { type: Number, default: null },
    currency: { type: String, default: null },

    /** RevenueCat's event type: INITIAL_PURCHASE, RENEWAL, ... */
    eventType: { type: String, default: "" },
    /** APP_STORE, PLAY_STORE, ... */
    store: { type: String, default: "" },
    productId: { type: String, default: "" },
    /** NORMAL, TRIAL, INTRO. A trial takes no money and says so in the log. */
    periodType: { type: String, default: "" },
    /** SANDBOX for a TestFlight or Play test purchase; PRODUCTION for real money. */
    environment: { type: String, default: "" },

    /** RevenueCat's app_user_id is the Mongo user id (lib/revenuecatSync). */
    appUserId: { type: String, default: "" },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    userName: { type: String, default: "" },
    userEmail: { type: String, default: "" },
  },
  { timestamps: true }
);

PaymentSchema.index({ provider: 1, eventId: 1 }, { unique: true });
PaymentSchema.index({ paidAt: -1 });

export default mongoose.models.Payment || mongoose.model("Payment", PaymentSchema);

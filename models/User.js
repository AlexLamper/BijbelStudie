import { SITE_TIME_ZONE } from '../lib/i18n/locale';
import mongoose from "mongoose"
import { DEFAULT_BIBLE, DEFAULT_COMMENTARY } from "../lib/i18n/content"

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    // Normalised so mongoose can't reintroduce the mixed-case duplicates the
    // app-side lookups already guard against - see lib/userLookup.ts.
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String }, // Optional for OAuth users
    resetToken: { type: String },
    resetTokenExpires: { type: Date },
    bio: { type: String },
    image: { type: String },
    // The picture the sign-in provider (Google) reported, kept apart from
    // `image` so an uploaded avatar (UserAvatar) is never overwritten by a
    // login and deleting the upload can fall back to it.
    providerImage: { type: String },
    streak: { type: Number, default: 0 },
    // The longest streak ever, kept by `$max` wherever `streak` is written.
    // Streak-gated ProgressTree items (lib/progressTree/catalog.ts) read this, so
    // an item earned with a 30-day run stays earned after the run breaks.
    longestStreak: { type: Number, default: 0 },
    lastStreakDate: { type: Date },
    freezeCount: { type: Number, default: 0 },
    // How many freezes the CURRENT run has spent, and which Dutch calendar days
    // ('YYYY-MM-DD') they covered. Both written only by lib/streakWrite.ts.
    // The balance a reader may spend is derived from the run - one freeze per
    // completed week minus `freezesUsedInRun` (lib/streak.ts `earnedFreezes`) -
    // because `freezeCount` on its own was incremented on the one day the
    // streak equalled a multiple of seven and believed ever after, so any
    // account whose streak moved by another route carried a long run with an
    // empty bank. `freezeDays` is what lets the week strip mark a covered day
    // as frozen instead of as a gap; it is capped by $slice.
    freezesUsedInRun: { type: Number, default: 0 },
    freezeDays: { type: [String], default: [] },
    // The run that most recently ENDED, and when. Written by lib/streak.ts via
    // both streak routes, read by the return-visit prompt on the dashboard:
    // once `streak` restarts at 1 the number the reader remembers is gone, and
    // "je reeks van 14 dagen is gestopt" only means something if we kept it.
    // `lostStreakSeenAt` is what stops the prompt appearing twice.
    lostStreak: { type: Number, default: 0 },
    lostStreakAt: { type: Date, default: null },
    lostStreakSeenAt: { type: Date, default: null },
    badges: { type: [String], default: [] },
    // Studies bookmarked from /studies/[id] ("Bewaren"). Ids only, written by
    // /api/v1/saved-studies with $addToSet / $pull - never by a save().
    savedStudies: { type: [String], default: [] },
    // Experience and level. XP is awarded by lib/gamification.ts, which weights
    // a studied passage far above a read one on purpose: the point of the app
    // is understanding a small portion, not covering a large one.
    xp: { type: Number, default: 0 },
    level: { type: Number, default: 1 },
    // The Ranglijst (lib/ranking.ts). Everyone takes part; `false` is stepping out.
    // No default on purpose: a missing `participate` is "never chosen".
    ranking: {
      participate: { type: Boolean },
    },
    // XP earned in the Dutch calendar month `key` ("2026-12"). Written only by
    // `addMonthXp`, next to the `$inc` of `xp`; a new month overwrites it.
    rankingMonth: {
      key: { type: String },
      xp: { type: Number },
    },
    // ProgressTree. Nothing about the tree's *shape* lives
    // here - that is a pure function of xp, level, lastStreakDate and the user
    // id, so an existing account renders its grown tree with no migration. All
    // this holds is "have we celebrated up to here yet" plus the two prefs, so
    // a level-up earned on the website is celebrated once, on whichever client
    // the user opens next, and not again on the other.
    // NAME: the feature is "Voortgang" (code: progressTree, lib/progressTree/).
    // This key keeps the old word on purpose - it is a stored field on live
    // production documents and the key installed app builds parse out of the
    // gamification payload. Renaming it would need a data migration plus a
    // dual-read window for old builds, so the boundary stays here: the field
    // and the wire key are `levensboom`, everything else is `progressTree`.
    levensboom: {
      lastSeenLevel: { type: Number, default: 1 },
      lastSeenAt: { type: Date },
      reducedMotion: { type: Boolean, default: false },
      disabled: { type: Boolean, default: false },
      // Display preference only (never a generator input): locks the scene's
      // time-of-day instead of following the device clock. 'auto' keeps the
      // existing clock-based behaviour.
      timeOfDay: { type: String, enum: ['auto', 'dawn', 'day', 'dusk', 'night'], default: 'auto' },
      // The studio choice. Ids from
      // lib/progressTree/catalog.ts; whether the account may *use* an id is
      // re-derived on every read, never stored, so a lapsed Pro item falls
      // back by itself and comes straight back on renewal.
      species: { type: String, default: 'eik' },
      scene: { type: String, default: 'waterbeken' },
      animal: { type: String, default: 'geen' },
      // No default on purpose: an unset ring means "never chosen", and
      // lib/progressTree/catalog.ts `defaultRingFor()` then gives a Pro account
      // the gold ring and everyone else teal. A stored value is a real choice.
      ring: { type: String },
      // When the reader planted their tree in onboarding; unset means the
      // studio still owes them its one-time intro.
      planted: { type: Date },
      introSeen: { type: Boolean, default: false },
      // Opt-in: /gebruiker/[id] is a 404 until this is on.
      publicProfile: { type: Boolean, default: false },
      // Catalog keys whose "Nieuw" dot the reader has already seen.
      seenItems: { type: [String], default: [] },
      // Growth v2's never-shrink floor (lib/progressTree/legacy.ts): the XP an
      // account had when it was first read after the launch, written once by a
      // conditional `$set` and never again. No defaults on purpose: `$exists`
      // is the "captured yet?" test, and a default would answer it wrongly.
      legacyXp: { type: Number },
      legacyAt: { type: Date },
    },
    subscribed: { type: Boolean, default: false },
    // An admin-granted Pro period that ends by itself. `subscribed` is the flag
    // everything gates on, so a grant sets that too; this is the date the daily
    // sweep in lib/compedPro.ts uses to take it away again. Null means the grant
    // is open-ended (the App Store review account, the plain "Pro activeren"
    // toggle), which is why expiry is opt-in rather than derived from a duration.
    compedProUntil: { type: Date, default: null },
    // Why a comped account has Pro (Alex, Dec 2026): "forever" (friends and
    // family, set by hand - no end date and no warning on /beheer), "admin_month"
    // (the "1 maand Pro cadeau" grant) or "referral" (a week through an invite
    // link). Cleared when the gift ends. No default: absent = unknown/older grant.
    compSource: { type: String, enum: ['forever', 'admin_month', 'referral'] },
    // Set by the Stripe reconcile when the account's Stripe customer has no
    // subscription at all: checkout opened, never finished, nothing paid.
    checkoutAbandonedAt: { type: Date },
    // Set when Pro was gifted - an admin grant or toggle, a referral week - and
    // again when such a gift lapses in the sweep, because the sweep clears
    // `compedProUntil`. An account with this date never gets the one-time
    // reverse trial for older accounts (Alex, Nov 2026: when a gift ends the
    // reader goes straight to the free limits). No default: absent = never.
    proGiftedAt: { type: Date },
    // Pro given from /beheer for a week or a month, or a week through an invite
    // link (`from`: the other person), waiting to be opened by the reader (lib/proGift.ts): the chest is shown once, `seenAt` ends it. No
    // defaults: absent = nothing to open.
    proGiftNotice: {
      span: { type: String, enum: ['week', 'month'] },
      count: { type: Number },
      grantedAt: { type: Date },
      seenAt: { type: Date },
      // Gone once the gift is opened, and with that person's account.
      from: {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        name: { type: String },
        image: { type: String },
        // 'inviter': their link was used; 'friend': they used this reader's link.
        role: { type: String, enum: ['inviter', 'friend'] },
        both: { type: Boolean },
      },
    },
    // The reverse trial (lib/reverseTrial.ts, rules in lib/reverseTrialRules.ts):
    // Pro for a new account's first three ACTIVE days, then a personal limit on
    // the feature it used most. No defaults anywhere on purpose - an account
    // created before the launch has no `reverseTrial` at all, and "never had
    // one" must stay distinguishable from "had one". Pro itself is granted
    // through `subscribed` + `compedProUntil` above, like any comp.
    reverseTrial: {
      startedAt: { type: Date },
      // Amsterdam calendar days ("YYYY-MM-DD") on which the account was used,
      // at most three. `default: undefined` so mongoose never writes an empty
      // array onto an account that has no trial.
      days: { type: [String], default: undefined },
      // Midnight after the third active day: when the Pro days end.
      endsAt: { type: Date },
      // Set once, when the trial is closed and the top feature frozen.
      endedAt: { type: Date },
      // What the reader used while the trial ran, website and app together.
      usage: {
        ai: { type: Number },
        notes: { type: Number },
        highlights: { type: Number },
        study: { type: Number },
        audio: { type: Number },
        // Lessons finished, and lesson steps worked through for the first time.
        lessons: { type: Number },
        lessonSteps: { type: Number },
        chapters: { type: Number },
      },
      // "studies" | "ai" | "notes" | "study" | "audio", or null when none was used.
      topFeature: { type: String, enum: ["studies", "ai", "notes", "study", "audio", null] },
      // "Je Pro-dagen zitten erop" was shown (on either client).
      recapSeenAt: { type: Date },
      // "new": an account created after the launch. "existing": the one-time
      // trial an older free account gets on its next visit. Absent = "new".
      origin: { type: String, enum: ["new", "existing"] },
      // "Je hebt 3 dagen Pro gekregen" was shown (existing accounts only).
      announceSeenAt: { type: Date },
      // An "existing" trial that should never have started: the account turned
      // out to have Pro of its own (admin, store or Stripe subscription, or a
      // store trial the server had not heard of yet). A voided trial is
      // invisible to both clients and never limits anything.
      voidedAt: { type: Date },
    },
    stripeCustomerId: { type: String },
    stripeSubscriptionId: { type: String },
    // --- Billing state, written by the Stripe webhook (app/api/webhooks/stripe).
    // `subscribed` stays the single boolean the rest of the app gates on; these
    // record *why* it has its current value, which is what the dashboard billing
    // banner, the pause flow and the annual upsell all need.
    // Mirrors Stripe's subscription.status verbatim so it can be compared without
    // translation.
    subscriptionStatus: {
      type: String,
      enum: ["active", "trialing", "past_due", "canceled", "unpaid", "paused", "incomplete", "incomplete_expired", null],
      default: null,
    },
    subscriptionInterval: { type: String, enum: ["weekly", "monthly", "annual", null], default: null },
    stripePriceId: { type: String },
    // Price-test arms this account was put in, by test id (lib/priceTest.ts).
    // Written once per test and never changed, so the reader sees the same
    // price on the website and in the app on every visit.
    priceTests: { type: mongoose.Schema.Types.Mixed, default: undefined },
    currentPeriodEnd: { type: Date, default: null },
    cancelAtPeriodEnd: { type: Boolean, default: false },
    // Set when an invoice first fails, cleared on the next successful payment.
    // Involuntary churn is silent without this - the user never learns the card
    // expired until access disappears.
    billingIssueSince: { type: Date, default: null },
    // Set while the subscription is paused via `pause_collection` instead of
    // cancelled outright.
    pausedUntil: { type: Date, default: null },
    // When the current subscription first started, so the month-3 annual upsell
    // can be timed without querying Stripe on every page load.
    subscriptionStartedAt: { type: Date, default: null },
    // When this account started its one free trial. Write-once: the checkout
    // route refuses a second trial while this is set, so cancelling and
    // re-subscribing during the next action week cannot yield another free
    // week. Never cleared, including when the Stripe subscription is deleted.
    proTrialUsedAt: { type: Date, default: null },
    // "Nodig een vriend uit" (lib/referral.ts, lib/referralRules.ts). None of
    // these has a default: a missing field is what "never" looks like, and a
    // default null on the sparse unique `referralCode` would index every account
    // under the same value.
    // This account's own code, created the first time the invite card loads.
    referralCode: { type: String, unique: true, sparse: true },
    // Who invited this account, and with which code. Set once, when the code is
    // entered; the code is kept separately so the trail survives the inviter
    // deleting their account.
    referredBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true, sparse: true },
    referredByCode: { type: String },
    referralClaimedAt: { type: Date },
    // When this account's activity was counted for its inviter. Set once, by the
    // conditional write in lib/referral.ts, so a reward can never be paid twice.
    referralCreditedAt: { type: Date },
    // When the app's hands-on onboarding guide paid its one-time XP. Set once,
    // by the conditional write in lib/onboardingGuide.ts, so a reinstall, a
    // second device or a replay from Profiel can never pay it twice. No
    // default: a missing field is what "not yet" looks like.
    onboardingGuideRewardedAt: { type: Date },
    // Free-text reason captured on the cancellation screen. Without it every
    // later retention decision is guesswork.
    cancellationReason: { type: String },
    cancellationFeedback: { type: String },
    // Suppresses the in-app annual upsell once the user has said no.
    annualUpsellDismissedAt: { type: Date, default: null },
    isAdmin: { type: Boolean, default: false },
    // --- Mobile (App Store / Play) additions. The website ignores all of
    // these; `subscribed` remains the Stripe-only flag it always was, and
    // effective Pro is the OR of the two (see lib/mobilePremium.ts).
    storePremium: { type: Boolean, default: false },
    storePremiumPlatform: { type: String, enum: ["apple", "google", null], default: null },
    storePremiumExpiresAt: { type: Date, default: null },
    // True while the store entitlement is a free trial (RevenueCat
    // `period_type: "trial"`). Store Pro during a trial is access, not revenue:
    // the admin's paying and conversion figures leave these accounts out.
    storeTrial: { type: Boolean, default: false },
    // Auto-renewal turned off (RevenueCat unsubscribe_detected_at): a trial
    // like this will not turn into a payment.
    storeCancelled: { type: Boolean, default: false },
    // The plan behind the store entitlement, from its product id. Lets the
    // cohort view estimate first-payment revenue without a RevenueCat call.
    storePremiumInterval: { type: String, enum: ["weekly", "monthly", "annual", null], default: null },
    // Write-once funnel dates for the cohort conversion view (lib/adminCohorts).
    // Never cleared, so a lapsed subscriber still counts as converted in the
    // cohort they signed up in.
    storeTrialStartedAt: { type: Date, default: null },
    // First moment any channel (Stripe or a store) reported a *paid* period,
    // i.e. not a trial. This is the numerator of signup-to-paid conversion.
    firstPaidAt: { type: Date, default: null },
    // Apple's `sub` claim. Stable across sign-ins even when the user hides
    // their email behind a private-relay address.
    appleId: { type: String, index: true, sparse: true },
    googleId: { type: String, index: true, sparse: true },
    // Where the account was made, for the admin's per-platform figures. Null
    // on accounts older than the field: unknown, never guessed as "web".
    signupPlatform: { type: String, enum: ["ios", "android", "web", "unknown", null], default: null },
    // Last time the account was used on each client, written at most once an
    // hour per platform by lib/clientPlatform.ts. Absent = never seen there.
    platformsSeenAt: {
      ios: { type: Date },
      android: { type: Date },
      web: { type: Date },
    },
    preferences: {
      language: { type: String },
      translation: { type: String, default: DEFAULT_BIBLE },
      commentary: { type: String, default: DEFAULT_COMMENTARY },
      intent: { type: String },
      // How the user answered onboarding's "Hoe studeer je het liefst?"
      // question: "guided" (begeleide studies) or "self" (zelf lezen). It
      // decides which item sits directly under Dashboard in the navigation - see
      // components/providers/study-style-provider.tsx.
      //
      // Deliberately NOT stored in `intent`, despite the name looking like an
      // exact fit. That field is already taken: the onboarding modal has always
      // written the *theme* choice into it, which is why live documents read
      // `intent: "system"`. Reusing it would have made two unrelated settings
      // overwrite each other on every pass through onboarding.
      //
      // Also deliberately without a default. Every account that predates this
      // question has no value here, and "never asked" has to stay
      // distinguishable from "asked, chose guided" - the reader falls back to
      // the guided order either way, which is the order the menu already had.
      studyStyle: { type: String, enum: ["guided", "self", null] },
      // The learning path: the study being followed and the onboarding
      // answer "hoe goed ken je de Bijbel" its suggestions come from.
      learnStudyId: { type: String },
      learnLevel: { type: String, enum: ["beginner", "stories", "regular", "years", null] },
      onboardingCompleted: { type: Boolean, default: false },
      // The app's onboarding guide was walked or closed (the website's own tour
      // was removed). The app writes it through /api/v1/preferences and reads
      // it back on sign-in, so a second device or a reinstall does not start
      // the guide again.
      tourCompleted: { type: Boolean, default: false },
      fontSize: { type: String, default: "base" },
      fontFamily: { type: String, default: "sans" },
      lineHeight: { type: String, default: "relaxed" },
      letterSpacing: { type: String, default: "normal" },
      highContrast: { type: Boolean, default: false },
      showVerseNumbers: { type: Boolean, default: true },
      ttsVoice: { type: String, default: "bram" },
      // Daily reading reminder. The notification itself is still scheduled
      // locally by the Flutter app (no push certificates, no cron); storing the
      // time here is what lets the website show and change it, and lets a new
      // device pick up the user's existing choice instead of starting blank.
      reminderEnabled: { type: Boolean, default: false },
      // Minutes past local midnight, matching the app's `app.dailyReminderMinutes`.
      reminderMinutes: { type: Number, default: 480 },
      reminderTimezone: { type: String, default: SITE_TIME_ZONE },
      updatedAt: { type: Date },
    },
    lastReadChapter: {
      book: { type: String },
      chapter: { type: Number },
      version: { type: String },
      commentary: { type: String },
      updatedAt: { type: Date }
    },
    readChapters: { type: Map, of: [Number], default: {} },
    // --- Retention (lib/dailyGoal.ts, lib/winback.ts). All additive: a
    // document without these reads as "goal not chosen yet, mail allowed,
    // nothing sent", which is exactly what every existing account is.
    //
    // The daily goal in minutes (5/10/15/20), picked in setup or Settings and
    // shared by web and app. `day` is the reader's own local calendar day the
    // `seconds` counter belongs to; a report for a later day restarts it, one
    // for an earlier day is ignored. `reachedDay` is what makes the goal pay
    // its XP and fire its event once per day, whichever client got there.
    dailyGoal: {
      minutes: { type: Number, default: null },
      day: { type: String, default: null },
      seconds: { type: Number, default: 0 },
      reachedDay: { type: String, default: null },
      updatedAt: { type: Date },
    },
    // Engagement email switches. Opt-out: absent means on. `all: false` is the
    // footer's "Alle e-mails uitzetten" and wins over every type below it.
    emailPrefs: {
      winback: { type: Boolean, default: true },
      all: { type: Boolean, default: true },
      updatedAt: { type: Date },
    },
    // Win-back mail bookkeeping. `awayFrom` is the last-active instant the
    // current absence is measured from; `stage` the highest stage (3, 7, 14)
    // already sent for it. Coming back moves the last-active instant, which is
    // what starts a fresh absence at stage 0.
    winback: {
      awayFrom: { type: Date, default: null },
      stage: { type: Number, default: 0 },
      sentAt: { type: Date, default: null },
    },
  },
  { timestamps: true },
)

// The Ranglijst, this month and ever, in the order of the list. Everyone takes
// part unless they stepped out, so those few are filtered while walking it.
UserSchema.index(
  { "rankingMonth.key": 1, "rankingMonth.xp": -1, _id: 1 },
  { name: "ranking_month_everyone" },
)
UserSchema.index(
  { xp: -1, _id: 1 },
  { name: "ranking_all_everyone" },
)

/**
 * Last line of defence for `readChapters`.
 *
 * That field is a `Map` of book name to chapter numbers, and the map key is the
 * one part of this document a request has ever been able to choose. A key that
 * is `$`-prefixed or dotted is not merely bad data: Mongoose refuses to save a
 * document containing one, so a single junk key makes EVERY later `save()` on
 * that user throw - profile edits, reading progress, and at one point the Pro
 * entitlement write as well.
 *
 * The two routes that write chapter keys validate them (lib/readingProgress
 * `isSafeBookKey`), and the billing writes have moved to targeted `updateOne`s.
 * This hook exists because neither of those helps against the other way the key
 * appears: a full-document `save()` can serialise the map's own schema path,
 * `$*`, into the update as a literal key. That is how it happened in production
 * on 2026-08-29 - a `user.save()` in the checkout route, moments before the
 * Stripe session was created.
 *
 * So rather than trusting every present and future call site to be careful, the
 * model drops structurally invalid entries on the way out. A save can no longer
 * poison the document it is saving, and a document that was already poisoned
 * heals itself the next time anything saves it.
 */
UserSchema.pre("save", function stripInvalidReadChapterKeys(next) {
  const map = this.readChapters
  if (map && typeof map.forEach === "function") {
    const invalid = []
    map.forEach((chapters, book) => {
      const keyOk =
        typeof book === "string" &&
        book.length > 0 &&
        !book.startsWith("$") &&
        !book.includes(".")
      const valueOk =
        Array.isArray(chapters) &&
        chapters.every((n) => typeof n === "number" && Number.isFinite(n))
      if (!keyOk || !valueOk) invalid.push(book)
    })

    if (invalid.length > 0) {
      for (const book of invalid) map.delete(book)
      this.markModified("readChapters")
      console.warn(
        `[user] Ongeldige readChapters-sleutels verwijderd bij het opslaan: ${invalid.join(", ")}`
      )
    }
  }
  next()
})

export default mongoose.models.User || mongoose.model("User", UserSchema)

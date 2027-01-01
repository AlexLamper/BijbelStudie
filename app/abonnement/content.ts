import { tr } from "../../lib/i18n";
import { PLANS, annualSaving, perYear } from "../../lib/pricing";
import {
  FREE_AI_DAILY_CAP,
  FREE_GROUP_LIMIT,
  FREE_NOTE_LIMIT,
  PERSONAL_LIMIT_SUMMARY,
  PRO_AI_DAILY_CAP,
} from "../../lib/entitlements";

/**
 * The part of /abonnement that is not the offer: the questions people ask
 * before they pay, shown under the two columns (app/abonnement/page.tsx).
 *
 * Why this exists: Google crawled /abonnement and declined to index it. The
 * server HTML carried ~216 words, most of them the app shell's navigation, and
 * everything the page said about the plans was already on the indexed home
 * page (/#prijzen). This copy is what the page has that no other page has - the
 * per-feature line between free and Pro, and the billing facts from the terms.
 * The offer above it is deliberately short, so the FAQ is where that lives.
 *
 * Every claim is checked against the code that enforces it, not against what
 * would read well:
 *  - commentary preview: lib/proContent.ts (`FREE_COMMENTARY_CHARS`, KingComments
 *    always free via `isAlwaysFreeCommentary`)
 *  - grondtekst preview: lib/proContent.ts (`FREE_ORIGINAL_VERSES` = 1)
 *  - AI, notes, groups: lib/entitlements.ts, enforced by the website routes
 *    (app/api/ai/chat, app/api/notes, app/api/groepen) AND the app's v1 routes
 *  - voorlezen: app/api/tts serves the natural (cloud) voices to Pro only
 *  - streak protection: lib/streak.ts spends a freeze only for a Pro reader
 *  - trial: lib/promo.ts `PRO_TRIAL_DAYS`, once per account (lib/trialEligibility.ts)
 *  - the free Pro days and the personal limit: lib/entitlements.ts
 *    (REVERSE_TRIAL_DAYS, TINY_*), enforced by the same routes as the free
 *    limits and counted in lib/reverseTrial.ts; the lesson limit by
 *    lib/lessonAllowance.ts on every route that serves or writes a lesson
 *  - payment methods: app/api/checkout/route.ts `payment_method_types`
 *  - pause 1-3 months: app/api/subscription/pause/route.ts (Stripe only)
 *  - cancel, withdrawal, App Store: app/i18n/locales/nl/terms-of-service.json
 * tests/abonnementContent.test.ts pins the numbers to those sources.
 *
 * Prices come from lib/pricing.ts only. No "was"-price, no deadline: the one
 * comparison made (annual vs. twelve monthly payments) is between two tariffs
 * that are both genuinely charged, which is what lib/pricing.ts allows.
 */

/** "één groep" rather than "1 groepen" in running text. */
const groupsLed = FREE_GROUP_LIMIT === 1 ? tr("app.abonnement.content.een-groep") : tr("app.abonnement.content.groepen", { count: FREE_GROUP_LIMIT });

const WEEKLY = PLANS.weekly;
const ANNUAL = PLANS.annual;

/**
 * The FAQ, rendered visibly on the page and emitted as the page's only
 * FAQPage node (app/abonnement/layout.tsx). Answers are plain text so the
 * visible copy and the structured data are the same string.
 */
export const ABONNEMENT_FAQ: { q: string; a: string }[] = [
  {
    q: tr("app.abonnement.content.is-bijbelstudie-gratis-te-gebruiken"),
    a: tr("app.abonnement.content.ja-met-een-gratis-account-lees", { fREE_AI_DAILY_CAP: FREE_AI_DAILY_CAP, fREE_NOTE_LIMIT: FREE_NOTE_LIMIT, pRO_AI_DAILY_CAP: PRO_AI_DAILY_CAP, groupsLed: groupsLed }),
  },
  {
    q: tr("app.abonnement.content.ik-had-eerder-gratis-pro-dagen"),
    a: tr("app.abonnement.content.nieuwe-accounts-krijgen-geen-gratis-pro", { pERSONAL_LIMIT_SUMMARY: PERSONAL_LIMIT_SUMMARY }),
  },
  {
    q: tr("app.abonnement.content.wat-kost-bijbelstudie-pro"),
    a: tr("app.abonnement.content.pro-kost-of-de-prijzen-zijn", { billedLabel: WEEKLY.billedLabel, billedLabel2: ANNUAL.billedLabel, wEEKLY: perYear(WEEKLY), annualSaving: annualSaving() }),
  },
  {
    q: tr("app.abonnement.content.kan-ik-pro-eerst-gratis-proberen"),
    a: tr("app.abonnement.content.er-is-geen-proefperiode-het-gratis"),
  },
  {
    q: tr("app.abonnement.content.hoe-zeg-ik-mijn-abonnement-op"),
    a: tr("app.abonnement.content.via-instellingen-onder-abonnement-je-hoeft"),
  },
  {
    q: tr("app.abonnement.content.kan-ik-mijn-abonnement-pauzeren-in"),
    a: tr("app.abonnement.content.ja-voor-een-twee-of-drie"),
  },
  {
    q: tr("app.abonnement.content.welke-betaalmethoden-kan-ik-gebruiken"),
    a: tr("app.abonnement.content.ideal-bancontact-sepa-incasso-en-creditcard"),
  },
  {
    q: tr("app.abonnement.content.ik-heb-pro-in-de-app"),
    a: tr("app.abonnement.content.ja-log-op-de-website-in"),
  },
  {
    q: tr("app.abonnement.content.kan-ik-mijn-geld-terugkrijgen"),
    a: tr("app.abonnement.content.binnen-14-dagen-na-het-afsluiten"),
  },
];

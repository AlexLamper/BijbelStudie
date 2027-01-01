/**
 * Single source of truth for what BijbelStudie Pro costs and how that price is
 * phrased. Every surface that shows a price - the pricing page, the sidebar CTA,
 * the AI-limit prompt, the commentary paywall - reads from here, so a price
 * change is one edit and the weekly/daily framing can never drift out of sync
 * with the amount actually charged.
 *
 * Legal note: the per-week and per-day figures are derived, not billed. The EU
 * Omnibus rules and the Dutch price-indication rules require the amount actually
 * charged and its billing period to be shown alongside any such framing, which
 * is why every plan below carries an explicit `billedLabel`.
 */

import { tr } from "./i18n";
import { HAS_COMMENTARIES } from "./i18n/content";
import { INTL_LOCALE } from "./i18n/locale";
import { FREE_AI_DAILY_CAP, FREE_CROSS_REFS, PRO_AI_DAILY_CAP } from "./entitlements";

export type BillingInterval = "weekly" | "annual";

export interface Plan {
  interval: BillingInterval;
  /** Amount charged per billing period, in euro cents. */
  amountCents: number;
  /** What Stripe charges, spelled out. Must always be shown next to any derived figure. */
  billedLabel: string;
  priceIdEnv: string;
}

/**
 * Since 11 Dec 2026 Pro is sold per week (€4,99) or per year (€79,99), the
 * same plans as in the app. Existing subscribers stay on the Stripe Price they
 * subscribed with (monthly €9,99, yearly €89,99) and are never migrated -
 * Stripe keeps charging the Price a subscription was created with, so
 * grandfathering needs no code, only that we never call
 * `subscriptions.update` with a new price on them.
 */
export const PLANS: Record<BillingInterval, Plan> = {
  annual: {
    interval: "annual",
    amountCents: 7999,
    billedLabel: tr("lib.pricing.per-jaar-in-een-keer-gefactureerd", { bedrag: euro(7999) }),
    priceIdEnv: "STRIPE_ANNUAL_PRICE_ID_V2",
  },
  weekly: {
    interval: "weekly",
    amountCents: 499,
    billedLabel: tr("lib.pricing.per-week-wekelijks-gefactureerd", { bedrag: euro(499) }),
    priceIdEnv: "STRIPE_WEEKLY_PRICE_ID",
  },
};

/**
 * The monthly plan that is no longer sold. Only for readers who still have
 * it: the "stap over op jaarlijks" notice compares their own tariff with the
 * yearly plan.
 */
export const LEGACY_MONTHLY_CENTS = 999;

/** The plan the pricing page leads with. */
export const RECOMMENDED: BillingInterval = "annual";

const MONTHS_PER_YEAR = 12;
const WEEKS_PER_YEAR = 52;
const DAYS_PER_YEAR = 365;

/** Two decimals, in the notation of the language. In Dutch without the space Intl puts after the sign. */
export function euro(cents: number): string {
  if (INTL_LOCALE === "nl-NL") return `€${(cents / 100).toFixed(2).replace(".", ",")}`;
  return new Intl.NumberFormat(INTL_LOCALE, { style: "currency", currency: "EUR" }).format(cents / 100);
}

function annualisedCents(plan: Plan): number {
  return plan.interval === "annual"
    ? plan.amountCents
    : plan.amountCents * WEEKS_PER_YEAR;
}

/** What a year of this plan costs, e.g. weekly = €259,48. */
export function perYear(plan: Plan): string {
  return euro(Math.round(annualisedCents(plan)));
}

/** Headline framing. Rounded to the cent so the number stays checkable. */
export function perWeek(plan: Plan): string {
  return euro(Math.round(annualisedCents(plan) / WEEKS_PER_YEAR));
}

export function perDay(plan: Plan): string {
  return euro(Math.round(annualisedCents(plan) / DAYS_PER_YEAR));
}

/** Effective monthly cost of the annual plan, e.g. €6,67. */
export function effectivePerMonth(plan: Plan): string {
  return euro(Math.round(annualisedCents(plan) / MONTHS_PER_YEAR));
}

/** Absolute euro saving of annual vs paying weekly for a year. */
export function annualSaving(): string {
  return euro(annualisedCents(PLANS.weekly) - annualisedCents(PLANS.annual));
}

/** Saving of annual vs the legacy monthly plan, for readers still on it. */
export function annualSavingVsLegacyMonthly(): string {
  return euro(LEGACY_MONTHLY_CENTS * MONTHS_PER_YEAR - PLANS.annual.amountCents);
}

/** Discount of annual vs weekly, as a whole percentage, rounded down. */
export function annualDiscountPercent(): number {
  const weekly = annualisedCents(PLANS.weekly);
  return Math.floor(((weekly - annualisedCents(PLANS.annual)) / weekly) * 100);
}

/**
 * Every entry must name something the code actually withholds from a free
 * account - this list is what the pricing page, the Pro offer dialog and the
 * plan cards promise. Checked against the code, not against what reads well:
 *  - commentaries: lib/proContent.ts (`gateCommentary`, KingComments stays free)
 *  - grondtekst: lib/proContent.ts (`FREE_ORIGINAL_VERSES`) and the per-verse
 *    grondtekst in the lesson, which is Pro only (components/study/flow/PassageReader)
 *  - AI, notes, groups: lib/entitlements.ts, enforced by the web AND app routes
 *  - kruisverwijzingen: lib/proContent.ts (`gateCrossRefs`, `FREE_CROSS_REFS`)
 *  - voorlezen: app/api/tts refuses the cloud voices without Pro
 *  - streak protection: lib/streak.ts spends a freeze only for a Pro reader
 * Two claims were removed earlier for failing that test ("Historische context
 * en kaarten" is free for everyone, and the AI is capped, so never
 * "onbeperkt"), and "Prioriteit bij ondersteuning" was removed because nothing
 * in the code or the support process gives Pro a queue of its own.
 */
const PRO_LINES = [
  ["commentaries", tr("lib.pricing.matthew-henry-calvijn-dachsel-en-de"), tr("lib.pricing.alle-vijf-de-commentaren")],
  ["original", tr("lib.pricing.grondtekst-hebreeuws-en-grieks-bij-elk"), tr("lib.pricing.grondtekst-bij-elk-vers")],
  ["ai", tr("lib.pricing.ai-vragen-per-dag-i-p", { pRO_AI_DAILY_CAP: PRO_AI_DAILY_CAP, fREE_AI_DAILY_CAP: FREE_AI_DAILY_CAP }), tr("lib.pricing.ai-vragen-per-dag", { pRO_AI_DAILY_CAP: PRO_AI_DAILY_CAP })],
  ["notes", tr("lib.pricing.onbeperkt-notities-op-de-website-en"), tr("lib.pricing.onbeperkt-notities")],
  ["crossrefs", tr("lib.pricing.alle-kruisverwijzingen-bij-elk-vers-i", { fREE_CROSS_REFS: FREE_CROSS_REFS }), tr("lib.pricing.alle-kruisverwijzingen")],
  ["groups", tr("lib.pricing.zoveel-studiegroepen-leiden-als-je-wilt"), tr("lib.pricing.onbeperkt-groepen-leiden")],
  ["audio", tr("lib.pricing.voorlezen-met-natuurlijke-stemmen"), tr("lib.pricing.voorlezen-met-natuurlijke-stemmen")],
  ["streak", tr("lib.pricing.streakbescherming-als-je-een-dag-mist"), tr("lib.pricing.streakbescherming")],
  ["energy", tr("lib.pricing.onbeperkte-energie-om-te-oefenen"), tr("lib.pricing.onbeperkte-energie")],
] as const;
export type ProLine = (typeof PRO_LINES)[number][0];

/** What this language really has: no commentaries, no line about them. */
const SHOWN = PRO_LINES.filter(([id]) => id !== "commentaries" || HAS_COMMENTARIES);

export const PRO_FEATURES: string[] = SHOWN.map(([, long]) => long);

/**
 * The same nine entitlements in the same order, worded for /abonnement's
 * two-column list, where a line has room for about thirty characters. Not a
 * second list of claims: every entry is the PRO_FEATURES line at the same
 * index with the comparison dropped, so the rule above covers it too
 * (tests/abonnementContent.test.ts keeps the two the same length).
 */
export const PRO_FEATURES_SHORT: string[] = SHOWN.map(([, , short]) => short);

/** One line by name, or null when this language does not have it. */
export function proLine(id: ProLine, form: "long" | "short" = "long"): string | null {
  const line = SHOWN.find(([key]) => key === id);
  return line ? line[form === "long" ? 1 : 2] : null;
}

/**
 * The yearly plan as a deal against paying weekly, from two LIVE prices
 * (Stripe on the website, the store's offering in the app - never the
 * constants above): "€259,48 → €79,99 per jaar - bespaar 69%, €6,67 per maand".
 *
 * Legal note (prijsaanduiding, Omnibus): the struck-through amount is NOT a
 * former price. It is 52 times the weekly tariff we charge today, and it is
 * always labelled as such ("52 x weekprijs"). A real "was" price would have to
 * be the lowest price of the last 30 days, which is why this comparison is the
 * only strikethrough allowed anywhere. Null - so nothing is shown - when
 * either price is unknown, the currencies differ, or the yearly plan is not
 * actually cheaper.
 */
export interface AnnualDeal {
  /** 52 x the weekly price, in cents. Shown struck through, labelled "52 x weekprijs". */
  weeklyTimesFiftyTwoCents: number;
  annualCents: number;
  /** Whole percent saved against 52 weekly payments, rounded down. */
  savePercent: number;
  /** The yearly price per month, rounded to the cent. */
  perMonthCents: number;
}

export function annualDeal(
  weekly: { amountCents: number; currency?: string } | null | undefined,
  annual: { amountCents: number; currency?: string } | null | undefined,
): AnnualDeal | null {
  if (!weekly || !annual) return null;
  if (!(weekly.amountCents > 0) || !(annual.amountCents > 0)) return null;
  if (weekly.currency && annual.currency && weekly.currency.toLowerCase() !== annual.currency.toLowerCase()) {
    return null;
  }
  const year = weekly.amountCents * WEEKS_PER_YEAR;
  if (annual.amountCents >= year) return null;
  return {
    weeklyTimesFiftyTwoCents: year,
    annualCents: annual.amountCents,
    // Floored, so the badge never claims more than the prices give.
    savePercent: Math.floor(((year - annual.amountCents) / year) * 100),
    perMonthCents: Math.round(annual.amountCents / MONTHS_PER_YEAR),
  };
}

/** What /api/pricing answers: the prices Stripe charges right now, or null per plan when unknown. */
export interface LivePrices {
  weekly: { amountCents: number; currency: string } | null;
  annual: { amountCents: number; currency: string } | null;
  /**
   * The price-test arm these prices belong to (lib/priceTest.ts), and whether
   * the test is running - only then do events carry the arm. Absent on old
   * cached answers, which are the control prices.
   */
  arm?: string;
  priceTest?: string | null;
}

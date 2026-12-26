import { COMPED_ACCESS_FILTER, PAYING_STRIPE_FILTER, trialFilter } from "./billingFilters";

/**
 * The selections behind the clickable figures on /beheer. Each filter is the
 * same one lib/adminStats counts with, so a list never disagrees with the
 * figure that opened it. Keep the two in step.
 */
export const SEGMENT_LABELS = {
  paying: "Betalende gebruikers",
  stripe: "Betalend via Stripe",
  store: "Betalend via de app",
  comped: "Gratis toegang",
  admins: "Beheerders",
  monthly: "Stripe: maandelijks",
  annual: "Stripe: jaarlijks",
  weekly: "Stripe: wekelijks",
  unknown_interval: "Stripe: termijn onbekend",
  store_trial: "Proefperiodes in de apps",
  trial: "In proefperiode",
  apple: "App Store-abonnees",
  google: "Play Store-abonnees",
  store_unknown: "Store onbekend",
  stripe_active: "Stripe-status actief",
  billing_issue: "Betaalprobleem",
  canceling: "Zegt op",
  missed: "Betaald, geen Pro",
  streak: "Actieve reeksen",
  new24h: "Nieuw in 24 uur",
  new7d: "Nieuw in 7 dagen",
  new30d: "Nieuw in 30 dagen",
  signup_ios: "Aangemaakt in de iOS-app",
  signup_android: "Aangemaakt in de Android-app",
  signup_web: "Aangemaakt op de website",
  signup_unknown: "Aangemaakt op onbekend platform",
  seen_ios: "Actief op iOS (30 dagen)",
  seen_android: "Actief op Android (30 dagen)",
  seen_web: "Actief op de website (30 dagen)",
  seen_multi: "Op meerdere platforms (30 dagen)",
  seen_any: "Actieve accounts (30 dagen)",
} as const;

export type Segment = keyof typeof SEGMENT_LABELS;

export function isSegment(value: unknown): value is Segment {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(SEGMENT_LABELS, value);
}

export function segmentFilter(segment: Segment, now: Date = new Date()): Record<string, unknown> {
  const since = (days: number) => new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
  const start30d = since(30);
  const store = { storePremium: true, storeTrial: { $ne: true } };
  const seen = (p: "ios" | "android" | "web") => ({ [`platformsSeenAt.${p}`]: { $gte: start30d } });
  const anySeen = { $or: [seen("ios"), seen("android"), seen("web")] };
  switch (segment) {
    case "paying": return { $or: [PAYING_STRIPE_FILTER, store] };
    case "stripe": return PAYING_STRIPE_FILTER;
    case "store": return store;
    case "comped": return COMPED_ACCESS_FILTER;
    case "admins": return { isAdmin: true };
    case "monthly": return { ...PAYING_STRIPE_FILTER, subscriptionInterval: "monthly" };
    case "weekly": return { ...PAYING_STRIPE_FILTER, subscriptionInterval: "weekly" };
    case "annual": return { ...PAYING_STRIPE_FILTER, subscriptionInterval: "annual" };
    case "unknown_interval": return { ...PAYING_STRIPE_FILTER, subscriptionInterval: { $nin: ["weekly", "monthly", "annual"] } };
    case "store_trial": return { storePremium: true, storeTrial: true };
    case "trial": return trialFilter(now);
    case "apple": return { storePremium: true, storePremiumPlatform: "apple" };
    case "google": return { storePremium: true, storePremiumPlatform: "google" };
    case "store_unknown": return { ...store, storePremiumPlatform: { $nin: ["apple", "google"] } };
    case "stripe_active": return { subscriptionStatus: "active" };
    case "billing_issue": return { billingIssueSince: { $ne: null }, subscriptionStatus: { $nin: ["canceled", "incomplete_expired"] } };
    case "canceling": return { ...PAYING_STRIPE_FILTER, cancelAtPeriodEnd: true };
    case "missed": return { stripeCustomerId: { $exists: true, $ne: null }, subscribed: { $ne: true }, subscriptionStatus: null, checkoutAbandonedAt: { $exists: false } };
    case "streak": return { streak: { $gte: 1 }, lastStreakDate: { $gte: since(7) } };
    case "new24h": return { createdAt: { $gte: since(1) } };
    case "new7d": return { createdAt: { $gte: since(7) } };
    case "new30d": return { createdAt: { $gte: start30d } };
    case "signup_ios": return { signupPlatform: "ios" };
    case "signup_android": return { signupPlatform: "android" };
    case "signup_web": return { signupPlatform: "web" };
    case "signup_unknown": return { signupPlatform: { $nin: ["ios", "android", "web"] } };
    case "seen_ios": return seen("ios");
    case "seen_android": return seen("android");
    case "seen_web": return seen("web");
    case "seen_any": return anySeen;
    case "seen_multi": return { $or: [
      { $and: [seen("ios"), seen("android")] },
      { $and: [seen("ios"), seen("web")] },
      { $and: [seen("android"), seen("web")] },
    ] };
  }
}

/**
 * Every notification string this product sends, and the rules for choosing one.
 *
 * WHY THIS EXISTS. The app shipped with a single hardcoded reminder - "Tijd om
 * te lezen" / "Neem even de tijd voor je bijbelgedeelte." - repeated every day
 * forever. A string a reader has seen forty times is not a message any more,
 * it is furniture, and it gets swiped away without being read.
 *
 * WHAT IS TAKEN FROM DUOLINGO. Three things, and only three: variety at scale,
 * specificity over exhortation (name the book and chapter, do not say "time to
 * read"), and their published finding that backing off after a run of ignored
 * notifications *improves* retention rather than hurting it.
 *
 * WHAT IS NOT. The passive-aggressive mascot, manufactured urgency, loss
 * threats, guilt, emoji, exclamation marks. A person made to feel accused about
 * reading scripture does not merely churn - they resent the product that did
 * it, and they are right to. The tone here is a friend who noticed you left a
 * book open, not a coach with a whistle.
 *
 * HOUSE RULES, enforced by tests/notificationCopy.test.ts:
 * - title <= 32 characters, body <= 110 characters (Android's collapsed
 *   notification shows about that much and nothing more)
 * - no emoji, no exclamation marks, and the word "moet" never appears.
 *   The one-off `announcement` carries one exclamation mark, because the
 *   owner asked for it on 2026-10-19: a launch is good news, told once. The
 *   ban still holds for every recurring reminder, which is where shouting
 *   wears out its welcome.
 * - the specific noun goes in the first 30 characters
 * - every pool holds at least 3 variants needing no tokens at all, so a
 *   brand-new account with no reading history still gets a real message
 */

import { tr } from "./i18n";
import { createHash } from 'crypto';

/**
 * The vriendenkring events worth a push.
 *
 * These differ from the five above in one way that changes everything about
 * them: somebody else caused them. A reading reminder is a clock going off and
 * may be rescheduled, skipped or backed off without anyone noticing. "Marieke
 * reageerde" is a fact about another person, and arriving late or not at all
 * is a visible failure. So these are sent by the server the moment the write
 * lands (iOS, via lib/push/send.ts) and are also readable from
 * `GET /api/v1/notifications/social` - which is how Android, which gets no
 * push at all, and any iPhone that was offline both catch up.
 */
export type SocialNotificationType =
  | 'friend_request'
  | 'post_like'
  | 'post_comment'
  | 'contact_joined';

export const SOCIAL_NOTIFICATION_TYPES: readonly SocialNotificationType[] = [
  'friend_request',
  'post_like',
  'post_comment',
  'contact_joined',
];

export type NotificationType =
  | 'daily_reading'
  | 'streak_risk'
  | 'streak_lost'
  | 'study_nudge'
  | 'tree_wilting'
  | 'announcement'
  | SocialNotificationType;

/** Values a variant can interpolate. Absent keys remove a variant from the pool. */
export type CopyTokens = {
  voornaam?: string;
  boek?: string;
  hoofdstuk?: number;
  volgendHoofdstuk?: number;
  reeks?: number;
  vriesdagen?: number;
  studie?: string;
  les?: number;
  lessenTotaal?: number;
  vers?: string;
  versverwijzing?: string;
  /** The reader's ProgressTree level, for the tree nudge. */
  niveau?: number;
  /** The other person in a vriendenkring notification - a first name. */
  vriend?: string;
  /** That person's account id, for the deep link. Never rendered. */
  vriendId?: string;
  /** The post the like or comment landed on. Never rendered. */
  berichtId?: string;
  /** A comment, quoted. Trimmed at a word boundary like `vers`. */
  reactie?: string;
  /**
   * For a grouped contact alert: how many more contacts joined besides
   * `vriend`. Absent or 0 for a single one.
   */
  anderen?: number;
};

export type Variant = {
  id: string;
  title: string;
  body: string;
  /** Token names that must resolve for this variant to be usable. */
  needs: (keyof CopyTokens)[];
};

export type RenderedNotification = {
  variantId: string;
  title: string;
  body: string;
  /** Route the notification opens. Web path; the app maps it in its router. */
  deepLink: string;
};

export const TITLE_MAX = 32;
export const BODY_MAX = 110;

/** A day text quoted in a notification is trimmed to this, at a word boundary. */
const VERSE_MAX = 80;

const DAILY_READING: Variant[] = [
  { id: 'd01', title: tr("lib.notificationCopy.ligt-open"), body: tr("lib.notificationCopy.je-was-hier-gebleven-tien-minuten"), needs: ['boek', 'hoofdstuk'] },
  { id: 'd02', title: tr("lib.notificationCopy.verder-in"), body: tr("lib.notificationCopy.hoofdstuk-staat-klaar"), needs: ['boek', 'volgendHoofdstuk'] },
  { id: 'd03', title: tr("lib.notificationCopy.even-stil-bij-het-woord"), body: tr("lib.notificationCopy.je-vaste-moment-een-hoofdstuk-meer"), needs: [] },
  { id: 'd04', title: tr("lib.notificationCopy.vandaag"), body: tr("lib.notificationCopy.tekst"), needs: ['vers', 'versverwijzing'] },
  { id: 'd05', title: tr("lib.notificationCopy.je-leesmoment"), body: tr("lib.notificationCopy.zin-om-weer-op-te-pakken"), needs: ['boek'] },
  { id: 'd06', title: tr("lib.notificationCopy.dag"), body: tr("lib.notificationCopy.ligt-nog-open-waar-je-stopte"), needs: ['voornaam', 'boek', 'hoofdstuk'] },
  { id: 'd07', title: tr("lib.notificationCopy.tijd-voor-een-hoofdstuk"), body: tr("lib.notificationCopy.kort-lezen-telt-ook-begin-waar"), needs: [] },
  { id: 'd08', title: tr("lib.notificationCopy.een-vers-om-te-beginnen"), body: tr("lib.notificationCopy.tekst-2"), needs: ['vers', 'versverwijzing'] },
  { id: 'd09', title: tr("lib.notificationCopy.vijf-minuten"), body: tr("lib.notificationCopy.genoeg-voor"), needs: ['boek', 'volgendHoofdstuk'] },
  { id: 'd10', title: tr("lib.notificationCopy.je-bijbel-ligt-klaar"), body: tr("lib.notificationCopy.geen-haast-lees-zo-ver-als"), needs: [] },
  { id: 'd11', title: tr("lib.notificationCopy.waar-je-gebleven-was"), body: tr("lib.notificationCopy.we-hebben-het-voor-je-bewaard"), needs: ['boek', 'hoofdstuk'] },
  { id: 'd12', title: tr("lib.notificationCopy.dag-van-je-reeks"), body: tr("lib.notificationCopy.een-hoofdstuk-houdt-hem-lopend"), needs: ['reeks'] },
  { id: 'd13', title: tr("lib.notificationCopy.rustig-beginnen"), body: tr("lib.notificationCopy.open-en-lees-tot-je-genoeg"), needs: ['boek'] },
  { id: 'd14', title: tr("lib.notificationCopy.het-is-jouw-tijd"), body: tr("lib.notificationCopy.je-koos-dit-moment-zelf-staat"), needs: ['boek'] },
  { id: 'd15', title: tr("lib.notificationCopy.nog-niet-gelezen-vandaag"), body: tr("lib.notificationCopy.geen-probleem-wacht-gewoon"), needs: ['boek', 'hoofdstuk'] },
  { id: 'd16', title: tr("lib.notificationCopy.een-hoofdstuk"), body: tr("lib.notificationCopy.meer-vraagt-vandaag-niemand-van-je"), needs: [] },
];

/**
 * Streak nudges split on whether a freeze will actually catch the miss.
 *
 * A banked freeze is protection for every reader (`lib/streak.ts`): one is
 * granted on every 7th day of a run and any account may spend it. The caller
 * passes `vriesdagen: 0` only for someone who has none banked.
 */
const STREAK_RISK_NO_FREEZE: Variant[] = [
  { id: 's01', title: tr("lib.notificationCopy.je-reeks-van-dagen"), body: tr("lib.notificationCopy.een-hoofdstuk-vandaag-houdt-hem-heel"), needs: ['reeks'] },
  { id: 's02', title: tr("lib.notificationCopy.nog-even-vandaag"), body: tr("lib.notificationCopy.dagen-op-rij-een-kort-stuk"), needs: ['reeks'] },
  { id: 's03', title: tr("lib.notificationCopy.de-avond-loopt"), body: tr("lib.notificationCopy.je-las-vandaag-nog-niet-ligt"), needs: ['boek', 'hoofdstuk'] },
  { id: 's04', title: tr("lib.notificationCopy.dagen"), body: tr("lib.notificationCopy.vandaag-hoort-er-nog-bij-als"), needs: ['reeks'] },
  { id: 's05', title: tr("lib.notificationCopy.bijna-dag-plus-een"), body: tr("lib.notificationCopy.een-hoofdstuk-en-hij-staat"), needs: ['reeks'] },
];

const STREAK_RISK_WITH_FREEZE: Variant[] = [
  { id: 's06', title: tr("lib.notificationCopy.je-hebt-vriesdagen"), body: tr("lib.notificationCopy.sla-je-vandaag-over-dan-vangt"), needs: ['vriesdagen'] },
  { id: 's07', title: tr("lib.notificationCopy.vandaag-overslaan-mag"), body: tr("lib.notificationCopy.een-vriesdag-houdt-je-reeks-van"), needs: ['vriesdagen', 'reeks'] },
];

/** `{reeks}` here is the streak that was lost, captured when it broke. */
const STREAK_LOST: Variant[] = [
  { id: 'l01', title: tr("lib.notificationCopy.je-reeks-staat-weer-op-1"), body: tr("lib.notificationCopy.dat-gebeurt-vandaag-is-gewoon-de"), needs: [] },
  { id: 'l02', title: tr("lib.notificationCopy.opnieuw-beginnen-mag"), body: tr("lib.notificationCopy.je-las-dagen-achter-elkaar-dat"), needs: ['reeks'] },
  { id: 'l03', title: tr("lib.notificationCopy.een-nieuwe-start"), body: tr("lib.notificationCopy.de-reeks-is-opnieuw-begonnen-waar"), needs: [] },
];

const STUDY_NUDGE: Variant[] = [
  { id: 't01', title: tr("lib.notificationCopy.les"), body: tr("lib.notificationCopy.de-volgende-les-staat-klaar-ongeveer"), needs: ['studie', 'les'] },
  { id: 't02', title: tr("lib.notificationCopy.verder-met"), body: tr("lib.notificationCopy.je-bent-op-les-van"), needs: ['studie', 'les', 'lessenTotaal'] },
  { id: 't03', title: tr("lib.notificationCopy.les-wacht"), body: tr("lib.notificationCopy.je-kunt-hem-in-een-zitting"), needs: ['studie', 'les'] },
];

/**
 * The two-days-away nudge (type `tree_wilting`, a name kept for analytics and
 * the app's prefs), fired at exactly two days away.
 *
 * The copy never mentions the progress tree: it is about the Bible and the
 * reader's own place in it, and one short sitting is enough. The ids stay so
 * push analytics keep lining up.
 */
const TREE_WILTING: Variant[] = [
  { id: 'b06', title: tr("lib.notificationCopy.even-tijd-voor-de-bijbel"), body: tr("lib.notificationCopy.twee-dagen-zonder-lezen-een-paar"), needs: [] },
  { id: 'b01', title: tr("lib.notificationCopy.een-paar-verzen-vandaag"), body: tr("lib.notificationCopy.twee-dagen-niet-gelezen-even-een"), needs: [] },
  { id: 'b02', title: tr("lib.notificationCopy.gods-woord-ligt-klaar"), body: tr("lib.notificationCopy.een-kort-stuk-is-genoeg-om"), needs: [] },
  { id: 'b03', title: tr("lib.notificationCopy.even-tien-minuten"), body: tr("lib.notificationCopy.tien-minuten-lezen-is-genoeg-geen"), needs: [] },
  { id: 'b04', title: tr("lib.notificationCopy.verder-met-2"), body: tr("lib.notificationCopy.je-bent-niveau-ga-verder-waar"), needs: ['niveau', 'boek', 'hoofdstuk'] },
  { id: 'b05', title: tr("lib.notificationCopy.terug-naar"), body: tr("lib.notificationCopy.je-pakt-het-op-waar-je"), needs: ['boek'] },
];

/**
 * Vriendenkring copy.
 *
 * Two rules on top of the house rules, both learned from the pools above.
 *
 * The name is a *first* name and is optional. An OAuth account sometimes
 * carries an email address in `name`, and "alex.lamper06@gmail.com reageerde"
 * is worse than "Iemand reageerde", so every pool here keeps three or more
 * variants that need no token at all and the caller passes `vriend` only when
 * `firstNameOf` gave something real.
 *
 * Nothing here counts. "3 mensen vinden dit mooi" would need a tally the server
 * does not keep, and the coalescing rule in lib/friends/notify.ts means the
 * fourth like sends nothing anyway - a number that stops being true after the
 * third like is worse than no number.
 */
const FRIEND_REQUEST: Variant[] = [
  { id: 'f01', title: tr("lib.notificationCopy.wil-vrienden-worden"), body: tr("lib.notificationCopy.een-nieuw-verzoek-in-je-vriendenkring"), needs: ['vriend'] },
  { id: 'f02', title: tr("lib.notificationCopy.nieuw-vriendschapsverzoek"), body: tr("lib.notificationCopy.iemand-wil-vrienden-worden-je-vindt"), needs: [] },
];

const POST_LIKE: Variant[] = [
  { id: 'h01', title: tr("lib.notificationCopy.vindt-dit-mooi"), body: tr("lib.notificationCopy.een-hart-bij-je-bericht-in"), needs: ['vriend'] },
  { id: 'h02', title: tr("lib.notificationCopy.een-hart-bij-je-bericht"), body: tr("lib.notificationCopy.iemand-uit-je-kring-vindt-wat"), needs: [] },
  { id: 'h03', title: tr("lib.notificationCopy.je-bericht-is-gezien"), body: tr("lib.notificationCopy.iemand-liet-een-hart-achter-bij"), needs: [] },
  { id: 'h04', title: tr("lib.notificationCopy.waardering-uit-je-kring"), body: tr("lib.notificationCopy.iemand-vindt-je-bericht-mooi"), needs: [] },
];

const POST_COMMENT: Variant[] = [
  // The one variant that quotes: a reaction you can read on the lock screen is
  // worth far more than a notice that one exists.
  { id: 'k01', title: tr("lib.notificationCopy.reageerde"), body: '{reactie}', needs: ['vriend', 'reactie'] },
  { id: 'k02', title: tr("lib.notificationCopy.reageerde-op-je"), body: tr("lib.notificationCopy.een-reactie-onder-je-bericht-in"), needs: ['vriend'] },
  { id: 'k03', title: tr("lib.notificationCopy.een-reactie-op-je-bericht"), body: tr("lib.notificationCopy.iemand-uit-je-kring-schreef-iets"), needs: [] },
  { id: 'k04', title: tr("lib.notificationCopy.nieuwe-reactie"), body: tr("lib.notificationCopy.er-staat-een-reactie-onder-je"), needs: [] },
  { id: 'k05', title: tr("lib.notificationCopy.iemand-schreef-je-terug"), body: tr("lib.notificationCopy.een-reactie-onder-je-bericht-in-2"), needs: [] },
];

/**
 * "<Naam> uit je contacten zit nu op BijbelStudie" - somebody in the reader's
 * address book became findable (lib/friends/contactAlerts.ts). Sent at most
 * once a day; whoever else joined that day rides along in the grouped pool,
 * which `poolFor` picks when `anderen` is above 0.
 */
const CONTACT_JOINED: Variant[] = [
  { id: 'c01', title: tr("lib.notificationCopy.nieuw-uit-je-contacten"), body: tr("lib.notificationCopy.uit-je-contacten-zit-nu-op"), needs: ['vriend'] },
  { id: 'c02', title: tr("lib.notificationCopy.is-erbij"), body: tr("lib.notificationCopy.uit-je-contacten-zit-nu-op-2"), needs: ['vriend'] },
  { id: 'c03', title: tr("lib.notificationCopy.iemand-uit-je-contacten"), body: tr("lib.notificationCopy.iemand-uit-je-contacten-zit-nu"), needs: [] },
  { id: 'c04', title: tr("lib.notificationCopy.nieuw-uit-je-contacten"), body: tr("lib.notificationCopy.een-van-je-contacten-gebruikt-nu"), needs: [] },
  { id: 'c05', title: tr("lib.notificationCopy.een-bekende-is-erbij"), body: tr("lib.notificationCopy.iemand-die-je-kent-zit-nu"), needs: [] },
];

const CONTACT_JOINED_GROUP: Variant[] = [
  { id: 'c11', title: tr("lib.notificationCopy.nieuw-uit-je-contacten"), body: tr("lib.notificationCopy.en-nog-uit-je-contacten-zitten"), needs: ['vriend', 'anderen'] },
  { id: 'c12', title: tr("lib.notificationCopy.bekenden-zijn-erbij"), body: tr("lib.notificationCopy.een-paar-mensen-uit-je-contacten"), needs: [] },
  { id: 'c13', title: tr("lib.notificationCopy.nieuw-uit-je-contacten"), body: tr("lib.notificationCopy.meer-mensen-uit-je-contacten-gebruiken"), needs: [] },
  { id: 'c14', title: tr("lib.notificationCopy.je-kring-kan-groeien"), body: tr("lib.notificationCopy.er-zitten-nieuwe-mensen-uit-je"), needs: [] },
];

/**
 * One-off product announcements. The only pool here with a single variant, and
 * that is the point: a broadcast is one message everybody gets, not a rotation.
 * Rotation exists so a daily reminder does not turn into furniture; an
 * announcement is sent once and never again.
 *
 * `a01` is the Google Play launch (17 October 2026). It is addressed to the
 * people who can already read it - every device token is an iPhone, because
 * the owner rejected Firebase and Android gets no push
 * (models/DeviceToken.js) - so it asks them to pass it on rather than telling
 * them to go and install something they already have.
 *
 * NOT a promotion, which §3.11 of NOTIFICATIONS_PLAN.md rules out for good:
 * nothing is for sale in it, there is no discount, no trial and no upsell. It
 * is the kind of thing a release note is for, on the one channel this product
 * has. If that line ever gets blurry, the rule wins and the pool stays empty.
 */
const ANNOUNCEMENT: Variant[] = [
  {
    id: 'a01',
    title: tr("lib.notificationCopy.nu-ook-in-de-play-store"),
    body: tr("lib.notificationCopy.de-app-staat-nu-in-google"),
    needs: [],
  },
];

/** The pool for a type, given the context that changes which pool applies. */
export function poolFor(type: NotificationType, tokens: CopyTokens): Variant[] {
  switch (type) {
    case 'announcement':
      return ANNOUNCEMENT;
    case 'daily_reading':
      return DAILY_READING;
    case 'streak_risk':
      return (tokens.vriesdagen ?? 0) > 0 ? STREAK_RISK_WITH_FREEZE : STREAK_RISK_NO_FREEZE;
    case 'streak_lost':
      return STREAK_LOST;
    case 'study_nudge':
      return STUDY_NUDGE;
    case 'tree_wilting':
      return TREE_WILTING;
    case 'friend_request':
      // One wording with a name, one without: no rotation between them.
      return tokens.vriend ? FRIEND_REQUEST.slice(0, 1) : FRIEND_REQUEST.slice(1);
    case 'post_like':
      return POST_LIKE;
    case 'post_comment':
      return POST_COMMENT;
    case 'contact_joined':
      return (tokens.anderen ?? 0) > 0 ? CONTACT_JOINED_GROUP : CONTACT_JOINED;
  }
}

/** Trims a quoted verse at a word boundary, with a period - never mid-word. */
export function truncateVerse(verse: string): string {
  const clean = verse.replace(/\s+/g, ' ').trim();
  if (clean.length <= VERSE_MAX) return clean;
  const cut = clean.slice(0, VERSE_MAX);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 20 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:!?-]+$/, '')}.`;
}

/**
 * A first name, or nothing.
 *
 * An account created by OAuth sometimes carries the email address in `name`,
 * and "Dag alex.lamper06@gmail.com" is worse than no greeting at all.
 */
export function firstNameOf(name: string | null | undefined): string | undefined {
  const trimmed = (name ?? '').trim();
  if (!trimmed || trimmed.includes('@')) return undefined;
  const first = trimmed.split(/\s+/)[0];
  return first.length > 0 && first.length <= 20 ? first : undefined;
}

function tokenValue(tokens: CopyTokens, key: keyof CopyTokens): string | undefined {
  const raw = tokens[key];
  if (raw === undefined || raw === null) return undefined;
  if (typeof raw === 'number') return Number.isFinite(raw) ? String(raw) : undefined;
  const text = key === 'vers' || key === 'reactie' ? truncateVerse(raw) : raw.trim();
  return text.length > 0 ? text : undefined;
}

/** True when every token this variant declares can actually be filled. */
export function isUsable(variant: Variant, tokens: CopyTokens): boolean {
  return variant.needs.every((key) => tokenValue(tokens, key) !== undefined);
}

function fill(template: string, tokens: CopyTokens): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) => {
    const value = tokenValue(tokens, key as keyof CopyTokens);
    // An unresolved token should have removed the variant from the pool, so
    // reaching this means a variant declared its needs wrongly. Leave the
    // placeholder rather than printing "undefined" - the test suite asserts no
    // rendered string contains a brace, so it fails loudly instead of shipping.
    return value ?? whole;
  });
}

/**
 * Where a notification of this type should land.
 *
 * The vriendenkring paths are the app's own routes, not web URLs that happen to
 * rhyme: `features/friends` is reached at `/vriendenkring` and one person at
 * `/vriendenkring/:userId` (the app's router mirrors the website's
 * `app/vriendenkring/[userId]`). A query string the app does not read yet is
 * dropped by go_router rather than failing to match, so `?tab=verzoeken` and
 * `?post=` land on the kring today and can be honoured later without the
 * server having to change what it sends.
 */
export function deepLinkFor(type: NotificationType, tokens: CopyTokens): string {
  if (type === 'friend_request') return '/vriendenkring?tab=verzoeken';
  // The contacts section sits at the top of the kring, and `/vriendenkring` is
  // on every installed build's notification whitelist.
  if (type === 'contact_joined') return '/vriendenkring';
  if (type === 'post_like' || type === 'post_comment') {
    return tokens.berichtId
      ? `/vriendenkring?post=${encodeURIComponent(tokens.berichtId)}`
      : '/vriendenkring';
  }
  if (type === 'study_nudge') return '/studies';
  if (type === 'streak_lost') return '/dashboard';
  // The announcement is about a second store, which is nothing the app can
  // show. `/dashboard` is also the one route every installed build whitelists
  // (`isAllowedNotificationRoute` in the app's notification_service.dart), so
  // the tap lands where it says it will on every version out there.
  if (type === 'announcement') return '/dashboard';
  if (tokens.boek && tokens.hoofdstuk) {
    return `/lezen?book=${encodeURIComponent(tokens.boek)}&chapter=${tokens.hoofdstuk}`;
  }
  return '/dashboard';
}

/**
 * Chooses a variant and renders it.
 *
 * `recentVariantIds` is the most-recent-first list of what this user has
 * already been sent for this type. Selection is deterministic on `seed`, so a
 * retry after a crash renders the same message rather than a second, different
 * one - which matters once a claim row already exists for the send.
 */
export function pickVariant(
  type: NotificationType,
  tokens: CopyTokens,
  options: { seed: string; recentVariantIds?: string[]; noRepeatWindow?: number } = { seed: '' },
): RenderedNotification {
  const usable = poolFor(type, tokens).filter((v) => isUsable(v, tokens));

  // Every pool keeps token-free variants precisely so this cannot happen.
  if (usable.length === 0) {
    throw new Error(`notificationCopy: no usable variant for ${type}`);
  }

  const recent = options.recentVariantIds ?? [];
  const notRecent = (window: number) => {
    const blocked = new Set(recent.slice(0, window));
    return usable.filter((v) => !blocked.has(v.id));
  };

  // No repeat inside the last 10 sends by default; relax to 5 for a small pool
  // and a heavy reader, and fall back to the whole pool rather than sending
  // nothing. `pickSeries` widens the window to the whole batch, because two
  // identical reminders inside one scheduled fortnight is the visible failure
  // this rotation exists to prevent.
  const primary = options.noRepeatWindow ?? 10;
  const candidates =
    notRecent(primary).length > 0
      ? notRecent(primary)
      : notRecent(5).length > 0
        ? notRecent(5)
        : usable;

  const digest = createHash('sha1').update(`${options.seed}:${type}`).digest();
  const chosen = candidates[digest.readUInt32BE(0) % candidates.length];

  return {
    variantId: chosen.id,
    title: fill(chosen.title, tokens),
    body: fill(chosen.body, tokens),
    deepLink: deepLinkFor(type, tokens),
  };
}

/**
 * A run of distinct variants, for a client that schedules several days of
 * local notifications in one go.
 *
 * The app cannot ask the server at fire time - the alarm belongs to the OS -
 * so it pre-fetches a stretch of days. Each day's pick feeds the next one's
 * exclusion list, so a fortnight of reminders never repeats itself.
 */
export function pickSeries(
  type: NotificationType,
  /** One token set for the whole run, or one per day (e.g. that day's own verse). */
  tokens: CopyTokens | ((day: number) => CopyTokens),
  options: { seed: string; count: number; recentVariantIds?: string[] },
): RenderedNotification[] {
  const out: RenderedNotification[] = [];
  const used = [...(options.recentVariantIds ?? [])];

  for (let day = 0; day < options.count; day++) {
    const dayTokens = typeof tokens === 'function' ? tokens(day) : tokens;
    const rendered = pickVariant(type, dayTokens, {
      seed: `${options.seed}:${day}`,
      recentVariantIds: used,
      // Exclude everything already placed in this batch, not just the last 10.
      noRepeatWindow: used.length,
    });
    out.push(rendered);
    used.unshift(rendered.variantId);
  }
  return out;
}

/** True for the vriendenkring types, narrowing as it goes. */
export function isSocialNotificationType(value: string): value is SocialNotificationType {
  return (SOCIAL_NOTIFICATION_TYPES as readonly string[]).includes(value);
}

/**
 * iOS groups notifications that share a `thread-id` into one stack, so these
 * are families rather than types: four likes and a comment collapse into one
 * "Vriendenkring" stack instead of five separate rows pushing the reading
 * reminder off the screen.
 */
export function apnsThreadId(type: NotificationType): string {
  if (isSocialNotificationType(type)) return 'vriendenkring';
  if (type === 'study_nudge') return 'studie';
  // Its own stack: an announcement that lands under "lezen" reads as a reading
  // reminder, and swiping the reminder away would take it with it.
  if (type === 'announcement') return 'bijbelstudie';
  return 'lezen';
}

/**
 * The APNs JSON body.
 *
 * `aps` is Apple's; everything beside it is ours and is what the app reads to
 * route the tap. `deepLink` is the contract: the app already maps a payload
 * path onto its router (`/vriendenkring`, `/lezen?book=...`), so a new
 * notification type needs no app release as long as it deep-links to a route
 * that exists. `type` and `variantId` ride along for analytics and for the
 * app's own de-duplication against `GET /api/v1/notifications/social`, which
 * can deliver the same event to a phone that was offline when the push went
 * out. `eventId` is that join key: it is the exact `id` the social endpoint
 * gives the same event, so a phone that receives both shows one notification.
 * It is not the same as the `apns-collapse-id` header, which is coarser on
 * purpose - that one groups every like on a post so the third replaces the
 * first on screen, where `eventId` must stay unique per event.
 */
export type ApnsAlertPayload = {
  aps: {
    alert: { title: string; body: string };
    sound: string;
    'thread-id': string;
    badge?: number;
  };
  type: NotificationType;
  deepLink: string;
  variantId: string;
  /** Matches the `id` of the same event in the social pull response. */
  eventId?: string;
};

export function apnsPayloadFor(
  type: NotificationType,
  rendered: RenderedNotification,
  options: { badge?: number; eventId?: string } = {},
): ApnsAlertPayload {
  const payload: ApnsAlertPayload = {
    aps: {
      alert: { title: rendered.title, body: rendered.body },
      sound: 'default',
      'thread-id': apnsThreadId(type),
    },
    type,
    deepLink: rendered.deepLink,
    variantId: rendered.variantId,
  };
  if (typeof options.badge === 'number' && Number.isFinite(options.badge) && options.badge >= 0) {
    payload.aps.badge = Math.trunc(options.badge);
  }
  if (options.eventId) payload.eventId = options.eventId;
  return payload;
}

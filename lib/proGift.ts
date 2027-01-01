import { tr } from "./i18n";
/**
 * The gift screen: Pro given from /beheer for a week or a month ("Er ligt een
 * cadeau voor je klaar"), or the week of an invite link, which names the other
 * person. Pure, so it is tested without a database.
 *
 * A grant writes `proGiftNotice` beside `compedProUntil` (lib/adminUsers.ts,
 * lib/referral.ts).
 * Both clients show the chest once, on the reader's next visit, and mark it
 * seen through POST /api/v1/pro-gift - so whoever opened it on the phone does
 * not get it again on the website.
 */

export type ProGiftSpan = 'week' | 'month';

/** The other person of an invite week. */
export type ProGiftFrom = {
  /** First name only. */
  name: string;
  image: string | null;
  /** 'inviter': this reader used their link; 'friend': they used this reader's. */
  role: 'inviter' | 'friend';
  /** Both of them really got a week (not at the monthly cap, not a payer). */
  both: boolean;
};

export type ProGiftNotice = {
  span?: ProGiftSpan | null;
  count?: number | null;
  grantedAt?: Date | string | null;
  seenAt?: Date | string | null;
  from?: { name?: string | null; image?: string | null; role?: string | null; both?: boolean | null } | null;
};

/** What the clients get: a gift still waiting to be opened. */
export type ProGift = { span: ProGiftSpan; count: number; until: string; from: ProGiftFrom | null };

export const MAX_COMP_WEEKS = 8;
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * The end of a gift of [weeks]: on top of a gift that is still running, so a
 * week given during a gifted month never cuts that month short.
 */
export function compedWeekExpiry(weeks: number, currentEnd: Date | string | null | undefined, now: Date = new Date()): Date {
  const running = currentEnd ? new Date(currentEnd).getTime() : NaN;
  const from = Number.isNaN(running) ? now.getTime() : Math.max(running, now.getTime());
  return new Date(from + weeks * WEEK_MS);
}

type GiftAccount = {
  subscribed?: boolean | null;
  compedProUntil?: Date | string | null;
  storePremium?: boolean | null;
  stripeSubscriptionId?: string | null;
  subscriptionStatus?: string | null;
  proGiftNotice?: ProGiftNotice | null;
};

/**
 * The unopened gift of this account, or null. Only while the gift runs, and
 * never for someone who started paying in the meantime.
 */
export function pendingProGift(user: GiftAccount, now: Date = new Date()): ProGift | null {
  const notice = user.proGiftNotice;
  if (!notice?.grantedAt || notice.seenAt) return null;
  if (notice.span !== 'week' && notice.span !== 'month') return null;
  if (!user.subscribed || user.storePremium || user.stripeSubscriptionId || user.subscriptionStatus) return null;
  const until = user.compedProUntil ? new Date(user.compedProUntil) : null;
  if (!until || Number.isNaN(until.getTime()) || until <= now) return null;
  return {
    span: notice.span,
    count: Math.max(1, notice.count ?? 1),
    until: until.toISOString(),
    from: giftFrom(notice.from),
  };
}

function giftFrom(from: ProGiftNotice['from']): ProGiftFrom | null {
  if (!from || (from.role !== 'inviter' && from.role !== 'friend')) return null;
  return { name: from.name || tr("lib.proGift.een-vriend"), image: from.image || null, role: from.role, both: from.both === true };
}

/** "Anna de Vries" -> "Anna"; an account without a name is "Een vriend". */
export function giftFirstName(name: string | null | undefined): string {
  return (name ?? '').trim().split(/\s+/)[0]?.slice(0, 40) || tr("lib.proGift.een-vriend");
}

/** "1 maand Pro", "2 weken Pro". */
export function proGiftTitle(gift: Pick<ProGift, 'span' | 'count'>): string {
  const one = gift.span === 'week' ? tr("lib.proGift.week") : tr("lib.proGift.maand");
  const many = gift.span === 'week' ? tr("lib.proGift.weken") : tr("lib.proGift.maanden");
  return `${gift.count} ${gift.count === 1 ? one : many} Pro`;
}

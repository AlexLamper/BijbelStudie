import type { Types } from "mongoose";
import User from "../models/User";

/**
 * "Wie heeft wie uitgenodigd?" for one account, for the billing panel on
 * /beheer (Alex, Dec 2026: Maureen had Pro for longer than he expected and the
 * dashboard could not say why).
 *
 * Read-only. Nothing here writes. The rules and the writes are in
 * lib/referralRules.ts and lib/referral.ts; this only reports what they left
 * on the accounts:
 *  - who this account entered the code of (`referredBy`) and when;
 *  - who entered THIS account's code, and for which of them this account was
 *    paid its week (`referralCreditedAt` is set on the friend once the inviter
 *    was rewarded, or passed over because of the monthly cap).
 *
 * "Weken ontvangen" is therefore an upper bound for the inviter: a friend can
 * be marked credited without a week having been written (an inviter that pays
 * through a store or Stripe gets no comp week - COMP_WRITABLE_FILTER). The
 * panel words it as "verwerkt", not "gekregen".
 */

export const REFERRAL_LIST_LIMIT = 20;

export interface ReferralPerson {
  id: string;
  name: string | null;
  email: string | null;
}

export interface ReferralInvitee extends ReferralPerson {
  /** When this friend entered the code (their account was linked). */
  claimedAt: string | null;
  /** When the inviter's week for this friend was settled; null = not yet. */
  creditedAt: string | null;
  createdAt: string | null;
}

export interface AccountReferralReport {
  /** The account's own code, once it has one. */
  code: string | null;
  /** Whoever's code this account entered, or null when it never entered one. */
  invitedBy: (ReferralPerson & { claimedAt: string | null; code: string | null }) | null;
  /** Friends who entered this account's code, newest first, at most REFERRAL_LIST_LIMIT. */
  invited: ReferralInvitee[];
  /** All friends who entered the code (the list above may be cut off). */
  invitedTotal: number;
  /** Of those, how many had the inviter's week settled. */
  invitedCredited: number;
}

export type ReferralSourceRow = {
  _id: unknown;
  referralCode?: string | null;
  referredBy?: unknown;
  referredByCode?: string | null;
  referralClaimedAt?: Date | string | null;
};

type PersonRow = { _id: unknown; name?: string | null; email?: string | null };
type InviteeRow = PersonRow & {
  referralClaimedAt?: Date | string | null;
  referralCreditedAt?: Date | string | null;
  createdAt?: Date | string | null;
};

/** The `.select()` the report needs on the account itself. */
export const REFERRAL_FIELDS = "referralCode referredBy referredByCode referralClaimedAt";

function iso(value: unknown): string | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(String(value));
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function person(row: PersonRow): ReferralPerson {
  return { id: String(row._id), name: row.name ?? null, email: row.email ?? null };
}

/** Pure: the report from already-loaded rows, so the shape is tested without a database. */
export function buildReferralReport(
  me: ReferralSourceRow,
  inviter: PersonRow | null,
  invitees: InviteeRow[],
  invitedTotal: number,
  invitedCredited: number,
): AccountReferralReport {
  return {
    code: me.referralCode ?? null,
    invitedBy: me.referredBy
      ? {
          ...(inviter ? person(inviter) : { id: String(me.referredBy), name: null, email: null }),
          claimedAt: iso(me.referralClaimedAt),
          code: me.referredByCode ?? null,
        }
      : null,
    invited: invitees.map((u) => ({
      ...person(u),
      claimedAt: iso(u.referralClaimedAt),
      creditedAt: iso(u.referralCreditedAt),
      createdAt: iso(u.createdAt),
    })),
    invitedTotal,
    invitedCredited,
  };
}

export async function accountReferralReport(me: ReferralSourceRow): Promise<AccountReferralReport> {
  const myId = me._id as Types.ObjectId;
  const [inviter, invitees, invitedTotal, invitedCredited] = await Promise.all([
    me.referredBy ? User.findById(me.referredBy).select("name email").lean<PersonRow>() : Promise.resolve(null),
    User.find({ referredBy: myId })
      .select("name email referralClaimedAt referralCreditedAt createdAt")
      .sort({ referralClaimedAt: -1 })
      .limit(REFERRAL_LIST_LIMIT)
      .lean<InviteeRow[]>(),
    User.countDocuments({ referredBy: myId }),
    User.countDocuments({ referredBy: myId, referralCreditedAt: { $ne: null } }),
  ]);
  return buildReferralReport(me, inviter, invitees, invitedTotal, invitedCredited);
}

import { tr } from "../../lib/i18n";
/**
 * The Dutch of the profile page and the suggestions section, in one place.
 *
 * Same reason components/settings/vriendenkringCopy.ts exists: these lines are
 * the product's promise about who sees what, they are asserted in
 * tests/vriendenkringWeb.test.ts, and a wording change should be one edit in
 * one file rather than a hunt through JSX.
 *
 * House rules: Dutch, no em or en dashes (use '-'), and nothing that tells a
 * reader why a profile is missing - the endpoint deliberately conflates "they
 * blocked you", "they are gone" and "that is you".
 */

/** `GET /api/v1/friends/suggestions`, as a section on /vriendenkring. */
export const SUGGESTIONS_COPY = {
  title: tr("components.friends.profileCopy.mensen-die-je-misschien-kent"),
  hint: tr("components.friends.profileCopy.vrienden-van-de-mensen-in-je"),
  invite: tr("components.friends.profileCopy.uitnodigen"),
  inviting: tr("components.friends.profileCopy.versturen"),
  sent: tr("components.friends.profileCopy.verzoek-verstuurd"),
} as const;

/** `/vriendenkring/<id>` - one person's profile. */
export const PROFILE_COPY = {
  /** The meta line when there is no plan day to show. Same as a kring row. */
  readsAlong: tr("components.friends.profileCopy.leest-mee"),
  befriend: tr("components.friends.profileCopy.vrienden-worden"),
  befriending: tr("components.friends.profileCopy.versturen"),
  requestSent: tr("components.friends.profileCopy.verzoek-verstuurd-zodra-het-geaccepteerd-is"),
  remove: tr("components.friends.profileCopy.uit-je-kring-halen"),
  block: tr("components.friends.profileCopy.blokkeren"),
  removeBody: tr("components.friends.profileCopy.jullie-zien-elkaars-berichten-niet-meer"),
  removeAction: tr("components.friends.profileCopy.verwijderen"),
  removePending: tr("components.friends.profileCopy.verwijderen-2"),
  blockPending: tr("components.friends.profileCopy.blokkeren-2"),
  mutualsHint: tr("components.friends.profileCopy.vrienden-die-jullie-delen"),
  /** Any failure that is not a 404. The feature degrades quietly everywhere. */
  unavailable: tr("components.friends.profileCopy.dit-profiel-kan-nu-niet-geladen"),
} as const;

const MONTHS = [
  tr("components.friends.profileCopy.januari"),
  tr("components.friends.profileCopy.februari"),
  tr("components.friends.profileCopy.maart"),
  tr("components.friends.profileCopy.april"),
  tr("components.friends.profileCopy.mei"),
  tr("components.friends.profileCopy.juni"),
  tr("components.friends.profileCopy.juli"),
  tr("components.friends.profileCopy.augustus"),
  tr("components.friends.profileCopy.september"),
  tr("components.friends.profileCopy.oktober"),
  tr("components.friends.profileCopy.november"),
  tr("components.friends.profileCopy.december"),
];

/** "12 vrienden". A count is public; the list is not. */
export function friendCountLabel(count: number): string {
  return count === 1 ? tr("components.friends.profileCopy.1-vriend") : tr("components.friends.profileCopy.vrienden", { count: count });
}

/** "Vrienden sinds maart 2026", or null when the date is missing or unusable. */
export function friendsSinceLabel(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const when = new Date(iso);
  if (Number.isNaN(when.getTime())) return null;
  return tr("components.friends.profileCopy.vrienden-sinds", { month: MONTHS[when.getMonth()], fullYear: when.getFullYear() });
}

/**
 * The tail under a capped mutuals list. `MUTUALS_SHOWN` in the service names
 * twelve; `mutualCount` carries the real total, so the rest get a line.
 */
export function moreMutualsLabel(hidden: number): string | null {
  if (hidden < 1) return null;
  return hidden === 1 ? tr("components.friends.profileCopy.en-nog-1-ander") : tr("components.friends.profileCopy.en-nog-anderen", { hidden: hidden });
}

/** The heading over their own kring, which only a friend is shown. */
export function theirKringTitle(name: string): string {
  return tr("components.friends.profileCopy.vrienden-van", { name: name });
}

/**
 * Their kring is empty, which is only ever said when the caller IS a friend
 * and so may see the list. `friends: null` says "not yours to see" and gets no
 * line at all, because this one would read as if it were an answer.
 */
export function noOtherFriendsLabel(name: string): string {
  return tr("components.friends.profileCopy.buiten-jou-heeft-nog-geen-vrienden", { name: name });
}

/** The way on to `/gebruiker/<id>`, shown only when that page exists. */
export function publicProfileLabel(name: string): string {
  return tr("components.friends.profileCopy.bekijk-het-profiel-van", { name: name });
}

/** The confirm title, the same sentence a kring row asks. */
export function removeConfirmTitle(name: string): string {
  return tr("components.friends.profileCopy.uit-je-kring-halen-2", { name: name });
}

/**
 * First-run answers a visitor gave before they had an account.
 *
 * The web platform had a guest mode until 22 December 2026. It is gone, but
 * browsers still hold what those visitors answered; this moves it onto the
 * account they make or sign in to, once, and clears it. Nothing writes it any
 * more. Nothing here throws: a browser that refuses storage has nothing to move.
 */

/** The answers themselves. */
export const GUEST_ONBOARDING_KEY = "bijbelstudie_guest_onboarding";

/** Left by the old "Doorgaan als gast"; only cleared now. */
export const GUEST_ONBOARDING_PENDING_KEY = "bijbelstudie_guest_onboarding_pending";

export type GuestStudyStyle = "guided" | "self";
export type GuestSpecies = "eik" | "olijf";

export interface GuestOnboarding {
  /** Default bible translation, by manifest id. */
  translation?: string;
  /**
   * "Wanneer wil je lezen?", in minutes past local midnight. Absent for
   * "Ik kies later", which leaves the account's reminder as it is.
   */
  reminderMinutes?: number;
  /** The browser's IANA zone the reminder time is in. */
  reminderTimezone?: string;
  /**
   * Default commentary and the theme (in `intent`). No longer asked since the
   * flow follows the app's questions (Dec 2026); still read from records
   * written by the older flow, so those carry over as they always did.
   */
  commentary?: string;
  intent?: string;
  studyStyle?: GuestStudyStyle;
  species?: GuestSpecies;
  /** True when the visitor pressed "Overslaan" instead of finishing. */
  skipped?: boolean;
  answeredAt?: string;
}

const STUDY_STYLES: readonly string[] = ["guided", "self"];
const SPECIES: readonly string[] = ["eik", "olijf"];
const THEMES: readonly string[] = ["light", "dark", "system"];

function readRaw(key: string): string | null {
  try {
    const stored = localStorage.getItem(key);
    if (stored !== null) return stored;
  } catch {
    /* no storage, so nothing to move */
  }
  return null;
}

function removeRaw(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    /* nothing stored, nothing to remove */
  }
}

/** The stored answers, or null when there are none or they are unusable. */
export function readGuestOnboarding(): GuestOnboarding | null {
  const raw = readRaw(GUEST_ONBOARDING_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return null;
    const value = parsed as Record<string, unknown>;
    const answers: GuestOnboarding = {};
    if (typeof value.translation === "string") answers.translation = value.translation;
    if (typeof value.commentary === "string") answers.commentary = value.commentary;
    if (
      typeof value.reminderMinutes === "number" &&
      Number.isInteger(value.reminderMinutes) &&
      value.reminderMinutes >= 0 &&
      value.reminderMinutes <= 1439
    ) {
      answers.reminderMinutes = value.reminderMinutes;
    }
    if (typeof value.reminderTimezone === "string" && value.reminderTimezone) {
      answers.reminderTimezone = value.reminderTimezone;
    }
    if (typeof value.intent === "string" && THEMES.includes(value.intent)) {
      answers.intent = value.intent;
    }
    if (typeof value.studyStyle === "string" && STUDY_STYLES.includes(value.studyStyle)) {
      answers.studyStyle = value.studyStyle as GuestStudyStyle;
    }
    if (typeof value.species === "string" && SPECIES.includes(value.species)) {
      answers.species = value.species as GuestSpecies;
    }
    if (value.skipped === true) answers.skipped = true;
    if (typeof value.answeredAt === "string") answers.answeredAt = value.answeredAt;
    return answers;
  } catch {
    return null;
  }
}

export function clearGuestOnboarding(): void {
  removeRaw(GUEST_ONBOARDING_KEY);
  removeRaw(GUEST_ONBOARDING_PENDING_KEY);
}

export function hasGuestOnboarding(): boolean {
  return readGuestOnboarding() !== null;
}

/**
 * Hands the stored answers to the account that just signed in.
 *
 * Goes through /api/v1/preferences - the same endpoint the flow itself and the
 * app write to - so `onboardingCompleted`, the translation, the reading
 * reminder and the study style are all set by the one path that already knows
 * how. The tree
 * is planted by the caller, through the levensboom provider, because planting
 * is an optimistic client update the provider owns.
 *
 * Never throws. A failed post keeps the record, so the next page load tries
 * again; the account simply sees the questions if it never succeeds.
 *
 * Returns the answers that were migrated, or null when there was nothing to do
 * or the post failed.
 */
export async function migrateGuestOnboarding(): Promise<GuestOnboarding | null> {
  const answers = readGuestOnboarding();
  if (!answers) return null;

  // A skipped flow answered nothing worth copying, but it still means this
  // browser has been asked. Drop it rather than posting empty preferences.
  if (answers.skipped) {
    clearGuestOnboarding();
    return null;
  }

  const body: Record<string, unknown> = { onboardingCompleted: true };
  if (answers.translation) body.translation = answers.translation;
  if (answers.commentary) body.commentary = answers.commentary;
  if (answers.intent) body.intent = answers.intent;
  if (answers.studyStyle) body.studyStyle = answers.studyStyle;
  if (answers.reminderMinutes !== undefined) {
    body.reminderEnabled = true;
    body.reminderMinutes = answers.reminderMinutes;
    if (answers.reminderTimezone) body.reminderTimezone = answers.reminderTimezone;
  }

  try {
    const res = await fetch("/api/v1/preferences", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) return null;
  } catch {
    return null;
  }

  clearGuestOnboarding();
  return answers;
}

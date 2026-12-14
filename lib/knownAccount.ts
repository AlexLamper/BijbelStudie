/**
 * "This browser has been signed in to an account before."
 *
 * Set by the signed-in onboarding wrapper on every signed-in page load; read by
 * the guest first-run flow, which must never open for someone who already has
 * an account (see shouldAskGuestOnboarding in lib/onboardingGate.ts). Never
 * throws: a browser without storage just means the server-side cookie check is
 * the only signal.
 */
export const KNOWN_ACCOUNT_KEY = "bijbelstudie_known_account";

export function markKnownAccount(): void {
  try {
    localStorage.setItem(KNOWN_ACCOUNT_KEY, "1");
  } catch {
    /* no storage: nothing to remember */
  }
}

export function isKnownAccount(): boolean {
  try {
    return localStorage.getItem(KNOWN_ACCOUNT_KEY) !== null;
  } catch {
    return false;
  }
}

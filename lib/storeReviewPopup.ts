/**
 * When the dashboard's review popup may come back, per browser.
 *
 * "Niet nu" (or closing it) buys 60 days; following a store link ends it for
 * good. Nothing here looks at who the reader is or what they think of the app,
 * and nothing is ever given in return - see lib/storeReviewCta.ts.
 */

export const REVIEW_POPUP_STORAGE_KEY = 'bijbelstudie-review-popup';
export const REVIEW_POPUP_SNOOZE_MS = 60 * 24 * 60 * 60 * 1000;

/** What is stored: this word after a store link, else the time of dismissal. */
const DONE = 'done';

export function reviewPopupDue(stored: string | null, now: number): boolean {
  if (stored === DONE) return false;
  const dismissedAt = Number(stored);
  if (!Number.isFinite(dismissedAt) || dismissedAt <= 0) return true;
  return now - dismissedAt >= REVIEW_POPUP_SNOOZE_MS;
}

/** The answer for this page load, so blocked storage cannot make it nag. */
let answered = false;

export function shouldOfferReviewPopup(): boolean {
  if (answered) return false;
  try {
    return reviewPopupDue(window.localStorage.getItem(REVIEW_POPUP_STORAGE_KEY), Date.now());
  } catch {
    // Storage blocked: an answer could not be remembered, so do not ask.
    return false;
  }
}

export function rememberReviewPopup(outcome: 'dismissed' | 'store'): void {
  answered = true;
  try {
    window.localStorage.setItem(
      REVIEW_POPUP_STORAGE_KEY,
      outcome === 'store' ? DONE : String(Date.now()),
    );
  } catch {
    // `answered` still holds for the rest of this page load.
  }
}

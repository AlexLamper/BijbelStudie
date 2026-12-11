import { safeRedirect } from "./safeRedirect";

/**
 * Where "Doorgaan als gast" on /inloggen and /registreren sends a visitor.
 *
 * The reader (/lezen) is the guest front door - it is also where the first-run
 * flow sends a visitor when it finishes (components/onboarding/onboarding-modal.tsx).
 * /dashboard is NOT: its layout answers
 * a guest with GuestGate, so a guest button pointing there would land on "log
 * eerst in".
 *
 * A `next` parameter is honoured only when a guest can actually use that page.
 * The account-bound routes below each render GuestGate from their own layout
 * (or, for /admin, are bounced by middleware), so sending a guest there would
 * just show the login prompt again. "/" is skipped too: it is the marketing
 * page the visitor has just come from.
 */
export const GUEST_HOME = "/lezen";

const ACCOUNT_ONLY_ROUTES = [
  "/dashboard",
  "/notities",
  "/profiel",
  "/instellingen",
  "/groepen",
  "/feedback",
  "/beheer",
  "/admin", // old name, 308s to /beheer
  "/inloggen",
  "/registreren",
];

export function guestTarget(next: unknown): string {
  const target = safeRedirect(next, GUEST_HOME);
  const pathname = target.split(/[?#]/)[0];
  if (pathname === "/") return GUEST_HOME;
  const accountOnly = ACCOUNT_ONLY_ROUTES.some(
    route => pathname === route || pathname.startsWith(`${route}/`)
  );
  return accountOnly ? GUEST_HOME : target;
}

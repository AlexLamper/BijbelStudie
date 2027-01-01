import { tr } from "./i18n";
import { emailList } from "./accountRules";
import { LIMITS } from "./limits";
import { hitLimits } from "./sharedLimit";

/** Checks shared by the website's and the app's sign-up and sign-in. */

export const MAX_NAME_CHARS = 60;
const MAX_EMAIL_CHARS = 254;
const MAX_PASSWORD_CHARS = 200;

type HeaderSource = Headers | Record<string, unknown>;

/** The caller's address as Vercel reports it (it overwrites what a client sends). */
function ipFrom(headers: HeaderSource): string {
  const read = (name: string): string => {
    if (headers instanceof Headers) return headers.get(name) ?? "";
    const value = (headers as Record<string, unknown>)[name];
    return typeof value === "string" ? value : "";
  };
  return read("x-forwarded-for").split(",")[0].trim() || read("x-real-ip").trim() || "unknown";
}

/**
 * Admin rights and Pro are granted by e-mail address (ADMIN_EMAILS,
 * OWNER_EMAILS), and a password sign-up does not prove who owns an address. So
 * a listed address can only be created through Google or Apple, which do.
 */
function isReservedEmail(email: string): boolean {
  const target = email.trim().toLowerCase();
  return [...emailList(process.env.ADMIN_EMAILS), ...emailList(process.env.OWNER_EMAILS)].includes(target);
}

export function signupInputError(name: unknown, email: unknown, password: unknown): string | null {
  if (typeof name !== "string" || typeof email !== "string" || typeof password !== "string") {
    return tr("lib.signupGuard.ongeldige-invoer");
  }
  if (name.trim().length === 0 || name.trim().length > MAX_NAME_CHARS) {
    return tr("lib.signupGuard.je-naam-mag-maximaal-tekens-zijn", { mAX_NAME_CHARS: MAX_NAME_CHARS });
  }
  if (email.length > MAX_EMAIL_CHARS) return tr("lib.signupGuard.voer-een-geldig-e-mailadres-in");
  if (password.length > MAX_PASSWORD_CHARS) return tr("lib.signupGuard.een-wachtwoord-mag-maximaal-tekens-zijn", { mAX_PASSWORD_CHARS: MAX_PASSWORD_CHARS });
  if (isReservedEmail(email)) return tr("lib.signupGuard.gebruik-voor-dit-e-mailadres-inloggen");
  return null;
}

/** Null when a new account may be made, otherwise the message for the visitor. */
export async function checkSignup(req: Request): Promise<string | null> {
  const ip = ipFrom(req.headers);
  const result = await hitLimits([
    [LIMITS.signupIpHour, ip],
    [LIMITS.signupIpDay, ip],
    [LIMITS.signupGlobalDay, "all"],
  ]);
  return result.allowed ? null : tr("lib.signupGuard.er-worden-nu-te-veel-accounts");
}

export async function checkLogin(headers: HeaderSource, email: string): Promise<boolean> {
  const ip = ipFrom(headers);
  const account = email.trim().toLowerCase().slice(0, MAX_EMAIL_CHARS);
  const result = await hitLimits([
    [LIMITS.loginIp, ip],
    [LIMITS.loginAccountIp, `${account}|${ip}`],
    [LIMITS.loginAccountDay, account],
  ]);
  return result.allowed;
}

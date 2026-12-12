import User from "../models/User";
import { LIMITS } from "./limits";
import { clientIp } from "./rateLimit";
import { hitLimit, hitLimits } from "./sharedLimit";

/** AI questions a day for Pro that was given away through an invite code. */
export const REFERRAL_AI_DAILY_CAP = 20;

/**
 * The daily cap for an account that is Pro. An invite week is free and can be
 * made with a throw-away account, so it does not carry the paid cap.
 */
export async function proDailyCap(userId: unknown, paidCap: number): Promise<number> {
  const user = await User.findById(userId)
    .select("compSource storePremium stripeSubscriptionId isAdmin")
    .lean<{
      compSource?: string;
      storePremium?: boolean;
      stripeSubscriptionId?: string | null;
      isAdmin?: boolean;
    }>();
  const invited =
    user?.compSource === "referral" && !user.storePremium && !user.stripeSubscriptionId && !user.isAdmin;
  return invited ? Math.min(paidCap, REFERRAL_AI_DAILY_CAP) : paidCap;
}

/**
 * Limits above the per-account day: many free accounts behind one address, and
 * one account running at its daily cap for a whole month. Returns the message
 * for the reader, or null when the question may be asked.
 */
export async function checkAiAbuse(
  req: Request,
  userId: string,
  isPro: boolean,
  isAdmin: boolean,
): Promise<string | null> {
  if (isAdmin) return null;
  if (!isPro) {
    const free = await hitLimit(LIMITS.aiFreeIpDay, clientIp(req));
    if (!free.allowed) return "Vanaf dit netwerk zijn vandaag te veel vragen gesteld. Probeer het morgen opnieuw.";
  }
  const month = await hitLimits([[LIMITS.aiAccountMonth, userId]]);
  return month.allowed ? null : "Je hebt het maximum aantal AI-vragen voor deze periode bereikt.";
}

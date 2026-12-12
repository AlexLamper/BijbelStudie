import { createHash } from "crypto";
import connectMongoDB from "./mongodb";
import RateCounter from "../models/RateCounter";

/**
 * Abuse limits that hold across all serverless instances.
 *
 * `lib/rateLimit.ts` and `lib/mobileRateLimit.ts` count inside one process, so
 * a caller spread over N instances gets N times the budget and a deploy resets
 * it. Everything that costs money, sends mail, creates an account or grows the
 * database uses this module instead: one atomic `$inc` in the database we
 * already have (no extra service, no extra cost).
 *
 * Windows are fixed (not sliding). Keys are hashed, so no IP address or e-mail
 * address is stored.
 *
 * FAILS OPEN: if the counter cannot be read the request goes through. Every
 * caller needs the same database for its real work, so an outage stops the
 * abuse anyway. The one place where "unknown" must mean "no" is the AI budget,
 * which has its own fail-closed ledger (lib/aiBudget.ts).
 */

export type Limit = {
  /** Namespace, so two limits never share a counter. */
  scope: string;
  limit: number;
  windowSeconds: number;
};

export type LimitResult = { allowed: boolean; retryAfterSeconds: number };

export const HOUR = 60 * 60;
export const DAY = 24 * HOUR;

function counterId(rule: Limit, key: string, window: number): string {
  const hashed = createHash("sha256").update(key).digest("base64url").slice(0, 22);
  return `${rule.scope}:${hashed}:${window}`;
}

/** Counts `cost` units for `key` and says whether that stays within the limit. */
export async function hitLimit(rule: Limit, key: string, cost = 1): Promise<LimitResult> {
  const now = Date.now();
  const windowMs = rule.windowSeconds * 1000;
  const window = Math.floor(now / windowMs);
  const endsAt = (window + 1) * windowMs;
  const retryAfterSeconds = Math.max(1, Math.ceil((endsAt - now) / 1000));

  try {
    if (!(await connectMongoDB())) return { allowed: true, retryAfterSeconds };
    const id = counterId(rule, key, window);
    const increment = () =>
      RateCounter.findOneAndUpdate(
        { _id: id },
        { $inc: { count: cost }, $setOnInsert: { expiresAt: new Date(endsAt) } },
        { upsert: true, new: true },
      ).lean<{ count: number }>();

    let doc: { count: number } | null;
    try {
      doc = await increment();
    } catch (error) {
      // Two first hits racing on the same new counter: one loses the insert.
      if ((error as { code?: number }).code !== 11000) throw error;
      doc = await increment();
    }
    return { allowed: (doc?.count ?? cost) <= rule.limit, retryAfterSeconds };
  } catch (error) {
    console.error(`[limit] ${rule.scope} could not be checked:`, error);
    return { allowed: true, retryAfterSeconds };
  }
}

/**
 * Checks several limits in order and stops at the first one that is full, so a
 * blocked caller does not also use up the limits shared with everyone else.
 * Put the per-caller limits first and the global ones last.
 */
export async function hitLimits(
  checks: Array<[Limit, string] | [Limit, string, number]>,
): Promise<LimitResult> {
  for (const [rule, key, cost] of checks) {
    const result = await hitLimit(rule, key, cost ?? 1);
    if (!result.allowed) {
      console.warn(`[limit] ${rule.scope} is full`);
      return result;
    }
  }
  return { allowed: true, retryAfterSeconds: 0 };
}

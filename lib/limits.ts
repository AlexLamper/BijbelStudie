import { DAY, HOUR, type Limit } from "./sharedLimit";

/**
 * Every abuse limit in one place. Generous for a person, small for a script.
 * A `global:` limit is the ceiling for all callers together: it is what stops a
 * botnet that uses a new IP address for every request.
 */
const limit = (scope: string, max: number, windowSeconds: number): Limit => ({
  scope,
  limit: max,
  windowSeconds,
});

export const LIMITS = {
  // New accounts. A church group behind one address still fits.
  signupIpHour: limit("signup:ip", 8, HOUR),
  signupIpDay: limit("signup:ip-day", 20, DAY),
  signupGlobalDay: limit("global:signup", 300, DAY),

  // Password guessing.
  loginAccountIp: limit("login:account-ip", 10, 15 * 60),
  loginIp: limit("login:ip", 50, 15 * 60),
  loginAccountDay: limit("login:account-day", 100, DAY),

  // Mail costs quota: Resend's free plan stops at 100 a day.
  resetIp: limit("reset:ip", 5, HOUR),
  resetAddress: limit("reset:address", 3, HOUR),
  resetGlobalDay: limit("global:reset-mail", 60, DAY),
  resetSubmitIp: limit("reset-submit:ip", 10, 15 * 60),

  // AI, on top of the per-account daily cap and the monthly budget.
  aiFreeIpDay: limit("ai:free-ip", 30, DAY),
  aiAccountMonth: limit("ai:account-month", 1500, 30 * DAY),

  // Natural voices are billed per character.
  ttsAccountDay: limit("tts:account-day", 40_000, DAY),
  ttsAccountMonth: limit("tts:account-month", 150_000, 30 * DAY),

  // Invite weeks: fake accounts must not be able to farm Pro.
  referralIpDay: limit("referral:ip", 3, DAY),
  referralGlobalDay: limit("global:referral", 50, DAY),

  // Cancellation and withdrawal forms: two mails each, to an address anyone can type.
  contractIp: limit("contract:ip", 5, HOUR),
  contractAddress: limit("contract:address", 3, DAY),
  contractGlobalDay: limit("global:contract-mail", 40, DAY),

  // Storage.
  writeAccountDay: limit("write:account", 3000, DAY),
  syncAccountDay: limit("sync:account", 6000, DAY),
  groupCreateDay: limit("group:create", 10, DAY),
  groupMessageMinute: limit("group:message-min", 20, 60),
  groupMessageDay: limit("group:message-day", 500, DAY),
  joinCode: limit("group:join-code", 10, 15 * 60),
  avatarIpDay: limit("avatar:ip", 20, DAY),
  avatarGlobalDay: limit("global:avatar", 60, DAY),
  analyticsGlobalDay: limit("global:analytics", 50_000, DAY),
  feedbackGlobalDay: limit("global:feedback", 200, DAY),

  // Calls to Stripe and RevenueCat on behalf of one account.
  billingAccountHour: limit("billing:account", 30, HOUR),
} as const;

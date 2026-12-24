import { describe, expect, it } from "vitest";
import { compedWeekExpiry, giftFirstName, pendingProGift, proGiftTitle } from "../lib/proGift";

const NOW = new Date("2026-12-24T20:00:00Z");
const LATER = new Date("2027-01-24T20:00:00Z");
const gift = { subscribed: true, compedProUntil: LATER, proGiftNotice: { span: "month" as const, count: 1, grantedAt: NOW } };

describe("a week of Pro from /beheer", () => {
  it("runs seven days from now without a running gift", () => {
    expect(compedWeekExpiry(1, null, NOW).toISOString()).toBe("2026-12-31T20:00:00.000Z");
    expect(compedWeekExpiry(1, new Date("2026-12-01"), NOW).toISOString()).toBe("2026-12-31T20:00:00.000Z");
  });
  it("lands on top of a running month instead of cutting it short", () => {
    expect(compedWeekExpiry(1, LATER, NOW).toISOString()).toBe("2027-01-31T20:00:00.000Z");
  });
});

describe("pendingProGift", () => {
  it("is there until it is opened", () => {
    expect(pendingProGift(gift, NOW)).toEqual({ span: "month", count: 1, until: LATER.toISOString(), from: null });
    expect(pendingProGift({ ...gift, proGiftNotice: { ...gift.proGiftNotice, seenAt: NOW } }, NOW)).toBeNull();
  });
  it("is not shown for older gifts, after the gift, or to someone who pays", () => {
    expect(pendingProGift({ subscribed: true, compedProUntil: LATER }, NOW)).toBeNull();
    expect(pendingProGift({ ...gift, proGiftNotice: {} }, NOW)).toBeNull();
    expect(pendingProGift(gift, new Date("2027-02-01"))).toBeNull();
    expect(pendingProGift({ ...gift, storePremium: true }, NOW)).toBeNull();
    expect(pendingProGift({ ...gift, subscriptionStatus: "active" }, NOW)).toBeNull();
  });
  it("names the other person of an invite week, and only says both when both got one", () => {
    const from = { name: "Anna", role: "inviter", both: true };
    expect(pendingProGift({ ...gift, proGiftNotice: { ...gift.proGiftNotice, from } }, NOW)?.from).toEqual({ name: "Anna", image: null, role: "inviter", both: true });
    expect(pendingProGift({ ...gift, proGiftNotice: { ...gift.proGiftNotice, from: {} } }, NOW)?.from).toBeNull();
    expect(giftFirstName("Anna de Vries")).toBe("Anna");
    expect(giftFirstName(" ")).toBe("Een vriend");
  });
  it("names the gift", () => {
    expect(proGiftTitle({ span: "week", count: 1 })).toBe("1 week Pro");
    expect(proGiftTitle({ span: "month", count: 2 })).toBe("2 maanden Pro");
  });
});

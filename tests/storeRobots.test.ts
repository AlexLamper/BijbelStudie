import { describe, expect, it } from "vitest";
import { isRemovableStoreRobot } from "../lib/storeRobotCleanup";
import { buildCohorts } from "../lib/adminCohorts";

const NOW = new Date("2026-12-26T03:30:00Z");
const robot = {
  email: "philtester.37522@gmail.com",
  name: "Phil Tester",
  signupPlatform: "android",
  createdAt: new Date("2026-12-24T20:46:00Z"),
  platformsSeenAt: { android: new Date("2026-12-24T20:50:00Z") },
};

describe("isRemovableStoreRobot", () => {
  it("removes a robot after a day, not before", () => {
    expect(isRemovableStoreRobot(robot, NOW)).toBe(true);
    expect(isRemovableStoreRobot(robot, new Date("2026-12-25T20:00:00Z"))).toBe(false);
  });

  it("never removes an ordinary address, or the same shape on another platform", () => {
    expect(isRemovableStoreRobot({ ...robot, email: "phil.tester@gmail.com" }, NOW)).toBe(false);
    expect(isRemovableStoreRobot({ ...robot, signupPlatform: "ios" }, NOW)).toBe(false);
  });

  it("keeps an account that paid, has Pro, is admin or came back later", () => {
    expect(isRemovableStoreRobot({ ...robot, firstPaidAt: NOW }, NOW)).toBe(false);
    expect(isRemovableStoreRobot({ ...robot, subscribed: true }, NOW)).toBe(false);
    expect(isRemovableStoreRobot({ ...robot, storePremium: true }, NOW)).toBe(false);
    expect(isRemovableStoreRobot({ ...robot, isAdmin: true }, NOW)).toBe(false);
    const back = { ...robot, platformsSeenAt: { android: new Date("2026-12-26T01:00:00Z") } };
    expect(isRemovableStoreRobot(back, NOW)).toBe(false);
    expect(isRemovableStoreRobot({ ...back, name: "testaccount@playstore.com" }, NOW)).toBe(true);
  });
});

describe("conversion since 1 December 2026", () => {
  it("ignores accounts and payments from before the start", () => {
    const paid = (createdAt: string) => ({ createdAt: new Date(createdAt), firstPaidAt: new Date(createdAt) });
    const summary = buildCohorts(
      [
        paid("2026-11-20T12:00:00Z"),
        paid("2026-11-30T22:59:00Z"), // still 30 November in the Netherlands
        paid("2026-11-30T23:00:00Z"),
        { createdAt: new Date("2026-12-10T12:00:00Z") },
        { createdAt: new Date("2026-12-11T12:00:00Z") },
        { createdAt: new Date("2026-12-12T12:00:00Z") },
      ],
      NOW,
      16,
    );
    expect(summary.sinceStart).toMatchObject({ signups: 4, paid: 1, percent: 25 });
    expect(summary.weeks[0].weekStart).toBe("2026-11-30");
    expect(summary.weeks).toHaveLength(4);
  });
});

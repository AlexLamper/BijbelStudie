import { describe, expect, it } from "vitest";
import { availableFreezes, currentStreak, streakHeldByFreeze, streakMark } from "../lib/streak";

/**
 * The frozen streak, end to end as the clients see it.
 *
 * The web top bar used to show a flame for a run that was only standing on a
 * banked freeze, because the summary behind it carried `streak` and `freezes`
 * but never said whether a freeze was doing the holding - so the website and
 * the app told the same reader two different things about the same day. The
 * summary now derives `freezeHolding` (lib/gamification `readProgressSummary`),
 * and `streakMark` turns the two numbers into the one mark both clients draw.
 *
 * Dates are written as the Dutch calendar day they are meant to be, and `NOW`
 * is half past midnight in Amsterdam on a UTC date one day earlier - the case
 * that used to put the week strip and the streak on different days.
 */

const TZ = "Europe/Amsterdam";

/** 2026-12-09, 00:30 in Amsterdam. In UTC it is still the 8th. */
const NOW = new Date("2026-12-08T23:30:00Z");

/** Last read on `day` (a Dutch calendar day), with `streak` days and a bank. */
function state(day: string, streak: number, freezeCount: number, freezesUsedInRun = 0) {
  return { streak, freezeCount, freezesUsedInRun, lastStreakDate: new Date(`${day}T11:00:00Z`) };
}

const at = { now: NOW, timeZone: TZ };

describe("streakHeldByFreeze", () => {
  it("is false for a run kept up by reading today", () => {
    const s = state("2026-12-09", 6, 2);
    expect(streakHeldByFreeze(s, at)).toBe(false);
    expect(currentStreak(s, at)).toBe(6);
  });

  it("is false the day after a read, while today is still open", () => {
    const s = state("2026-12-08", 6, 2);
    expect(streakHeldByFreeze(s, at)).toBe(false);
    expect(currentStreak(s, at)).toBe(6);
  });

  it("is true when a banked freeze is covering the one missed day", () => {
    // Read on the 7th, nothing on the 8th, and it is now the 9th: one day to
    // cover, and the run has banked two.
    const s = state("2026-12-07", 14, 2);
    expect(availableFreezes(s, { timeZone: TZ })).toBe(2);
    expect(streakHeldByFreeze(s, at)).toBe(true);
    expect(currentStreak(s, at)).toBe(14);
  });

  it("is true while the bank still stretches to the whole gap", () => {
    // Three missed days, two freezes: the second day back is the last the bank
    // reaches, so this is the boundary rather than a comfortable case.
    const s = state("2026-12-06", 14, 2);
    expect(streakHeldByFreeze(s, at)).toBe(true);
    expect(currentStreak(s, at)).toBe(14);
  });

  it("is false once the bank runs out - the run is simply over", () => {
    const s = state("2026-12-05", 14, 2);
    expect(streakHeldByFreeze(s, at)).toBe(false);
    expect(currentStreak(s, at)).toBe(0);
  });

  it("is false when the run already spent its freezes", () => {
    // Same gap as the case above that held, but both banked days are used up.
    const s = state("2026-12-07", 14, 0, 2);
    expect(availableFreezes(s, { timeZone: TZ })).toBe(0);
    expect(streakHeldByFreeze(s, at)).toBe(false);
  });

  it("is false for an account that has never read", () => {
    expect(streakHeldByFreeze({ streak: 0, freezeCount: 3, lastStreakDate: null }, at)).toBe(false);
  });
});

describe("streakMark", () => {
  it("draws the flame for a live run", () => {
    expect(streakMark(6, false)).toBe("live");
  });

  it("draws the snowflake when a freeze is holding the run", () => {
    expect(streakMark(6, true)).toBe("frozen");
  });

  it("goes dormant at 0, and never frosts a run that does not exist", () => {
    expect(streakMark(0, false)).toBe("dormant");
    expect(streakMark(0, true)).toBe("dormant");
  });

  it("treats rubbish as no run rather than throwing", () => {
    expect(streakMark(-3, true)).toBe("dormant");
    expect(streakMark(Number.NaN, false)).toBe("dormant");
    expect(streakMark(2.7, false)).toBe("live");
  });
});

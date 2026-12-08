import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

/**
 * The day-goal ring turned gold once the goal was met, and gold means Pro in
 * this product: it is the plate on the paywall and the Pro avatar ring. So a
 * met goal looked like something bought. Done is `--success-fill` now, the
 * same green the app paints (AppTheme.positive, #059669).
 *
 * The progressTree components keep their gold on purpose - that one IS Pro -
 * so this looks only at the day-goal pair.
 */
const ROOT = path.join(__dirname, "..");
const FILES = ["components/dailyGoal/GoalRing.tsx", "components/dailyGoal/DailyGoalCard.tsx"];

describe("the day-goal ring is not gold", () => {
  for (const file of FILES) {
    it(`${file} paints no gold`, () => {
      const source = readFileSync(path.join(ROOT, file), "utf8");
      // Comments explain why it is no longer gold, so only live values count.
      const code = source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
      expect(code).not.toMatch(/--gold|text-gold|bg-gold/);
    });
  }

  it("turns the ring and its check the same green when the goal is met", () => {
    const ring = readFileSync(path.join(ROOT, FILES[0]), "utf8");
    const card = readFileSync(path.join(ROOT, FILES[1]), "utf8");
    expect(ring).toContain('done ? "var(--success-fill)" : "var(--teal)"');
    expect(card).toContain("text-success-fill");
  });

  it("keeps --success-fill the green the app paints", () => {
    const css = readFileSync(path.join(ROOT, "app/globals.css"), "utf8");
    // AppTheme.lightPositive in the Flutter app.
    expect(css).toMatch(/--success-fill:\s*#059669/);
  });
});

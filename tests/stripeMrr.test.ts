import { describe, expect, it } from "vitest";
import { monthlyCentsFor, stripeMrrCents } from "../lib/stripeMrr";

const env = {
  STRIPE_PRICE_ID: "price_month_old",
  STRIPE_ANNUAL_PRICE_ID: "price_year_old",
  STRIPE_ANNUAL_PRICE_ID_V2: "price_year_new",
  STRIPE_WEEKLY_PRICE_ID: "price_week",
};

describe("MRR per Stripe subscriber", () => {
  it("keeps the old yearly price for whoever still pays it", () => {
    expect(monthlyCentsFor("price_year_old", "annual", env)).toBe(750);
    expect(monthlyCentsFor("price_year_new", "annual", env)).toBe(667);
  });
  it("counts a week as 52/12 of a month, not as a month", () => {
    expect(monthlyCentsFor("price_week", "weekly", env)).toBe(2162);
  });
  it("prices an unknown interval as monthly", () => {
    expect(monthlyCentsFor(null, null, env)).toBe(999);
  });
  it("adds up groups of subscribers", () => {
    expect(
      stripeMrrCents(
        [
          { _id: { priceId: "price_month_old", interval: "monthly" }, count: 1 },
          { _id: { priceId: "price_year_old", interval: "annual" }, count: 1 },
        ],
        env,
      ),
    ).toBe(1749);
    expect(stripeMrrCents([], env)).toBe(0);
  });
});

import { describe, expect, it } from "vitest";
import { buildReferralReport } from "../lib/adminReferral";

/**
 * The "Uitnodigingen" block in the billing panel on /beheer. The query is thin;
 * what matters is that the report says the right thing about who invited whom,
 * including the account that was linked but whose inviter row is gone.
 */

const CLAIMED = new Date("2026-12-13T07:47:23.202Z");

describe("buildReferralReport", () => {
  it("reports an inviter with the friends who entered her code", () => {
    const report = buildReferralReport(
      { _id: "maureen", referralCode: "ABCD2345" },
      null,
      [
        {
          _id: "erika",
          name: "Erika Meijer",
          email: "erika-meijer@live.nl",
          referralClaimedAt: CLAIMED,
          referralCreditedAt: CLAIMED,
          createdAt: new Date("2026-12-13T07:47:21.550Z"),
        },
      ],
      1,
      1,
    );
    expect(report.code).toBe("ABCD2345");
    expect(report.invitedBy).toBeNull();
    expect(report.invitedTotal).toBe(1);
    expect(report.invitedCredited).toBe(1);
    expect(report.invited[0]).toMatchObject({
      id: "erika",
      name: "Erika Meijer",
      claimedAt: "2026-12-13T07:47:23.202Z",
      creditedAt: "2026-12-13T07:47:23.202Z",
    });
  });

  it("names whose code an invited account entered, and when", () => {
    const report = buildReferralReport(
      { _id: "erika", referredBy: "maureen", referredByCode: "ABCD2345", referralClaimedAt: CLAIMED },
      { _id: "maureen", name: "Maureen", email: "maureenlievers@hotmail.com" },
      [],
      0,
      0,
    );
    expect(report.invitedBy).toEqual({
      id: "maureen",
      name: "Maureen",
      email: "maureenlievers@hotmail.com",
      claimedAt: "2026-12-13T07:47:23.202Z",
      code: "ABCD2345",
    });
    expect(report.invited).toEqual([]);
  });

  it("still reports the link when the inviter's account no longer exists", () => {
    const report = buildReferralReport({ _id: "erika", referredBy: "gone", referralClaimedAt: CLAIMED }, null, [], 0, 0);
    expect(report.invitedBy).toMatchObject({ id: "gone", name: null, email: null });
  });

  it("marks a friend whose week is not settled yet with no credited date", () => {
    const report = buildReferralReport(
      { _id: "maureen" },
      null,
      [{ _id: "x", name: "X", email: "x@example.com", referralClaimedAt: CLAIMED, referralCreditedAt: null }],
      3,
      2,
    );
    expect(report.invited[0].creditedAt).toBeNull();
    // The list may be cut off; the totals are the real counts.
    expect(report.invitedTotal).toBe(3);
    expect(report.invitedCredited).toBe(2);
  });

  it("is empty for an account with nothing to do with invites", () => {
    const report = buildReferralReport({ _id: "a" }, null, [], 0, 0);
    expect(report).toEqual({ code: null, invitedBy: null, invited: [], invitedTotal: 0, invitedCredited: 0 });
  });
});

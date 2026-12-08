import { describe, expect, it } from "vitest";

import { resolveVerseText, stripAppendedVerse } from "../lib/mobileDayText";

/**
 * The verse of the day comes from BijbelAPI, a separate product with a
 * separate corpus - and that is where the "[ (Psalms 55:24) ... ]" the card
 * showed came from, not from this repo's Statenvertaling. Upstream now only
 * says WHICH verse the day is; the text is read out of our own corpus.
 *
 * So these cover the resolver that swap depends on, with upstream's own
 * English book names, since that is what it is handed.
 */
describe("day text takes its words from our own corpus", () => {
  it("resolves an English book name the way upstream sends it", async () => {
    const text = await resolveVerseText("statenvertaling", "Psalms", 55, 23);
    expect(text).toBe(
      "Werp uw zorg op den HEERE, en Hij zal u onderhouden; Hij zal in eeuwigheid niet toelaten, dat de rechtvaardige wankele.",
    );
    // The whole point: not a trace of the next verse appended to this one.
    expect(text).not.toMatch(/\[\s*\(/);
  });

  it("resolves the Dutch name too", async () => {
    const text = await resolveVerseText("statenvertaling", "Psalmen", 55, 24);
    expect(text).toMatch(/^Maar Gij, o God! zult die doen nederdalen/);
  });

  it("joins a passage across verses", async () => {
    const text = await resolveVerseText("statenvertaling", "Psalms", 55, 23, 24);
    expect(text).toContain("Werp uw zorg op den HEERE");
    expect(text).toContain("Maar Gij, o God!");
    expect(text).not.toMatch(/\[\s*\(/);
  });

  it("throws rather than return half a verse it cannot find", async () => {
    await expect(resolveVerseText("statenvertaling", "Psalms", 55, 99)).rejects.toThrow(
      "DAYTEXT_VERSE_MISSING",
    );
  });
});

/**
 * The last resort, for text no corpus of ours can replace: a reference we do
 * not have, and the archive rows that were written before the swap existed
 * ($setOnInsert never updates them).
 */
describe("the appended-verse strip", () => {
  const MERGED =
    "Werp uw zorg op den HEERE, en Hij zal u onderhouden; Hij zal in eeuwigheid niet toelaten, dat de rechtvaardige wankele. [ (Psalms 55:24) Maar Gij, o God! zult die doen nederdalen in den put des verderfs; de mannen des bloeds en bedrogs zullen hun dagen niet ter helft brengen; ik, daarentegen, zal op U vertrouwen. ]";

  it("leaves only the verse the reference names", () => {
    expect(stripAppendedVerse(MERGED)).toBe(
      "Werp uw zorg op den HEERE, en Hij zal u onderhouden; Hij zal in eeuwigheid niet toelaten, dat de rechtvaardige wankele.",
    );
  });

  it("leaves a clean verse exactly as it is", () => {
    const clean = "Uw woord is een lamp voor mijn voet, en een licht voor mijn pad.";
    expect(stripAppendedVerse(clean)).toBe(clean);
  });

  it("leaves the translators' own brackets alone", () => {
    const kjv =
      "Whosoever denieth the Son, the same hath not the Father: [(but) he that acknowledgeth the Son hath the Father also.]";
    expect(stripAppendedVerse(kjv)).toBe(kjv);
  });

  it("takes several appended verses off at once", () => {
    const two = "Een. [ (Job 39:31) Twee. ] [ (Job 39:32) Drie. ]";
    expect(stripAppendedVerse(two)).toBe("Een.");
  });
});

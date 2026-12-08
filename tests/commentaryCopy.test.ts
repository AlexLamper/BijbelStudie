import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ABONNEMENT_FAQ } from "../app/abonnement/content";
import { ALL_HELP_FAQS } from "../lib/content/helpFaq";
import { HOME_FAQS } from "../lib/content/homeFaq";
import { GUIDE_EXPLAINED } from "../lib/content/guides/bijbel-met-uitleg";
import { GUIDE_FREE } from "../lib/content/guides/gratis";
import { PRO_FEATURES, PRO_FEATURES_SHORT } from "../lib/pricing";
import { getPageConfig } from "../lib/pageMetadata";
import { mobileCommentaryAttribution } from "../lib/mobileAttribution";
import { isAlwaysFreeCommentary, isProCommentary } from "../lib/proContent";

/**
 * The copy must name what the site actually serves.
 *
 * This exists because it already went wrong: the kanttekeningen of the
 * Statenvertaling shipped as a fifth commentary while nine surfaces still said
 * "Matthew Henry, Calvijn en Dachsel" and three said "de vier commentaren".
 * Naming four sources on a pricing page that unlocks five is not just untidy -
 * what a paid plan includes is a commercial claim, and an incomplete one is the
 * kind of thing the UCPD cares about, the same reason tests/noTrials.test.ts
 * asserts the trial copy instead of trusting it.
 *
 * The source of truth is `public/data/manifest.json`, the list the API and both
 * clients read. Add a commentary there and this file fails until the copy and
 * the keyword map below follow.
 */

const ROOT = path.resolve(__dirname, "..");

type ManifestCommentary = { name: string; title: string; language: string };

const MANIFEST: { commentaries: ManifestCommentary[] } = JSON.parse(
  readFileSync(path.join(ROOT, "public/data/manifest.json"), "utf8"),
);

/** Ids as the rest of the code spells them: the manifest stores a filename. */
const IDS = MANIFEST.commentaries.map((c) => c.name.replace(/\.json$/, ""));

/**
 * One phrase per commentary that the copy has to contain for that source to
 * count as named. Deliberately hand-written rather than derived from the
 * manifest title: "King Comments (NL)" is not how any sentence refers to it.
 */
const NAMED_IN_COPY: Record<string, string> = {
  kanttekeningen: "kanttekeningen",
  kingcomments_nl: "KingComments",
  matthew_henry_nl: "Matthew Henry",
  calvijn_nl: "Calvijn",
  dachsel: "Dachsel",
};

/** Dutch number words, for the counts the copy states in prose. */
const NL_NUMBERS = ["nul", "een", "twee", "drie", "vier", "vijf", "zes", "zeven", "acht"];

/** Every string in a nested content object, however it is nested. */
function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) for (const v of value) strings(v, out);
  else if (value && typeof value === "object") for (const v of Object.values(value)) strings(v, out);
  return out;
}

/** Everything the reader can be shown about what Pro includes. */
const PRO_COPY = strings([
  PRO_FEATURES,
  PRO_FEATURES_SHORT,
  ABONNEMENT_FAQ,
  ALL_HELP_FAQS,
  getPageConfig("subscribe"),
]).join("\n");

/** Everything the reader can be shown about the library as a whole. */
const LIBRARY_COPY = strings([
  PRO_COPY,
  HOME_FAQS,
  GUIDE_EXPLAINED,
  GUIDE_FREE,
  readFileSync(path.join(ROOT, "components/landing/LandingPage.tsx"), "utf8"),
  readFileSync(path.join(ROOT, "app/page.tsx"), "utf8"),
]).join("\n");

describe("what ships", () => {
  it("serves five Dutch commentaries, all of them attributed", () => {
    // Pinned on purpose: a sixth source is a decision, not an accident, and it
    // should arrive in the same commit as the copy that announces it.
    expect(IDS).toHaveLength(5);
    expect(MANIFEST.commentaries.every((c) => c.language === "nl")).toBe(true);
    for (const id of IDS) {
      // The helper falls back to a bare "Publiek domein" for an id it does not
      // know, so truthiness would prove nothing: a source that shipped without
      // an entry would pass. The fallback itself is what must not appear.
      expect(mobileCommentaryAttribution(id), `no attribution for ${id}`).not.toBe("Publiek domein");
    }
  });

  it("gives away exactly one of them", () => {
    expect(IDS.filter(isAlwaysFreeCommentary)).toEqual(["kingcomments_nl"]);
    expect(IDS.filter(isProCommentary)).toHaveLength(4);
  });

  it("has a copy phrase for every commentary it serves", () => {
    // Fails the moment a source is added to the manifest without deciding how
    // the copy will refer to it.
    expect(Object.keys(NAMED_IN_COPY).sort()).toEqual([...IDS].sort());
  });
});

describe("what the copy says", () => {
  it("names every commentary Pro unlocks", () => {
    for (const id of IDS.filter(isProCommentary)) {
      expect(PRO_COPY, `Pro copy never names ${id}`).toContain(NAMED_IN_COPY[id]);
    }
  });

  it("names the free one as free", () => {
    expect(PRO_COPY).toContain(NAMED_IN_COPY.kingcomments_nl);
  });

  it("counts the library correctly wherever it counts it in words", () => {
    const expected = NL_NUMBERS[IDS.length];
    // Only the phrasings that state the library total. "twee commentaren van
    // verschillende soort" is advice about reading, not a count of what is
    // here, and must not be caught.
    const patterns = [
      /\b(\w+) commentaren op deze site\b/gi,
      /uitleg van (\w+) commentaren\b/gi,
      /\b(\w+) bijbelcommentaren\b/gi,
      /uit de (\w+) commentaren\b/gi,
      /\balle (\w+) de commentaren\b/gi,
    ];
    const found: string[] = [];
    for (const re of patterns) {
      for (const m of LIBRARY_COPY.matchAll(re)) found.push(m[1].toLowerCase());
    }
    // If this is empty the patterns have drifted away from the copy, which
    // would make the assertion below pass without checking anything.
    expect(found.length).toBeGreaterThan(0);
    for (const word of found) {
      if (!NL_NUMBERS.includes(word)) continue; // "de overige", "alle" and friends
      expect(word, `copy says "${word} commentaren", site serves ${expected}`).toBe(expected);
    }
  });

  it("does not leave the old four-source list anywhere", () => {
    // The exact phrase that was wrong on nine surfaces. Worth a named test:
    // it is the one a careless find-and-replace would reintroduce.
    expect(LIBRARY_COPY).not.toMatch(/Matthew Henry, Calvijn en Dachsel(?! toe)/);
    expect(LIBRARY_COPY).not.toMatch(/vier commentaren/i);
  });
});

import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/**
 * No import artefact may reach a reader.
 *
 * The Statenvertaling in public/data comes from the Unbound Bible import, which
 * was keyed to a versification with fewer verses than the Dutch text has.
 * Wherever the SV had a verse the scheme had no room for, the importer appended
 * it to the last verse of the chapter inside brackets:
 *
 *     ... dat de rechtvaardige wankele. [ (Psalms 55:24) Maar Gij, o God! ... ]
 *
 * Eighty verses were like that, 94 verses in all, and every one was being shown
 * verbatim - in the chapter, in the share image, and in the verse of the day,
 * which is where it was finally noticed. They are now real verses.
 *
 * This walks the whole corpus, every translation, so the same shape cannot come
 * back with a re-import or a new translation. It is a cheap read of about 30 MB
 * of JSON; the vitest config already allows 30s for tests that read the corpus.
 *
 * What this deliberately does NOT flag: the KJV's "[(but) he that
 * acknowledgeth the Son...]" in 1 John 2:23. That bracket is the translators'
 * own, for words not in the Greek, and it carries no chapter:verse reference -
 * which is exactly what the pattern below requires.
 */

const BIBLES = path.resolve(__dirname, "..", "public/data/bibles");

/** `[ (Book 12:34)` - a bracket that opens with a verse reference. */
const MERGED_VERSE = /\[\s*\([^()]+?\s+\d+:\d+\)/;

function chapterFiles(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) out.push(...chapterFiles(full));
    else if (name.endsWith(".json") && name !== "chapters.json") out.push(full);
  }
  return out;
}

describe("the bible corpus", () => {
  it("has no merged verses left in any translation", () => {
    const offenders: string[] = [];
    for (const version of readdirSync(BIBLES)) {
      const dir = path.join(BIBLES, version);
      if (!statSync(dir).isDirectory()) continue;
      for (const file of chapterFiles(dir)) {
        const chapter: unknown = JSON.parse(readFileSync(file, "utf8"));
        if (typeof chapter !== "object" || chapter === null) continue;
        for (const [verse, text] of Object.entries(chapter as Record<string, unknown>)) {
          if (typeof text === "string" && MERGED_VERSE.test(text)) {
            offenders.push(`${path.relative(BIBLES, file)}:${verse}`);
          }
        }
      }
    }
    expect(offenders, `merged verses found in ${offenders.length} place(s)`).toEqual([]);
  });

  it("gives Psalm 55 its 24th verse back", () => {
    const file = path.join(BIBLES, "statenvertaling/Psalmen/Psalmen55.json");
    const psalm: Record<string, string> = JSON.parse(readFileSync(file, "utf8"));
    expect(Object.keys(psalm)).toHaveLength(24);
    expect(psalm["23"]).toBe(
      "Werp uw zorg op den HEERE, en Hij zal u onderhouden; Hij zal in eeuwigheid niet toelaten, dat de rechtvaardige wankele.",
    );
    expect(psalm["24"]).toMatch(/^Maar Gij, o God! zult die doen nederdalen/);
    expect(psalm["24"]).not.toMatch(/[[\]]/);
  });

  it("leaves the KJV's own brackets alone", () => {
    const file = path.join(BIBLES, "kjv/1 John/1 John2.json");
    const chapter: Record<string, string> = JSON.parse(readFileSync(file, "utf8"));
    expect(chapter["23"]).toContain("[(but)");
  });
});

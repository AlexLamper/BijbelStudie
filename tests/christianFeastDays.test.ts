import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({ unstable_cache: (fn: unknown) => fn }));

import { feastDayVerse } from "../lib/christianFeastDays";
import { dayTextInVersion, fetchDayTextForDate, fetchUpstreamDayText } from "../lib/mobileDayText";

const nameOf = (date: string) => feastDayVerse(date)?.name ?? null;

afterEach(() => vi.unstubAllGlobals());

describe("the church year's calendar", () => {
  it("knows the fixed days", () => {
    expect(nameOf("2027-01-01")).toBe("Nieuwjaarsdag");
    expect(nameOf("2027-01-06")).toBe("Epifanie");
    expect(nameOf("2027-10-31")).toBe("Hervormingsdag");
    expect(nameOf("2026-12-24")).toBe("Kerstavond");
    expect(nameOf("2026-12-25")).toBe("Eerste kerstdag");
    expect(nameOf("2026-12-26")).toBe("Tweede kerstdag");
    expect(nameOf("2026-12-31")).toBe("Oudjaarsdag");
  });

  it("puts Easter on the right Sunday, the earliest and latest included", () => {
    for (const easter of [
      "2008-03-23", "2024-03-31", "2025-04-20", "2026-04-05", "2027-03-28", "2028-04-16",
      "2029-04-01", "2030-04-21", "2031-04-13", "2032-03-28", "2038-04-25",
    ]) {
      expect(nameOf(easter), easter).toBe("Eerste paasdag");
    }
  });

  it("counts the movable days of 2027 from Easter, across the clock change", () => {
    expect(nameOf("2027-02-10")).toBe("Aswoensdag");
    expect(nameOf("2027-03-21")).toBe("Palmzondag");
    expect(nameOf("2027-03-25")).toBe("Witte Donderdag");
    expect(nameOf("2027-03-26")).toBe("Goede Vrijdag");
    expect(nameOf("2027-03-27")).toBe("Stille Zaterdag");
    expect(nameOf("2027-03-29")).toBe("Tweede paasdag");
    expect(nameOf("2027-05-06")).toBe("Hemelvaartsdag");
    expect(nameOf("2027-05-16")).toBe("Eerste pinksterdag");
    expect(nameOf("2027-05-17")).toBe("Tweede pinksterdag");
    expect(nameOf("2027-05-23")).toBe("Trinitatis");
  });

  it("knows biddag, Israëlzondag, dankdag and the Advent Sundays", () => {
    expect(nameOf("2027-03-10")).toBe("Biddag voor gewas en arbeid");
    expect(nameOf("2027-10-03")).toBe("Israëlzondag");
    expect(nameOf("2027-11-03")).toBe("Dankdag voor gewas en arbeid");
    expect(nameOf("2027-11-21")).toBe("Eeuwigheidszondag");
    expect(nameOf("2027-11-28")).toBe("Eerste advent");
    expect(nameOf("2027-12-05")).toBe("Tweede advent");
    expect(nameOf("2027-12-12")).toBe("Derde advent");
    expect(nameOf("2027-12-19")).toBe("Vierde advent");
    // Christmas on a Sunday: Advent opens a full four weeks before it.
    expect(nameOf("2033-11-27")).toBe("Eerste advent");
  });

  it("settles days that fall together", () => {
    expect(nameOf("2034-12-24")).toBe("Kerstavond"); // also the fourth Advent Sunday
    expect(nameOf("2038-03-10")).toBe("Biddag voor gewas en arbeid"); // also Ash Wednesday
  });

  it("leaves ordinary days and non-dates alone", () => {
    for (const date of ["2026-12-27", "2027-03-30", "2027-07-14", "2027-02-30", "vandaag", ""]) {
      expect(feastDayVerse(date), date).toBeNull();
    }
  });

  it("gives every year the same 26 days, bar the ones that coincide", () => {
    for (let year = 2024; year <= 2060; year++) {
      const names = new Set<string>();
      for (let t = Date.UTC(year, 0, 1); t < Date.UTC(year + 1, 0, 1); t += 86_400_000) {
        const name = nameOf(new Date(t).toISOString().slice(0, 10));
        if (name) {
          expect(names.has(name), `${year} ${name}`).toBe(false);
          names.add(name);
        }
      }
      expect(names.size, String(year)).toBeGreaterThanOrEqual(25);
    }
  });
});

describe("the verse on a feast day", () => {
  it("comes from our own corpus without asking BijbelAPI", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const verse = await fetchDayTextForDate("2026-12-25");
    expect(verse).toMatchObject({ reference: "Lukas 2:6-7", book: "Lukas", chapter: 2, verse: 6, verseEnd: 7 });
    expect(verse?.text).toMatch(/^En het geschiedde, als zij daar waren/);
    expect(verse?.text).toContain("eerstgeboren Zoon");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("leaves an ordinary day to BijbelAPI", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ text: "x", book: "Joshua", chapter: 1, verse: 9 })));
    const verse = await fetchDayTextForDate("2026-12-28");
    expect(verse?.reference).toBe("Jozua 1:9");
  });

  // The public-domain translations in this repo; the licensed ones are only
  // there after `npm run sync-data`.
  it("exists in every translation, for every feast day", async () => {
    const versions = ["heilige_schrift_1917", "canisiusbijbel", "kjv", "asv", "web", "geneva", "coverdale"];
    if (process.env.FEAST_ALL) versions.push("nbg51", "hsv", "openvertaling");
    const seen = new Set<string>();
    for (let t = Date.UTC(2027, 0, 1); t < Date.UTC(2028, 0, 1); t += 86_400_000) {
      const date = new Date(t).toISOString().slice(0, 10);
      const feast = feastDayVerse(date);
      if (!feast) continue;
      seen.add(feast.name);
      const base = await fetchUpstreamDayText(date);
      expect(base?.text, feast.name).toBeTruthy();
      if (process.env.FEAST_ALL) console.log(`\n## ${date} ${feast.name} ${base!.reference}\nSV: ${base!.text}`);
      for (const version of versions) {
        const read = await dayTextInVersion(base!, version);
        if (process.env.FEAST_ALL) console.log(`${version}: ${read.versionId === version ? read.text : "!!MISSING"}`);
        else expect.soft(read.versionId, `${feast.name} ${version}`).toBe(version);
      }
    }
    expect(seen.size).toBe(26);
  });
});

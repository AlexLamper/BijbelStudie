import type { Section } from "../../content/bronnen/types";

/**
 * Web-only reading aids for the Bronnen pages: the themes a work's table of
 * contents is grouped by, and a subject line for each Heidelberg zondag (the
 * data files print none). Both are our own labels, never text from the works,
 * and neither is part of the /api/v1/bronnen wire contract.
 *
 * A theme names its first and last section by id, so it survives works whose
 * sections are unnumbered (formulieren, gebeden).
 */

export interface BronTheme {
  label: string;
  first: string;
  last: string;
}

export const BRON_THEMES: Record<string, BronTheme[]> = {
  "nederlandse-geloofsbelijdenis": [
    { label: "Gott und die Schrift", first: "artikel-1", last: "artikel-11" },
    { label: "Schöpfung und Sünde", first: "artikel-12", last: "artikel-15" },
    { label: "Erwählung und Christus", first: "artikel-16", last: "artikel-21" },
    { label: "Rechtfertigung und Heiligung", first: "artikel-22", last: "artikel-26" },
    { label: "Die Kirche", first: "artikel-27", last: "artikel-32" },
    { label: "Die Sakramente", first: "artikel-33", last: "artikel-35" },
    { label: "Obrigkeit und Gericht", first: "artikel-36", last: "artikel-37" },
  ],
  "heidelbergse-catechismus": [
    { label: "Der einzige Trost", first: "zondag-1", last: "zondag-1" },
    { label: "Elend", first: "zondag-2", last: "zondag-4" },
    { label: "Erlösung", first: "zondag-5", last: "zondag-31" },
    { label: "Dankbarkeit", first: "zondag-32", last: "zondag-52" },
  ],
  "liturgische-formulieren": [
    { label: "Sakramente", first: "doop-kinderen", last: "avondmaal" },
    { label: "Kirchenzucht", first: "afsnijding", last: "wederopneming" },
    { label: "Einsegnung", first: "bevestiging-dienaren", last: "huwelijk" },
  ],
  "christelijke-gebeden": [
    { label: "Gottesdienst", first: "bede-bij-den-aanvang", last: "gebed-na-de-catechismus" },
    { label: "Zu Hause", first: "gebed-voor-het-eten", last: "avondgebed" },
    { label: "Kirchliche Versammlungen", first: "gebed-voor-de-kerkelijke-vergadering", last: "gebed-voor-de-vergadering-der-diakenen" },
  ],
};

/** Subject of each Heidelberg zondag, 1-52, in German. */
export const HC_TOPICS: readonly string[] = [
  "Der einzige Trost",
  "Die Erkenntnis des Elends",
  "Schöpfung und Fall des Menschen",
  "Gottes Gerechtigkeit",
  "Die Notwendigkeit eines Mittlers",
  "Der wahre Mittler",
  "Der wahre Glaube",
  "Der dreieinige Gott",
  "Gott der Vater und die Schöpfung",
  "Die Vorsehung",
  "Jesus, der Heiland",
  "Christus, der Gesalbte",
  "Gottes eingeborener Sohn, unser Herr",
  "Die Menschwerdung",
  "Das Leiden Christi",
  "Tod, Begräbnis und Abstieg zur Hölle",
  "Die Auferstehung",
  "Die Himmelfahrt",
  "Zur Rechten Gottes; die Wiederkunft",
  "Der Heilige Geist",
  "Die Kirche und die Vergebung der Sünden",
  "Auferstehung des Fleisches und ewiges Leben",
  "Die Rechtfertigung durch den Glauben",
  "Gute Werke und Gnade",
  "Das Wort und die Sakramente",
  "Die heilige Taufe",
  "Taufe und Wiedergeburt",
  "Das heilige Abendmahl",
  "Brot und Wein",
  "Abendmahl und Messe",
  "Die Schlüssel des Himmelreichs",
  "Dankbarkeit und gute Werke",
  "Die wahre Bekehrung",
  "Das Gesetz und das erste Gebot",
  "Das zweite Gebot",
  "Das dritte Gebot",
  "Der Eid",
  "Das vierte Gebot",
  "Das fünfte Gebot",
  "Das sechste Gebot",
  "Das siebte Gebot",
  "Das achte Gebot",
  "Das neunte Gebot",
  "Das zehnte Gebot und der Nutzen des Gesetzes",
  "Das Gebet",
  "Unser Vater in dem Himmel",
  "Die erste Bitte",
  "Die zweite Bitte",
  "Die dritte Bitte",
  "Die vierte Bitte",
  "Die fünfte Bitte",
  "Die sechste Bitte und der Schluss",
];

/** A themed slice of a work: the indexes it spans and the label for its range. */
export interface ThemeRange {
  label: string;
  /** Inclusive indexes into work.sections. */
  from: number;
  to: number;
  /** "1-11", "1"; section numbers when both ends have one, else positions. */
  range: string;
}

export function themeRanges(slug: string, sections: Pick<Section, "id" | "number">[]): ThemeRange[] {
  const themes = BRON_THEMES[slug];
  if (!themes) return [];
  const out: ThemeRange[] = [];
  for (const theme of themes) {
    const from = sections.findIndex(s => s.id === theme.first);
    const to = sections.findIndex(s => s.id === theme.last);
    if (from < 0 || to < from) continue;
    const a = sections[from].number ?? from + 1;
    const b = sections[to].number ?? to + 1;
    out.push({ label: theme.label, from, to, range: a === b ? `${a}` : `${a}-${b}` });
  }
  return out;
}

function capitalise(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

/**
 * The small label above a section's title: "Artikel 6", "Gebed 11",
 * "Eerste hoofdstuk", "Inleiding". An ordinal label ("Derde en vierde
 * hoofdstuk") or a section without a number is used as printed.
 */
export function sectionKicker(section: Pick<Section, "label" | "number">, sectionNoun: string): string {
  const noun = sectionNoun.toLowerCase();
  const ordinal = new RegExp(`\\s${noun}$`, "i").test(section.label);
  if (ordinal || section.number == null) return section.label;
  return `${capitalise(noun)} ${section.number}`;
}

/** The section's title for cards and the reader: printed title, zondag subject, else null. */
export function sectionTitle(slug: string, section: Pick<Section, "title" | "number" | "label">): string | null {
  if (section.title) return section.title;
  if (slug === "heidelbergse-catechismus" && section.number != null) return HC_TOPICS[section.number - 1] ?? null;
  return null;
}

/** "Artikel", "Sonntag": the noun as a heading word. */
export function nounTitle(sectionNoun: string): string {
  return capitalise(sectionNoun.toLowerCase());
}

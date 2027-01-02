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
    { label: "God and Scripture", first: "artikel-1", last: "artikel-11" },
    { label: "Creation and sin", first: "artikel-12", last: "artikel-15" },
    { label: "Election and Christ", first: "artikel-16", last: "artikel-21" },
    { label: "Justification and sanctification", first: "artikel-22", last: "artikel-26" },
    { label: "The church", first: "artikel-27", last: "artikel-32" },
    { label: "The sacraments", first: "artikel-33", last: "artikel-35" },
    { label: "Government and judgment", first: "artikel-36", last: "artikel-37" },
  ],
  "heidelbergse-catechismus": [
    { label: "Our only comfort", first: "zondag-1", last: "zondag-1" },
    { label: "Misery", first: "zondag-2", last: "zondag-4" },
    { label: "Deliverance", first: "zondag-5", last: "zondag-31" },
    { label: "Gratitude", first: "zondag-32", last: "zondag-52" },
  ],
  "liturgische-formulieren": [
    { label: "Sacraments", first: "doop-kinderen", last: "avondmaal" },
    { label: "Church discipline", first: "afsnijding", last: "wederopneming" },
    { label: "Ordination and marriage", first: "bevestiging-dienaren", last: "huwelijk" },
  ],
  "christelijke-gebeden": [
    { label: "Worship", first: "bede-bij-den-aanvang", last: "gebed-na-de-catechismus" },
    { label: "At home", first: "gebed-voor-het-eten", last: "avondgebed" },
    { label: "Church meetings", first: "gebed-voor-de-kerkelijke-vergadering", last: "gebed-voor-de-vergadering-der-diakenen" },
  ],
};

/** Subject of each Heidelberg zondag, 1-52, in English. */
export const HC_TOPICS: readonly string[] = [
  "Our only comfort",
  "Knowing our misery",
  "The creation and fall of humanity",
  "God's justice",
  "Why we need a Mediator",
  "The true Mediator",
  "True faith",
  "The triune God",
  "God the Father and creation",
  "God's providence",
  "Jesus, the Savior",
  "Christ, the Anointed One",
  "God's only Son, our Lord",
  "The incarnation",
  "The suffering of Christ",
  "His death, burial and descent into hell",
  "The resurrection",
  "The ascension",
  "At God's right hand; the return of Christ",
  "The Holy Spirit",
  "The church and the forgiveness of sins",
  "The resurrection of the body and eternal life",
  "Justification by faith",
  "Good works and grace",
  "The Word and the sacraments",
  "Holy baptism",
  "Baptism and new birth",
  "The Lord's Supper",
  "Bread and wine",
  "The Lord's Supper and the Mass",
  "The keys of the kingdom",
  "Gratitude and good works",
  "True conversion",
  "The law and the first commandment",
  "The second commandment",
  "The third commandment",
  "Oaths",
  "The fourth commandment",
  "The fifth commandment",
  "The sixth commandment",
  "The seventh commandment",
  "The eighth commandment",
  "The ninth commandment",
  "The tenth commandment and the use of the law",
  "Prayer",
  "Our Father in heaven",
  "The first petition",
  "The second petition",
  "The third petition",
  "The fourth petition",
  "The fifth petition",
  "The sixth petition and the conclusion",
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
 * The small label above a section's title: "Article 6", "Prayer 11",
 * "Introduction". An ordinal label ("Third and fourth
 * chapter") or a section without a number is used as printed.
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

/** "Article", "Lord's Day": the noun as a heading word. */
export function nounTitle(sectionNoun: string): string {
  return capitalise(sectionNoun.toLowerCase());
}

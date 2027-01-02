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
    { label: "Dieu et les Écritures", first: "artikel-1", last: "artikel-11" },
    { label: "Création et péché", first: "artikel-12", last: "artikel-15" },
    { label: "Élection et Christ", first: "artikel-16", last: "artikel-21" },
    { label: "Justification et sanctification", first: "artikel-22", last: "artikel-26" },
    { label: "L’Église", first: "artikel-27", last: "artikel-32" },
    { label: "Les sacrements", first: "artikel-33", last: "artikel-35" },
    { label: "L’État et le jugement", first: "artikel-36", last: "artikel-37" },
  ],
  "heidelbergse-catechismus": [
    { label: "L’unique consolation", first: "zondag-1", last: "zondag-1" },
    { label: "La misère", first: "zondag-2", last: "zondag-4" },
    { label: "La délivrance", first: "zondag-5", last: "zondag-31" },
    { label: "Reconnaissance", first: "zondag-32", last: "zondag-52" },
  ],
  "liturgische-formulieren": [
    { label: "Sacrements", first: "doop-kinderen", last: "avondmaal" },
    { label: "Discipline", first: "afsnijding", last: "wederopneming" },
    { label: "Confirmations", first: "bevestiging-dienaren", last: "huwelijk" },
  ],
  "christelijke-gebeden": [
    { label: "Culte", first: "bede-bij-den-aanvang", last: "gebed-na-de-catechismus" },
    { label: "À la maison", first: "gebed-voor-het-eten", last: "avondgebed" },
    { label: "Assemblées d’Église", first: "gebed-voor-de-kerkelijke-vergadering", last: "gebed-voor-de-vergadering-der-diakenen" },
  ],
};

/** Subject of each Heidelberg zondag, 1-52, in today's spelling. */
export const HC_TOPICS: readonly string[] = [
  "L’unique consolation",
  "La connaissance de notre misère",
  "Création et chute de l’être humain",
  "La justice de Dieu",
  "La nécessité d’un Médiateur",
  "Le vrai Médiateur",
  "La vraie foi",
  "Le Dieu trinitaire",
  "Dieu le Père et la création",
  "La providence",
  "Jésus, le Sauveur",
  "Christ, l’Oint",
  "Le Fils unique de Dieu, notre Seigneur",
  "L’incarnation",
  "Les souffrances de Christ",
  "Mort, sépulture et descente aux enfers",
  "La résurrection",
  "L’ascension",
  "À la droite de Dieu ; le retour",
  "Le Saint-Esprit",
  "L’Église et le pardon des péchés",
  "Résurrection de la chair et vie éternelle",
  "La justification par la foi",
  "Les bonnes œuvres et la grâce",
  "La Parole et les sacrements",
  "Le saint baptême",
  "Le baptême et la nouvelle naissance",
  "La sainte cène",
  "Le pain et le vin",
  "La cène et la messe",
  "Les clés du Royaume",
  "La reconnaissance et les bonnes œuvres",
  "La vraie conversion",
  "La loi et le premier commandement",
  "Le deuxième commandement",
  "Le troisième commandement",
  "Le serment",
  "Le quatrième commandement",
  "Le cinquième commandement",
  "Le sixième commandement",
  "Le septième commandement",
  "Le huitième commandement",
  "Le neuvième commandement",
  "Le dixième commandement et l’usage de la loi",
  "La prière",
  "Notre Père qui es aux cieux",
  "La première demande",
  "La deuxième demande",
  "La troisième demande",
  "La quatrième demande",
  "La cinquième demande",
  "La sixième demande et la conclusion",
];

/** A themed slice of a work: the indexes it spans and the label for its range. */
export interface ThemeRange {
  label: string;
  /** Inclusive indexes into work.sections. */
  from: number;
  to: number;
  /** "1–11", "1"; section numbers when both ends have one, else positions. */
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
    out.push({ label: theme.label, from, to, range: a === b ? `${a}` : `${a}–${b}` });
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

/** "Artikel", "Zondag": the noun as a heading word. */
export function nounTitle(sectionNoun: string): string {
  return capitalise(sectionNoun.toLowerCase());
}

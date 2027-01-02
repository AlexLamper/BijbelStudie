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
    { label: "Dios y la Escritura", first: "artikel-1", last: "artikel-11" },
    { label: "La creación y el pecado", first: "artikel-12", last: "artikel-15" },
    { label: "La elección y Cristo", first: "artikel-16", last: "artikel-21" },
    { label: "Justificación y santificación", first: "artikel-22", last: "artikel-26" },
    { label: "La iglesia", first: "artikel-27", last: "artikel-32" },
    { label: "Los sacramentos", first: "artikel-33", last: "artikel-35" },
    { label: "El gobierno y el juicio", first: "artikel-36", last: "artikel-37" },
  ],
  "heidelbergse-catechismus": [
    { label: "Nuestro único consuelo", first: "zondag-1", last: "zondag-1" },
    { label: "La miseria", first: "zondag-2", last: "zondag-4" },
    { label: "La liberación", first: "zondag-5", last: "zondag-31" },
    { label: "La gratitud", first: "zondag-32", last: "zondag-52" },
  ],
  "liturgische-formulieren": [
    { label: "Sacramentos", first: "doop-kinderen", last: "avondmaal" },
    { label: "Disciplina de la iglesia", first: "afsnijding", last: "wederopneming" },
    { label: "Ordenación y matrimonio", first: "bevestiging-dienaren", last: "huwelijk" },
  ],
  "christelijke-gebeden": [
    { label: "El culto", first: "bede-bij-den-aanvang", last: "gebed-na-de-catechismus" },
    { label: "En casa", first: "gebed-voor-het-eten", last: "avondgebed" },
    { label: "Reuniones de la iglesia", first: "gebed-voor-de-kerkelijke-vergadering", last: "gebed-voor-de-vergadering-der-diakenen" },
  ],
};

/** Subject of each Heidelberg zondag, 1-52, in Spanish. */
export const HC_TOPICS: readonly string[] = [
  "Nuestro único consuelo",
  "Conocer nuestra miseria",
  "La creación y la caída del ser humano",
  "La justicia de Dios",
  "Por qué necesitamos un Mediador",
  "El verdadero Mediador",
  "La fe verdadera",
  "El Dios trino",
  "Dios Padre y la creación",
  "La providencia de Dios",
  "Jesús, el Salvador",
  "Cristo, el Ungido",
  "El Hijo único de Dios, nuestro Señor",
  "La encarnación",
  "El sufrimiento de Cristo",
  "Su muerte, sepultura y descenso a los infiernos",
  "La resurrección",
  "La ascensión",
  "A la diestra de Dios; el regreso de Cristo",
  "El Espíritu Santo",
  "La iglesia y el perdón de los pecados",
  "La resurrección del cuerpo y la vida eterna",
  "La justificación por la fe",
  "Las buenas obras y la gracia",
  "La Palabra y los sacramentos",
  "El santo bautismo",
  "El bautismo y el nuevo nacimiento",
  "La Cena del Señor",
  "El pan y el vino",
  "La Cena del Señor y la misa",
  "Las llaves del reino",
  "La gratitud y las buenas obras",
  "La verdadera conversión",
  "La ley y el primer mandamiento",
  "El segundo mandamiento",
  "El tercer mandamiento",
  "Los juramentos",
  "El cuarto mandamiento",
  "El quinto mandamiento",
  "El sexto mandamiento",
  "El séptimo mandamiento",
  "El octavo mandamiento",
  "El noveno mandamiento",
  "El décimo mandamiento y el uso de la ley",
  "La oración",
  "Padre nuestro que estás en los cielos",
  "La primera petición",
  "La segunda petición",
  "La tercera petición",
  "La cuarta petición",
  "La quinta petición",
  "La sexta petición y la conclusión",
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
 * The small label above a section's title: "Artículo 6", "Oración 11",
 * "Introducción". An ordinal label ("Tercer y cuarto
 * capítulo") or a section without a number is used as printed.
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

/** "Artículo", "Día del Señor": the noun as a heading word. */
export function nounTitle(sectionNoun: string): string {
  return capitalise(sectionNoun.toLowerCase());
}

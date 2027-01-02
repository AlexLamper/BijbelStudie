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
    { label: "Deus e a Escritura", first: "artikel-1", last: "artikel-11" },
    { label: "A criação e o pecado", first: "artikel-12", last: "artikel-15" },
    { label: "A eleição e Cristo", first: "artikel-16", last: "artikel-21" },
    { label: "Justificação e santificação", first: "artikel-22", last: "artikel-26" },
    { label: "A igreja", first: "artikel-27", last: "artikel-32" },
    { label: "Os sacramentos", first: "artikel-33", last: "artikel-35" },
    { label: "O governo e o juízo", first: "artikel-36", last: "artikel-37" },
  ],
  "heidelbergse-catechismus": [
    { label: "Nosso único consolo", first: "zondag-1", last: "zondag-1" },
    { label: "A miséria", first: "zondag-2", last: "zondag-4" },
    { label: "A libertação", first: "zondag-5", last: "zondag-31" },
    { label: "A gratidão", first: "zondag-32", last: "zondag-52" },
  ],
  "liturgische-formulieren": [
    { label: "Sacramentos", first: "doop-kinderen", last: "avondmaal" },
    { label: "Disciplina da igreja", first: "afsnijding", last: "wederopneming" },
    { label: "Ordenação e casamento", first: "bevestiging-dienaren", last: "huwelijk" },
  ],
  "christelijke-gebeden": [
    { label: "O culto", first: "bede-bij-den-aanvang", last: "gebed-na-de-catechismus" },
    { label: "Em casa", first: "gebed-voor-het-eten", last: "avondgebed" },
    { label: "Reuniões da igreja", first: "gebed-voor-de-kerkelijke-vergadering", last: "gebed-voor-de-vergadering-der-diakenen" },
  ],
};

/** Subject of each Heidelberg zondag, 1-52, in Portuguese. */
export const HC_TOPICS: readonly string[] = [
  "Nosso único consolo",
  "Conhecer a nossa miséria",
  "A criação e a queda do ser humano",
  "A justiça de Deus",
  "Por que precisamos de um Mediador",
  "O verdadeiro Mediador",
  "A fé verdadeira",
  "O Deus triúno",
  "Deus Pai e a criação",
  "A providência de Deus",
  "Jesus, o Salvador",
  "Cristo, o Ungido",
  "O Filho único de Deus, nosso Senhor",
  "A encarnação",
  "O sofrimento de Cristo",
  "Sua morte, sepultamento e descida ao inferno",
  "A ressurreição",
  "A ascensão",
  "À direita de Deus; a volta de Cristo",
  "O Espírito Santo",
  "A igreja e o perdão dos pecados",
  "A ressurreição do corpo e a vida eterna",
  "A justificação pela fé",
  "As boas obras e a graça",
  "A Palavra e os sacramentos",
  "O santo batismo",
  "O batismo e o novo nascimento",
  "A Ceia do Senhor",
  "O pão e o vinho",
  "A Ceia do Senhor e a missa",
  "As chaves do reino",
  "A gratidão e as boas obras",
  "A verdadeira conversão",
  "A lei e o primeiro mandamento",
  "O segundo mandamento",
  "O terceiro mandamento",
  "Os juramentos",
  "O quarto mandamento",
  "O quinto mandamento",
  "O sexto mandamento",
  "O sétimo mandamento",
  "O oitavo mandamento",
  "O nono mandamento",
  "O décimo mandamento e o uso da lei",
  "A oração",
  "Pai nosso que estás nos céus",
  "O primeiro pedido",
  "O segundo pedido",
  "O terceiro pedido",
  "O quarto pedido",
  "O quinto pedido",
  "O sexto pedido e a conclusão",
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
 * The small label above a section's title: "Artigo 6", "Oração 11",
 * "Introdução". An ordinal label ("Terceiro e quarto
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

/** "Artigo", "Dia do Senhor": the noun as a heading word. */
export function nounTitle(sectionNoun: string): string {
  return capitalise(sectionNoun.toLowerCase());
}

// Deutsch: dieselben niederländischen Werke, deutsch beschrieben. Titel sagen, dass sie niederländisch sind.
import type { CategoryMeta, LibraryCategory, LibraryItem } from "../content/library";

export type { CategoryMeta, LibraryCategory, LibraryItem, LibrarySource } from "../content/library";

export const CATEGORIES: CategoryMeta[] = [
  { id: "bijbels",      label: "Bibeln & Psalter",  color: "#0D9488", tint: "rgba(13,148,136,0.1)" },
  { id: "bijbeluitleg", label: "Auslegung",         color: "#3B82F6", tint: "rgba(59,130,246,0.1)" },
  { id: "preken",       label: "Predigten",         color: "#E11D48", tint: "rgba(225,29,72,0.1)" },
  { id: "dogmatiek",    label: "Dogmatik",          color: "#7C3AED", tint: "rgba(124,58,237,0.1)" },
  { id: "belijdenis",   label: "Bekenntnis",        color: "#D97706", tint: "rgba(217,119,6,0.1)" },
];

export const LIBRARY: LibraryItem[] = [
  {
    slug: "revius-psalmen-davids-1640",
    title: "Die Psalmen Davids (niederländisch)",
    author: "Jacobus Revius",
    year: "1640",
    description:
      "Die vollständige Reimfassung der Psalmen auf Niederländisch vom Dichter und Prediger Jacobus Revius. Ein klassisches Werk des niederländischen Goldenen Zeitalters, dichterisch stark und theologisch tief.",
    category: "bijbels",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/revi001clps01_01/",
    embedUrl: "https://www.dbnl.org/tekst/revi001clps01_01/",
    canEmbed: false,
    rightsNote: "Verfasser † 1658 - gemeinfrei (Schutzfrist: Lebenszeit + 70 Jahre).",
  },
  {
    slug: "boek-der-psalmen-1773",
    title: "Niederländischer Kirchenpsalter",
    year: "1773",
    description:
      "Die amtliche niederländische Reimfassung der Psalmen von 1773, die gut zwei Jahrhunderte in den reformierten Kirchen der Niederlande gesungen wurde. Diese Ausgabe enthält auch den Katechismus, die liturgischen Formulare und die Gebete aus dem Anhang.",
    category: "bijbels",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/_boe008boek01_01/",
    embedUrl: "https://www.dbnl.org/tekst/_boe008boek01_01/",
    canEmbed: false,
    rightsNote: "Ausgabe von 1773 - Schutzfrist längst abgelaufen; gemeinfrei.",
  },
  {
    slug: "utenhove-psalmen-1557",
    title: "Psalmen (niederländisch)",
    author: "Jan Utenhove",
    year: "1566",
    description:
      "Eine der frühesten niederländischen Reimfassungen der Psalmen, älter als die bekannte von Datheen. Ein wichtiges Werk aus der Reformationszeit; hier die vollständige Ausgabe, die Jan Day 1566 in London druckte.",
    category: "bijbels",
    source: "Archive.org",
    sourceUrl: "https://archive.org/details/ned-kbn-all-00000254-001",
    canEmbed: false,
    rightsNote: "Verfasser † 1566 - gemeinfrei.",
  },
  {
    slug: "nbg-nieuwe-testament-1879",
    title: "Niederländisches Neues Testament",
    author: "Niederländische Bibelgesellschaft",
    year: "1879",
    description:
      "Ausgabe des Neuen Testaments der Niederländischen Bibelgesellschaft aus dem 19. Jahrhundert. Ein historisches Dokument mit der Sprache und Schrift seiner Zeit.",
    category: "bijbels",
    source: "UU Repository",
    sourceUrl: "https://hdl.handle.net/20.500.14918/235981",
    canEmbed: false,
    rightsNote: "Ausgabe von 1879 - Schutzfrist längst abgelaufen; gemeinfrei.",
  },
  {
    slug: "portielje-bijbelsch-magazijn-1864",
    title: "Biblisches Magazin für alle Stände (niederländisch)",
    author: "Gerrit Portielje",
    year: "1864",
    description:
      "Ein verständliches Nachschlagewerk zur Bibel aus dem 19. Jahrhundert, auf Niederländisch und für Menschen aller Schichten geschrieben. Mit Erzählungen, Erklärungen und Hintergrund.",
    category: "bijbeluitleg",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/port015bijb02_01/",
    embedUrl: "https://www.dbnl.org/tekst/port015bijb02_01/",
    canEmbed: false,
    rightsNote: "Verfasser † 1900 - gemeinfrei.",
  },
  {
    slug: "uit-de-diepte-leerredenen-1887",
    title: "Aus der Tiefe - Predigten (niederländisch)",
    year: "1887-1888",
    description:
      "Ein niederländischer Predigtband aus dem letzten Viertel des 19. Jahrhunderts. Klassische Predigten über das innere Leben der Glaubenden.",
    category: "preken",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/_die006diep01_01/",
    embedUrl: "https://www.dbnl.org/tekst/_die006diep01_01/",
    canEmbed: false,
    rightsNote: "Ausgabe 1887-1888 - Verfasser weit über 70 Jahre tot; gemeinfrei.",
  },
  {
    slug: "schilder-preken-deel-2",
    title: "Predigten - Band 2 (niederländisch)",
    author: "K. Schilder",
    year: "1954",
    description:
      "Zweiter Band der Predigten des reformierten Theologen Klaas Schilder, auf Niederländisch. Gründliche Auslegung, verbunden mit klarer Anwendung.",
    category: "preken",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/schi008prek02_01/",
    embedUrl: "https://www.dbnl.org/tekst/schi008prek02_01/",
    canEmbed: false,
    isPro: true,
    rightsNote: "Verfasser † 1952 - seit 2023 gemeinfrei (Lebenszeit + 70 Jahre).",
  },
  {
    slug: "schilder-preken-deel-3",
    title: "Predigten - Band 3 (niederländisch)",
    author: "K. Schilder",
    year: "1955",
    description:
      "Dritter Band der Predigtsammlung, auf Niederländisch. Nach Schilders Tod herausgegeben, führt er sein theologisches Nachdenken fort.",
    category: "preken",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/schi008prek03_01/",
    embedUrl: "https://www.dbnl.org/tekst/schi008prek03_01/",
    canEmbed: false,
    isPro: true,
    rightsNote: "Verfasser † 1952 - seit 2023 gemeinfrei (Lebenszeit + 70 Jahre).",
  },
  {
    slug: "bavinck-gereformeerde-dogmatiek-1",
    title: "Reformierte Dogmatik (niederländisch) - Band 1",
    author: "Herman Bavinck",
    year: "1906-1911",
    description:
      "Der erste Band von Bavincks Hauptwerk zur reformierten Glaubenslehre, im niederländischen Original: die Vorfragen der Dogmatik und die Lehre von der Heiligen Schrift.",
    category: "dogmatiek",
    source: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/51052",
    embedUrl: "https://www.gutenberg.org/cache/epub/51052/pg51052-images.html",
    canEmbed: true,
    isPro: true,
    rightsNote: "Verfasser † 1921 - gemeinfrei, auch in den USA.",
  },
  {
    slug: "bavinck-gereformeerde-dogmatiek-2",
    title: "Reformierte Dogmatik (niederländisch) - Band 2",
    author: "Herman Bavinck",
    year: "1906-1911",
    description:
      "Zweiter Band: die Lehre von Gott und von der Schöpfung. Eine gründliche Entfaltung der klassischen reformierten Theologie.",
    category: "dogmatiek",
    source: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/67966",
    embedUrl: "https://www.gutenberg.org/cache/epub/67966/pg67966-images.html",
    canEmbed: true,
    isPro: true,
    rightsNote: "Verfasser † 1921 - gemeinfrei, auch in den USA.",
  },
  {
    slug: "bavinck-gereformeerde-dogmatiek-4",
    title: "Reformierte Dogmatik (niederländisch) - Band 4",
    author: "Herman Bavinck",
    year: "1906-1911",
    description:
      "Vierter Band: die Lehre von der Heilsordnung und den letzten Dingen. Der Schlussstein von Bavincks vierbändiger systematischer Theologie.",
    category: "dogmatiek",
    source: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/69005",
    embedUrl: "https://www.gutenberg.org/cache/epub/69005/pg69005-images.html",
    canEmbed: true,
    isPro: true,
    rightsNote: "Verfasser † 1921 - gemeinfrei, auch in den USA.",
  },
];

export function getCategoryMeta(id: LibraryCategory): CategoryMeta {
  return CATEGORIES.find(c => c.id === id) ?? CATEGORIES[0];
}

export function getLibraryItem(slug: string): LibraryItem | undefined {
  return LIBRARY.find(item => item.slug === slug);
}

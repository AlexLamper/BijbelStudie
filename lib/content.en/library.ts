// English: the same Dutch works, described in English. Titles say that they are in Dutch.
import type { CategoryMeta, LibraryCategory, LibraryItem } from "../content/library";

export type { CategoryMeta, LibraryCategory, LibraryItem, LibrarySource } from "../content/library";

export const CATEGORIES: CategoryMeta[] = [
  { id: "bijbels",      label: "Bibles & psalters",  color: "#0D9488", tint: "rgba(13,148,136,0.1)" },
  { id: "bijbeluitleg", label: "Bible commentary",         color: "#3B82F6", tint: "rgba(59,130,246,0.1)" },
  { id: "preken",       label: "Sermons",         color: "#E11D48", tint: "rgba(225,29,72,0.1)" },
  { id: "dogmatiek",    label: "Dogmatics",          color: "#7C3AED", tint: "rgba(124,58,237,0.1)" },
  { id: "belijdenis",   label: "Confessions",        color: "#D97706", tint: "rgba(217,119,6,0.1)" },
];

export const LIBRARY: LibraryItem[] = [
  {
    slug: "revius-psalmen-davids-1640",
    title: "The Psalms of David (Dutch)",
    author: "Jacobus Revius",
    year: "1640",
    description:
      "The complete metrical version of the Psalms in Dutch by the poet and pastor Jacobus Revius. A classic work of the Dutch Golden Age, with poetic force and theological depth.",
    category: "bijbels",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/revi001clps01_01/",
    embedUrl: "https://www.dbnl.org/tekst/revi001clps01_01/",
    canEmbed: false,
    rightsNote: "Author died 1658 - public domain (copyright term: life + 70 years).",
  },
  {
    slug: "boek-der-psalmen-1773",
    title: "Dutch church psalter",
    year: "1773",
    description:
      "The official Dutch metrical Psalms of 1773, sung in the Reformed churches of the Netherlands for more than two centuries. This edition also contains the catechism, the liturgical forms and the prayers printed at the back.",
    category: "bijbels",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/_boe008boek01_01/",
    embedUrl: "https://www.dbnl.org/tekst/_boe008boek01_01/",
    canEmbed: false,
    rightsNote: "1773 edition - copyright term long expired; public domain.",
  },
  {
    slug: "utenhove-psalmen-1557",
    title: "Psalms (Dutch)",
    author: "Jan Utenhove",
    year: "1566",
    description:
      "One of the earliest Dutch metrical versions of the Psalms, older than the well-known one by Datheen. An important work from the Reformation era; this is the complete edition printed by Jan Day in London in 1566.",
    category: "bijbels",
    source: "Archive.org",
    sourceUrl: "https://archive.org/details/ned-kbn-all-00000254-001",
    canEmbed: false,
    rightsNote: "Author died 1566 - public domain.",
  },
  {
    slug: "nbg-nieuwe-testament-1879",
    title: "Dutch New Testament",
    author: "Dutch Bible Society",
    year: "1879",
    description:
      "A nineteenth-century edition of the New Testament from the Dutch Bible Society. A historical document with the language and typography of its time.",
    category: "bijbels",
    source: "UU Repository",
    sourceUrl: "https://hdl.handle.net/20.500.14918/235981",
    canEmbed: false,
    rightsNote: "1879 edition - copyright term long expired; public domain.",
  },
  {
    slug: "portielje-bijbelsch-magazijn-1864",
    title: "A Bible Magazine for Everyone (Dutch)",
    author: "Gerrit Portielje",
    year: "1864",
    description:
      "An accessible nineteenth-century reference work on the Bible, written in Dutch for people from all walks of life. With stories, explanation and background.",
    category: "bijbeluitleg",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/port015bijb02_01/",
    embedUrl: "https://www.dbnl.org/tekst/port015bijb02_01/",
    canEmbed: false,
    rightsNote: "Author died 1900 - public domain.",
  },
  {
    slug: "uit-de-diepte-leerredenen-1887",
    title: "Out of the Depths - sermons (Dutch)",
    year: "1887-1888",
    description:
      "A Dutch volume of sermons from the last quarter of the nineteenth century. Classic sermons about the inner life of the believer.",
    category: "preken",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/_die006diep01_01/",
    embedUrl: "https://www.dbnl.org/tekst/_die006diep01_01/",
    canEmbed: false,
    rightsNote: "1887-1888 edition - authors died well over 70 years ago; public domain.",
  },
  {
    slug: "schilder-preken-deel-2",
    title: "Sermons - volume 2 (Dutch)",
    author: "K. Schilder",
    year: "1954",
    description:
      "The second volume of sermons by the Reformed theologian Klaas Schilder, in Dutch. Thorough exposition combined with clear application.",
    category: "preken",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/schi008prek02_01/",
    embedUrl: "https://www.dbnl.org/tekst/schi008prek02_01/",
    canEmbed: false,
    isPro: true,
    rightsNote: "Author died 1952 - public domain since 2023 (life + 70 years).",
  },
  {
    slug: "schilder-preken-deel-3",
    title: "Sermons - volume 3 (Dutch)",
    author: "K. Schilder",
    year: "1955",
    description:
      "The third volume of the sermon collection, in Dutch. Published after Schilder's death, it continues his theological reflection.",
    category: "preken",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/schi008prek03_01/",
    embedUrl: "https://www.dbnl.org/tekst/schi008prek03_01/",
    canEmbed: false,
    isPro: true,
    rightsNote: "Author died 1952 - public domain since 2023 (life + 70 years).",
  },
  {
    slug: "bavinck-gereformeerde-dogmatiek-1",
    title: "Reformed Dogmatics (Dutch) - volume 1",
    author: "Herman Bavinck",
    year: "1906-1911",
    description:
      "The first volume of Bavinck's major work on Reformed doctrine, in the original Dutch: the introductory questions of dogmatics and the doctrine of Holy Scripture.",
    category: "dogmatiek",
    source: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/51052",
    embedUrl: "https://www.gutenberg.org/cache/epub/51052/pg51052-images.html",
    canEmbed: true,
    isPro: true,
    rightsNote: "Author died 1921 - public domain, including in the US.",
  },
  {
    slug: "bavinck-gereformeerde-dogmatiek-2",
    title: "Reformed Dogmatics (Dutch) - volume 2",
    author: "Herman Bavinck",
    year: "1906-1911",
    description:
      "Volume two: the doctrine of God and of creation. A thorough treatment of classic Reformed theology.",
    category: "dogmatiek",
    source: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/67966",
    embedUrl: "https://www.gutenberg.org/cache/epub/67966/pg67966-images.html",
    canEmbed: true,
    isPro: true,
    rightsNote: "Author died 1921 - public domain, including in the US.",
  },
  {
    slug: "bavinck-gereformeerde-dogmatiek-4",
    title: "Reformed Dogmatics (Dutch) - volume 4",
    author: "Herman Bavinck",
    year: "1906-1911",
    description:
      "Volume four: the doctrine of the order of salvation and the last things. The capstone of Bavinck's four-volume systematic theology.",
    category: "dogmatiek",
    source: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/69005",
    embedUrl: "https://www.gutenberg.org/cache/epub/69005/pg69005-images.html",
    canEmbed: true,
    isPro: true,
    rightsNote: "Author died 1921 - public domain, including in the US.",
  },
];

export function getCategoryMeta(id: LibraryCategory): CategoryMeta {
  return CATEGORIES.find(c => c.id === id) ?? CATEGORIES[0];
}

export function getLibraryItem(slug: string): LibraryItem | undefined {
  return LIBRARY.find(item => item.slug === slug);
}

// Spanish: the same Dutch works, described in Spanish. Titles say that they are in Dutch.
import type { CategoryMeta, LibraryCategory, LibraryItem } from "../content/library";

export type { CategoryMeta, LibraryCategory, LibraryItem, LibrarySource } from "../content/library";

export const CATEGORIES: CategoryMeta[] = [
  { id: "bijbels",      label: "Biblias y salterios",  color: "#0D9488", tint: "rgba(13,148,136,0.1)" },
  { id: "bijbeluitleg", label: "Comentario bíblico",         color: "#3B82F6", tint: "rgba(59,130,246,0.1)" },
  { id: "preken",       label: "Sermones",         color: "#E11D48", tint: "rgba(225,29,72,0.1)" },
  { id: "dogmatiek",    label: "Dogmática",          color: "#7C3AED", tint: "rgba(124,58,237,0.1)" },
  { id: "belijdenis",   label: "Confesiones",        color: "#D97706", tint: "rgba(217,119,6,0.1)" },
];

export const LIBRARY: LibraryItem[] = [
  {
    slug: "revius-psalmen-davids-1640",
    title: "Los Salmos de David (en neerlandés)",
    author: "Jacobus Revius",
    year: "1640",
    description:
      "La versión métrica completa de los Salmos en neerlandés del poeta y pastor Jacobus Revius. Una obra clásica del Siglo de Oro neerlandés, con fuerza poética y hondura teológica.",
    category: "bijbels",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/revi001clps01_01/",
    embedUrl: "https://www.dbnl.org/tekst/revi001clps01_01/",
    canEmbed: false,
    rightsNote: "Autor fallecido en 1658: dominio público (plazo: vida del autor + 70 años).",
  },
  {
    slug: "boek-der-psalmen-1773",
    title: "Salterio de iglesia neerlandés",
    year: "1773",
    description:
      "La versión métrica oficial neerlandesa de los Salmos de 1773, cantada en las iglesias reformadas de los Países Bajos durante más de dos siglos. Esta edición incluye además el catecismo, los formularios litúrgicos y las oraciones impresos al final.",
    category: "bijbels",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/_boe008boek01_01/",
    embedUrl: "https://www.dbnl.org/tekst/_boe008boek01_01/",
    canEmbed: false,
    rightsNote: "Edición de 1773: plazo de derechos vencido hace mucho; dominio público.",
  },
  {
    slug: "utenhove-psalmen-1557",
    title: "Salmos (en neerlandés)",
    author: "Jan Utenhove",
    year: "1566",
    description:
      "Una de las versiones métricas neerlandesas más antiguas de los Salmos, anterior a la conocida de Datheen. Una obra importante de la época de la Reforma; esta es la edición completa impresa por Jan Day en Londres en 1566.",
    category: "bijbels",
    source: "Archive.org",
    sourceUrl: "https://archive.org/details/ned-kbn-all-00000254-001",
    canEmbed: false,
    rightsNote: "Autor fallecido en 1566: dominio público.",
  },
  {
    slug: "nbg-nieuwe-testament-1879",
    title: "Nuevo Testamento en neerlandés",
    author: "Sociedad Bíblica Neerlandesa",
    year: "1879",
    description:
      "Una edición del siglo XIX del Nuevo Testamento de la Sociedad Bíblica Neerlandesa. Un documento histórico con el lenguaje y la tipografía de su tiempo.",
    category: "bijbels",
    source: "UU Repository",
    sourceUrl: "https://hdl.handle.net/20.500.14918/235981",
    canEmbed: false,
    rightsNote: "Edición de 1879: plazo de derechos vencido hace mucho; dominio público.",
  },
  {
    slug: "portielje-bijbelsch-magazijn-1864",
    title: "Un almacén bíblico para todos (en neerlandés)",
    author: "Gerrit Portielje",
    year: "1864",
    description:
      "Una obra de consulta sobre la Biblia del siglo XIX, accesible y escrita en neerlandés para todo tipo de personas. Con relatos, explicación y contexto.",
    category: "bijbeluitleg",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/port015bijb02_01/",
    embedUrl: "https://www.dbnl.org/tekst/port015bijb02_01/",
    canEmbed: false,
    rightsNote: "Autor fallecido en 1900: dominio público.",
  },
  {
    slug: "uit-de-diepte-leerredenen-1887",
    title: "Desde lo profundo - sermones (en neerlandés)",
    year: "1887-1888",
    description:
      "Un volumen neerlandés de sermones del último cuarto del siglo XIX. Sermones clásicos sobre la vida interior del creyente.",
    category: "preken",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/_die006diep01_01/",
    embedUrl: "https://www.dbnl.org/tekst/_die006diep01_01/",
    canEmbed: false,
    rightsNote: "Edición de 1887-1888: los autores murieron hace mucho más de 70 años; dominio público.",
  },
  {
    slug: "schilder-preken-deel-2",
    title: "Sermones - volumen 2 (en neerlandés)",
    author: "K. Schilder",
    year: "1954",
    description:
      "El segundo volumen de sermones del teólogo reformado Klaas Schilder, en neerlandés. Exposición a fondo unida a una aplicación clara.",
    category: "preken",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/schi008prek02_01/",
    embedUrl: "https://www.dbnl.org/tekst/schi008prek02_01/",
    canEmbed: false,
    isPro: true,
    rightsNote: "Autor fallecido en 1952: dominio público desde 2023 (vida + 70 años).",
  },
  {
    slug: "schilder-preken-deel-3",
    title: "Sermones - volumen 3 (en neerlandés)",
    author: "K. Schilder",
    year: "1955",
    description:
      "El tercer volumen de la colección de sermones, en neerlandés. Publicado tras la muerte de Schilder, continúa su reflexión teológica.",
    category: "preken",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/schi008prek03_01/",
    embedUrl: "https://www.dbnl.org/tekst/schi008prek03_01/",
    canEmbed: false,
    isPro: true,
    rightsNote: "Autor fallecido en 1952: dominio público desde 2023 (vida + 70 años).",
  },
  {
    slug: "bavinck-gereformeerde-dogmatiek-1",
    title: "Dogmática reformada (en neerlandés) - volumen 1",
    author: "Herman Bavinck",
    year: "1906-1911",
    description:
      "El primer volumen de la gran obra de Bavinck sobre la doctrina reformada, en el original neerlandés: las cuestiones introductorias de la dogmática y la doctrina de la Sagrada Escritura.",
    category: "dogmatiek",
    source: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/51052",
    embedUrl: "https://www.gutenberg.org/cache/epub/51052/pg51052-images.html",
    canEmbed: true,
    isPro: true,
    rightsNote: "Autor fallecido en 1921: dominio público, también en Estados Unidos.",
  },
  {
    slug: "bavinck-gereformeerde-dogmatiek-2",
    title: "Dogmática reformada (en neerlandés) - volumen 2",
    author: "Herman Bavinck",
    year: "1906-1911",
    description:
      "Volumen dos: la doctrina de Dios y de la creación. Un tratamiento a fondo de la teología reformada clásica.",
    category: "dogmatiek",
    source: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/67966",
    embedUrl: "https://www.gutenberg.org/cache/epub/67966/pg67966-images.html",
    canEmbed: true,
    isPro: true,
    rightsNote: "Autor fallecido en 1921: dominio público, también en Estados Unidos.",
  },
  {
    slug: "bavinck-gereformeerde-dogmatiek-4",
    title: "Dogmática reformada (en neerlandés) - volumen 4",
    author: "Herman Bavinck",
    year: "1906-1911",
    description:
      "Volumen cuatro: la doctrina del orden de la salvación y de las últimas cosas. La culminación de la teología sistemática de Bavinck en cuatro volúmenes.",
    category: "dogmatiek",
    source: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/69005",
    embedUrl: "https://www.gutenberg.org/cache/epub/69005/pg69005-images.html",
    canEmbed: true,
    isPro: true,
    rightsNote: "Autor fallecido en 1921: dominio público, también en Estados Unidos.",
  },
];

export function getCategoryMeta(id: LibraryCategory): CategoryMeta {
  return CATEGORIES.find(c => c.id === id) ?? CATEGORIES[0];
}

export function getLibraryItem(slug: string): LibraryItem | undefined {
  return LIBRARY.find(item => item.slug === slug);
}

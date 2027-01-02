// Portuguese: the same Dutch works, described in Portuguese. Titles say that they are in Dutch.
import type { CategoryMeta, LibraryCategory, LibraryItem } from "../content/library";

export type { CategoryMeta, LibraryCategory, LibraryItem, LibrarySource } from "../content/library";

export const CATEGORIES: CategoryMeta[] = [
  { id: "bijbels",      label: "Bíblias e saltérios",  color: "#0D9488", tint: "rgba(13,148,136,0.1)" },
  { id: "bijbeluitleg", label: "Comentário bíblico",         color: "#3B82F6", tint: "rgba(59,130,246,0.1)" },
  { id: "preken",       label: "Sermões",         color: "#E11D48", tint: "rgba(225,29,72,0.1)" },
  { id: "dogmatiek",    label: "Dogmática",          color: "#7C3AED", tint: "rgba(124,58,237,0.1)" },
  { id: "belijdenis",   label: "Confissões",        color: "#D97706", tint: "rgba(217,119,6,0.1)" },
];

export const LIBRARY: LibraryItem[] = [
  {
    slug: "revius-psalmen-davids-1640",
    title: "Os Salmos de Davi (em holandês)",
    author: "Jacobus Revius",
    year: "1640",
    description:
      "A versão metrificada completa dos Salmos em holandês, feita pelo poeta e pastor Jacobus Revius. Uma obra clássica do Século de Ouro holandês, com força poética e profundidade teológica.",
    category: "bijbels",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/revi001clps01_01/",
    embedUrl: "https://www.dbnl.org/tekst/revi001clps01_01/",
    canEmbed: false,
    rightsNote: "Autor falecido em 1658: domínio público (prazo: vida do autor + 70 anos).",
  },
  {
    slug: "boek-der-psalmen-1773",
    title: "Saltério das igrejas holandesas",
    year: "1773",
    description:
      "A versão metrificada oficial dos Salmos em holandês, de 1773, cantada nas igrejas reformadas da Holanda por mais de dois séculos. Esta edição inclui ainda o catecismo, os formulários litúrgicos e as orações impressos no final.",
    category: "bijbels",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/_boe008boek01_01/",
    embedUrl: "https://www.dbnl.org/tekst/_boe008boek01_01/",
    canEmbed: false,
    rightsNote: "Edição de 1773: prazo de direitos vencido há muito tempo; domínio público.",
  },
  {
    slug: "utenhove-psalmen-1557",
    title: "Salmos (em holandês)",
    author: "Jan Utenhove",
    year: "1566",
    description:
      "Uma das versões metrificadas mais antigas dos Salmos em holandês, anterior à conhecida versão de Datheen. Uma obra importante da época da Reforma; esta é a edição completa impressa por Jan Day em Londres em 1566.",
    category: "bijbels",
    source: "Archive.org",
    sourceUrl: "https://archive.org/details/ned-kbn-all-00000254-001",
    canEmbed: false,
    rightsNote: "Autor falecido em 1566: domínio público.",
  },
  {
    slug: "nbg-nieuwe-testament-1879",
    title: "Novo Testamento em holandês",
    author: "Sociedade Bíblica Holandesa",
    year: "1879",
    description:
      "Uma edição do século XIX do Novo Testamento da Sociedade Bíblica Holandesa. Um documento histórico com a linguagem e a tipografia da sua época.",
    category: "bijbels",
    source: "UU Repository",
    sourceUrl: "https://hdl.handle.net/20.500.14918/235981",
    canEmbed: false,
    rightsNote: "Edição de 1879: prazo de direitos vencido há muito tempo; domínio público.",
  },
  {
    slug: "portielje-bijbelsch-magazijn-1864",
    title: "Um armazém bíblico para todos (em holandês)",
    author: "Gerrit Portielje",
    year: "1864",
    description:
      "Uma obra de consulta sobre a Bíblia do século XIX, acessível e escrita em holandês para todo tipo de pessoa. Com relatos, explicação e contexto.",
    category: "bijbeluitleg",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/port015bijb02_01/",
    embedUrl: "https://www.dbnl.org/tekst/port015bijb02_01/",
    canEmbed: false,
    rightsNote: "Autor falecido em 1900: domínio público.",
  },
  {
    slug: "uit-de-diepte-leerredenen-1887",
    title: "Das profundezas - sermões (em holandês)",
    year: "1887-1888",
    description:
      "Um volume holandês de sermões do último quarto do século XIX. Sermões clássicos sobre a vida interior de quem crê.",
    category: "preken",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/_die006diep01_01/",
    embedUrl: "https://www.dbnl.org/tekst/_die006diep01_01/",
    canEmbed: false,
    rightsNote: "Edição de 1887-1888: os autores morreram há muito mais de 70 anos; domínio público.",
  },
  {
    slug: "schilder-preken-deel-2",
    title: "Sermões - volume 2 (em holandês)",
    author: "K. Schilder",
    year: "1954",
    description:
      "O segundo volume de sermões do teólogo reformado Klaas Schilder, em holandês. Exposição cuidadosa unida a uma aplicação clara.",
    category: "preken",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/schi008prek02_01/",
    embedUrl: "https://www.dbnl.org/tekst/schi008prek02_01/",
    canEmbed: false,
    isPro: true,
    rightsNote: "Autor falecido em 1952: domínio público desde 2023 (vida + 70 anos).",
  },
  {
    slug: "schilder-preken-deel-3",
    title: "Sermões - volume 3 (em holandês)",
    author: "K. Schilder",
    year: "1955",
    description:
      "O terceiro volume da coleção de sermões, em holandês. Publicado depois da morte de Schilder, dá continuidade à sua reflexão teológica.",
    category: "preken",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/schi008prek03_01/",
    embedUrl: "https://www.dbnl.org/tekst/schi008prek03_01/",
    canEmbed: false,
    isPro: true,
    rightsNote: "Autor falecido em 1952: domínio público desde 2023 (vida + 70 anos).",
  },
  {
    slug: "bavinck-gereformeerde-dogmatiek-1",
    title: "Dogmática reformada (em holandês) - volume 1",
    author: "Herman Bavinck",
    year: "1906-1911",
    description:
      "O primeiro volume da grande obra de Bavinck sobre a doutrina reformada, no original holandês: as questões introdutórias da dogmática e a doutrina da Sagrada Escritura.",
    category: "dogmatiek",
    source: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/51052",
    embedUrl: "https://www.gutenberg.org/cache/epub/51052/pg51052-images.html",
    canEmbed: true,
    isPro: true,
    rightsNote: "Autor falecido em 1921: domínio público, também nos Estados Unidos.",
  },
  {
    slug: "bavinck-gereformeerde-dogmatiek-2",
    title: "Dogmática reformada (em holandês) - volume 2",
    author: "Herman Bavinck",
    year: "1906-1911",
    description:
      "Volume dois: a doutrina de Deus e da criação. Um tratamento aprofundado da teologia reformada clássica.",
    category: "dogmatiek",
    source: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/67966",
    embedUrl: "https://www.gutenberg.org/cache/epub/67966/pg67966-images.html",
    canEmbed: true,
    isPro: true,
    rightsNote: "Autor falecido em 1921: domínio público, também nos Estados Unidos.",
  },
  {
    slug: "bavinck-gereformeerde-dogmatiek-4",
    title: "Dogmática reformada (em holandês) - volume 4",
    author: "Herman Bavinck",
    year: "1906-1911",
    description:
      "Volume quatro: a doutrina da ordem da salvação e das últimas coisas. O ponto alto da teologia sistemática de Bavinck em quatro volumes.",
    category: "dogmatiek",
    source: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/69005",
    embedUrl: "https://www.gutenberg.org/cache/epub/69005/pg69005-images.html",
    canEmbed: true,
    isPro: true,
    rightsNote: "Autor falecido em 1921: domínio público, também nos Estados Unidos.",
  },
];

export function getCategoryMeta(id: LibraryCategory): CategoryMeta {
  return CATEGORIES.find(c => c.id === id) ?? CATEGORIES[0];
}

export function getLibraryItem(slug: string): LibraryItem | undefined {
  return LIBRARY.find(item => item.slug === slug);
}

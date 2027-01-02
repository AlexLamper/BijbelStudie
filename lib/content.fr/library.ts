export type LibraryCategory =
  | "bijbels"
  | "bijbeluitleg"
  | "preken"
  | "dogmatiek"
  | "belijdenis";

export type LibrarySource =
  | "DBNL"
  | "Project Gutenberg"
  | "Archive.org"
  | "Delpher"
  | "UU Repository";

export interface LibraryItem {
  slug: string;
  title: string;
  author?: string;
  year?: string;
  description: string;
  category: LibraryCategory;
  source: LibrarySource;
  sourceUrl: string;
  embedUrl?: string;
  canEmbed: boolean;
  isPro?: boolean;
  rightsNote: string;
}

export interface CategoryMeta {
  id: LibraryCategory;
  label: string;
  color: string;
  tint: string;
}

export const CATEGORIES: CategoryMeta[] = [
  { id: "bijbels",      label: "Bibles et psautiers", color: "#0D9488", tint: "rgba(13,148,136,0.1)" },
  { id: "bijbeluitleg", label: "Commentaires bibliques",       color: "#3B82F6", tint: "rgba(59,130,246,0.1)" },
  { id: "preken",       label: "Sermons",             color: "#E11D48", tint: "rgba(225,29,72,0.1)" },
  { id: "dogmatiek",    label: "Dogmatique",          color: "#7C3AED", tint: "rgba(124,58,237,0.1)" },
  { id: "belijdenis",   label: "Confessions de foi",         color: "#D97706", tint: "rgba(217,119,6,0.1)" },
];

export const LIBRARY: LibraryItem[] = [
  {
    slug: "revius-psalmen-davids-1640",
    title: "Les Psaumes de David (en néerlandais)",
    author: "Jacobus Revius",
    year: "1640",
    description:
      "La version versifiée complète des Psaumes en néerlandais, par le poète et pasteur Jacobus Revius. Une œuvre classique du Siècle d’or néerlandais, d’une grande force poétique et d’une vraie profondeur théologique.",
    category: "bijbels",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/revi001clps01_01/",
    embedUrl: "https://www.dbnl.org/tekst/revi001clps01_01/",
    canEmbed: false,
    rightsNote: "Auteur mort en 1658 : domaine public (durée : vie de l’auteur + 70 ans).",
  },
  {
    slug: "boek-der-psalmen-1773",
    title: "Le psautier des Églises néerlandaises",
    year: "1773",
    description:
      "La version versifiée officielle des Psaumes en néerlandais, de 1773, chantée dans les Églises réformées des Pays-Bas pendant plus de deux siècles. Cette édition contient aussi le catéchisme, les formulaires liturgiques et les prières imprimés à la fin.",
    category: "bijbels",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/_boe008boek01_01/",
    embedUrl: "https://www.dbnl.org/tekst/_boe008boek01_01/",
    canEmbed: false,
    rightsNote: "Édition de 1773 : droits expirés depuis longtemps ; domaine public.",
  },
  {
    slug: "utenhove-psalmen-1557",
    title: "Psaumes",
    author: "Jan Utenhove",
    year: "1566",
    description:
      "L’une des plus anciennes versions versifiées des Psaumes en néerlandais, antérieure à celle, bien connue, de Datheen. Une œuvre importante du temps de la Réforme ; voici l’édition complète imprimée par Jan Day à Londres en 1566.",
    category: "bijbels",
    source: "Archive.org",
    sourceUrl: "https://archive.org/details/ned-kbn-all-00000254-001",
    canEmbed: false,
    rightsNote: "Auteur mort en 1566 : domaine public.",
  },
  {
    slug: "nbg-nieuwe-testament-1879",
    title: "Le Nouveau Testament en néerlandais",
    author: "Société biblique néerlandaise",
    year: "1879",
    description:
      "Une édition du XIXe siècle du Nouveau Testament en néerlandais, publiée par la Société biblique néerlandaise. Un document historique, avec la langue et la typographie de l’époque.",
    category: "bijbels",
    source: "UU Repository",
    sourceUrl: "https://hdl.handle.net/20.500.14918/235981",
    canEmbed: false,
    rightsNote:
      "Édition de 1879 : droits expirés depuis longtemps ; domaine public.",
  },
  {
    slug: "portielje-bijbelsch-magazijn-1864",
    title: "Magasin biblique pour toutes les conditions (en néerlandais)",
    author: "Gerrit Portielje",
    year: "1864",
    description:
      "Un ouvrage de référence accessible du XIXe siècle sur la Bible, écrit pour des lecteurs de tous les milieux. Récits, explications et contexte, en néerlandais.",
    category: "bijbeluitleg",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/port015bijb02_01/",
    embedUrl: "https://www.dbnl.org/tekst/port015bijb02_01/",
    canEmbed: false,
    rightsNote: "Auteur mort en 1900 : domaine public.",
  },
  {
    slug: "uit-de-diepte-leerredenen-1887",
    title: "Des profondeurs : sermons (en néerlandais)",
    year: "1887-1888",
    description:
      "Un recueil de sermons du dernier quart du XIXe siècle, en néerlandais. Des prédications classiques sur la vie intérieure du croyant.",
    category: "preken",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/_die006diep01_01/",
    embedUrl: "https://www.dbnl.org/tekst/_die006diep01_01/",
    canEmbed: false,
    rightsNote: "Édition de 1887-1888 : auteurs morts depuis bien plus de 70 ans ; domaine public.",
  },
  {
    slug: "schilder-preken-deel-2",
    title: "Sermons, tome 2 (en néerlandais)",
    author: "K. Schilder",
    year: "1954",
    description:
      "Deuxième tome des sermons du théologien réformé néerlandais Klaas Schilder. Une exégèse approfondie et une application claire.",
    category: "preken",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/schi008prek02_01/",
    embedUrl: "https://www.dbnl.org/tekst/schi008prek02_01/",
    canEmbed: false,
    isPro: true,
    rightsNote:
      "Auteur mort en 1952 : domaine public depuis 2023 (vie de l’auteur + 70 ans).",
  },
  {
    slug: "schilder-preken-deel-3",
    title: "Sermons, tome 3 (en néerlandais)",
    author: "K. Schilder",
    year: "1955",
    description:
      "Troisième tome du recueil de sermons, publié après la mort de l’auteur ; il poursuit la réflexion théologique de Schilder.",
    category: "preken",
    source: "DBNL",
    sourceUrl: "https://www.dbnl.org/tekst/schi008prek03_01/",
    embedUrl: "https://www.dbnl.org/tekst/schi008prek03_01/",
    canEmbed: false,
    isPro: true,
    rightsNote:
      "Auteur mort en 1952 : domaine public depuis 2023 (vie de l’auteur + 70 ans).",
  },
  {
    slug: "bavinck-gereformeerde-dogmatiek-1",
    title: "Dogmatique réformée, tome 1 (en néerlandais)",
    author: "Herman Bavinck",
    year: "1906-1911",
    description:
      "Premier tome de l’œuvre majeure de Bavinck sur la doctrine réformée : les prolégomènes et la doctrine de l’Écriture sainte.",
    category: "dogmatiek",
    source: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/51052",
    embedUrl: "https://www.gutenberg.org/cache/epub/51052/pg51052-images.html",
    canEmbed: true,
    isPro: true,
    rightsNote: "Auteur mort en 1921 : domaine public aux Pays-Bas et aux États-Unis.",
  },
  {
    slug: "bavinck-gereformeerde-dogmatiek-2",
    title: "Dogmatique réformée, tome 2 (en néerlandais)",
    author: "Herman Bavinck",
    year: "1906-1911",
    description:
      "Deuxième tome : la doctrine de Dieu et de la création. Un exposé approfondi de la théologie réformée classique.",
    category: "dogmatiek",
    source: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/67966",
    embedUrl: "https://www.gutenberg.org/cache/epub/67966/pg67966-images.html",
    canEmbed: true,
    isPro: true,
    rightsNote: "Auteur mort en 1921 : domaine public aux Pays-Bas et aux États-Unis.",
  },
  {
    slug: "bavinck-gereformeerde-dogmatiek-4",
    title: "Dogmatique réformée, tome 4 (en néerlandais)",
    author: "Herman Bavinck",
    year: "1906-1911",
    description:
      "Quatrième tome : l’ordre du salut et les dernières choses. La conclusion de la théologie systématique de Bavinck en quatre volumes.",
    category: "dogmatiek",
    source: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/69005",
    embedUrl: "https://www.gutenberg.org/cache/epub/69005/pg69005-images.html",
    canEmbed: true,
    isPro: true,
    rightsNote: "Auteur mort en 1921 : domaine public aux Pays-Bas et aux États-Unis.",
  },
];

export function getCategoryMeta(id: LibraryCategory): CategoryMeta {
  return CATEGORIES.find(c => c.id === id) ?? CATEGORIES[0];
}

export function getLibraryItem(slug: string): LibraryItem | undefined {
  return LIBRARY.find(item => item.slug === slug);
}

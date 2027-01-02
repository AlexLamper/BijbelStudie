import type { MetadataRoute } from "next";
import { getBibleBook, readerHref } from "../../content/bibleBooks";
import type { Topic, TopicGroup, TopicPassage } from "./types";
import { TOPIC_ANGST } from "./angst";
import { TOPIC_VERGEVING } from "./vergeving";
import { TOPIC_GEBED } from "./gebed";
import { TOPIC_LIEFDE } from "./liefde";
import { TOPIC_HOOP } from "./hoop";
import { TOPIC_GELOOF } from "./geloof";
import { TOPIC_GENADE } from "./genade";
import { TOPIC_ROUW } from "./rouw";
import { TOPIC_ZORGEN } from "./zorgen";
import { TOPIC_VREDE } from "./vrede";
import { TOPIC_DANKBAARHEID } from "./dankbaarheid";
import { TOPIC_TWIJFEL } from "./twijfel";
import { TOPIC_VRIENDSCHAP } from "./vriendschap";
import { TOPIC_EEUWIG_LEVEN } from "./eeuwig-leven";

export type { Topic, TopicGroup, TopicPassage, TopicSection, TopicPoint } from "./types";

/** Route of the hub; every topic lives one segment below it. */
export const TOPICS_PATH = "/bijbel-over";

/** Every topic page, in the order they were planned. The hub groups them. */
export const TOPICS: Topic[] = [
  TOPIC_ANGST,
  TOPIC_VERGEVING,
  TOPIC_GEBED,
  TOPIC_LIEFDE,
  TOPIC_HOOP,
  TOPIC_GELOOF,
  TOPIC_GENADE,
  TOPIC_ROUW,
  TOPIC_ZORGEN,
  TOPIC_VREDE,
  TOPIC_DANKBAARHEID,
  TOPIC_TWIJFEL,
  TOPIC_VRIENDSCHAP,
  TOPIC_EEUWIG_LEVEN,
];

const BY_SLUG = new Map(TOPICS.map(t => [t.slug, t]));

export function getTopic(slug: string): Topic | undefined {
  return BY_SLUG.get(slug);
}

export function topicPath(topic: Topic): string {
  return `${TOPICS_PATH}/${topic.slug}`;
}

/**
 * Topics whose passages cite this book - and, when given, this chapter - in
 * list order. Lets the book and chapter pages link the topic pages that read
 * them, so those links follow from the content instead of a hand-kept map.
 */
export function topicsCiting(bookSlug: string, chapter?: number): Topic[] {
  return TOPICS.filter(topic =>
    topic.sections.some(section =>
      (section.passages ?? []).some(
        passage => passage.book === bookSlug && (chapter === undefined || passage.chapter === chapter)
      )
    )
  );
}

/** H1, <title> and Article headline: the question exactly as it is searched. */
export function topicHeading(topic: Topic): string {
  return `¿Qué dice la Biblia sobre ${topic.subject}?`;
}

/** Hub sections, in display order. */
export const TOPIC_GROUPS: { id: TopicGroup; label: string; description: string }[] = [
  {
    id: "god-en-geloof",
    label: "Dios y la fe",
    description: "Quién es Dios, cómo perdona y qué significa confiar en él.",
  },
  {
    id: "moeilijke-tijden",
    label: "Tiempos difíciles",
    description: "Lo que dice la Biblia cuando tienes miedo, preocupaciones o duelo, o buscas algo a lo que agarrarte.",
  },
  {
    id: "leven-uit-geloof",
    label: "Vivir la fe",
    description: "Amor, paz, gratitud y amistad en la vida diaria.",
  },
];

export function topicsInGroup(group: TopicGroup): Topic[] {
  return TOPICS.filter(t => t.group === group);
}

/** The hub page's own copy and dates. */
export const TOPIC_HUB = {
  path: TOPICS_PATH,
  /** Crumb label. Reads as the start of every topic's question. */
  crumb: "¿Qué dice la Biblia sobre",
  h1: "¿Qué dice la Biblia?",
  /** Without the "BibleLeap - " prefix buildMetadata adds. */
  title: "¿Qué dice la Biblia? Temas explicados",
  description:
    "¿Qué dice la Biblia sobre el miedo, el perdón, la oración, el duelo o la duda? Los pasajes clave de ambos Testamentos, explicados por tema.",
  intro: [
    "Lo que la Biblia dice sobre un tema no cabe en un solo versículo. En cada tema reunimos los pasajes clave del Antiguo y del Nuevo Testamento, los leemos en su contexto y mostramos lo que significan, y lo que no.",
    "Cada página empieza con una respuesta breve, recorre los pasajes y termina con malentendidos habituales, pasos prácticos y preguntas frecuentes.",
  ],
  principles: [
    {
      title: "La Biblia entera",
      text: "Cada tema empieza en el Antiguo Testamento y continúa en el Nuevo. Un pasaje se entiende bien cuando ves qué lugar ocupa en el conjunto.",
    },
    {
      title: "Leer en contexto",
      text: "En cada pasaje verás quién habla, a quién y en qué situación. Textos conocidos como Jeremías 29:11 o 1 Corintios 13 se leen de otra manera cuando lo sabes.",
    },
    {
      title: "Sinceros con el texto",
      text: "Cuando los intérpretes no coinciden, o el texto no dice algo, te lo contamos. Nunca presentamos como un hecho lo que no está en la Biblia.",
    },
    {
      title: "Citas de la Reina-Valera 1909",
      text: "Las citas breves son de la Reina-Valera 1909. Cada una lleva su referencia, para que puedas buscarla también en tu propia traducción.",
    },
    {
      title: "No sustituye la ayuda",
      text: "En temas como el miedo o el duelo también te indicamos dónde buscar ayuda. Una página web no reemplaza a un pastor, a un médico ni a un buen amigo.",
    },
  ],
  datePublished: "2026-09-23",
  /** The hub lists every topic, so it changes whenever one is added or renamed. */
  dateModified: "2026-09-23",
} as const;

/* ─── Passages ─────────────────────────────────────────────────── */

/** Spanish display names, keyed by the book slug. */
const BOOK_NAMES: Record<string, string> = {
  "genesis": "Génesis",
  "exodus": "Éxodo",
  "leviticus": "Levítico",
  "numeri": "Números",
  "deuteronomium": "Deuteronomio",
  "jozua": "Josué",
  "richteren": "Jueces",
  "ruth": "Rut",
  "1-samuel": "1 Samuel",
  "2-samuel": "2 Samuel",
  "1-koningen": "1 Reyes",
  "2-koningen": "2 Reyes",
  "1-kronieken": "1 Crónicas",
  "2-kronieken": "2 Crónicas",
  "ezra": "Esdras",
  "nehemia": "Nehemías",
  "esther": "Ester",
  "job": "Job",
  "psalmen": "Salmos",
  "spreuken": "Proverbios",
  "prediker": "Eclesiastés",
  "hooglied": "Cantares",
  "jesaja": "Isaías",
  "jeremia": "Jeremías",
  "klaagliederen": "Lamentaciones",
  "ezechiel": "Ezequiel",
  "daniel": "Daniel",
  "hosea": "Oseas",
  "joel": "Joel",
  "amos": "Amós",
  "obadja": "Abdías",
  "jona": "Jonás",
  "micha": "Miqueas",
  "nahum": "Nahúm",
  "habakuk": "Habacuc",
  "zefanja": "Sofonías",
  "haggai": "Hageo",
  "zacharia": "Zacarías",
  "maleachi": "Malaquías",
  "mattheus": "Mateo",
  "markus": "Marcos",
  "lukas": "Lucas",
  "johannes": "Juan",
  "handelingen": "Hechos",
  "romeinen": "Romanos",
  "1-corinthiers": "1 Corintios",
  "2-corinthiers": "2 Corintios",
  "galaten": "Gálatas",
  "efeziers": "Efesios",
  "filippenzen": "Filipenses",
  "colossenzen": "Colosenses",
  "1-thessalonicenzen": "1 Tesalonicenses",
  "2-thessalonicenzen": "2 Tesalonicenses",
  "1-timotheus": "1 Timoteo",
  "2-timotheus": "2 Timoteo",
  "titus": "Tito",
  "filemon": "Filemón",
  "hebreeen": "Hebreos",
  "jakobus": "Santiago",
  "1-petrus": "1 Pedro",
  "2-petrus": "2 Pedro",
  "1-johannes": "1 Juan",
  "2-johannes": "2 Juan",
  "3-johannes": "3 Juan",
  "judas": "Judas",
  "openbaring": "Apocalipsis",
};

/**
 * "Salmo 23:4", "1 Juan 4:18", "Salmo 88". Spanish book names; a single
 * psalm reads "Salmo", not "Salmos".
 */
export function passageRef(p: TopicPassage): string {
  if (p.ref) return p.ref;
  const name = p.book === "psalmen" ? "Salmo" : BOOK_NAMES[p.book] ?? p.book;
  return p.verses ? `${name} ${p.chapter}:${p.verses}` : `${name} ${p.chapter}`;
}

/** The chapter in the reader, so the passage can be read in full. */
export function passageReaderHref(p: TopicPassage): string | null {
  const book = getBibleBook(p.book);
  return book ? readerHref(book, p.chapter) : null;
}

/* ─── Size ─────────────────────────────────────────────────────── */

function words(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

/**
 * Words of article text a reader sees: heading, answer, sections, passages,
 * misunderstandings, practice, care note and FAQs. Navigation, related links
 * and the call to action are left out. Feeds the Article `wordCount` and the
 * reading time.
 */
export function topicWordCount(topic: Topic): number {
  const parts: string[] = [topicHeading(topic), topic.answer];
  for (const section of topic.sections) {
    parts.push(section.heading, ...section.body);
    for (const p of section.passages ?? []) {
      parts.push(passageRef(p), p.quote ?? "", p.text);
    }
  }
  for (const point of [...topic.misunderstandings, ...topic.practice]) {
    parts.push(point.title, point.text);
  }
  parts.push(topic.practiceHeading, topic.careNote ?? "");
  for (const faq of topic.faqs) parts.push(faq.q, faq.a);
  return parts.reduce((sum, part) => sum + words(part), 0);
}

/** Minutes at ~200 words a minute, never less than one. */
export function topicReadingMinutes(topic: Topic): number {
  return Math.max(1, Math.round(topicWordCount(topic) / 200));
}

/* ─── Sitemap ──────────────────────────────────────────────────── */

const day = (iso: string) => new Date(`${iso}T00:00:00Z`);

/**
 * Sitemap entries for the hub and every topic, each with the date its own text
 * last changed (the same date its Article markup states). app/sitemap.ts
 * spreads this into its list.
 */
export function topicSitemapEntries(baseUrl: string): MetadataRoute.Sitemap {
  return [
    {
      url: `${baseUrl}${TOPIC_HUB.path}`,
      lastModified: day(TOPIC_HUB.dateModified),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...TOPICS.map(topic => ({
      url: `${baseUrl}${topicPath(topic)}`,
      lastModified: day(topic.dateModified),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}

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
  return `O que a Bíblia diz sobre ${topic.subject}?`;
}

/** Hub sections, in display order. */
export const TOPIC_GROUPS: { id: TopicGroup; label: string; description: string }[] = [
  {
    id: "god-en-geloof",
    label: "Deus e a fé",
    description: "Quem é Deus, como ele perdoa e o que significa confiar nele.",
  },
  {
    id: "moeilijke-tijden",
    label: "Tempos difíceis",
    description: "O que a Bíblia diz quando você sente medo, preocupação ou luto, ou procura algo em que se segurar.",
  },
  {
    id: "leven-uit-geloof",
    label: "Viver a fé",
    description: "Amor, paz, gratidão e amizade no dia a dia.",
  },
];

export function topicsInGroup(group: TopicGroup): Topic[] {
  return TOPICS.filter(t => t.group === group);
}

/** The hub page's own copy and dates. */
export const TOPIC_HUB = {
  path: TOPICS_PATH,
  /** Crumb label. Reads as the start of every topic's question. */
  crumb: "O que a Bíblia diz sobre",
  h1: "O que a Bíblia diz?",
  /** Without the "BibleLeap - " prefix buildMetadata adds. */
  title: "O que a Bíblia diz? Temas explicados",
  description:
    "O que a Bíblia diz sobre medo, perdão, oração, luto ou dúvida? As passagens principais dos dois Testamentos, explicadas por tema.",
  intro: [
    "O que a Bíblia diz sobre um assunto não cabe em um só versículo. Em cada tema reunimos as passagens principais do Antigo e do Novo Testamento, lemos cada uma no seu contexto e mostramos o que elas significam, e o que não significam.",
    "Cada página começa com uma resposta breve, percorre as passagens e termina com mal-entendidos comuns, passos práticos e perguntas frequentes.",
  ],
  principles: [
    {
      title: "A Bíblia inteira",
      text: "Cada tema começa no Antigo Testamento e continua no Novo. Uma passagem se entende bem quando você vê o lugar dela no conjunto.",
    },
    {
      title: "Ler no contexto",
      text: "Em cada passagem você vê quem fala, com quem e em que situação. Textos conhecidos como Jeremias 29:11 ou 1 Coríntios 13 são lidos de outro jeito quando você sabe disso.",
    },
    {
      title: "Honestos com o texto",
      text: "Quando os intérpretes não concordam, ou o texto não diz algo, nós contamos. Nunca apresentamos como fato o que não está na Bíblia.",
    },
    {
      title: "Citações da Bíblia Livre",
      text: "As citações curtas são da Bíblia Livre (CC BY). Cada uma vem com a referência, para você procurar também na sua própria tradução.",
    },
    {
      title: "Não substitui ajuda",
      text: "Em temas como medo ou luto também indicamos onde buscar ajuda. Uma página na internet não substitui um pastor, um médico nem um bom amigo.",
    },
  ],
  datePublished: "2026-09-23",
  /** The hub lists every topic, so it changes whenever one is added or renamed. */
  dateModified: "2026-09-23",
} as const;

/* ─── Passages ─────────────────────────────────────────────────── */

/** Portuguese display names, keyed by the book slug. */
const BOOK_NAMES: Record<string, string> = {
  "genesis": "Gênesis",
  "exodus": "Êxodo",
  "leviticus": "Levítico",
  "numeri": "Números",
  "deuteronomium": "Deuteronômio",
  "jozua": "Josué",
  "richteren": "Juízes",
  "ruth": "Rute",
  "1-samuel": "1 Samuel",
  "2-samuel": "2 Samuel",
  "1-koningen": "1 Reis",
  "2-koningen": "2 Reis",
  "1-kronieken": "1 Crônicas",
  "2-kronieken": "2 Crônicas",
  "ezra": "Esdras",
  "nehemia": "Neemias",
  "esther": "Ester",
  "job": "Jó",
  "psalmen": "Salmos",
  "spreuken": "Provérbios",
  "prediker": "Eclesiastes",
  "hooglied": "Cânticos",
  "jesaja": "Isaías",
  "jeremia": "Jeremias",
  "klaagliederen": "Lamentações",
  "ezechiel": "Ezequiel",
  "daniel": "Daniel",
  "hosea": "Oseias",
  "joel": "Joel",
  "amos": "Amós",
  "obadja": "Obadias",
  "jona": "Jonas",
  "micha": "Miqueias",
  "nahum": "Naum",
  "habakuk": "Habacuque",
  "zefanja": "Sofonias",
  "haggai": "Ageu",
  "zacharia": "Zacarias",
  "maleachi": "Malaquias",
  "mattheus": "Mateus",
  "markus": "Marcos",
  "lukas": "Lucas",
  "johannes": "João",
  "handelingen": "Atos",
  "romeinen": "Romanos",
  "1-corinthiers": "1 Coríntios",
  "2-corinthiers": "2 Coríntios",
  "galaten": "Gálatas",
  "efeziers": "Efésios",
  "filippenzen": "Filipenses",
  "colossenzen": "Colossenses",
  "1-thessalonicenzen": "1 Tessalonicenses",
  "2-thessalonicenzen": "2 Tessalonicenses",
  "1-timotheus": "1 Timóteo",
  "2-timotheus": "2 Timóteo",
  "titus": "Tito",
  "filemon": "Filemom",
  "hebreeen": "Hebreus",
  "jakobus": "Tiago",
  "1-petrus": "1 Pedro",
  "2-petrus": "2 Pedro",
  "1-johannes": "1 João",
  "2-johannes": "2 João",
  "3-johannes": "3 João",
  "judas": "Judas",
  "openbaring": "Apocalipse",
};

/**
 * "Salmo 23:4", "1 João 4:18", "Salmo 88". Portuguese book names; a single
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

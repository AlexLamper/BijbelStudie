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
  return `Que dit la Bible sur ${topic.subject} ?`;
}

/** Hub sections, in display order. */
export const TOPIC_GROUPS: { id: TopicGroup; label: string; description: string }[] = [
  {
    id: "god-en-geloof",
    label: "Dieu et la foi",
    description: "Qui est Dieu, comment il pardonne et ce que veut dire lui faire confiance.",
  },
  {
    id: "moeilijke-tijden",
    label: "Temps difficiles",
    description: "Ce que dit la Bible à qui a peur, se fait du souci, est en deuil ou cherche un appui.",
  },
  {
    id: "leven-uit-geloof",
    label: "Vivre sa foi",
    description: "L’amour, la paix, la reconnaissance et l’amitié au quotidien.",
  },
];

export function topicsInGroup(group: TopicGroup): Topic[] {
  return TOPICS.filter(t => t.group === group);
}

/** The hub page's own copy and dates. */
export const TOPIC_HUB = {
  path: TOPICS_PATH,
  /** Crumb label. Reads as the start of every topic's question. */
  crumb: "Que dit la Bible sur",
  h1: "Que dit la Bible ?",
  /** Without the "BibleLeap - " prefix buildMetadata adds. */
  title: "Que dit la Bible ? Les thèmes expliqués",
  description:
    "Que dit la Bible sur la peur, le pardon, la prière, le deuil ou le doute ? Les textes clés des deux Testaments, expliqués thème par thème.",
  intro: [
    "Ce que la Bible dit d’un sujet ne tient pas dans un seul verset. Pour chaque thème, nous réunissons les passages principaux de l’Ancien et du Nouveau Testament, nous les lisons dans leur contexte et nous montrons ce qu’ils veulent dire, et ce qu’ils ne veulent pas dire.",
    "Chaque page commence par une réponse courte, parcourt les textes et se termine par des malentendus fréquents, des pas concrets et des questions souvent posées.",
  ],
  principles: [
    {
      title: "La Bible entière",
      text: "Chaque thème commence dans l’Ancien Testament et se poursuit dans le Nouveau. Un texte s’éclaire quand on voit sa place dans l’ensemble.",
    },
    {
      title: "Lire dans le contexte",
      text: "Pour chaque texte, tu vois qui parle, à qui et dans quelle situation. Des versets connus comme Jérémie 29.11 ou 1 Corinthiens 13 se lisent autrement quand on le sait.",
    },
    {
      title: "Honnêtes avec le texte",
      text: "Quand les interprètes divergent ou que le texte ne dit pas quelque chose, nous le disons. Nous ne présentons pas comme un fait ce qui n’est pas dans la Bible.",
    },
    {
      title: "Citations de la Louis Segond 1910",
      text: "Les courtes citations viennent de la Bible Louis Segond 1910. Chacune a sa référence, pour que tu puisses la relire aussi dans ta propre traduction.",
    },
    {
      title: "Ne remplace pas une aide",
      text: "Sur des thèmes comme la peur ou le deuil, nous indiquons aussi où trouver de l’aide. Une page web ne remplace ni un pasteur, ni un médecin, ni un bon ami.",
    },
  ],
  datePublished: "2026-09-23",
  /** The hub lists every topic, so it changes whenever one is added or renamed. */
  dateModified: "2026-09-23",
} as const;

/* ─── Passages ─────────────────────────────────────────────────── */

/** French display names, keyed by the book slug. */
const BOOK_NAMES: Record<string, string> = {
  "genesis": "Genèse",
  "exodus": "Exode",
  "leviticus": "Lévitique",
  "numeri": "Nombres",
  "deuteronomium": "Deutéronome",
  "jozua": "Josué",
  "richteren": "Juges",
  "ruth": "Ruth",
  "1-samuel": "1 Samuel",
  "2-samuel": "2 Samuel",
  "1-koningen": "1 Rois",
  "2-koningen": "2 Rois",
  "1-kronieken": "1 Chroniques",
  "2-kronieken": "2 Chroniques",
  "ezra": "Esdras",
  "nehemia": "Néhémie",
  "esther": "Esther",
  "job": "Job",
  "psalmen": "Psaumes",
  "spreuken": "Proverbes",
  "prediker": "Ecclésiaste",
  "hooglied": "Cantique des cantiques",
  "jesaja": "Ésaïe",
  "jeremia": "Jérémie",
  "klaagliederen": "Lamentations",
  "ezechiel": "Ézéchiel",
  "daniel": "Daniel",
  "hosea": "Osée",
  "joel": "Joël",
  "amos": "Amos",
  "obadja": "Abdias",
  "jona": "Jonas",
  "micha": "Michée",
  "nahum": "Nahum",
  "habakuk": "Habakuk",
  "zefanja": "Sophonie",
  "haggai": "Aggée",
  "zacharia": "Zacharie",
  "maleachi": "Malachie",
  "mattheus": "Matthieu",
  "markus": "Marc",
  "lukas": "Luc",
  "johannes": "Jean",
  "handelingen": "Actes",
  "romeinen": "Romains",
  "1-corinthiers": "1 Corinthiens",
  "2-corinthiers": "2 Corinthiens",
  "galaten": "Galates",
  "efeziers": "Éphésiens",
  "filippenzen": "Philippiens",
  "colossenzen": "Colossiens",
  "1-thessalonicenzen": "1 Thessaloniciens",
  "2-thessalonicenzen": "2 Thessaloniciens",
  "1-timotheus": "1 Timothée",
  "2-timotheus": "2 Timothée",
  "titus": "Tite",
  "filemon": "Philémon",
  "hebreeen": "Hébreux",
  "jakobus": "Jacques",
  "1-petrus": "1 Pierre",
  "2-petrus": "2 Pierre",
  "1-johannes": "1 Jean",
  "2-johannes": "2 Jean",
  "3-johannes": "3 Jean",
  "judas": "Jude",
  "openbaring": "Apocalypse",
};

/**
 * "Psaume 23.4", "1 Jean 4.18", "Psaume 88". French book names; a single
 * psalm reads "Psaume", not "Psaumes".
 */
export function passageRef(p: TopicPassage): string {
  if (p.ref) return p.ref;
  const name = p.book === "psalmen" ? "Psaume" : BOOK_NAMES[p.book] ?? p.book;
  return p.verses ? `${name} ${p.chapter}.${p.verses}` : `${name} ${p.chapter}`;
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

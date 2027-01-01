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
  return `Was sagt die Bibel über ${topic.subject}?`;
}

/** Hub sections, in display order. */
export const TOPIC_GROUPS: { id: TopicGroup; label: string; description: string }[] = [
  {
    id: "god-en-geloof",
    label: "Gott und Glaube",
    description: "Wer Gott ist, wie er vergibt und was es heißt, ihm zu vertrauen.",
  },
  {
    id: "moeilijke-tijden",
    label: "Schwere Zeiten",
    description: "Was die Bibel denen sagt, die Angst haben, grübeln, trauern oder Halt suchen.",
  },
  {
    id: "leven-uit-geloof",
    label: "Aus dem Glauben leben",
    description: "Liebe, Frieden, Dankbarkeit und Freundschaft im Alltag.",
  },
];

export function topicsInGroup(group: TopicGroup): Topic[] {
  return TOPICS.filter(t => t.group === group);
}

/** The hub page's own copy and dates. */
export const TOPIC_HUB = {
  path: TOPICS_PATH,
  /** Crumb label. Reads as the start of every topic's question. */
  crumb: "Was sagt die Bibel über",
  h1: "Was sagt die Bibel?",
  /** Without the "BibleLeap - " prefix buildMetadata adds. */
  title: "Was sagt die Bibel? Themen erklärt",
  description:
    "Was sagt die Bibel über Angst, Vergebung, Gebet, Trauer oder Zweifel? Zu jedem Thema die wichtigsten Stellen aus beiden Testamenten, erklärt.",
  intro: [
    "Was die Bibel zu einem Thema sagt, zeigt kein einzelner Vers. Zu jedem Thema stellen wir die wichtigsten Abschnitte aus dem Alten und Neuen Testament zusammen, lesen sie in ihrem Zusammenhang und zeigen, was sie bedeuten - und was nicht.",
    "Jede Seite beginnt mit einer kurzen Antwort, geht dann die Texte durch und endet mit Missverständnissen, praktischen Schritten und häufigen Fragen.",
  ],
  principles: [
    {
      title: "Die ganze Bibel",
      text: "Jedes Thema beginnt im Alten Testament und führt ins Neue. Ein Text wird erst klar, wenn du siehst, wo er im Ganzen steht.",
    },
    {
      title: "Im Zusammenhang lesen",
      text: "Bei jedem Text steht, wer spricht, zu wem und in welcher Lage. Bekannte Verse wie Jeremia 29,11 oder 1. Korinther 13 liest man dann anders.",
    },
    {
      title: "Ehrlich mit dem Text",
      text: "Wo Ausleger verschieden denken oder der Text etwas nicht sagt, sagen wir das auch. Was nicht in der Bibel steht, geben wir nicht als Tatsache aus.",
    },
    {
      title: "Zitate aus Luther 1912",
      text: "Die kurzen Zitate stammen aus der Lutherbibel 1912. Bei jedem steht die Stelle, damit du sie auch in deiner Übersetzung nachlesen kannst.",
    },
    {
      title: "Kein Ersatz für Hilfe",
      text: "Bei Themen wie Angst und Trauer zeigen wir auch Wege zur Hilfe. Eine Webseite ersetzt weder Seelsorge noch Hausarzt noch gute Freunde.",
    },
  ],
  datePublished: "2026-09-23",
  /** The hub lists every topic, so it changes whenever one is added or renamed. */
  dateModified: "2026-09-23",
} as const;

/* ─── Passages ─────────────────────────────────────────────────── */

/** German display names, keyed by the book slug. */
const BOOK_NAMES: Record<string, string> = {
  "genesis": "1. Mose",
  "exodus": "2. Mose",
  "leviticus": "3. Mose",
  "numeri": "4. Mose",
  "deuteronomium": "5. Mose",
  "jozua": "Josua",
  "richteren": "Richter",
  "ruth": "Rut",
  "1-samuel": "1. Samuel",
  "2-samuel": "2. Samuel",
  "1-koningen": "1. Könige",
  "2-koningen": "2. Könige",
  "1-kronieken": "1. Chronik",
  "2-kronieken": "2. Chronik",
  "ezra": "Esra",
  "nehemia": "Nehemia",
  "esther": "Ester",
  "job": "Hiob",
  "psalmen": "Psalmen",
  "spreuken": "Sprüche",
  "prediker": "Prediger",
  "hooglied": "Hoheslied",
  "jesaja": "Jesaja",
  "jeremia": "Jeremia",
  "klaagliederen": "Klagelieder",
  "ezechiel": "Hesekiel",
  "daniel": "Daniel",
  "hosea": "Hosea",
  "joel": "Joel",
  "amos": "Amos",
  "obadja": "Obadja",
  "jona": "Jona",
  "micha": "Micha",
  "nahum": "Nahum",
  "habakuk": "Habakuk",
  "zefanja": "Zefanja",
  "haggai": "Haggai",
  "zacharia": "Sacharja",
  "maleachi": "Maleachi",
  "mattheus": "Matthäus",
  "markus": "Markus",
  "lukas": "Lukas",
  "johannes": "Johannes",
  "handelingen": "Apostelgeschichte",
  "romeinen": "Römer",
  "1-corinthiers": "1. Korinther",
  "2-corinthiers": "2. Korinther",
  "galaten": "Galater",
  "efeziers": "Epheser",
  "filippenzen": "Philipper",
  "colossenzen": "Kolosser",
  "1-thessalonicenzen": "1. Thessalonicher",
  "2-thessalonicenzen": "2. Thessalonicher",
  "1-timotheus": "1. Timotheus",
  "2-timotheus": "2. Timotheus",
  "titus": "Titus",
  "filemon": "Philemon",
  "hebreeen": "Hebräer",
  "jakobus": "Jakobus",
  "1-petrus": "1. Petrus",
  "2-petrus": "2. Petrus",
  "1-johannes": "1. Johannes",
  "2-johannes": "2. Johannes",
  "3-johannes": "3. Johannes",
  "judas": "Judas",
  "openbaring": "Offenbarung",
};

/**
 * "Psalm 23,4", "1. Johannes 4,18", "Psalm 88". German book names and the
 * comma between chapter and verse; a single psalm reads "Psalm", not "Psalmen".
 */
export function passageRef(p: TopicPassage): string {
  if (p.ref) return p.ref;
  const name = p.book === "psalmen" ? "Psalm" : BOOK_NAMES[p.book] ?? p.book;
  return p.verses ? `${name} ${p.chapter},${p.verses}` : `${name} ${p.chapter}`;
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

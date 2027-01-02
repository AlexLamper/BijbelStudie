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
  return `What does the Bible say about ${topic.subject}?`;
}

/** Hub sections, in display order. */
export const TOPIC_GROUPS: { id: TopicGroup; label: string; description: string }[] = [
  {
    id: "god-en-geloof",
    label: "God and faith",
    description: "Who God is, how he forgives, and what it means to trust him.",
  },
  {
    id: "moeilijke-tijden",
    label: "Hard times",
    description: "What the Bible says when you're afraid, worried, grieving or looking for something to hold on to.",
  },
  {
    id: "leven-uit-geloof",
    label: "Living your faith",
    description: "Love, peace, gratitude and friendship in everyday life.",
  },
];

export function topicsInGroup(group: TopicGroup): Topic[] {
  return TOPICS.filter(t => t.group === group);
}

/** The hub page's own copy and dates. */
export const TOPIC_HUB = {
  path: TOPICS_PATH,
  /** Crumb label. Reads as the start of every topic's question. */
  crumb: "What does the Bible say about",
  h1: "What does the Bible say?",
  /** Without the "BibleLeap - " prefix buildMetadata adds. */
  title: "What does the Bible say? Topics explained",
  description:
    "What does the Bible say about fear, forgiveness, prayer, grief or doubt? The key passages from the Old and New Testament for each topic, explained.",
  intro: [
    "You won't find what the Bible says about a topic in a single verse. For each topic we gather the key passages from the Old and New Testament, read them in context and show what they mean - and what they don't.",
    "Each page starts with a short answer, then walks through the passages and ends with common misunderstandings, practical steps and frequently asked questions.",
  ],
  principles: [
    {
      title: "The whole Bible",
      text: "Every topic starts in the Old Testament and carries on into the New. A passage only becomes clear when you see where it fits in the whole.",
    },
    {
      title: "Reading in context",
      text: "For each passage you'll see who is speaking, to whom and in what situation. Well-known verses like Jeremiah 29:11 or 1 Corinthians 13 read differently once you know that.",
    },
    {
      title: "Honest about what it says",
      text: "Where interpreters disagree, or the text doesn't say something, we tell you. We never present what isn't in the Bible as fact.",
    },
    {
      title: "Quotes from the Berean Standard Bible",
      text: "Short quotes come from the Berean Standard Bible. Each one has its reference, so you can also look it up in your own translation.",
    },
    {
      title: "Not a substitute for help",
      text: "On topics like fear and grief we also point you to help. A web page can't replace a pastor, a doctor or a good friend.",
    },
  ],
  datePublished: "2026-09-23",
  /** The hub lists every topic, so it changes whenever one is added or renamed. */
  dateModified: "2026-09-23",
} as const;

/* ─── Passages ─────────────────────────────────────────────────── */

/** English display names, keyed by the book slug. */
const BOOK_NAMES: Record<string, string> = {
  "genesis": "Genesis",
  "exodus": "Exodus",
  "leviticus": "Leviticus",
  "numeri": "Numbers",
  "deuteronomium": "Deuteronomy",
  "jozua": "Joshua",
  "richteren": "Judges",
  "ruth": "Ruth",
  "1-samuel": "1 Samuel",
  "2-samuel": "2 Samuel",
  "1-koningen": "1 Kings",
  "2-koningen": "2 Kings",
  "1-kronieken": "1 Chronicles",
  "2-kronieken": "2 Chronicles",
  "ezra": "Ezra",
  "nehemia": "Nehemiah",
  "esther": "Esther",
  "job": "Job",
  "psalmen": "Psalms",
  "spreuken": "Proverbs",
  "prediker": "Ecclesiastes",
  "hooglied": "Song of Solomon",
  "jesaja": "Isaiah",
  "jeremia": "Jeremiah",
  "klaagliederen": "Lamentations",
  "ezechiel": "Ezekiel",
  "daniel": "Daniel",
  "hosea": "Hosea",
  "joel": "Joel",
  "amos": "Amos",
  "obadja": "Obadiah",
  "jona": "Jonah",
  "micha": "Micah",
  "nahum": "Nahum",
  "habakuk": "Habakkuk",
  "zefanja": "Zephaniah",
  "haggai": "Haggai",
  "zacharia": "Zechariah",
  "maleachi": "Malachi",
  "mattheus": "Matthew",
  "markus": "Mark",
  "lukas": "Luke",
  "johannes": "John",
  "handelingen": "Acts",
  "romeinen": "Romans",
  "1-corinthiers": "1 Corinthians",
  "2-corinthiers": "2 Corinthians",
  "galaten": "Galatians",
  "efeziers": "Ephesians",
  "filippenzen": "Philippians",
  "colossenzen": "Colossians",
  "1-thessalonicenzen": "1 Thessalonians",
  "2-thessalonicenzen": "2 Thessalonians",
  "1-timotheus": "1 Timothy",
  "2-timotheus": "2 Timothy",
  "titus": "Titus",
  "filemon": "Philemon",
  "hebreeen": "Hebrews",
  "jakobus": "James",
  "1-petrus": "1 Peter",
  "2-petrus": "2 Peter",
  "1-johannes": "1 John",
  "2-johannes": "2 John",
  "3-johannes": "3 John",
  "judas": "Jude",
  "openbaring": "Revelation",
};

/**
 * "Psalm 23:4", "1 John 4:18", "Psalm 88". English book names; a single
 * psalm reads "Psalm", not "Psalms".
 */
export function passageRef(p: TopicPassage): string {
  if (p.ref) return p.ref;
  const name = p.book === "psalmen" ? "Psalm" : BOOK_NAMES[p.book] ?? p.book;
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

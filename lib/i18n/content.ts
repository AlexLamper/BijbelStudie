/**
 * Which Bibles and commentaries a build offers, and which one opens first.
 *
 * bijbelstudie.io (nl) is not limited here: null means "everything in
 * manifest.json", exactly as before. Every other language names its sources one
 * by one, because the rights differ per text and per country. Our permission for
 * HSV, NBG 1951 and KingComments is for the Dutch product only; Schlachter 2000
 * and the NET Bible are not free. Never add a text without checking its rights
 * first (docs/i18n/STAND.md).
 */
import { LOCALE, type Locale } from "./locale";

interface Content {
  defaultBible: string;
  bibles: readonly string[] | null;
  defaultCommentary: string;
  commentaries: readonly string[] | null;
  /** Own Bibles of this language, for the lists in settings and onboarding. */
  names?: readonly { id: string; name: string; language: string }[];
  /** The default Bible as printed in titles ("Genesis 1 - Statenvertaling") and behind a reference ("SV"). */
  defaultBibleName: string;
  defaultBibleCode: string;
  /**
   * What only exists in Dutch: the library (/bronnen), the sister products
   * BijbelQuiz and BijbelAPI, and days such as biddag and dankdag.
   */
  dutchExtras?: boolean;
  /** The law there asks for a page naming who runs the site (/impressum). */
  imprint?: boolean;
  /** Chapter counts of the default Bible that differ from the Dutch ones, by book slug. */
  chapters?: Readonly<Record<string, number>>;
}

const NL: Content = {
  defaultBible: "statenvertaling", bibles: null,
  defaultCommentary: "kingcomments_nl", commentaries: null,
  defaultBibleName: "Statenvertaling", defaultBibleCode: "SV",
  dutchExtras: true,
};

const PER_LANGUAGE: Partial<Record<Locale, Content>> = {
  nl: NL,
  proef: NL,
  // Luther 1912 in the German verse numbering, see scripts/i18n/bijbels. No commentary yet.
  de: { defaultBible: "luther1912", bibles: ["luther1912", "kjv", "web"], defaultCommentary: "", commentaries: [],
    defaultBibleName: "Lutherbibel 1912", defaultBibleCode: "LUT",
    chapters: { joel: 4, maleachi: 3 },
    imprint: true,
    names: [{ id: "luther1912", name: "Lutherbibel 1912", language: "de" }] },
  // Berean Standard Bible, public domain since 30 April 2023. English numbering: Joel 3, Malachi 4, as in the KJV.
  en: { defaultBible: "bsb", bibles: ["bsb", "kjv", "web"], defaultCommentary: "", commentaries: [],
    defaultBibleName: "Berean Standard Bible", defaultBibleCode: "BSB",
    names: [{ id: "bsb", name: "Berean Standard Bible", language: "en" }] },
  // Reina-Valera 1909, public domain.
  es: { defaultBible: "rv1909", bibles: ["rv1909", "kjv", "web"], defaultCommentary: "", commentaries: [],
    defaultBibleName: "Reina-Valera 1909", defaultBibleCode: "RV1909",
    names: [{ id: "rv1909", name: "Reina-Valera 1909", language: "es" }] },
  // Biblia Livre, CC BY: the name of the makers stays with the text (scripts/i18n/bijbels).
  pt: { defaultBible: "blivre", bibles: ["blivre", "kjv", "web"], defaultCommentary: "", commentaries: [],
    defaultBibleName: "Bíblia Livre", defaultBibleCode: "BLIVRE",
    names: [{ id: "blivre", name: "Bíblia Livre", language: "pt" }] },
  // Louis Segond 1910, public domain.
  fr: { defaultBible: "lsg1910", bibles: ["lsg1910", "kjv", "web"], defaultCommentary: "", commentaries: [],
    defaultBibleName: "Louis Segond 1910", defaultBibleCode: "LSG",
    names: [{ id: "lsg1910", name: "Louis Segond 1910", language: "fr" }] },
};

const content = PER_LANGUAGE[LOCALE];
if (!content) throw new Error(`lib/i18n/content.ts heeft nog geen bijbel voor "${LOCALE}"`);

export const DEFAULT_BIBLE = content.defaultBible;
/** Empty in a language without commentaries; HAS_COMMENTARIES is the question to ask first. */
export const DEFAULT_COMMENTARY = content.defaultCommentary;
export const DEFAULT_BIBLE_NAME = content.defaultBibleName;
export const DEFAULT_BIBLE_CODE = content.defaultBibleCode;

/** Switches for what a language does not have. Use these in the code, never a check on the language itself. */
export const HAS_COMMENTARIES = content.commentaries === null || content.commentaries.length > 0;
export const HAS_LIBRARY = !!content.dutchExtras;
export const HAS_SISTER_PRODUCTS = !!content.dutchExtras;
export const HAS_DUTCH_FEAST_DAYS = !!content.dutchExtras;
export const HAS_IMPRINT = !!content.imprint;
/** The Dutch Bible, whose text the daily verse service and the verse numbers in our lessons follow. */
export const IS_DUTCH_BIBLE = content.defaultBible === NL.defaultBible;

/** How many chapters a book has in the default Bible: `inDutch` unless this language divides it otherwise. */
export const chaptersInDefaultBible = (slug: string, inDutch: number) => content!.chapters?.[slug] ?? inDutch;

/** Bibles that only this language has. Empty in Dutch. */
export const OWN_BIBLES = content.names ?? [];

const allowed = (list: readonly string[] | null, id: string) =>
  !list || list.includes(id.toLowerCase().replace(/\.json$/, ""));

/** False for a text this language may not show. Checked where data is read, so no route can get around it. */
export const isSiteBible = (id: string) => allowed(content.bibles, id);
export const isSiteCommentary = (id: string) => allowed(content.commentaries, id);

/** The text to open for a stored or authored choice, or the default when this language does not have it. */
export const siteBible = (id: string) => (isSiteBible(id) ? id : DEFAULT_BIBLE);

/** The list a reader chooses from: this language's own Bibles first, then what is left of the fixed Dutch/English list. */
export function siteBibleChoices<T extends { id: string }>(fixed: readonly T[], make: (b: { id: string; name: string; language: string }) => T): T[] {
  return [...(content!.names ?? []).map(make), ...fixed.filter((b) => isSiteBible(b.id))];
}

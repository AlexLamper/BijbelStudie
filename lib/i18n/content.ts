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
}

const NL: Content = {
  defaultBible: "statenvertaling", bibles: null,
  defaultCommentary: "kingcomments_nl", commentaries: null,
};

const PER_LANGUAGE: Partial<Record<Locale, Content>> = {
  nl: NL,
  proef: NL,
  // Luther 1912 in the German verse numbering, see scripts/i18n/bijbels. No commentary yet.
  de: { defaultBible: "luther1912", bibles: ["luther1912", "kjv", "web"], defaultCommentary: "", commentaries: [],
    names: [{ id: "luther1912", name: "Lutherbibel 1912", language: "de" }] },
};

const content = PER_LANGUAGE[LOCALE];
if (!content) throw new Error(`lib/i18n/content.ts heeft nog geen bijbel voor "${LOCALE}"`);

export const DEFAULT_BIBLE = content.defaultBible;
export const DEFAULT_COMMENTARY = content.defaultCommentary;

const allowed = (list: readonly string[] | null, id: string) =>
  !list || list.includes(id.toLowerCase().replace(/\.json$/, ""));

/** False for a text this language may not show. Checked where data is read, so no route can get around it. */
export const isSiteBible = (id: string) => allowed(content.bibles, id);
export const isSiteCommentary = (id: string) => allowed(content.commentaries, id);

/** The list a reader chooses from: this language's own Bibles first, then what is left of the fixed Dutch/English list. */
export function siteBibleChoices<T extends { id: string }>(fixed: readonly T[], make: (b: { id: string; name: string; language: string }) => T): T[] {
  return [...(content!.names ?? []).map(make), ...fixed.filter((b) => isSiteBible(b.id))];
}

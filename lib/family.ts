import { tr } from "./i18n";
/**
 * The AL Design product family: BijbelStudie, BijbelQuiz and BijbelAPI are
 * all made by AL Design, and every site links to the others in the same way
 * (a footer block plus a few contextual lines). The URLs and descriptions are
 * the canonical ones shared across the three repos - keep them identical.
 *
 * Plain `<a href>` links, never nofollow: the point is that crawlers see one
 * publisher with several products.
 */

export const AL_DESIGN = {
  name: tr("lib.family.al-design"),
  url: "https://www.aldesign.nl",
} as const;

export const BIJBELQUIZ_URL = "https://www.bijbelquiz.com";
export const BIJBELAPI_URL = "https://www.bijbelapi.com";

/** The sister products shown on this site (BijbelStudie itself is not listed). */
export const FAMILY_PRODUCTS = [
  {
    name: "BijbelQuiz",
    url: BIJBELQUIZ_URL,
    description: tr("lib.family.bijbelquizzen-spelen-en-je-bijbelkennis-testen"),
  },
  {
    name: "BijbelAPI",
    url: BIJBELAPI_URL,
    description: tr("lib.family.nederlandse-bijbel-api-json-voor-ontwikkelaars"),
  },
] as const;

/**
 * BijbelQuiz's book slugs, in canonical order (position 1-66). BijbelQuiz
 * slugifies its own Dutch titles (src/lib/bible-books.ts in that repo), which
 * use NBV spelling - so ten books differ from our Statenvertaling slugs
 * (mattheus/matteus, 1-corinthiers/1-korintiers, ...). Mapping by position
 * avoids guessing at spelling.
 */
const BIJBELQUIZ_BOOK_SLUGS = [
  "genesis", "exodus", "leviticus", "numeri", "deuteronomium", "jozua", "richteren", "ruth",
  "1-samuel", "2-samuel", "1-koningen", "2-koningen", "1-kronieken", "2-kronieken", "ezra",
  "nehemia", "esther", "job", "psalmen", "spreuken", "prediker", "hooglied", "jesaja", "jeremia",
  "klaagliederen", "ezechiel", "daniel", "hosea", "joel", "amos", "obadja", "jona", "micha",
  "nahum", "habakuk", "zefanja", "haggai", "zacharia", "maleachi",
  "matteus", "marcus", "lucas", "johannes", "handelingen", "romeinen", "1-korintiers",
  "2-korintiers", "galaten", "efeziers", "filippenzen", "kolossenzen", "1-tessalonicenzen",
  "2-tessalonicenzen", "1-timoteus", "2-timoteus", "titus", "filemon", "hebreeen", "jakobus",
  "1-petrus", "2-petrus", "1-johannes", "2-johannes", "3-johannes", "judas", "openbaring",
] as const;

/**
 * The BijbelQuiz overview filtered to one book (`/quizzen?boek=<slug>`, the
 * pattern of `quizzenHref` in the BijbelQuiz repo). Falls back to the home
 * page for a position outside 1-66.
 */
export function bijbelquizBookUrl(position: number): string {
  const slug = BIJBELQUIZ_BOOK_SLUGS[position - 1];
  return slug ? `${BIJBELQUIZ_URL}/quizzen?boek=${slug}` : BIJBELQUIZ_URL;
}

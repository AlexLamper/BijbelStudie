/**
 * How a Bible book is shown to the reader.
 *
 * The Dutch book name is the key everywhere: in the database, in addresses, in
 * the app's API and in the folders of Bible text. It stays the key. Only on its
 * way to the screen does it pass through here. In the Dutch build both functions
 * hand back exactly what they were given.
 */
import { toBookCode, type BookCode } from "../bookCanon";
import { LOCALE, type Locale } from "./locale";

const CODES =
  "GEN EXOD LEV NUM DEUT JOSH JUDG RUTH 1SAM 2SAM 1KGS 2KGS 1CHR 2CHR EZRA NEH ESTH JOB PS PROV ECCL SONG ISA JER LAM " +
  "EZEK DAN HOS JOEL AMOS OBAD JONAH MIC NAH HAB ZEPH HAG ZECH MAL MATT MARK LUKE JOHN ACTS ROM 1COR 2COR GAL EPH PHIL " +
  "COL 1THESS 2THESS 1TIM 2TIM TITUS PHLM HEB JAS 1PET 2PET 1JOHN 2JOHN 3JOHN JUDE REV";

/** Per language: the 66 names in the order of CODES, and what stands between chapter and verse. */
const NAMES: Partial<Record<Locale, { names: string; verse: string }>> = {
  de: {
    verse: ",",
    names:
      "1. Mose|2. Mose|3. Mose|4. Mose|5. Mose|Josua|Richter|Rut|1. Samuel|2. Samuel|1. Könige|2. Könige|1. Chronik|2. Chronik|" +
      "Esra|Nehemia|Ester|Hiob|Psalmen|Sprüche|Prediger|Hoheslied|Jesaja|Jeremia|Klagelieder|Hesekiel|Daniel|Hosea|Joel|Amos|" +
      "Obadja|Jona|Micha|Nahum|Habakuk|Zefanja|Haggai|Sacharja|Maleachi|Matthäus|Markus|Lukas|Johannes|Apostelgeschichte|" +
      "Römer|1. Korinther|2. Korinther|Galater|Epheser|Philipper|Kolosser|1. Thessalonicher|2. Thessalonicher|1. Timotheus|" +
      "2. Timotheus|Titus|Philemon|Hebräer|Jakobus|1. Petrus|2. Petrus|1. Johannes|2. Johannes|3. Johannes|Judas|Offenbarung",
  },
};
const SINGLE_PSALM: Partial<Record<Locale, string>> = { de: "Psalm" };

const local = NAMES[LOCALE];
const LABELS: Map<BookCode, string> | null = local
  ? new Map(local.names.split("|").map((name, i) => [CODES.split(" ")[i], name]))
  : null;

/** The Statenvertaling folder spells this one book in a way the canon table does not know. */
const codeOf = (name: string) => toBookCode(name.trim() === "2 Corinthiër" ? "2 Korinthe" : name);

/** "1 Korinthe" -> "1. Korinther". Unknown names (deuterocanonical) stay as they are. */
export function bookLabel(name: string): string {
  if (!LABELS) return name;
  const code = codeOf(name);
  return (code && LABELS.get(code)) || name;
}

/** "Johannes 3:16-18" -> "Johannes 3,16-18". A book name alone works too; any other text is left alone. */
export function refLabel(reference: string): string {
  if (!LABELS || !local) return reference;
  const match = /^(\d?\s*\D+?)(\s+\d[\s\S]*)?$/.exec(reference);
  const code = match && codeOf(match[1]);
  if (!match || !code) return reference;
  const rest = (match[2] ?? "").replace(/(\d):(\d)/g, `$1${local.verse}$2`);
  const name = code === "PS" && rest ? SINGLE_PSALM[LOCALE] : undefined;
  return (name ?? LABELS.get(code) ?? match[1]) + rest;
}

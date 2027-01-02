/**
 * How a Bible book is shown to the reader.
 *
 * The Dutch book name is the key everywhere: in the database, in addresses, in
 * the app's API and in the folders of Bible text. It stays the key. Only on its
 * way to the screen does it pass through here. In the Dutch build both functions
 * hand back exactly what they were given.
 */
import { normaliseBookName, toBookCode, type BookCode } from "../bookCanon";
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
  en: {
    verse: ":",
    names:
      "Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|Ruth|1 Samuel|2 Samuel|1 Kings|2 Kings|" +
      "1 Chronicles|2 Chronicles|Ezra|Nehemiah|Esther|Job|Psalms|Proverbs|Ecclesiastes|Song of Solomon|Isaiah|" +
      "Jeremiah|Lamentations|Ezekiel|Daniel|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|" +
      "Zechariah|Malachi|Matthew|Mark|Luke|John|Acts|Romans|1 Corinthians|2 Corinthians|Galatians|Ephesians|" +
      "Philippians|Colossians|1 Thessalonians|2 Thessalonians|1 Timothy|2 Timothy|Titus|Philemon|Hebrews|James|" +
      "1 Peter|2 Peter|1 John|2 John|3 John|Jude|Revelation",
  },
  es: {
    verse: ":",
    names:
      "Génesis|Éxodo|Levítico|Números|Deuteronomio|Josué|Jueces|Rut|1 Samuel|2 Samuel|1 Reyes|2 Reyes|1 Crónicas|" +
      "2 Crónicas|Esdras|Nehemías|Ester|Job|Salmos|Proverbios|Eclesiastés|Cantares|Isaías|Jeremías|Lamentaciones|" +
      "Ezequiel|Daniel|Oseas|Joel|Amós|Abdías|Jonás|Miqueas|Nahúm|Habacuc|Sofonías|Hageo|Zacarías|Malaquías|Mateo|" +
      "Marcos|Lucas|Juan|Hechos|Romanos|1 Corintios|2 Corintios|Gálatas|Efesios|Filipenses|Colosenses|" +
      "1 Tesalonicenses|2 Tesalonicenses|1 Timoteo|2 Timoteo|Tito|Filemón|Hebreos|Santiago|1 Pedro|2 Pedro|1 Juan|" +
      "2 Juan|3 Juan|Judas|Apocalipsis",
  },
  pt: {
    verse: ":",
    names:
      "Gênesis|Êxodo|Levítico|Números|Deuteronômio|Josué|Juízes|Rute|1 Samuel|2 Samuel|1 Reis|2 Reis|1 Crônicas|" +
      "2 Crônicas|Esdras|Neemias|Ester|Jó|Salmos|Provérbios|Eclesiastes|Cânticos|Isaías|Jeremias|Lamentações|" +
      "Ezequiel|Daniel|Oseias|Joel|Amós|Obadias|Jonas|Miqueias|Naum|Habacuque|Sofonias|Ageu|Zacarias|Malaquias|" +
      "Mateus|Marcos|Lucas|João|Atos|Romanos|1 Coríntios|2 Coríntios|Gálatas|Efésios|Filipenses|Colossenses|" +
      "1 Tessalonicenses|2 Tessalonicenses|1 Timóteo|2 Timóteo|Tito|Filemom|Hebreus|Tiago|1 Pedro|2 Pedro|1 João|" +
      "2 João|3 João|Judas|Apocalipse",
  },
  fr: {
    verse: ".",
    names:
      "Genèse|Exode|Lévitique|Nombres|Deutéronome|Josué|Juges|Ruth|1 Samuel|2 Samuel|1 Rois|2 Rois|1 Chroniques|" +
      "2 Chroniques|Esdras|Néhémie|Esther|Job|Psaumes|Proverbes|Ecclésiaste|Cantique des cantiques|Ésaïe|Jérémie|" +
      "Lamentations|Ézéchiel|Daniel|Osée|Joël|Amos|Abdias|Jonas|Michée|Nahum|Habakuk|Sophonie|Aggée|Zacharie|" +
      "Malachie|Matthieu|Marc|Luc|Jean|Actes|Romains|1 Corinthiens|2 Corinthiens|Galates|Éphésiens|Philippiens|" +
      "Colossiens|1 Thessaloniciens|2 Thessaloniciens|1 Timothée|2 Timothée|Tite|Philémon|Hébreux|Jacques|1 Pierre|" +
      "2 Pierre|1 Jean|2 Jean|3 Jean|Jude|Apocalypse",
  },
};
const SINGLE_PSALM: Partial<Record<Locale, string>> = { de: "Psalm", en: "Psalm", es: "Salmo", pt: "Salmo", fr: "Psaume" };

const local = NAMES[LOCALE];
const LABELS: Map<BookCode, string> | null = local
  ? new Map(local.names.split("|").map((name, i) => [CODES.split(" ")[i], name]))
  : null;

/** The names of this build's language, and the single psalm, as a reader may type them. Empty in Dutch. */
export const LOCAL_BOOK_SPELLINGS: readonly (readonly [string, BookCode])[] = LABELS
  ? [...LABELS].map(([code, name]) => [name, code] as const).concat([[SINGLE_PSALM[LOCALE]!, "PS"]])
  : [];
const LOCAL_CODES = new Map(LOCAL_BOOK_SPELLINGS.map(([name, code]) => [normaliseBookName(name), code]));

/**
 * The code for a Dutch book name or, in another language's build, for a name in
 * that language ("Salmos", typed into a group assignment). The Statenvertaling
 * folder spells one book in a way the canon table does not know.
 */
export function anyBookCode(name: string | null | undefined): BookCode | null {
  if (!name) return null;
  const dutch = toBookCode(name.trim() === "2 Corinthiër" ? "2 Korinthe" : name);
  return dutch ?? LOCAL_CODES.get(normaliseBookName(name)) ?? null;
}

/** "1 Korinthe" -> "1. Korinther". Unknown names (deuterocanonical) stay as they are. */
export function bookLabel(name: string): string {
  if (!LABELS) return name;
  const code = anyBookCode(name);
  return (code && LABELS.get(code)) || name;
}

/** "Johannes 3:16-18" -> "Johannes 3,16-18". A book name alone works too; any other text is left alone. */
export function refLabel(reference: string): string {
  if (!LABELS || !local) return reference;
  const match = /^(\d?\.?\s*\D+?)(\s+\d[\s\S]*)?$/.exec(reference);
  const code = match && anyBookCode(match[1]);
  if (!match || !code) return reference;
  const rest = (match[2] ?? "").replace(/(\d):(\d)/g, `$1${local.verse}$2`);
  const name = code === "PS" && rest ? SINGLE_PSALM[LOCALE] : undefined;
  return (name ?? LABELS.get(code) ?? match[1]) + rest;
}

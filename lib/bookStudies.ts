import { genreLabel } from './chapterPages';
import { bookLabel } from "./i18n/books";
import { tr } from "./i18n";
import { BIBLE_BOOKS, getBibleBook, readerBookName, type BibleBook } from './content/bibleBooks';
import { curatedStudies, type CuratedStudy, type Lesson } from './data/curated-studies';
import { studyPhotoFor } from './studyPhotos';
import { chapterStudyTemplate } from './chapterStudyTemplate';
import { normaliseDashes } from './textFormat';
import { DEFAULT_BIBLE } from './i18n/content';

/**
 * Banner for a generated book study: its cover photo from `lib/studyPhotos.ts`.
 *
 * '' when a book has no photo (a new book added without one). The web pages
 * then show the drawn horizon from `lib/studyArt.ts`, and the app paints its
 * own banner, so an empty value is never a broken image.
 */
export function bookImage(book: BibleBook): string {
  return studyPhotoFor(bookStudyId(book.slug))?.src ?? '';
}

/**
 * Every bible book, as a study.
 *
 * WHY THIS EXISTS
 * /studies used to hold two different things: eleven hand-authored studies, and
 * a browser over the sixty-six books that sent you off to /lezen. From the
 * reader's side that is one question - "wat ga ik bestuderen?" - answered in two
 * incompatible ways, one of which quietly left the study flow altogether.
 *
 * So every book is a study now. The generated ones carry no authored intro and
 * no quiz, and the flow already handles both absences: `resolveSteps` drops the
 * intro when unauthored, and the quiz step renders its own empty state. What is
 * left - read the chapter, read the commentary, reflect on it, ask the
 * assistant - works for all sixty-six without a word being written.
 *
 * Where a book HAS an authored study (Daniël), that study is used instead of the
 * generated one, so the richer version is what a reader finds.
 */

/** Generated ids are prefixed so they can never collide with an authored id. */
export const BOOK_STUDY_PREFIX = 'boek-';

export function bookStudyId(slug: string): string {
  return `${BOOK_STUDY_PREFIX}${slug}`;
}

export function isBookStudyId(id: string): boolean {
  return id.startsWith(BOOK_STUDY_PREFIX);
}

/**
 * The reflection question when a chapter has no authored one.
 *
 * Deliberately answerable about any passage in the canon, and deliberately not
 * a comprehension check - the flow already has a quiz step for that.
 */
const GENERIC_QUESTION = tr("lib.bookStudies.wat-betekent-dit-hoofdstuk-voor-jou");

/**
 * Fifteen is the authored default; a single generated chapter is a shorter sit,
 * but not as short as it was - the flow gained a Bijbelse context step and a
 * practice list, and an estimate that stayed at ten would simply be wrong.
 */
const MINUTES_PER_CHAPTER = 13;

/** The outline section a chapter falls in, for a lesson title with meaning. */
function sectionFor(book: BibleBook, chapter: number): string | null {
  for (const section of book.outline) {
    const [rawStart, rawEnd] = normaliseDashes(section.range).split(/[-–]/);
    const start = parseInt(rawStart, 10);
    const end = parseInt(rawEnd ?? rawStart, 10);
    if (Number.isNaN(start)) continue;
    // Sections may overlap (Markus has "1-8" and "8-10"); first match wins,
    // which keeps the titles in reading order.
    if (chapter >= start && chapter <= (Number.isNaN(end) ? start : end)) {
      return section.title;
    }
  }
  return null;
}

/**
 * One lesson per chapter, in order.
 *
 * The `focus` is the Toepassing question, so it comes from the genre's simple
 * questions in lib/chapterStudyTemplate.ts, rotated per chapter. NOT from the
 * book's `studyQuestions`: those belong to the book page and are written for a
 * study of the whole book, so rotated onto chapters they asked about verses
 * the reader had not read, in words a new reader could not answer.
 */
function generateLessons(book: BibleBook): Lesson[] {
  const genreQuestions = chapterStudyTemplate(book.genre)?.questions ?? [];
  const questions = genreQuestions.length > 0 ? genreQuestions : [GENERIC_QUESTION];
  const readerBook = readerBookName(book);

  return Array.from({ length: book.chapters }, (_, index) => {
    const chapter = index + 1;
    const section = sectionFor(book, chapter);
    return {
      day: chapter,
      title: section ? `${chapter}. ${section}` : tr("lib.bookStudies.hoofdstuk", { chapter: chapter }),
      book: readerBook,
      chapter,
      focus: questions[index % questions.length],
      estimatedMinutes: MINUTES_PER_CHAPTER,
    };
  });
}

export function generateBookStudy(book: BibleBook): CuratedStudy {
  return {
    id: bookStudyId(book.slug),
    type: 'Boek',
    title: bookLabel(book.name),
    description: book.theme,
    durationLabel: `${book.chapters} ${book.chapters === 1 ? tr("lib.bookStudies.les") : tr("lib.bookStudies.lessen")}`,
    startBook: readerBookName(book),
    startChapter: 1,
    startVersion: DEFAULT_BIBLE,
    // One cover photo per book, shared with the web catalogue.
    image: bookImage(book),
    lessons: generateLessons(book),
    // Its own two sentences, not the book page's summary: /studies/boek-<slug>
    // is crawlable (noindex), and repeating the first paragraphs of
    // /bijbelboeken/<slug> there made Google treat the two as duplicates and
    // pick another canonical for the book page.
    about: [
      tr("lib.bookStudies.je-leest-van-begin-tot-eind", { name: bookLabel(book.name), chapters: book.chapters, lessen: book.chapters === 1 ? tr("lib.bookStudies.les") : tr("lib.bookStudies.lessen") }),
      tr("lib.bookStudies.waar-over-gaat-wie-het-schreef", { name: bookLabel(book.name), name2: bookLabel(book.name) }),
    ],
    suggestedRhythm: 'dagelijks',
    suggestedDepth: 'kort',
  };
}

/**
 * An authored study that covers a whole book, keyed by the book it covers.
 *
 * Only type 'Boek' qualifies. A study ABOUT a book's subject (the Psalmen
 * study is an 'Onderwerp' walking through eight psalms) is not a replacement
 * for studying the book itself.
 */
const AUTHORED_BY_BOOK = new Map(
  curatedStudies.filter((study) => study.type === 'Boek').map((study) => [study.startBook, study]),
);

export interface BookStudyEntry {
  book: BibleBook;
  study: CuratedStudy;
  /** True when the study is hand-authored, so it also has an intro and a quiz. */
  authored: boolean;
}

/**
 * All 66 books in canonical order, each paired with the best study for it.
 *
 * The pair is exported rather than just the study because the catalogue sorts
 * and labels by testament and genre, which live on the book - and Daniël's
 * study is an authored one whose id gives no way back to the book.
 */
export const BOOK_STUDY_ENTRIES: BookStudyEntry[] = BIBLE_BOOKS.map((book) => {
  const authored = AUTHORED_BY_BOOK.get(readerBookName(book)) ?? AUTHORED_BY_BOOK.get(book.name);
  return { book, study: authored ?? generateBookStudy(book), authored: !!authored };
});

export const BOOK_STUDIES: CuratedStudy[] = BOOK_STUDY_ENTRIES.map((entry) => entry.study);

/** The authored studies that are not a whole book: a person, a passage, a theme. */
export const THEME_STUDIES: CuratedStudy[] = curatedStudies.filter((study) => study.type !== 'Boek');

/** Books first, themes after - the order the catalogue renders in. */
export const ALL_STUDIES: CuratedStudy[] = [...BOOK_STUDIES, ...THEME_STUDIES];

const BY_ID = new Map(ALL_STUDIES.map((study) => [study.id, study]));

/**
 * Resolve any study id: authored or generated.
 *
 * Every surface that turns an id back into a study goes through here, so an
 * enrollment in Genesis behaves exactly like an enrollment in Daniël.
 */
export function findAnyStudy(studyId: string): CuratedStudy | null {
  const listed = BY_ID.get(studyId);
  if (listed) return listed;
  // A generated study whose book has an authored replacement (boek-daniel) is
  // not in the catalogue, but it stays resolvable: a single-chapter study can
  // land on it when the authored lesson does not cover that whole chapter, and
  // its progress rows must keep resolving afterwards.
  if (isBookStudyId(studyId)) {
    const book = getBibleBook(studyId.slice(BOOK_STUDY_PREFIX.length));
    if (book) {
      let study = GENERATED_OFF_CATALOGUE.get(book.slug);
      if (!study) {
        study = generateBookStudy(book);
        GENERATED_OFF_CATALOGUE.set(book.slug, study);
      }
      return study;
    }
  }
  return null;
}

const GENERATED_OFF_CATALOGUE = new Map<string, CuratedStudy>();

/**
 * How the catalogue groups a study.
 *
 * `category` is the coarse bucket the browse rail offers; `kind` is the one-word
 * label above a group ("Wet", "Evangelie", "Persoon"). Both live here rather
 * than on the page because /studies and the app's /api/v1/studies/catalog have
 * to agree on them - a study that is a "Profeten" book on the website must not
 * be something else in the app.
 */
export type StudyCategory = 'ot' | 'nt' | 'personen' | 'themas';

/**
 * Minutes assumed for a lesson that carries no estimate of its own. Keep this
 * equal to the default in lib/lessonPayload.ts, or the catalogue and the lesson
 * promise two different sittings.
 */
export const MINUTES_FALLBACK = 15;

export interface CatalogueEntry {
  study: CuratedStudy;
  /** The book behind a bible-book study; absent for theme/person/passage ones. */
  book?: BibleBook;
  /** "Wet", "Evangelie", "Persoon" - what kind of thing this is, in one word. */
  kind: string;
  category: StudyCategory;
  lessonCount: number;
  /** Average minutes per lesson; lessons without an estimate take the fallback. */
  avgMinutes: number;
}

/** Mean minutes per lesson, rounded. */
export function avgMinutesOf(study: CuratedStudy): number {
  const total = study.lessons.reduce(
    (sum, lesson) => sum + (lesson.estimatedMinutes ?? MINUTES_FALLBACK),
    0,
  );
  return Math.round(total / (study.lessons.length || 1));
}

/** Every study with its grouping metadata - books first, themes after. */
export const CATALOGUE_ENTRIES: CatalogueEntry[] = [
  ...BOOK_STUDY_ENTRIES.map(({ book, study }) => ({
    study,
    book,
    kind: genreLabel(book.genre),
    category: (book.testament === 'oude-testament' ? 'ot' : 'nt') as StudyCategory,
    lessonCount: study.lessons.length,
    avgMinutes: avgMinutesOf(study),
  })),
  ...THEME_STUDIES.map((study) => {
    const isPerson = study.type === 'Persoon';
    return {
      study,
      kind: isPerson ? tr("components.learn.SideCards.persoon") : study.type === 'Gedeelte' ? tr("components.learn.SideCards.gedeelte") : tr("lib.bookStudies.thema"),
      category: (isPerson ? 'personen' : 'themas') as StudyCategory,
      lessonCount: study.lessons.length,
      avgMinutes: avgMinutesOf(study),
    };
  }),
];

import { tr } from "./i18n";
import type { BookGenre } from './content/bibleBooks';
import type { LessonContent } from './data/study-lessons/types';

/**
 * The prose every generated chapter lesson gets when nobody wrote any.
 *
 * A generated book study (boek-<slug>) used to open its Lezen step with no
 * reading cue and its Toepassing step with a single question, which is thin for
 * someone who opened one chapter on its own. The cue and the three prompts
 * below follow the observe / interpret / apply order and are written per
 * genre, because "let op wat Jezus zegt" is useless above a psalm. The three
 * practices are what the reader leaves with.
 *
 * These lines carry about 1200 generated chapter lessons, which is every
 * chapter of the canon nobody has written a study for. They are worth the same
 * care as authored prose.
 *
 * The Toepassing question itself is the lesson's `focus`, which
 * lib/bookStudies.ts rotates through `questions` below, one per chapter. It
 * used to rotate the book page's `studyQuestions`, but those are written for
 * a study of the whole book ("zoek de vijf redevoeringen op") and landed on
 * chapters they had nothing to do with. Authored content always wins, field
 * by field - see `mergeTemplateUnder`.
 *
 * Copy rule: Dutch, no em or en dashes and no spaced hyphens. Every question
 * is one short question in plain words: personal ("Wat betekent dit voor
 * jou") or answerable from the text itself, never two questions in one line,
 * never a term a new reader has to look up.
 */
export interface ChapterStudyTemplate {
  readingCue: string;
  /**
   * The Toepassing question, rotated per chapter. Has to fit ANY chapter of
   * the genre, because nobody wrote one for this chapter.
   */
  questions: string[];
  /** Exactly three, in the order notice, understand, apply. */
  prompts: [string, string, string];
  /**
   * Exactly three things to DO with this chapter this week.
   *
   * The Toepassing step asks a question and gets an answer; without these it
   * stops there, and a lesson that ends in a paragraph about yourself is not a
   * lesson that changes a week. Every line has to be startable today and
   * finishable without preparation, which rules out "overdenk" and "bid meer"
   * and rules in writing something down, telling someone, or doing the thing
   * the passage does.
   */
  practices: [string, string, string];
}

export const CHAPTER_STUDY_TEMPLATES: Record<BookGenre, ChapterStudyTemplate> = {
  Wet: {
    readingCue: tr("lib.chapterStudyTemplate.lees-rustig-en-let-op-wat"),
    questions: [
      tr("lib.chapterStudyTemplate.welk-gebod-uit-dit-hoofdstuk-valt"),
      tr("lib.chapterStudyTemplate.wat-vraagt-god-hier-van-zijn"),
      tr("lib.chapterStudyTemplate.welk-vers-uit-dit-hoofdstuk-wil"),
      tr("lib.chapterStudyTemplate.wat-leer-jij-in-dit-hoofdstuk"),
      tr("lib.chapterStudyTemplate.wat-betekent-dit-hoofdstuk-voor-jouw"),
    ],
    prompts: [
      tr("lib.chapterStudyTemplate.wat-valt-je-op-als-je"),
      tr("lib.chapterStudyTemplate.waarom-vraagt-god-dit-van-zijn"),
      tr("lib.chapterStudyTemplate.wat-kun-jij-hier-deze-week"),
    ],
    practices: [
      tr("lib.chapterStudyTemplate.kies-een-gebod-uit-dit-hoofdstuk"),
      tr("lib.chapterStudyTemplate.schrijf-in-hooguit-drie-zinnen-op"),
      tr("lib.chapterStudyTemplate.vertel-iemand-deze-week-wat-je"),
    ],
  },
  Geschiedenis: {
    readingCue: tr("lib.chapterStudyTemplate.lees-het-als-een-verhaal-wie"),
    questions: [
      tr("lib.chapterStudyTemplate.welke-persoon-uit-dit-verhaal-lijkt"),
      tr("lib.chapterStudyTemplate.waar-zie-jij-god-aan-het"),
      tr("lib.chapterStudyTemplate.welke-keuze-uit-dit-verhaal-had"),
      tr("lib.chapterStudyTemplate.welk-moment-uit-dit-hoofdstuk-blijft"),
      tr("lib.chapterStudyTemplate.wat-leer-jij-van-dit-verhaal"),
    ],
    prompts: [
      tr("lib.chapterStudyTemplate.wie-zijn-de-belangrijkste-personen-in"),
      tr("lib.chapterStudyTemplate.waar-zie-je-dat-god-trouw"),
      tr("lib.chapterStudyTemplate.wat-neem-jij-mee-uit-dit"),
    ],
    practices: [
      tr("lib.chapterStudyTemplate.noem-de-persoon-uit-dit-hoofdstuk"),
      tr("lib.chapterStudyTemplate.zoek-deze-week-een-keuze-in"),
      tr("lib.chapterStudyTemplate.vertel-dit-verhaal-een-keer-na"),
    ],
  },
  'Poëzie en wijsheid': {
    readingCue: tr("lib.chapterStudyTemplate.lees-langzaam-en-als-het-kan"),
    questions: [
      tr("lib.chapterStudyTemplate.welk-vers-uit-dit-gedeelte-raakt"),
      tr("lib.chapterStudyTemplate.welk-gevoel-uit-dit-gedeelte-herken"),
      tr("lib.chapterStudyTemplate.welk-beeld-uit-de-tekst-blijft"),
      tr("lib.chapterStudyTemplate.wat-wil-jij-god-zeggen-na"),
      tr("lib.chapterStudyTemplate.welke-wijze-les-uit-dit-gedeelte"),
    ],
    prompts: [
      tr("lib.chapterStudyTemplate.welke-beelden-of-woorden-komen-steeds"),
      tr("lib.chapterStudyTemplate.wat-voelt-of-denkt-de-schrijver"),
      tr("lib.chapterStudyTemplate.welk-vers-neem-jij-deze-week"),
    ],
    practices: [
      tr("lib.chapterStudyTemplate.leer-een-vers-uit-dit-gedeelte"),
      tr("lib.chapterStudyTemplate.lees-het-hoofdstuk-nog-een-keer"),
      tr("lib.chapterStudyTemplate.schrijf-een-paar-eigen-regels-in"),
    ],
  },
  'Grote profeten': {
    readingCue: tr("lib.chapterStudyTemplate.let-op-tot-wie-de-profeet"),
    questions: [
      tr("lib.chapterStudyTemplate.welke-belofte-uit-dit-hoofdstuk-wil"),
      tr("lib.chapterStudyTemplate.waar-roept-dit-hoofdstuk-jou-op"),
      tr("lib.chapterStudyTemplate.wat-leer-jij-in-dit-hoofdstuk"),
      tr("lib.chapterStudyTemplate.welk-vers-uit-dit-hoofdstuk-geeft"),
      tr("lib.chapterStudyTemplate.waar-zie-jij-vandaag-iets-terug"),
    ],
    prompts: [
      tr("lib.chapterStudyTemplate.tegen-wie-spreekt-de-profeet-in"),
      tr("lib.chapterStudyTemplate.wat-belooft-god-in-dit-hoofdstuk"),
      tr("lib.chapterStudyTemplate.wat-zegt-dit-hoofdstuk-tegen-jou"),
    ],
    practices: [
      tr("lib.chapterStudyTemplate.schrijf-op-welke-aanklacht-uit-dit"),
      tr("lib.chapterStudyTemplate.zoek-deze-week-een-bericht-in"),
      tr("lib.chapterStudyTemplate.neem-een-belofte-uit-dit-hoofdstuk"),
    ],
  },
  'Kleine profeten': {
    readingCue: tr("lib.chapterStudyTemplate.een-korte-profetie-met-een-scherpe"),
    questions: [
      tr("lib.chapterStudyTemplate.wat-wil-god-dat-zijn-volk"),
      tr("lib.chapterStudyTemplate.waar-herken-jij-jezelf-in-de"),
      tr("lib.chapterStudyTemplate.welk-vers-uit-dit-hoofdstuk-blijft"),
      tr("lib.chapterStudyTemplate.wat-leer-jij-hier-over-hoe"),
      tr("lib.chapterStudyTemplate.wat-betekent-deze-boodschap-voor-jou"),
    ],
    prompts: [
      tr("lib.chapterStudyTemplate.welke-woorden-komen-steeds-terug-in"),
      tr("lib.chapterStudyTemplate.wat-doet-het-volk-verkeerd-volgens"),
      tr("lib.chapterStudyTemplate.waar-zie-jij-deze-boodschap-terug"),
    ],
    practices: [
      tr("lib.chapterStudyTemplate.benoem-een-gewoonte-waarvan-je-zelf"),
      tr("lib.chapterStudyTemplate.lees-dit-hele-bijbelboek-deze-week"),
      tr("lib.chapterStudyTemplate.schrijf-op-wat-god-volgens-dit"),
    ],
  },
  Evangelie: {
    readingCue: tr("lib.chapterStudyTemplate.let-op-wat-jezus-zegt-en"),
    questions: [
      tr("lib.chapterStudyTemplate.wat-doet-jezus-in-dit-hoofdstuk"),
      tr("lib.chapterStudyTemplate.met-wie-uit-dit-hoofdstuk-voel"),
      tr("lib.chapterStudyTemplate.welke-woorden-van-jezus-wil-jij"),
      tr("lib.chapterStudyTemplate.wat-leer-jij-hier-over-wie"),
      tr("lib.chapterStudyTemplate.wat-zou-jezus-met-dit-hoofdstuk"),
    ],
    prompts: [
      tr("lib.chapterStudyTemplate.wat-zegt-en-doet-jezus-in"),
      tr("lib.chapterStudyTemplate.hoe-reageren-de-mensen-om-hem"),
      tr("lib.chapterStudyTemplate.hoe-zou-jij-gereageerd-hebben-als"),
    ],
    practices: [
      tr("lib.chapterStudyTemplate.doe-deze-week-een-keer-op"),
      tr("lib.chapterStudyTemplate.schrijf-op-met-welke-persoon-uit"),
      tr("lib.chapterStudyTemplate.vertel-iemand-deze-week-in-je"),
    ],
  },
  Brief: {
    readingCue: tr("lib.chapterStudyTemplate.volg-de-redenering-van-de-schrijver"),
    questions: [
      tr("lib.chapterStudyTemplate.welke-zin-uit-dit-hoofdstuk-is"),
      tr("lib.chapterStudyTemplate.wat-wil-de-schrijver-dat-zijn"),
      tr("lib.chapterStudyTemplate.welke-opdracht-uit-dit-hoofdstuk-kun"),
      tr("lib.chapterStudyTemplate.waar-geeft-dit-hoofdstuk-jou-troost"),
      tr("lib.chapterStudyTemplate.wat-betekent-dit-hoofdstuk-voor-jouw"),
    ],
    prompts: [
      tr("lib.chapterStudyTemplate.waar-gaat-dit-hoofdstuk-vooral-over"),
      tr("lib.chapterStudyTemplate.welke-woorden-of-zinnen-komen-steeds"),
      tr("lib.chapterStudyTemplate.wat-kun-jij-hier-deze-week"),
    ],
    practices: [
      tr("lib.chapterStudyTemplate.schrijf-de-hoofdgedachte-van-dit-hoofdstuk"),
      tr("lib.chapterStudyTemplate.kies-een-opdracht-uit-dit-hoofdstuk"),
      tr("lib.chapterStudyTemplate.zoek-iemand-voor-wie-de-troost"),
    ],
  },
  Apocalyptiek: {
    readingCue: tr("lib.chapterStudyTemplate.lees-de-beelden-niet-te-snel"),
    questions: [
      tr("lib.chapterStudyTemplate.welk-beeld-uit-dit-hoofdstuk-blijft"),
      tr("lib.chapterStudyTemplate.waar-geeft-dit-hoofdstuk-jou-hoop"),
      tr("lib.chapterStudyTemplate.wat-leer-jij-hier-over-de"),
      tr("lib.chapterStudyTemplate.welk-vers-wil-jij-onthouden-als"),
      tr("lib.chapterStudyTemplate.wat-betekent-het-voor-jou-dat"),
    ],
    prompts: [
      tr("lib.chapterStudyTemplate.welke-beelden-en-personen-zie-je"),
      tr("lib.chapterStudyTemplate.wat-laten-deze-beelden-zien-over"),
      tr("lib.chapterStudyTemplate.hoe-helpt-dit-hoofdstuk-jou-in"),
    ],
    practices: [
      tr("lib.chapterStudyTemplate.schrijf-in-een-zin-op-wat"),
      tr("lib.chapterStudyTemplate.kies-een-beeld-uit-dit-hoofdstuk"),
      tr("lib.chapterStudyTemplate.noem-een-zorg-van-jezelf-die"),
    ],
  },
};

export function chapterStudyTemplate(genre: BookGenre): ChapterStudyTemplate {
  return CHAPTER_STUDY_TEMPLATES[genre];
}

/**
 * The template as lesson content, with `authored` laid over it.
 *
 * Field by field rather than all or nothing: an authored reflection without
 * prompts keeps its own question and still gets the template prompts, while an
 * authored reading cue simply replaces the template one. The empty template
 * question is never shown - `resolveReflectionQuestion` falls back to the
 * lesson's `focus` for a blank one.
 */
export function mergeTemplateUnder(
  template: ChapterStudyTemplate,
  authored: LessonContent | undefined,
): LessonContent {
  const merged: LessonContent = { ...(authored ?? {}) };
  merged.word = {
    ...(authored?.word ?? {}),
    readingCue: authored?.word?.readingCue || template.readingCue,
  };

  const reflection = authored?.reflection;
  merged.reflection = {
    ...(reflection ?? {}),
    question: reflection?.question ?? '',
    prompts: reflection?.prompts?.length ? reflection.prompts : [...template.prompts],
    practices: reflection?.practices?.length ? reflection.practices : [...template.practices],
  };
  return merged;
}

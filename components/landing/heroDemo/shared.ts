/**
 * What the hero demo shows: three verses in the reader, each with a piece of
 * commentary beside it and the matching drawing from the learning path in front
 * of the tablet.
 *
 * The verses are the Statenvertaling (public/data/bibles/statenvertaling) and
 * the commentary is Matthew Henry (matthew_henry_nl in bijbelapi-data), word
 * for word; "[...]" marks what is left out. Both are public domain. Never put a
 * licensed text here - HSV, NBG 1951 or KingComments - because this ships in
 * the bundle of a public page.
 */

export type HeroScene = {
  /** Drawing from components/learn/art. */
  art: string;
  book: string;
  chapter: number;
  /** The verse the commentary is about. */
  focus: number;
  /** The words in that verse it explains. They occur once. */
  words: string;
  verses: { n: number; text: string }[];
  commentary: string;
};

export const HERO_SCENES: HeroScene[] = [
  {
    art: 'mat',
    book: 'Markus',
    chapter: 2,
    focus: 5,
    words: 'hun geloof',
    verses: [
      {
        n: 4,
        text: 'En niet kunnende tot Hem genaken, overmits de schare, ontdekten zij het dak, waar Hij was; en dat opgebroken hebbende, lieten zij het beddeken neder, daar de geraakte op lag.',
      },
      { n: 5, text: 'En Jezus, hun geloof ziende, zeide tot den geraakte: Zoon, uw zonden zijn u vergeven.' },
      { n: 6, text: 'En sommigen van de Schriftgeleerden zaten aldaar, en overdachten in hun harten:' },
    ],
    commentary:
      'Hij zag hun geloof, wellicht niet zozeer het geloof van de zieke, want zijn kwaal hinderde hem in de oefening des geloofs, maar dat van hen, die hem brachten. [...] Hier prees Hij hun geloof, wijl zij hun vriend in weerwil van zo grote moeilijkheden tot Hem brachten.',
  },
  {
    art: 'shepherd',
    book: 'Psalmen',
    chapter: 23,
    focus: 1,
    words: 'mijn Herder',
    verses: [
      { n: 1, text: 'Een psalm van David. De HEERE is mijn Herder, mij zal niets ontbreken.' },
      { n: 2, text: 'Hij doet mij nederliggen in grazige weiden; Hij voert mij zachtjes aan zeer stille wateren.' },
      { n: 3, text: 'Hij verkwikt mijn ziel; Hij leidt mij in het spoor der gerechtigheid, om Zijns Naams wil.' },
    ],
    commentary:
      'Er was een tijd, dat David zelf herder is geweest, [...] en zo wist hij bij ervaring welke zorg en tere liefde een goede herder heeft voor zijn schapen. Hij herinnerde zich hoe nodig zij een herder hebben, en hoe goed het voor hen was om er een te hebben, die bekwaam en getrouw was.',
  },
  {
    art: 'sower',
    book: 'Markus',
    chapter: 4,
    focus: 14,
    words: 'De zaaier',
    verses: [
      {
        n: 13,
        text: 'En Hij zeide tot hen: Weet gij deze gelijkenis niet, en hoe zult gij al de gelijkenissen verstaan?',
      },
      { n: 14, text: 'De zaaier is, die het Woord zaait.' },
      {
        n: 15,
        text: 'En dezen zijn, die bij den weg bezaaid worden, waarin het Woord gezaaid wordt; en als zij het gehoord hebben, zo komt de satan terstond, en neemt het Woord weg, hetwelk in hun harten gezaaid was.',
      },
    ],
    commentary:
      'Voor een wijle heeft Christus zelf gezaaid, toen Hij rondtrok om te leren en te prediken, thans zendt Hij zijn dienaren en zaait door hun hand. Evangeliepredikers zijn zaaiers, zij hebben de bekwaamheid en voorzichtigheid nodig van de landman [...]',
  },
];

/** How long each verse stays, in ms: long enough to read the commentary. */
export const SCENE_DWELL = 7000;

import { tr } from "../../../lib/i18n";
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
    words: tr("components.landing.heroDemo.shared.hun-geloof"),
    verses: [
      {
        n: 4,
        text: tr("components.landing.heroDemo.shared.en-niet-kunnende-tot-hem-genaken"),
      },
      { n: 5, text: tr("components.landing.heroDemo.shared.en-jezus-hun-geloof-ziende-zeide") },
      { n: 6, text: tr("components.landing.heroDemo.shared.en-sommigen-van-de-schriftgeleerden-zaten") },
    ],
    commentary:
      tr("components.landing.heroDemo.shared.hij-zag-hun-geloof-wellicht-niet"),
  },
  {
    art: 'shepherd',
    book: 'Psalmen',
    chapter: 23,
    focus: 1,
    words: tr("components.landing.heroDemo.shared.mijn-herder"),
    verses: [
      { n: 1, text: tr("components.landing.heroDemo.shared.een-psalm-van-david-de-heere") },
      { n: 2, text: tr("components.landing.heroDemo.shared.hij-doet-mij-nederliggen-in-grazige") },
      { n: 3, text: tr("components.landing.heroDemo.shared.hij-verkwikt-mijn-ziel-hij-leidt") },
    ],
    commentary:
      tr("components.landing.heroDemo.shared.er-was-een-tijd-dat-david"),
  },
  {
    art: 'sower',
    book: 'Markus',
    chapter: 4,
    focus: 14,
    words: tr("components.landing.heroDemo.shared.de-zaaier"),
    verses: [
      {
        n: 13,
        text: tr("components.landing.heroDemo.shared.en-hij-zeide-tot-hen-weet"),
      },
      { n: 14, text: tr("components.landing.heroDemo.shared.de-zaaier-is-die-het-woord") },
      {
        n: 15,
        text: tr("components.landing.heroDemo.shared.en-dezen-zijn-die-bij-den"),
      },
    ],
    commentary:
      tr("components.landing.heroDemo.shared.voor-een-wijle-heeft-christus-zelf"),
  },
];

/** How long each verse stays, in ms: long enough to read the commentary. */
export const SCENE_DWELL = 7000;

// Every drawing by name (the app's path_art.dart). Which passage gets which one: artFor.ts.
import { beginningsArt } from './beginnings';
import { churchArt } from './church';
import { goalsArt } from './goals';
import { paintManger } from './gospel';
import { jesusArt } from './jesus';
import type { ArtPainter } from './kit';
import { kingsArt } from './kings';
import { libraryArt } from './library';
import { paintReadingSill } from './sill';
import { volumesArt } from './volumes';
import { welkomArt } from './welkom';

export const ART: Record<string, ArtPainter> = {
  manger: paintManger,
  readingSill: paintReadingSill,
  ...beginningsArt,
  ...kingsArt,
  ...jesusArt,
  ...churchArt,
  ...goalsArt,
  ...libraryArt,
  ...volumesArt,
  ...welkomArt,
};

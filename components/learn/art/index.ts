// Every drawing by name (the app's path_art.dart). Which passage gets which one: artFor.ts.
import { beginningsArt } from './beginnings';
import { churchArt } from './church';
import { paintManger } from './gospel';
import { jesusArt } from './jesus';
import type { ArtPainter } from './kit';
import { kingsArt } from './kings';

export const ART: Record<string, ArtPainter> = {
  manger: paintManger,
  ...beginningsArt,
  ...kingsArt,
  ...jesusArt,
  ...churchArt,
};

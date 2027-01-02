import { refLabel } from '../i18n/books';
import { tr } from "../i18n"
/**
 * What the tree gains with level, beyond size.
 *
 * Continuous growth (`lib/progressTree/stages.ts`) is the baseline; these are
 * the punctuation - the moments where a level-up adds something the user can
 * name rather than a slightly larger silhouette. Nothing stored per trait: the
 * set is derived from `level` here, in the Dart mirror
 * (`lib/features/progress_tree/domain/traits.dart`) and in the API response.
 *
 * The bird and the fireflies used to be traits; they are animals in the
 * catalog now (`lib/progressTree/catalog.ts`), picked rather than granted.
 *
 * Contract: docs/progress-tree-spec.md §6.
 */

export type TreeTrait = 'blossom' | 'fruit' | 'twin' | 'seasons';

export const TRAIT_LEVELS: Record<TreeTrait, number> = {
  blossom: 5,
  fruit: 8,
  twin: 16,
  seasons: 25,
};

const TRAIT_ORDER: TreeTrait[] = ['blossom', 'fruit', 'twin', 'seasons'];

/** One line, shown on the Groei timeline next to the level it arrives at. */
export const TRAIT_LABELS: Record<TreeTrait, string> = {
  blossom: tr("lib.progressTree.traits.bloesem"),
  fruit: tr("lib.progressTree.traits.eerste-vrucht"),
  twin: tr("lib.progressTree.traits.tweede-stam"),
  seasons: tr("lib.progressTree.traits.seizoenen"),
};

export function traitsForLevel(level: number): TreeTrait[] {
  return TRAIT_ORDER.filter((trait) => level >= TRAIT_LEVELS[trait]);
}

export function hasTrait(level: number, trait: TreeTrait): boolean {
  return level >= TRAIT_LEVELS[trait];
}

/** The next trait the user has not reached yet, for "wat komt hierna?". */
export function nextTrait(level: number): { trait: TreeTrait; level: number } | null {
  for (const trait of TRAIT_ORDER) {
    if (level < TRAIT_LEVELS[trait]) return { trait, level: TRAIT_LEVELS[trait] };
  }
  return null;
}

/** The trait that arrives at exactly this level, if any. */
export function traitAtLevel(level: number): TreeTrait | null {
  for (const trait of TRAIT_ORDER) {
    if (TRAIT_LEVELS[trait] === level) return trait;
  }
  return null;
}

/**
 * Galatians 5:22-23, in order. These are the app's word for "milestone": the
 * number is still there for people who like numbers, but what the tree grows is
 * fruit, not points.
 */
export type SpiritFruit = { name: string; reference: string; level: number };

const FRUIT_NAMES = [
  tr("lib.progressTree.traits.liefde"),
  tr("lib.progressTree.traits.blijdschap"),
  tr("lib.progressTree.traits.vrede"),
  tr("lib.progressTree.traits.geduld"),
  tr("lib.progressTree.traits.vriendelijkheid"),
  tr("lib.progressTree.traits.goedheid"),
  tr("lib.progressTree.traits.geloof"),
  tr("lib.progressTree.traits.zachtmoedigheid"),
  tr("lib.progressTree.traits.zelfbeheersing"),
];

export const FRUIT_REFERENCE = 'Galaten 5:22-23';

/** One fruit at level 8, then one every second level, ending at nine. */
export function fruitCount(level: number): number {
  if (level < TRAIT_LEVELS.fruit) return 0;
  return Math.min(9, Math.floor((level - TRAIT_LEVELS.fruit) / 2) + 1);
}

export function fruitLevel(index: number): number {
  return TRAIT_LEVELS.fruit + index * 2;
}

/** Every fruit with the level it arrives at; `unlocked` is the caller's cut. */
export function allFruits(): SpiritFruit[] {
  return FRUIT_NAMES.map((name, index) => ({
    name,
    reference: refLabel(FRUIT_REFERENCE),
    level: fruitLevel(index),
  }));
}

export function fruitsForLevel(level: number): SpiritFruit[] {
  return allFruits().slice(0, fruitCount(level));
}

/**
 * The fruit a level-up hands over, if that level unlocks one. Drives the
 * celebration card's title - "Niveau 10 - Blijdschap" reads very differently
 * from "Niveau 10".
 */
export function fruitAtLevel(level: number): SpiritFruit | null {
  if (level < TRAIT_LEVELS.fruit) return null;
  if ((level - TRAIT_LEVELS.fruit) % 2 !== 0) return null;
  const index = (level - TRAIT_LEVELS.fruit) / 2;
  return index < FRUIT_NAMES.length ? allFruits()[index] : null;
}

import { tr } from "../i18n"
/**
 * What the reader can pick for their tree, and what each pick costs in
 * progress. One table, three copies that must agree: this file,
 * `lib/features/progress_tree/domain/catalog.dart`, and docs/progress-tree-spec.md
 * §9.
 *
 * Nothing about an unlock is ever stored. `unlockedIds()` is a pure function of
 * what the account already records (level, badges, longest streak, Pro), which
 * is what lets a lapsed subscription fall back silently and come back on
 * renewal without any bookkeeping: `resolveAvatar()` simply re-checks the
 * stored choice against today's unlocks on every read.
 *
 * Pure: no Mongoose, no DOM. The API route and the client both import it.
 */

import { DEFAULT_SPECIES, SPECIES_IDS, type SpeciesId } from './species';
import { DEFAULT_SCENE, SCENE_IDS, type SceneId } from './scenes';

export const CATALOG_VERSION = 2;

export type AnimalId =
  | 'geen'
  | 'vogel'
  | 'vlinders'
  | 'schaap'
  | 'duif'
  | 'vuurvliegjes'
  | 'hert'
  | 'raaf'
  | 'vos'
  | 'ezel'
  | 'bijen'
  | 'ooievaar'
  | 'uil'
  | 'adelaar'
  | 'leeuw';
export const ANIMAL_IDS: readonly AnimalId[] = [
  'geen',
  'vogel',
  'vlinders',
  'schaap',
  'duif',
  'vuurvliegjes',
  'hert',
  'raaf',
  'vos',
  'ezel',
  'bijen',
  'ooievaar',
  'uil',
  'adelaar',
  'leeuw',
];
export const DEFAULT_ANIMAL: AnimalId = 'geen';

export type RingId = 'teal' | 'goud';
export const RING_IDS: readonly RingId[] = ['teal', 'goud'];
export const DEFAULT_RING: RingId = 'teal';

export type ItemKind = 'species' | 'scene' | 'animal' | 'ring';
export const ITEM_KINDS: readonly ItemKind[] = ['species', 'scene', 'animal', 'ring'];

export type Unlock =
  | { kind: 'free' }
  | { kind: 'level'; level: number }
  | { kind: 'streak'; days: number }
  | { kind: 'badge'; badge: string; label: string }
  | { kind: 'pro' };

export type CatalogItem = {
  id: string;
  kind: ItemKind;
  name: string;
  /** One line under the name in the studio. */
  blurb: string;
  /** The verse the item borrows its meaning from, where it has one. */
  verse?: string;
  unlock: Unlock;
};

const free: Unlock = { kind: 'free' };
const level = (n: number): Unlock => ({ kind: 'level', level: n });
const streak = (days: number): Unlock => ({ kind: 'streak', days });
const badge = (id: string, label: string): Unlock => ({ kind: 'badge', badge: id, label });
const pro: Unlock = { kind: 'pro' };

export const CATALOG: readonly CatalogItem[] = [
  // Boomsoorten
  { id: 'eik', kind: 'species', name: tr("lib.progressTree.catalog.eik"), blurb: tr("lib.progressTree.catalog.eik-tekst"), verse: 'Genesis 18:1', unlock: free },
  { id: 'olijf', kind: 'species', name: tr("lib.progressTree.catalog.olijfboom"), blurb: tr("lib.progressTree.catalog.olijfboom-tekst"), verse: 'Psalm 52:10', unlock: free },
  { id: 'mosterd', kind: 'species', name: tr("lib.progressTree.catalog.mosterdboom"), blurb: tr("lib.progressTree.catalog.mosterdboom-tekst"), verse: 'Mattheüs 13:31', unlock: level(2) },
  { id: 'vijg', kind: 'species', name: tr("lib.progressTree.catalog.vijgenboom"), blurb: tr("lib.progressTree.catalog.vijgenboom-tekst"), verse: 'Micha 4:4', unlock: level(4) },
  { id: 'palm', kind: 'species', name: tr("lib.progressTree.catalog.palmboom"), blurb: tr("lib.progressTree.catalog.palmboom-tekst"), verse: 'Psalm 92:13', unlock: level(8) },
  { id: 'appel', kind: 'species', name: tr("lib.progressTree.catalog.appelboom"), blurb: tr("lib.progressTree.catalog.appelboom-tekst"), verse: 'Hooglied 2:3', unlock: level(10) },
  { id: 'amandel', kind: 'species', name: tr("lib.progressTree.catalog.amandelboom"), blurb: tr("lib.progressTree.catalog.amandelboom-tekst"), verse: 'Jeremia 1:11', unlock: level(12) },
  { id: 'granaatappel', kind: 'species', name: tr("lib.progressTree.catalog.granaatappelboom"), blurb: tr("lib.progressTree.catalog.granaatappelboom-tekst"), verse: 'Deuteronomium 8:8', unlock: level(14) },
  { id: 'sycomoor', kind: 'species', name: tr("lib.progressTree.catalog.sycomoor"), blurb: tr("lib.progressTree.catalog.sycomoor-tekst"), verse: 'Lukas 19:4', unlock: level(16) },
  { id: 'acacia', kind: 'species', name: tr("lib.progressTree.catalog.acacia"), blurb: tr("lib.progressTree.catalog.acacia-tekst"), verse: 'Exodus 25:10', unlock: level(19) },
  { id: 'wilg', kind: 'species', name: tr("lib.progressTree.catalog.treurwilg"), blurb: tr("lib.progressTree.catalog.treurwilg-tekst"), verse: 'Psalm 137:2', unlock: streak(21) },
  { id: 'ceder', kind: 'species', name: tr("lib.progressTree.catalog.ceder"), blurb: tr("lib.progressTree.catalog.ceder-tekst"), verse: 'Psalm 92:13', unlock: pro },
  { id: 'cipres', kind: 'species', name: tr("lib.progressTree.catalog.cipres"), blurb: tr("lib.progressTree.catalog.cipres-tekst"), verse: 'Jesaja 55:13', unlock: pro },

  // Omgevingen
  { id: 'waterbeken', kind: 'scene', name: tr("lib.progressTree.catalog.waterbeken"), blurb: tr("lib.progressTree.catalog.waterbeken-tekst"), verse: 'Psalm 1:3', unlock: free },
  { id: 'heuvels', kind: 'scene', name: tr("lib.progressTree.catalog.heuvels"), blurb: tr("lib.progressTree.catalog.heuvels-tekst"), unlock: level(3) },
  { id: 'meer', kind: 'scene', name: tr("lib.progressTree.catalog.meer"), blurb: tr("lib.progressTree.catalog.meer-tekst"), unlock: level(6) },
  { id: 'jordaan', kind: 'scene', name: tr("lib.progressTree.catalog.jordaan"), blurb: tr("lib.progressTree.catalog.jordaan-tekst"), verse: 'Jozua 3:17', unlock: level(9) },
  { id: 'wijngaard', kind: 'scene', name: tr("lib.progressTree.catalog.wijngaard"), blurb: tr("lib.progressTree.catalog.wijngaard-tekst"), verse: 'Johannes 15:5', unlock: level(18) },
  { id: 'regenboog', kind: 'scene', name: tr("lib.progressTree.catalog.regenboog"), blurb: tr("lib.progressTree.catalog.regenboog-tekst"), verse: 'Genesis 9:13', unlock: level(20) },
  { id: 'woestijn', kind: 'scene', name: tr("lib.progressTree.catalog.woestijn"), blurb: tr("lib.progressTree.catalog.woestijn-tekst"), verse: 'Jesaja 35:1', unlock: streak(7) },
  { id: 'berg', kind: 'scene', name: tr("lib.progressTree.catalog.berg"), blurb: tr("lib.progressTree.catalog.berg-tekst"), verse: 'Psalm 121:1', unlock: streak(30) },
  { id: 'kust', kind: 'scene', name: tr("lib.progressTree.catalog.kust"), blurb: tr("lib.progressTree.catalog.kust-tekst"), verse: 'Psalm 93:4', unlock: streak(50) },
  { id: 'dageraad', kind: 'scene', name: tr("lib.progressTree.catalog.dageraad"), blurb: tr("lib.progressTree.catalog.dageraad-tekst"), verse: 'Klaagliederen 3:23', unlock: streak(90) },
  { id: 'stadsmuur', kind: 'scene', name: tr("lib.progressTree.catalog.stadsmuur"), blurb: tr("lib.progressTree.catalog.stadsmuur-tekst"), verse: 'Psalm 122', unlock: badge('completed5', tr("lib.progressTree.catalog.5-studies-voltooid")) },
  { id: 'graanveld', kind: 'scene', name: tr("lib.progressTree.catalog.graanveld"), blurb: tr("lib.progressTree.catalog.graanveld-tekst"), verse: 'Ruth 2:3', unlock: badge('completed10', tr("lib.progressTree.catalog.10-studies-voltooid")) },
  { id: 'herdersveld', kind: 'scene', name: tr("lib.progressTree.catalog.herdersveld"), blurb: tr("lib.progressTree.catalog.herdersveld-tekst"), verse: 'Lukas 2:8', unlock: badge('anniversary', tr("lib.progressTree.catalog.een-jaar-lid")) },
  { id: 'hof', kind: 'scene', name: tr("lib.progressTree.catalog.hof"), blurb: tr("lib.progressTree.catalog.hof-tekst"), verse: 'Genesis 2:8', unlock: pro },
  { id: 'sterrennacht', kind: 'scene', name: tr("lib.progressTree.catalog.sterrennacht"), blurb: tr("lib.progressTree.catalog.sterrennacht-tekst"), verse: 'Genesis 15:5', unlock: pro },

  // Dieren
  { id: 'geen', kind: 'animal', name: tr("lib.progressTree.catalog.geen"), blurb: tr("lib.progressTree.catalog.geen-tekst"), unlock: free },
  { id: 'vogel', kind: 'animal', name: tr("lib.progressTree.catalog.vogel"), blurb: tr("lib.progressTree.catalog.vogel-tekst"), verse: 'Psalm 84:4', unlock: level(5) },
  { id: 'vlinders', kind: 'animal', name: tr("lib.progressTree.catalog.vlinders"), blurb: tr("lib.progressTree.catalog.vlinders-tekst"), unlock: level(7) },
  { id: 'vos', kind: 'animal', name: tr("lib.progressTree.catalog.vos"), blurb: tr("lib.progressTree.catalog.vos-tekst"), verse: 'Lukas 9:58', unlock: level(11) },
  { id: 'bijen', kind: 'animal', name: tr("lib.progressTree.catalog.bijen"), blurb: tr("lib.progressTree.catalog.bijen-tekst"), verse: 'Psalm 119:103', unlock: level(13) },
  { id: 'vuurvliegjes', kind: 'animal', name: tr("lib.progressTree.catalog.vuurvliegjes"), blurb: tr("lib.progressTree.catalog.vuurvliegjes-tekst"), unlock: level(15) },
  { id: 'ooievaar', kind: 'animal', name: tr("lib.progressTree.catalog.ooievaar"), blurb: tr("lib.progressTree.catalog.ooievaar-tekst"), verse: 'Jeremia 8:7', unlock: level(17) },
  { id: 'adelaar', kind: 'animal', name: tr("lib.progressTree.catalog.adelaar"), blurb: tr("lib.progressTree.catalog.adelaar-tekst"), verse: 'Jesaja 40:31', unlock: level(22) },
  { id: 'duif', kind: 'animal', name: tr("lib.progressTree.catalog.duif"), blurb: tr("lib.progressTree.catalog.duif-tekst"), verse: 'Genesis 8:11', unlock: streak(14) },
  { id: 'uil', kind: 'animal', name: tr("lib.progressTree.catalog.uil"), blurb: tr("lib.progressTree.catalog.uil-tekst"), verse: 'Psalm 102:7', unlock: streak(40) },
  { id: 'hert', kind: 'animal', name: tr("lib.progressTree.catalog.hert"), blurb: tr("lib.progressTree.catalog.hert-tekst"), verse: 'Psalm 42:2', unlock: streak(60) },
  { id: 'schaap', kind: 'animal', name: tr("lib.progressTree.catalog.schapen"), blurb: tr("lib.progressTree.catalog.schapen-tekst"), verse: 'Psalm 23:2', unlock: badge('completed1', tr("lib.progressTree.catalog.eerste-studie-voltooid")) },
  { id: 'raaf', kind: 'animal', name: tr("lib.progressTree.catalog.raaf"), blurb: tr("lib.progressTree.catalog.raaf-tekst"), verse: '1 Koningen 17:6', unlock: badge('firstlesson', tr("lib.progressTree.catalog.eerste-les-voltooid")) },
  { id: 'ezel', kind: 'animal', name: tr("lib.progressTree.catalog.ezel"), blurb: tr("lib.progressTree.catalog.ezel-tekst"), verse: 'Zacharia 9:9', unlock: badge('completed5', tr("lib.progressTree.catalog.5-studies-voltooid")) },
  { id: 'leeuw', kind: 'animal', name: tr("lib.progressTree.catalog.leeuw"), blurb: tr("lib.progressTree.catalog.leeuw-tekst"), verse: 'Openbaring 5:5', unlock: pro },

  // Ring
  { id: 'teal', kind: 'ring', name: tr("lib.progressTree.catalog.groene-ring"), blurb: tr("lib.progressTree.catalog.groene-ring-tekst"), unlock: free },
  { id: 'goud', kind: 'ring', name: tr("lib.progressTree.catalog.gouden-ring"), blurb: tr("lib.progressTree.catalog.gouden-ring-tekst"), unlock: pro },
];

export type AvatarChoice = {
  species: SpeciesId;
  scene: SceneId;
  animal: AnimalId;
  ring: RingId;
};

export const DEFAULT_AVATAR: AvatarChoice = {
  species: DEFAULT_SPECIES,
  scene: DEFAULT_SCENE,
  animal: DEFAULT_ANIMAL,
  ring: DEFAULT_RING,
};

/** Everything an unlock rule can look at. All of it already exists on User. */
export type UnlockContext = {
  level: number;
  badges: readonly string[];
  longestStreak: number;
  isPro: boolean;
};

export function itemsOfKind(kind: ItemKind): CatalogItem[] {
  return CATALOG.filter((item) => item.kind === kind);
}

export function catalogItem(kind: ItemKind, id: string): CatalogItem | undefined {
  return CATALOG.find((item) => item.kind === kind && item.id === id);
}

export function isUnlocked(item: CatalogItem, ctx: UnlockContext): boolean {
  const rule = item.unlock;
  switch (rule.kind) {
    case 'free':
      return true;
    case 'level':
      return ctx.level >= rule.level;
    case 'streak':
      return ctx.longestStreak >= rule.days;
    case 'badge':
      return ctx.badges.includes(rule.badge);
    case 'pro':
      return ctx.isPro;
  }
}

/** `kind:id` keys, so two kinds can never collide on an id. */
export function itemKey(item: Pick<CatalogItem, 'kind' | 'id'>): string {
  return `${item.kind}:${item.id}`;
}

export function unlockedKeys(ctx: UnlockContext): string[] {
  return CATALOG.filter((item) => isUnlocked(item, ctx)).map(itemKey);
}

function pick<T extends string>(
  kind: ItemKind,
  value: unknown,
  ids: readonly T[],
  fallback: T,
  unlocked: ReadonlySet<string>,
): T {
  if (typeof value !== 'string' || !(ids as readonly string[]).includes(value)) return fallback;
  return unlocked.has(`${kind}:${value}`) ? (value as T) : fallback;
}

/**
 * The avatar to draw: the stored choice, with anything the account is not (or
 * no longer) entitled to swapped for that kind's default. The stored choice is
 * never rewritten, so a lapsed Pro item comes straight back on renewal.
 */
export function resolveAvatar(
  chosen: Partial<Record<keyof AvatarChoice, unknown>> | null | undefined,
  unlocked: readonly string[] | ReadonlySet<string>,
): AvatarChoice {
  const set = unlocked instanceof Set ? (unlocked as ReadonlySet<string>) : new Set(unlocked as readonly string[]);
  return {
    species: pick('species', chosen?.species, SPECIES_IDS, DEFAULT_SPECIES, set),
    scene: pick('scene', chosen?.scene, SCENE_IDS, DEFAULT_SCENE, set),
    animal: pick('animal', chosen?.animal, ANIMAL_IDS, DEFAULT_ANIMAL, set),
    ring: pick('ring', chosen?.ring, RING_IDS, DEFAULT_RING, set),
  };
}

/**
 * The ring an account gets when it has never chosen one. Pro accounts default
 * to the gold ring: it is the one thing Pro visibly adds to every tree, and an
 * account that paid before the ring existed should not have to find it in the
 * studio. An explicit choice - either ring - always wins over this default,
 * which is why models/User.js stores no default for `levensboom.ring`.
 */
export function defaultRingFor(isPro: boolean): RingId {
  return isPro ? 'goud' : DEFAULT_RING;
}

/**
 * Normalises whatever is stored into a full choice, without checking unlocks.
 * `isPro` only decides the ring an account with no stored ring falls back to
 * (see `defaultRingFor`); `resolveAvatar()` still swaps that ring for teal
 * when the account is not entitled to it.
 */
export function normaliseChoice(
  chosen: Partial<Record<keyof AvatarChoice, unknown>> | null | undefined,
  opts: { isPro?: boolean } = {},
): AvatarChoice {
  const has = <T extends string>(ids: readonly T[], value: unknown, fallback: T): T =>
    typeof value === 'string' && (ids as readonly string[]).includes(value) ? (value as T) : fallback;
  return {
    species: has(SPECIES_IDS, chosen?.species, DEFAULT_SPECIES),
    scene: has(SCENE_IDS, chosen?.scene, DEFAULT_SCENE),
    animal: has(ANIMAL_IDS, chosen?.animal, DEFAULT_ANIMAL),
    ring: has(RING_IDS, chosen?.ring, defaultRingFor(Boolean(opts.isPro))),
  };
}

/** The line under a locked tile. */
export function unlockLabel(unlock: Unlock): string {
  switch (unlock.kind) {
    case 'free':
      return tr("lib.progressTree.catalog.gratis");
    case 'level':
      return tr("lib.progressTree.catalog.niveau", { level: unlock.level });
    case 'streak':
      return tr("lib.progressTree.catalog.reeks-van-dagen", { days: unlock.days });
    case 'badge':
      return unlock.label;
    case 'pro':
      return 'Pro';
  }
}

export type NextUnlock = {
  item: CatalogItem;
  unlock: Unlock;
};

/**
 * The nearest level-gated item the reader has not reached, for the progress
 * strip's "nog 340 XP → Palmboom". Streak, badge and Pro items are not
 * "nearer" in any XP sense, so they never show up here.
 */
export function nextLevelUnlock(ctx: UnlockContext): NextUnlock | null {
  let best: NextUnlock | null = null;
  for (const item of CATALOG) {
    if (item.unlock.kind !== 'level') continue;
    if (item.unlock.level <= ctx.level) continue;
    if (!best || item.unlock.level < (best.unlock as { level: number }).level) {
      best = { item, unlock: item.unlock };
    }
  }
  return best;
}

/** Items that unlock at exactly this level - what a level-up card announces. */
export function itemsUnlockedAtLevel(level: number): CatalogItem[] {
  return CATALOG.filter((item) => item.unlock.kind === 'level' && item.unlock.level === level);
}

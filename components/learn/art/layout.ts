// Port of the app's path_art/art_layout.dart: picks and places the drawings.
import type { LearnNode } from '../types';
import { artForSubtitle } from './artFor';

/** How big a drawing is on the path at scale 1, in pixels. */
export const ART_SIZE = 128;

/** At least this far apart, so there is never more than about two in view. */
const APART = 285;
const EDGE = 6;

/** Drawn looking left; all the others look right or straight ahead. */
const LOOKS_LEFT = new Set(['camel', 'whale', 'lion']);

export type ArtPoint = { x: number; y: number };
export type ArtRect = { left: number; top: number; width: number; height: number };

/** One drawing with its place on the path. */
export type PlacedArt = {
  name: string;
  rect: ArtRect;
  /** Id of the lesson it belongs to. */
  lesson: string;
  /** Turned round, so it looks towards the path. */
  mirrored: boolean;
  /** Moves and has its full colours; the ones further on wait in grey. */
  awake: boolean;
};

/** Touching edges do not count, like Flutter's Rect.overlaps. */
function overlaps(a: ArtRect, b: ArtRect): boolean {
  return (
    a.left < b.left + b.width && b.left < a.left + a.width && a.top < b.top + b.height && b.top < a.top + a.height
  );
}

/**
 * `centres` are the middles of the nodes; `taken` is everything a drawing must
 * stay clear of. Which lessons get one does not depend on the open card, so
 * opening one moves nothing but height. `scale` enlarges the drawings and the
 * distances between them; the points and rects given are already scaled.
 */
export function placeArt({
  nodes,
  centres,
  taken,
  width,
  currentIndex,
  scale = 1,
}: {
  nodes: LearnNode[];
  centres: ArtPoint[];
  taken: ArtRect[];
  width: number;
  currentIndex: number;
  scale?: number;
}): PlacedArt[] {
  const size = Math.round(ART_SIZE * scale);
  const edge = Math.round(EDGE * scale);
  const inset = Math.round(6 * scale);
  const lessons = nodes.flatMap((node, i) => (node.kind === 'lesson' ? [i] : []));
  const choices = new Map(lessons.map((i) => [i, artForSubtitle(nodes[i].subtitle)]));

  // Every other lesson; one with its own scene goes before a general one.
  const chosen: [number, string][] = [];
  let k = 0;
  while (k < lessons.length) {
    let pick = k;
    if (
      choices.get(lessons[k])!.specific === 0 &&
      k + 1 < lessons.length &&
      choices.get(lessons[k + 1])!.specific > 0
    ) {
      pick = k + 1;
    }
    const recent = new Set(chosen.slice(-3).map((e) => e[1]));
    const { names } = choices.get(lessons[pick])!;
    chosen.push([lessons[pick], names.find((n) => !recent.has(n)) ?? names[0]]);
    k = pick + 2;
  }

  // The lesson being read now always has one.
  const reading = [...lessons].reverse().find((i) => i <= currentIndex) ?? lessons[0] ?? -1;
  if (reading >= 0 && !chosen.some((e) => e[0] === reading)) {
    const near = new Set(chosen.filter(([i]) => Math.abs(i - reading) < 8).map((e) => e[1]));
    const { names } = choices.get(reading)!;
    chosen.push([reading, names.find((n) => !near.has(n)) ?? names[0]]);
    chosen.sort((a, b) => a[0] - b[0]);
  }

  const placed: PlacedArt[] = [];
  let before = -1;
  for (const [index, name] of chosen) {
    const from = centres[index].y - 40 * scale;
    const to = index + 1 < centres.length ? centres[index + 1].y + 60 * scale : centres[index].y + 60 * scale;
    const apart = (index === reading || before === reading ? 210 : APART) * scale;
    const last = placed[placed.length - 1];
    let best: ArtRect | null = null;
    let bestCost = Infinity;
    for (let y = from; y <= to; y += 2) {
      if (last && y - (last.rect.top + last.rect.height / 2) < apart) continue;
      for (const left of [edge, width - size - edge]) {
        const rect = { left, top: y - size / 2, width: size, height: size };
        const inner = { left: left + inset, top: rect.top + inset, width: size - 2 * inset, height: size - 2 * inset };
        if (rect.top < 0 || taken.some((r) => overlaps(r, inner))) continue;
        // Prefer the height between the lesson and its practice round, and the
        // other side than last time.
        const sameSide = last !== undefined && last.rect.left === left;
        const cost = Math.abs(y - (from + to) / 2) + (sameSide ? 40 * scale : 0);
        if (cost < bestCost) {
          bestCost = cost;
          best = rect;
        }
      }
    }
    if (!best) continue;
    before = index;
    placed.push({
      name,
      rect: best,
      lesson: nodes[index].id,
      mirrored: best.left > edge !== LOOKS_LEFT.has(name),
      awake: currentIndex < 0 || index <= currentIndex + 3,
    });
  }
  return placed;
}

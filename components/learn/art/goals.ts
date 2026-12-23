// The objects on the cards beside the path, in the style of the drawings along it.
// They show at 16 to 56 px and without the ground patch, so: few, big shapes that fill the board.
import { type ArtPainter, type Canvas, Ink, Offset, Path, Rect, alpha, mod, now, wave } from './kit';

type Point = [x: number, y: number, radius: number];

/** A closed shape through `points`, each corner rounded by its own radius. */
function rounded(points: Point[]): Path {
  const p = new Path();
  const n = points.length;
  points.forEach(([x, y, r], i) => {
    const towards = ([ox, oy]: Point) => {
      const d = Math.hypot(ox - x, oy - y);
      const k = Math.min(r, d / 2) / d;
      return Offset(x + (ox - x) * k, y + (oy - y) * k);
    };
    const a = towards(points[(i + n - 1) % n]);
    const b = towards(points[(i + 1) % n]);
    if (i === 0) p.moveTo(a.dx, a.dy);
    else p.lineTo(a.dx, a.dy);
    p.quadraticBezierTo(x, y, b.dx, b.dy);
  });
  return p.close();
}

/** Path2D only exists in the browser, so shapes are built on first use. */
function lazyShape(points: Point[]): () => Path {
  let path: Path | undefined;
  return () => (path ??= rounded(points));
}

const BOLT = lazyShape([
  [66, 8, 26],
  [146, 8, 26],
  [130, 66, 12],
  [182, 66, 30],
  [94, 192, 14],
  [64, 192, 14],
  [82, 126, 12],
  [22, 126, 30],
]);

/** A rounded bar with its shade side from `shade` on. */
function twoTone(c: Canvas, x: number, y: number, w: number, h: number, r: number, light: string, dark: string, shade = 146): void {
  const bar = new Path().addRRect({ rect: Rect.fromLTWH(x, y, w, h), radii: [r, r, r, r] });
  c.drawPath(bar, { color: light });
  c.within(bar, () => c.box(shade, y, 160, h, 0, dark));
}

/** The XP bolt. */
export function paintBolt(c: Canvas, t: number): void {
  c.turned(100, 104, 0.12 + wave(t, 5) * 0.045, () => {
    const bolt = BOLT();
    c.drawPath(bolt, { color: Ink.strawDark });
    c.within(bolt, () => {
      c.moved(-13, -7, () => c.drawPath(bolt, { color: Ink.straw }));
      // The light on its left edge.
      c.stroke([Offset(79, 32), Offset(60, 86)], 15, Ink.strawLight);
    });
  });
  const glint = now(t, { every: 6, length: 1.1 });
  c.twinkle(172, 30, 26 * glint, Ink.straw);
}

/** The lower half of the chest, the same shut and open. */
function chestBox(c: Canvas): void {
  const box = new Path().addRRect({ rect: Rect.fromLTRB(18, 92, 182, 180), radii: [6, 6, 20, 20] });
  c.drawPath(box, { color: Ink.wood });
  c.within(box, () => {
    c.box(146, 84, 50, 100, 0, Ink.woodDark);
    c.box(18, 136, 128, 8, 0, Ink.woodDark);
    c.box(40, 84, 24, 100, 0, Ink.straw);
    c.box(136, 84, 24, 100, 0, Ink.strawDark);
  });
}

function chestLock(c: Canvas, y: number): void {
  c.box(78, y, 44, 48, 13, Ink.strawDark);
  c.box(78, y, 36, 48, 13, Ink.straw);
  c.oval(98, y + 20, 14, 14, Ink.woodDark);
  c.stroke([Offset(98, y + 22), Offset(98, y + 33)], 7, Ink.woodDark);
}

/** The day's goal, still to earn. */
export function paintChestClosed(c: Canvas, t: number): void {
  // Something wants out: a short shake, now and then.
  const stir = now(t, { every: 7, length: 1.2 });
  c.turned(100, 180, Math.sin(t * 17) * 0.045 * stir, () => {
    chestBox(c);
    c.moved(0, -5 * stir, () => {
      const lid = new Path().addRRect({ rect: Rect.fromLTRB(12, 28, 188, 100), radii: [46, 46, 8, 8] });
      c.drawPath(lid, { color: Ink.woodLight });
      c.within(lid, () => {
        c.box(146, 20, 50, 90, 0, Ink.wood);
        c.box(40, 20, 24, 90, 0, Ink.straw);
        c.box(136, 20, 24, 90, 0, Ink.strawDark);
        c.box(0, 86, 200, 14, 0, Ink.woodDark);
      });
    });
    chestLock(c, 78);
  });
}

/** The day's goal, reached. */
export function paintChestOpen(c: Canvas, t: number): void {
  const breath = wave(t, 3.6);
  // The lid, tipped back: we look into it.
  const lid = new Path().addRRect({ rect: Rect.fromLTRB(12, 14, 188, 97), radii: [40, 40, 0, 0] });
  c.drawPath(lid, { color: Ink.woodLight });
  c.within(lid, () => {
    c.box(146, 8, 50, 100, 0, Ink.wood);
    c.box(40, 8, 24, 100, 0, Ink.straw);
    c.box(136, 8, 24, 100, 0, Ink.strawDark);
  });
  const inside = new Path().addRRect({ rect: Rect.fromLTRB(28, 32, 172, 110), radii: [26, 26, 0, 0] });
  c.drawPath(inside, { color: Ink.woodDark });
  c.within(inside, () => {
    c.oval(100, 104, 150 + breath * 5, 116 + breath * 6, alpha(Ink.straw, 0.55));
    c.oval(100, 106, 112 + breath * 4, 84 + breath * 5, Ink.strawLight);
    c.oval(100, 108, 66, 50 + breath * 3, Ink.cream);
  });
  chestBox(c);
  twoTone(c, 12, 90, 176, 15, 6, Ink.woodLight, Ink.wood);
  chestLock(c, 100);
  c.twinkle(76, 58, 17 + wave(t, 2.8) * 4, Ink.white);
  c.twinkle(128, 48, 13 + wave(t, 3.4, 0.4) * 4, Ink.white);
}

/** One side of the open book; the other is its mirror image. */
function bookPage(p: Path): void {
  p.moveTo(100, 54)
    .quadraticBezierTo(66, 28, 26, 38)
    .quadraticBezierTo(20, 40, 20, 48)
    .lineTo(20, 142)
    .quadraticBezierTo(62, 132, 100, 158)
    .close();
}

/** What kind of study it is. */
export function paintBookOpen(c: Canvas, t: number): void {
  c.moved(0, wave(t, 4.6) * 1.5, () => {
    // Cover.
    c.box(6, 54, 98, 116, 14, Ink.teal);
    c.box(96, 54, 98, 116, 14, Ink.tealDark);
    c.box(82, 150, 36, 26, 10, Ink.tealDark);
    // Pages.
    c.shape(Ink.cream, bookPage);
    c.scaled(100, 100, -1, 1, () => c.shape(Ink.creamDark, bookPage));
    c.bend(Offset(40, 66), Offset(62, 64), Offset(80, 74), 9, Ink.sandDark);
    c.bend(Offset(40, 92), Offset(62, 90), Offset(80, 100), 9, Ink.sandDark);
    c.bend(Offset(40, 118), Offset(52, 116), Offset(64, 120), 9, Ink.sandDark);
    // A page that turns now and then.
    const x = mod(t + 3, 7) / 1.4;
    if (x < 1) {
      const turn = Math.cos((0.5 - Math.cos(x * Math.PI) / 2) * Math.PI);
      c.moved(0, -10 * (1 - turn * turn), () =>
        c.scaled(100, 100, -turn, 1, () => c.shape(Ink.cream, bookPage)),
      );
    }
    // Ribbon.
    c.shape(Ink.coral, (p) =>
      p.moveTo(134, 40).lineTo(156, 36).lineTo(156, 98).lineTo(145, 88).lineTo(134, 99).close(),
    );
  });
}

/** How far along the lessons are. */
export function paintTrail(c: Canvas, t: number): void {
  // Pole and flag, planted on the top.
  const s = wave(t, 2.6) * 4;
  c.stroke([Offset(108, 92), Offset(108, 18)], 11, Ink.woodDark);
  c.shape(Ink.coral, (p) =>
    p.moveTo(112, 14)
      .quadraticBezierTo(136, 6 + s, 156, 18)
      .quadraticBezierTo(170, 26 - s, 184, 18 - s)
      .lineTo(174, 42)
      .lineTo(184, 66 - s)
      .quadraticBezierTo(166, 74 - s, 150, 65)
      .quadraticBezierTo(132, 56 + s, 112, 64)
      .close(),
  );
  c.shape(Ink.coralDark, (p) =>
    p.moveTo(112, 14).quadraticBezierTo(122, 10, 128, 11).lineTo(128, 59).quadraticBezierTo(120, 60, 112, 64).close(),
  );
  // The hill.
  const hill = new Path()
    .moveTo(6, 170)
    .cubicTo(14, 112, 60, 80, 106, 80)
    .cubicTo(152, 80, 188, 116, 194, 170)
    .quadraticBezierTo(194, 184, 180, 184)
    .lineTo(20, 184)
    .quadraticBezierTo(6, 184, 6, 170)
    .close();
  c.drawPath(hill, { color: Ink.leaf });
  c.within(hill, () => {
    c.shape(Ink.leafDark, (p) =>
      p.moveTo(128, 70).cubicTo(176, 108, 150, 150, 130, 190).lineTo(204, 190).lineTo(204, 70).close(),
    );
    // The path, winding down towards us.
    c.shape(Ink.sand, (p) =>
      p.moveTo(100, 78)
        .cubicTo(120, 98, 62, 100, 62, 120)
        .cubicTo(62, 140, 104, 140, 92, 190)
        .lineTo(152, 190)
        .cubicTo(156, 138, 100, 136, 100, 120)
        .cubicTo(100, 108, 138, 100, 118, 78)
        .close(),
    );
  });
}

const GLASS = lazyShape([
  [38, 24, 6],
  [162, 24, 6],
  [162, 58, 34],
  [111, 100, 12],
  [162, 142, 34],
  [162, 176, 6],
  [38, 176, 6],
  [38, 142, 34],
  [89, 100, 12],
  [38, 58, 34],
]);

/** How long it takes: the sand runs, then the glass is turned over. */
export function paintHourglass(c: Canvas, t: number): void {
  const run = 11;
  const x = mod(t + 4, run + 1.2);
  const gone = Math.min(1, x / run);
  const turn = Math.max(0, x - run) / 1.2;
  const angle = (0.5 - Math.cos(turn * Math.PI) / 2) * Math.PI;
  c.turned(100, 100, angle, () => {
    const glass = GLASS();
    c.drawPath(glass, { color: Ink.blueLight });
    c.within(glass, () => {
      const top = 48 + 52 * gone;
      const bottom = 152 - 52 * (1 - gone);
      // Both ends of the run are level, so the turn joins up.
      const heap = Math.sin(gone * Math.PI) * 14;
      c.shape(Ink.straw, (p) =>
        p.moveTo(20, top - heap * 0.3).quadraticBezierTo(100, top + heap, 180, top - heap * 0.3).lineTo(180, 100).lineTo(20, 100).close(),
      );
      const floor = 100 + (152 - bottom);
      c.shape(Ink.straw, (p) =>
        p.moveTo(20, floor + heap * 0.6).quadraticBezierTo(100, floor - heap * 1.4, 180, floor + heap * 0.6).lineTo(180, 180).lineTo(20, 180).close(),
      );
      if (gone < 1) c.box(95, 96, 10, 70, 5, Ink.straw);
    });
    c.stroke([Offset(56, 44), Offset(56, 56)], 9, Ink.white);
    c.stroke([Offset(56, 134), Offset(56, 146)], 9, Ink.white);
    // Caps, the shaded end always on our right.
    const shade = angle > Math.PI / 2 ? -106 : 146;
    for (const y of [6, 168]) {
      twoTone(c, 20, y, 160, 26, 11, Ink.wood, Ink.woodDark, shade);
    }
  });
}

export const goalsArt: Record<string, ArtPainter> = {
  bolt: paintBolt,
  chestClosed: paintChestClosed,
  chestOpen: paintChestOpen,
  bookOpen: paintBookOpen,
  trail: paintTrail,
  hourglass: paintHourglass,
};

// The works in the library (lib/content/bronnen/catalog.ts), one drawing each.
// Same board, palette and calm motion as the drawings along the path.
import { type Canvas, Ink, Offset, Path, Rect, alpha, blink, fill, line, mod, now, wave, type ArtPainter } from './kit';

/** A Dart record. */
const T = <A extends unknown[]>(...items: A): A => items;

/** The black cloth of ministers and delegates, light enough to stand out on a dark page. */
const cloth = '#5B5669', clothDark = '#474253';

// ---------------------------------------------------------------- people
// Heads are drawn looking right; wrap them in mirror to look left.

export function mirror(c: Canvas, x: number, body: () => void): void {
  c.scaled(x, 0, -1, 1, body);
}

/** Neck, skull and ear around (x, y); about 38 x 42. */
export function skull(c: Canvas, x: number, y: number, skin: string, shade: string): void {
  c.box(x - 9, y + 8, 18, 24, 8, shade);
  c.box(x - 19, y - 21, 39, 42, 18, skin);
  c.oval(x - 13, y + 3, 9, 12, shade);
}

/** Eyes, brows and nose for a skull at the same spot. */
export function face(
  c: Canvas,
  x: number,
  y: number,
  open: number,
  shade: string,
  brow: string,
  { lookX = 0.5, lookY = 0, lift = 0, browWidth = 4 } = {},
): void {
  if (open < 0.15) {
    c.stroke([Offset(x - 3.5, y - 2), Offset(x + 5.5, y - 2)], 2.4, Ink.dark);
    c.stroke([Offset(x + 9.5, y - 2), Offset(x + 18.5, y - 2)], 2.4, Ink.dark);
  } else {
    for (const ex of [x + 1, x + 14]) {
      c.oval(ex, y - 2, 10, 11.5 * open, Ink.white);
      c.oval(ex + lookX * 2, y - 2 + lookY * 2, 5.5, 6.2 * open, Ink.dark);
    }
  }
  c.stroke([Offset(x - 4, y - 11 - lift), Offset(x + 4, y - 12 - lift)], browWidth, brow);
  c.stroke([Offset(x + 12, y - 12 - lift), Offset(x + 18, y - 11 - lift)], browWidth, brow);
  c.oval(x + 10, y + 5, 10, 11, shade);
}

/** Two closed eyes, at rest. */
function eyesShut(c: Canvas, x: number, y: number): void {
  c.bend(Offset(x - 2, y), Offset(x + 3, y + 5), Offset(x + 7, y), 2.8, Ink.dark);
  c.bend(Offset(x + 13, y), Offset(x + 16, y + 4), Offset(x + 19, y), 2.8, Ink.dark);
}

/** A full beard for a skull; `long` stretches it down. */
function beard(c: Canvas, x: number, y: number, color: string, long = 0): void {
  c.shape(color, (p) =>
    p.moveTo(x - 17, y - 2)
      .cubicTo(x - 20, y + 22, x - 6, y + 32 + long, x + 5, y + 32 + long)
      .cubicTo(x + 18, y + 32 + long, x + 23, y + 18, x + 20, y + 5)
      .quadraticBezierTo(x + 10, y + 11, x + 1, y + 8)
      .quadraticBezierTo(x - 8, y + 6, x - 10, y - 4)
      .close(),
  );
}

/** A mouth: a bend that hangs `deep` below its ends. */
export function smile(c: Canvas, x: number, y: number, color: string = Ink.dark, deep = 5): void {
  c.bend(Offset(x + 4, y + 13), Offset(x + 9, y + 13 + deep), Offset(x + 15, y + 12.5), 2.8, color);
}

/** A pleated ruff around the neck at (x, y). */
function ruff(c: Canvas, x: number, y: number, w: number): void {
  c.oval(x, y + 2, w, 17, Ink.stoneLight);
  c.oval(x, y - 1, w, 16, Ink.white);
  for (const d of [-0.34, -0.17, 0, 0.17, 0.34]) {
    c.stroke([Offset(x + d * w * 0.8, y), Offset(x + d * w, y + 4)], 2, Ink.stoneLight);
  }
}

/** A little flame standing on (x, y), `h` high, flickering. */
export function flame(c: Canvas, x: number, y: number, h: number, t: number, phase = 0): void {
  const lean = wave(t, 1.9, phase) * h * 0.07;
  const drop = (k: number, color: string) => {
    const top = y - h * k * (1 + wave(t, 1.3, phase + 0.2) * 0.05);
    const w = h * 0.36 * k;
    c.shape(color, (p) =>
      p.moveTo(x + lean, top)
        .cubicTo(x + w * 0.4, y - h * k * 0.68, x + w, y - h * k * 0.5, x + w, y - w * 0.9)
        .cubicTo(x + w, y + w * 0.1, x - w, y + w * 0.1, x - w, y - w * 0.9)
        .cubicTo(x - w, y - h * k * 0.5, x - w * 0.2, y - h * k * 0.6, x + lean, top)
        .close(),
    );
  };
  drop(1, Ink.coral);
  drop(0.66, Ink.straw);
}

/** `Color.lerp` for two #RRGGBB colours. */
function mix(a: string, b: string, f: number): string {
  const part = (i: number) => {
    const from = parseInt(a.slice(i, i + 2), 16);
    const to = parseInt(b.slice(i, i + 2), 16);
    return Math.round(from + (to - from) * f).toString(16).padStart(2, '0');
  };
  return `#${part(1)}${part(3)}${part(5)}`;
}

/** 0 before `from`, 1 after `to`, smooth in between. */
function ease(x: number, from: number, to: number): number {
  const k = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return k * k * (3 - 2 * k);
}

/** A door or window shape: straight sides under a round top. */
export function arch(left: number, right: number, top: number, bottom: number): Path {
  const r = (right - left) / 2;
  return new Path()
    .moveTo(left, bottom)
    .lineTo(left, top + r)
    .arcToPoint(Offset(right, top + r), { radius: r })
    .lineTo(right, bottom)
    .close();
}

// ---------------------------------------------------------------- drawings

/** The three creeds of the early church: three candles, one book. */
export function paintBronBelijdenissen(c: Canvas, t: number): void {
  // Table.
  c.stroke([Offset(36, 146), Offset(32, 163)], 9, Ink.woodDark);
  c.stroke([Offset(164, 146), Offset(168, 163)], 9, Ink.woodDark);
  c.shape(Ink.woodLight, (p) => p.moveTo(32, 122).lineTo(168, 122).lineTo(186, 142).lineTo(14, 142).close());
  c.box(13, 140, 174, 11, 4, Ink.wood);

  function candle(x: number, top: number, foot: number, phase: number): void {
    const glow = wave(t, 1.9, phase) * 2;
    c.oval(x, top - 15, 46 + glow, 50 + glow, alpha(Ink.strawLight, 0.38));
    c.box(x - 9, top, 18, foot - top, 4, Ink.cream);
    c.box(x + 2, top, 7, foot - top, 3.5, Ink.creamDark);
    // Wax that ran down.
    c.stroke([Offset(x - 5, top + 4), Offset(x - 5, top + 15)], 5, Ink.white);
    c.stroke([Offset(x, top - 1), Offset(x, top - 6)], 2.6, Ink.woodDark);
    flame(c, x, top - 3, 25, t, phase);
    c.oval(x, foot + 2, 36, 11, Ink.strawDark);
    c.oval(x, foot - 1, 36, 10, Ink.straw);
    c.box(x - 9, foot - 9, 18, 9, 3, Ink.strawDark);
  }
  candle(100, 48, 126, 0.35);
  candle(36, 72, 130, 0);
  candle(164, 72, 130, 0.7);

  // The book on its rest, the pages arching up from the fold.
  c.shape(Ink.woodDark, (p) => p.moveTo(72, 128).lineTo(128, 128).lineTo(136, 146).lineTo(64, 146).close());
  c.shape(Ink.tealDark, (p) =>
    p.moveTo(47, 88)
      .quadraticBezierTo(74, 78, 100, 90)
      .quadraticBezierTo(126, 78, 153, 88)
      .lineTo(157, 138)
      .quadraticBezierTo(128, 132, 100, 143)
      .quadraticBezierTo(72, 132, 43, 138)
      .close(),
  );
  const page = (p: Path) =>
    p.moveTo(100, 89)
      .cubicTo(90, 78, 68, 77, 52, 82)
      .lineTo(49, 131)
      .cubicTo(68, 126, 88, 128, 100, 138)
      .close();
  c.shape(Ink.cream, page);
  mirror(c, 100, () => c.shape(Ink.creamDark, page));
  const rule = (x0: number, x1: number, y: number) =>
    c.bend(Offset(x0, y), Offset((x0 + x1) / 2, y - 2.5), Offset(x1, y + 2), 3.4, Ink.sandDark);
  c.box(58, 89, 13, 13, 3, Ink.coral);
  rule(77, 91, 92);
  rule(77, 91, 100);
  rule(58, 90, 110);
  rule(58, 82, 119);
  mirror(c, 100, () => {
    for (const [y, x0] of [T(92, 58), T(101, 58), T(110, 58), T(119, 68)]) rule(x0, 90, y);
  });
  // The ribbon, over the edge of the table.
  const s = wave(t, 4.6) * 2;
  c.shape(Ink.coral, (p) =>
    p.moveTo(97, 134)
      .lineTo(105, 134)
      .quadraticBezierTo(106 + s * 0.4, 148, 107 + s, 160)
      .lineTo(102 + s, 155)
      .lineTo(97 + s, 160)
      .quadraticBezierTo(97 + s * 0.4, 148, 97, 134)
      .close(),
  );
}

/** Doornik, 1561: by night Guido de Bres throws the confession over the castle wall. */
export function paintBronNgb(c: Canvas, t: number): void {
  // Moon and stars.
  c.shape(Ink.straw, (p) =>
    p.moveTo(114, 8)
      .arcToPoint(Offset(131, 33), { radius: 17, largeArc: true, clockwise: false })
      .arcToPoint(Offset(114, 8), { radius: 18 })
      .close(),
  );
  c.twinkle(16, 44, 7 + wave(t, 3.4) * 2, Ink.straw);
  c.twinkle(82, 18, 6 + wave(t, 4.1, 0.4) * 2, Ink.straw);

  // One throw: he waits, swings, the packet flies, he takes the next one from behind his back.
  const x = mod(t, 8);
  const swing = ease(x, 2.4, 3) * 0.35 - ease(x, 3, 3.25) * 1.15 - ease(x, 4.3, 5.4) * 1.9 + ease(x, 6.2, 7.4) * 2.7;
  const flight = (x - 3.2) / 1.25;
  const packet = (px: number, py: number, angle: number) =>
    c.turned(px, py, angle, () => {
      c.box(px - 13, py - 9, 26, 19, 3.5, Ink.cream);
      c.box(px + 5, py - 9, 8, 19, 3.5, Ink.creamDark);
      c.stroke([Offset(px, py - 8), Offset(px, py + 9)], 2.6, Ink.coral);
      c.stroke([Offset(px - 12, py), Offset(px + 12, py)], 2.6, Ink.coral);
      c.oval(px, py, 8, 8, Ink.coralDark);
    });

  // The far arm, with the packet in its hand.
  c.turned(52, 98, -swing, () => {
    c.bend(Offset(52, 98), Offset(80, 106), Offset(93, 80), 16, Ink.purpleDark);
    if (flight < 0 || x > 5.8) packet(99, 64, -0.25);
    c.oval(95, 76, 14, 14, Ink.skinDark);
  });
  if (flight >= 0 && flight < 1) {
    packet(104 + flight * 56, 58 - Math.sin(flight * Math.PI) * 32 + flight * 34, flight * 3);
  }

  // Castle: a round tower and the wall with its gate.
  c.shape(Ink.coral, (p) => p.moveTo(141, 48).lineTo(168, 10).lineTo(195, 48).close());
  c.shape(Ink.coralDark, (p) => p.moveTo(168, 10).lineTo(195, 48).lineTo(174, 48).close());
  c.box(146, 46, 44, 120, 3, Ink.stoneLight);
  c.box(174, 46, 16, 120, 3, Ink.stone);
  c.box(142, 44, 52, 9, 3, Ink.stoneDark);
  c.drawPath(arch(160, 172, 62, 82), fill(Ink.strawLight));
  c.shape(Ink.stone, (p) => {
    p.addRect(Rect.fromLTWH(114, 92, 72, 74));
    for (const bx of [114, 132, 150, 168]) p.addRect(Rect.fromLTWH(bx, 82, 11, 12));
    p.addRect(Rect.fromLTWH(184, 82, 9, 84));
  });
  c.box(114, 92, 7, 74, 0, Ink.stoneLight);
  for (const [bx, by] of [T(127, 104), T(176, 106), T(125, 130), T(180, 132), T(128, 152)]) {
    c.stroke([Offset(bx, by), Offset(bx + 7, by)], 3, Ink.stoneDark);
  }
  c.drawPath(arch(136, 174, 110, 166), fill(Ink.stoneDark));
  const door = arch(141, 169, 115, 166);
  c.drawPath(door, fill(Ink.wood));
  c.within(door, () => {
    c.box(155, 110, 20, 60, 0, Ink.woodDark);
    c.box(141, 130, 28, 4, 0, Ink.dark);
    c.box(141, 150, 28, 4, 0, Ink.dark);
  });

  // The man: boots, a cloak that moves, a hat over his eyes.
  c.moved(-6, 0, () => {
  c.box(38, 156, 26, 10, 5, Ink.woodDark);
  c.box(62, 156, 26, 10, 5, Ink.woodDark);
  const s = wave(t, 3.6) * 3;
  c.scaled(56, 160, 1, 1 + wave(t, 3.8) * 0.012, () => {
    c.shape(Ink.purple, (p) =>
      p.moveTo(58, 82)
        .cubicTo(76, 82, 82, 98, 82, 118)
        .lineTo(86, 158)
        .lineTo(34, 158)
        .quadraticBezierTo(32, 110, 40, 92)
        .quadraticBezierTo(46, 82, 58, 82)
        .close(),
    );
    c.shape(Ink.purpleDark, (p) =>
      p.moveTo(58, 82)
        .cubicTo(34, 82, 26, 112, 16 + s, 146)
        .quadraticBezierTo(30 + s, 158, 50, 154)
        .cubicTo(58, 130, 54, 104, 66, 88)
        .close(),
    );
    c.bend(Offset(42, 104), Offset(34, 126), Offset(31 + s * 0.6, 146), 3.5, clothDark);
    c.bend(Offset(66, 100), Offset(68, 124), Offset(78, 124), 14, Ink.purpleDark);
    c.oval(80, 123, 13, 12, Ink.skin);
  });
  c.turned(58, 84, -0.06 + wave(t, 5.6) * 0.03, () => {
    const hx = 60, hy = 58;
    c.oval(hx - 13, hy + 2, 20, 30, Ink.hair);
    skull(c, hx, hy, Ink.skin, Ink.skinDark);
    c.oval(hx - 17, hy - 2, 10, 20, Ink.hair);
    beard(c, hx, hy, Ink.hair, -3);
    smile(c, hx, hy + 1, Ink.skinDark, 3);
    face(c, hx, hy, blink(t), Ink.skinDark, Ink.hair, { lookX: 0.9, lookY: -0.4 });
    c.box(hx - 16, hy - 37, 33, 26, 9, cloth);
    c.box(hx - 16, hy - 21, 33, 8, 0, Ink.strawDark);
    c.oval(hx + 1, hy - 14, 52, 11, clothDark);
  });
  });
}

/** Heidelberg: the red castle on its hill above the old bridge. */
export function paintBronHeidelberg(c: Canvas, t: number): void {
  // Hills.
  c.shape(Ink.leafDark, (p) =>
    p.moveTo(10, 146).cubicTo(16, 108, 40, 88, 92, 84).cubicTo(150, 82, 186, 104, 190, 146).close(),
  );

  c.moved(9, 0, () => {
  // Castle: a gabled house between two towers.
  const windows = (x: number, y: number, n: number, gap: number) => {
    for (let i = 0; i < n; i++) c.drawPath(arch(x + i * gap, x + i * gap + 7, y, y + 11), fill(Ink.strawLight));
  };
  c.box(72, 50, 74, 56, 2, Ink.coral);
  c.box(124, 50, 22, 56, 0, Ink.coralDark);
  for (const gx of [88, 118]) {
    c.shape(gx === 88 ? Ink.coral : Ink.coralDark, (p) =>
      p.moveTo(gx - 15, 52)
        .lineTo(gx - 15, 44)
        .lineTo(gx - 9, 44)
        .lineTo(gx - 9, 36)
        .lineTo(gx - 4, 36)
        .lineTo(gx, 27)
        .lineTo(gx + 4, 36)
        .lineTo(gx + 9, 36)
        .lineTo(gx + 9, 44)
        .lineTo(gx + 15, 44)
        .lineTo(gx + 15, 52)
        .close(),
    );
    c.oval(gx, 43, 7, 7, Ink.strawLight);
  }
  windows(85, 57, 4, 12);
  windows(85, 75, 4, 12);
  c.box(134, 40, 32, 68, 3, Ink.coral);
  c.box(152, 40, 14, 68, 3, Ink.coralDark);
  c.shape(Ink.blueDark, (p) =>
    p.moveTo(130, 43).cubicTo(130, 28, 142, 28, 146, 16).lineTo(154, 16).cubicTo(158, 28, 170, 28, 170, 43).close(),
  );
  c.stroke([Offset(150, 16), Offset(150, 7)], 3, Ink.straw);
  windows(141, 52, 1, 0);
  windows(141, 74, 1, 0);
  c.box(42, 58, 38, 52, 3, Ink.coral);
  c.box(64, 58, 16, 52, 3, Ink.coralDark);
  c.shape(Ink.blueDark, (p) => p.moveTo(37, 61).lineTo(61, 26).lineTo(85, 61).close());
  windows(51, 70, 1, 0);
  });

  // The near slope, with trees.
  c.shape(Ink.leaf, (p) =>
    p.moveTo(10, 150).cubicTo(14, 112, 56, 92, 104, 98).cubicTo(150, 102, 184, 116, 190, 150).close(),
  );
  for (const [x, y, r] of [T(118, 104, 20), T(134, 108, 24), T(174, 112, 22), T(158, 108, 18)]) {
    c.oval(x, y, r, r, Ink.leafDark);
  }

  // River behind and before the bridge.
  c.shape(Ink.blueDark, (p) => p.moveTo(6, 138).lineTo(194, 138).lineTo(194, 160).lineTo(6, 160).close());

  // The bridge, its arches cut out of the stone.
  const stone = new Path()
    .moveTo(4, 132)
    .quadraticBezierTo(100, 108, 196, 132)
    .lineTo(196, 158)
    .lineTo(4, 158)
    .close();
  c.drawPath(stone, fill(Ink.sand));
  for (const [x0, x1, top] of [T(24, 62, 132), T(76, 124, 128), T(138, 178, 132)]) {
    c.drawPath(arch(x0, x1, top, 166), fill(Ink.sandDark));
    c.drawPath(arch(x0 + 5, x1, top + 3, 166), fill(Ink.blueDark));
  }
  c.bend(Offset(4, 131), Offset(100, 107), Offset(196, 131), 6, Ink.sandDark);

  // The two white gate towers at the end of the bridge.
  for (const x of [16, 40]) {
    c.box(x - 8, 92, 16, 38, 3, Ink.cream);
    c.box(x + 2, 92, 6, 38, 3, Ink.creamDark);
    c.box(x - 2.5, 100, 5, 10, 2.5, Ink.woodDark);
    c.shape(cloth, (p) =>
      p.moveTo(x - 10.5, 94).cubicTo(x - 10.5, 81, x - 3, 81, x - 2, 71).lineTo(x + 2, 71).cubicTo(x + 3, 81, x + 10.5, 81, x + 10.5, 94).close(),
    );
  }
  c.drawPath(new Path().moveTo(24, 128).lineTo(24, 108).lineTo(32, 108).lineTo(32, 127).close(), fill(Ink.creamDark));

  // River, and a little boat on the Neckar.
  const s = wave(t, 5.6) * 4;
  const waves = (top: number, shift: number, foot: number) => (p: Path) => {
    p.moveTo(4, top);
    for (let i = 0; i < 6; i++) p.quadraticBezierTo(20 + i * 32 + shift, top - 6, 36 + i * 32, top);
    p.lineTo(196, foot - 12).cubicTo(196, foot, 160, foot + 2, 100, foot + 2).cubicTo(40, foot + 2, 4, foot, 4, foot - 12).close();
  };
  const river = new Path();
  waves(156, s, 176)(river);
  c.drawPath(river, fill(Ink.blue));
  const drift = wave(t, 14) * 16, bob = wave(t, 3.2);
  c.moved(drift, bob * 1.2, () =>
    c.turned(100, 158, bob * 0.03, () => {
      c.stroke([Offset(100, 154), Offset(100, 122)], 3.6, Ink.woodDark);
      c.shape(Ink.cream, (p) => p.moveTo(103, 122).quadraticBezierTo(124, 136, 122, 149).lineTo(103, 149).close());
      c.shape(Ink.coral, (p) => p.moveTo(97, 127).quadraticBezierTo(83, 139, 83, 149).lineTo(97, 149).close());
      c.shape(Ink.wood, (p) => p.moveTo(74, 153).lineTo(128, 153).quadraticBezierTo(124, 169, 113, 169).lineTo(89, 169).quadraticBezierTo(78, 169, 74, 153).close());
      c.stroke([Offset(77, 155), Offset(125, 155)], 4, Ink.woodLight);
    }),
  );
  c.within(river, () => c.shape(Ink.blue, waves(167, -s, 188)));
  for (const [x, y, w] of [T(28, 164, 18), T(82, 173, 24), T(150, 165, 18)]) {
    const d = wave(t, 5.6, x / 200) * 4;
    c.stroke([Offset(x + d, y), Offset(x + d + w, y)], 3.5, Ink.blueLight);
  }
}

/** The synod of Dordrecht: delegates around the long table, under the candles. */
export function paintBronDordt(c: Canvas, t: number): void {
  // The panelled wall of the hall.
  c.box(16, 16, 168, 132, 8, Ink.woodDark);
  for (const x of [26, 78, 130]) c.box(x, 34, 44, 112, 6, Ink.wood);
  c.box(10, 10, 180, 13, 5, Ink.woodLight);

  // Brass chandelier.
  c.stroke([Offset(100, 22), Offset(100, 32)], 4, Ink.strawDark);
  c.turned(100, 22, wave(t, 6.4) * 0.03, () => {
    c.oval(100, 42, 122, 34, alpha(Ink.strawLight, 0.25));
    c.drawPath(
      new Path()
        .moveTo(52, 42).quadraticBezierTo(60, 58, 100, 50).quadraticBezierTo(140, 58, 148, 42)
        .moveTo(76, 42).quadraticBezierTo(80, 54, 100, 50).quadraticBezierTo(120, 54, 124, 42),
      line(Ink.strawDark, 4),
    );
    c.oval(100, 46, 18, 18, Ink.straw);
    for (const [x, ph] of [T(52, 0), T(76, 0.3), T(124, 0.55), T(148, 0.8)]) {
      flame(c, x, 34, 14, t, ph);
      c.box(x - 3.5, 32, 7, 10, 2, Ink.cream);
      c.box(x - 6, 40, 12, 5, 2.5, Ink.straw);
    }
  });

  function delegate(x: number, y: number, look: number, skin: string, shade: string, hair: string, phase: number, speak: number): void {
    c.scaled(x, 150, 1, 1 + wave(t, 4.4, phase) * 0.012, () => {
      c.shape(cloth, (p) =>
        p.moveTo(x - 27, 150).cubicTo(x - 29, y + 34, x - 20, y + 22, x, y + 22).cubicTo(x + 20, y + 22, x + 29, y + 34, x + 27, 150).close(),
      );
      c.stroke([Offset(x, y + 32), Offset(x, 150)], 3, clothDark);
    });
    const head = () =>
      c.turned(x, y + 20, wave(t, 5.8, phase) * 0.035, () =>
        c.scaled(x, y + 20, 0.86, 0.86, () => {
          const hx = x - 2, hy = y;
          c.oval(hx - 13, hy + 2, 20, 30, hair);
          skull(c, hx, hy, skin, shade);
          ruff(c, hx + 1, hy + 25, 50);
          c.oval(hx - 17, hy - 2, 10, 20, hair);
          // A pointed beard.
          c.shape(hair, (p) =>
            p.moveTo(hx - 8, hy + 9)
              .quadraticBezierTo(hx + 9, hy + 5, hx + 20, hy + 8)
              .quadraticBezierTo(hx + 17, hy + 22, hx + 8, hy + 31)
              .quadraticBezierTo(hx - 5, hy + 24, hx - 8, hy + 9)
              .close(),
          );
          if (speak > 0.05) c.oval(hx + 10, hy + 15, 9, 3 + speak * 5, Ink.dark);
          else c.bend(Offset(hx + 5, hy + 15), Offset(hx + 10, hy + 18), Offset(hx + 15, hy + 14.5), 2.6, shade);
          face(c, hx, hy, blink(t, { offset: phase * 4 }), shade, hair, { lookX: 0.7 });
          // Skullcap.
          c.shape(clothDark, (p) =>
            p.moveTo(hx - 21, hy - 7).cubicTo(hx - 22, hy - 32, hx + 22, hy - 32, hx + 21, hy - 11).quadraticBezierTo(hx, hy - 17, hx - 21, hy - 7).close(),
          );
        }),
      );
    if (look < 0) mirror(c, x, head);
    else head();
  }
  const talk = now(t, { every: 7, length: 3 });
  delegate(42, 86, 1, Ink.skin, Ink.skinDark, Ink.hair, 0.2, 0);
  delegate(158, 86, -1, Ink.skin, Ink.skinDark, Ink.strawDark, 0.6, 0);
  delegate(100, 78, 1, Ink.skin, Ink.skinDark, Ink.hairGrey, 0, talk * (0.6 + 0.4 * Math.sin(t * 7)));

  // The table with its green cloth.
  c.shape(Ink.teal, (p) => p.moveTo(22, 122).lineTo(178, 122).lineTo(192, 138).lineTo(8, 138).close());
  c.shape(Ink.tealDark, (p) =>
    p.moveTo(8, 137).lineTo(192, 137).lineTo(192, 163).quadraticBezierTo(192, 167, 188, 167).lineTo(12, 167).quadraticBezierTo(8, 167, 8, 163).close(),
  );
  for (const x of [32, 66, 134, 168]) c.stroke([Offset(x, 144), Offset(x, 156)], 4, Ink.teal);
  c.box(8, 161, 184, 6, 3, Ink.straw);

  // An open Bible, inkwells.
  c.shape(Ink.woodDark, (p) => p.moveTo(70, 118).lineTo(130, 118).lineTo(138, 137).lineTo(62, 137).close());
  for (const m of [false, true]) {
    const page = () =>
      c.shape(m ? Ink.creamDark : Ink.cream, (p) =>
        p.moveTo(100, 119).cubicTo(92, 111, 80, 111, 74, 114).lineTo(67, 131).cubicTo(78, 128, 92, 128, 100, 134).close(),
      );
    if (m) mirror(c, 100, page);
    else page();
  }
  for (const [x, y] of [T(80, 118), T(78, 124), T(107, 119), T(108, 125)]) {
    c.stroke([Offset(x, y), Offset(x + 13, y + 0.5)], 2.4, Ink.sandDark);
  }
  c.turned(172, 130, 0.3 + wave(t, 4.8) * 0.05, () => {
    c.shape(Ink.coral, (p) => p.moveTo(171, 122).cubicTo(163, 114, 164, 102, 173, 93).cubicTo(180, 103, 180, 114, 174, 122).close());
    c.stroke([Offset(172, 128), Offset(172.5, 104)], 2.4, Ink.cream);
  });
  c.box(163, 123, 17, 12, 4, Ink.dark);
  c.box(30, 126, 22, 6, 3, Ink.cream);
  c.oval(52, 129, 8, 8, Ink.creamDark);
}

/** The Compendium: one small book that asks, and the pen to answer. */
export function paintBronKortBegrip(c: Canvas, t: number): void {
  // Inkwell and quill.
  c.turned(158, 146, 0.12 + wave(t, 4.4) * 0.05 + now(t, { every: 7, length: 1.6 }) * Math.sin(t * 9) * 0.04, () => {
    c.shape(Ink.coral, (p) =>
      p.moveTo(157, 122)
        .cubicTo(138, 100, 138, 66, 164, 32)
        .cubicTo(182, 62, 178, 100, 160, 122)
        .close(),
    );
    c.shape(Ink.coralDark, (p) => p.moveTo(164, 32).cubicTo(182, 62, 178, 100, 160, 122).quadraticBezierTo(166, 76, 164, 32).close());
    c.stroke([Offset(158, 146), Offset(159, 108), Offset(163, 56)], 3.6, Ink.cream);
    for (const [x0, y0, x1, y1] of [T(149, 84, 155, 89), T(173, 74, 167, 79)]) {
      c.stroke([Offset(x0, y0), Offset(x1, y1)], 3, Ink.coralDark);
    }
  });
  c.shape(Ink.blueDark, (p) =>
    p.moveTo(148, 136).lineTo(168, 136).cubicTo(170, 144, 184, 146, 184, 158).quadraticBezierTo(184, 167, 175, 167).lineTo(141, 167).quadraticBezierTo(132, 167, 132, 158).cubicTo(132, 146, 146, 144, 148, 136).close(),
  );
  c.box(144, 129, 28, 9, 4, Ink.woodLight);
  c.bend(Offset(140, 160), Offset(139, 153), Offset(146, 149), 4, Ink.blueLight);

  // The book, standing a little open.
  const hop = now(t, { every: 6, length: 0.9, offset: 2 });
  c.moved(0, -hop * 6, () =>
    c.turned(74, 166, -0.07 + hop * 0.05, () => {
      c.box(24, 40, 100, 127, 10, Ink.purpleDark);
      // Pages along the right and the foot.
      c.box(34, 48, 86, 114, 4, Ink.cream);
      c.box(110, 48, 10, 114, 3, Ink.creamDark);
      c.stroke([Offset(115, 58), Offset(115, 148)], 2, Ink.sandDark);
      c.stroke([Offset(40, 160), Offset(108, 160)], 2, Ink.sandDark);
      // Front cover and spine.
      c.box(24, 36, 88, 120, 10, Ink.purple);
      c.box(24, 36, 17, 120, 8, Ink.purpleDark);
      for (const y of [56, 96, 136]) c.stroke([Offset(28, y), Offset(37, y)], 4, Ink.straw);
      // Clasps.
      for (const y of [64, 120]) {
        c.box(98, y, 26, 9, 4, Ink.strawDark);
        c.oval(103, y + 4.5, 13, 13, Ink.straw);
      }
      // The question.
      c.moved(0, wave(t, 3.4) * 1.5, () => {
        c.drawPath(
          new Path().moveTo(56, 78).cubicTo(56, 54, 90, 54, 90, 77).cubicTo(90, 92, 72, 90, 72, 107),
          line(Ink.strawLight, 11),
        );
        c.oval(72, 126, 14, 14, Ink.strawLight);
      });
    }),
  );
}

/** A child on a bench at (x, y), looking up to the left; `robe` and hair set who it is. */
function pupil(
  c: Canvas,
  t: number,
  x: number,
  y: number,
  robe: string,
  shade: string,
  phase: number,
  hair: (hx: number, hy: number) => void,
  arm: () => void,
): void {
  c.stroke([Offset(x + 7, 146), Offset(x + 7, 158)], 9, Ink.skinDark);
  c.stroke([Offset(x + 19, 146), Offset(x + 19, 158)], 9, Ink.skin);
  c.box(x + 2, 157, 15, 9, 4.5, Ink.woodDark);
  c.box(x + 14, 157, 15, 9, 4.5, Ink.woodDark);
  c.scaled(x, 146, 1, 1 + wave(t, 3.6, phase) * 0.014, () => {
    c.shape(robe, (p) =>
      p.moveTo(x - 20, 146).cubicTo(x - 21, y + 34, x - 14, y + 21, x, y + 21).cubicTo(x + 13, y + 21, x + 17, y + 32, x + 18, 128).quadraticBezierTo(x + 28, 130, x + 27, 149).lineTo(x - 15, 149).quadraticBezierTo(x - 20, 149, x - 20, 146).close(),
    );
    c.turned(x, y + 20, -0.12 + wave(t, 5.4, phase) * 0.03, () =>
      c.scaled(x, y + 20, 0.86, 0.86, () => {
        skull(c, x, y, Ink.skin, Ink.skinDark);
        hair(x, y);
        face(c, x, y, blink(t, { offset: phase * 5 }), Ink.skinDark, Ink.hair, { lookX: 0.6, lookY: -0.6, lift: 1, browWidth: 3 });
        smile(c, x, y);
      }),
    );
    c.stroke([Offset(x - 2, 144), Offset(x + 18, 144)], 3, shade);
    arm();
  });
}

/** Catechism class with Hellenbroek: the minister asks, a hand goes up. */
export function paintBronHellenbroek(c: Canvas, t: number): void {
  // Bench.
  c.box(104, 146, 9, 20, 3, Ink.woodDark);
  c.box(178, 146, 9, 20, 3, Ink.woodDark);
  c.box(96, 142, 98, 10, 5, Ink.wood);

  mirror(c, 145, () => {
    // The boy with his hand up, then the girl beside him.
    const up = Math.min(1, now(t, { every: 7, length: 4.4, offset: 3.5 }) * 1.6);
    const ey = 142 - up * 34, hy = 138 - up * 70;
    c.stroke([Offset(110, 122), Offset(103 - up * 3, ey), Offset(112 - up * 10, hy)], 11, Ink.leafDark);
    if (up > 0.3) c.stroke([Offset(103, hy - 4), Offset(104, hy - 4 - up * 10)], 5, Ink.skinDark);
    c.oval(112 - up * 10, hy - 3, 13, 13, Ink.skinDark);
    pupil(c, t, 118, 92, Ink.leaf, Ink.leafDark, 0.1, (x, y) => {
      c.shape(Ink.hair, (p) =>
        p.moveTo(x - 18, y + 8).cubicTo(x - 30, y - 16, x - 14, y - 32, x + 2, y - 29).cubicTo(x + 16, y - 28, x + 24, y - 18, x + 20, y - 10).quadraticBezierTo(x + 4, y - 11, x - 7, y - 14).quadraticBezierTo(x - 9, y - 4, x - 10, y - 1).close(),
      );
    }, () => {
      c.bend(Offset(112, 122), Offset(112, 140), Offset(130, 138), 11, Ink.leafDark);
      c.oval(133, 138, 11, 11, Ink.skin);
    });
    pupil(c, t, 160, 98, Ink.coral, Ink.coralDark, 0.55, (x, y) => {
      // Blue cap over straw hair.
      c.shape(Ink.straw, (p) =>
        p.moveTo(x - 18, y + 10).quadraticBezierTo(x - 20, y - 20, x + 2, y - 22).quadraticBezierTo(x + 18, y - 22, x + 21, y - 7).quadraticBezierTo(x + 5, y - 14, x - 5, y - 8).quadraticBezierTo(x - 9, y, x - 9, y + 6).close(),
      );
      c.shape(Ink.blue, (p) =>
        p.moveTo(x + 22, y - 13).cubicTo(x + 16, y - 35, x - 27, y - 36, x - 29, y - 4).cubicTo(x - 29, y + 12, x - 23, y + 19, x - 13, y + 18).cubicTo(x - 15, y - 4, x - 4, y - 18, x + 22, y - 13).close(),
      );
      c.drawPath(new Path().moveTo(x - 13, y + 17).cubicTo(x - 15, y - 4, x - 4, y - 18, x + 21, y - 14), line(Ink.blueLight, 4.5));
    }, () => {
      c.bend(Offset(154, 126), Offset(154, 145), Offset(174, 142), 11, Ink.coralDark);
      c.oval(177, 141, 12, 12, Ink.skin);
    });
  });

  // The minister, in gown and bands.
  c.box(34, 158, 24, 9, 4.5, Ink.dark);
  c.box(56, 158, 24, 9, 4.5, Ink.dark);
  c.scaled(52, 162, 1, 1 + wave(t, 4.4) * 0.01, () => {
    c.shape(cloth, (p) =>
      p.moveTo(52, 72).cubicTo(74, 72, 80, 90, 80, 110).lineTo(88, 156).quadraticBezierTo(54, 168, 18, 156).lineTo(26, 104).cubicTo(26, 84, 34, 72, 52, 72).close(),
    );
    c.stroke([Offset(62, 96), Offset(66, 154)], 4, clothDark);
    c.stroke([Offset(36, 124), Offset(33, 150)], 4, clothDark);
  });
  // Far hand, making the point.
  const point = now(t, { every: 7, length: 2.4 }) * 0.2;
  c.turned(70, 90, point, () => {
    c.bend(Offset(70, 92), Offset(88, 104), Offset(96, 82), 15, clothDark);
    c.stroke([Offset(97, 74), Offset(99, 61)], 5.5, Ink.skin);
    c.oval(97, 75, 14, 14, Ink.skin);
  });
  // Head under a long wig.
  c.turned(54, 74, wave(t, 5.6) * 0.03, () => {
    const x = 54, y = 44;
    for (const [dx, dy, r] of [T(-20, 6, 22), T(-21, 20, 22), T(-18, 33, 22)]) c.oval(x + dx, y + dy, r, r, Ink.hairGreyDark);
    skull(c, x, y, Ink.skin, Ink.skinDark);
    // The bands.
    c.shape(Ink.white, (p) => p.moveTo(x - 5, y + 27).lineTo(x + 15, y + 27).lineTo(x + 17, y + 48).lineTo(x + 7, y + 48).lineTo(x + 5, y + 36).lineTo(x + 3, y + 48).lineTo(x - 7, y + 48).close());
    c.oval(x + 5, y + 27, 26, 9, Ink.white);
    for (const [dx, dy, r] of [T(-15, -13, 21), T(-1, -21, 24), T(13, -17, 17), T(-19, 1, 18), T(-17, 14, 17), T(-14, 27, 17)]) {
      c.oval(x + dx, y + dy, r, r, Ink.hairGrey);
    }
    c.bend(Offset(x - 16, y - 12), Offset(x - 2, y - 24), Offset(x + 12, y - 19), 3, Ink.hairGreyDark);
    face(c, x, y, blink(t), Ink.skinDark, Ink.hairGreyDark, { lookX: 0.8, lookY: 0.5 });
    smile(c, x, y);
  });
  // The little question book in his near hand.
  c.bend(Offset(38, 88), Offset(34, 122), Offset(60, 120), 17, clothDark);
  c.turned(74, 116, -0.12 + wave(t, 4.4, 0.2) * 0.03, () => {
    c.box(62, 101, 27, 32, 4, Ink.coralDark);
    c.box(65, 101, 24, 28, 3, Ink.cream);
    c.box(62, 98, 24, 32, 4, Ink.coral);
    c.box(67, 106, 13, 4, 2, Ink.strawLight);
  });
  c.oval(65, 121, 14, 14, Ink.skin);
}

/** Ledeboer's questions for children: a girl with her slate. */
export function paintBronLedeboer(c: Canvas, t: number): void {
  // Low stool and crossed boots.
  c.stroke([Offset(66, 146), Offset(60, 163)], 8, Ink.woodDark);
  c.stroke([Offset(134, 146), Offset(140, 163)], 8, Ink.woodDark);
  c.box(52, 138, 96, 10, 5, Ink.wood);
  c.stroke([Offset(86, 146), Offset(85, 158)], 11, Ink.skin);
  c.stroke([Offset(116, 146), Offset(117, 158)], 11, Ink.skinDark);
  c.box(70, 156, 26, 11, 5.5, Ink.coralDark);
  c.box(106, 156, 26, 11, 5.5, Ink.coralDark);

  const breath = 1 + wave(t, 3.8) * 0.012;
  c.scaled(100, 146, 1, breath, () => {
    // Dress and white pinafore.
    c.shape(Ink.blue, (p) =>
      p.moveTo(100, 84).cubicTo(124, 84, 132, 96, 134, 114).lineTo(152, 144).quadraticBezierTo(152, 152, 144, 152).lineTo(56, 152).quadraticBezierTo(48, 152, 48, 144).lineTo(66, 114).cubicTo(68, 96, 76, 84, 100, 84).close(),
    );
    c.shape(Ink.blueDark, (p) => p.moveTo(56, 152).lineTo(144, 152).quadraticBezierTo(152, 152, 152, 144).lineTo(150, 141).lineTo(50, 141).lineTo(48, 144).quadraticBezierTo(48, 152, 56, 152).close());

    // Head, bent over the slate, with two plaits.
    c.turned(100, 88, 0.05 + wave(t, 5.2) * 0.03, () =>
      c.scaled(100, 88, 1.16, 1.16, () => {
        const x = 98, y = 56, s = wave(t, 3.6) * 0.05;
        const plait = (px: number, sway: number) =>
          c.turned(px, y + 10, sway, () => {
            for (const [dy, w] of [T(5, 14), T(14, 14), T(23, 13), T(32, 11)]) c.oval(px, y + dy, w, 12, Ink.strawDark);
            c.box(px - 5.5, y + 35, 11, 5, 2.5, Ink.coral);
            c.oval(px, y + 43, 8, 9, Ink.strawDark);
          });
        c.oval(x - 4, y - 3, 46, 46, Ink.strawDark);
        plait(x + 24, -0.12 - s);
        skull(c, x, y, Ink.skin, Ink.skinDark);
        c.box(x - 13, y + 23, 27, 9, 4.5, Ink.white);
        c.shape(Ink.straw, (p) =>
          p.moveTo(x - 20, y + 8).cubicTo(x - 32, y - 18, x - 14, y - 30, x + 3, y - 28).cubicTo(x + 18, y - 28, x + 27, y - 14, x + 21, y + 1).quadraticBezierTo(x + 19, y - 12, x + 5, y - 17).quadraticBezierTo(x - 7, y - 14, x - 10, y - 1).close(),
        );
        c.bend(Offset(x + 5, y - 17), Offset(x + 2, y - 23), Offset(x - 1, y - 27), 2.6, Ink.strawDark);
        plait(x - 21, 0.14 + s);
        face(c, x, y, blink(t), Ink.skinDark, Ink.strawDark, { lookX: 0.2, lookY: 0.8, browWidth: 3 });
        smile(c, x, y);
      }),
    );
  });

  // The slate on her lap; the answer is written, wiped and written again.
  const x = mod(t + 5.2, 11);
  const written = Math.min(3, x / 2.6) * (1 - ease(x, 9.6, 10.4));
  const row = Math.min(2, Math.floor(written)), along = written >= 3 ? 1 : written - row;
  const ends = [118, 112, 104];
  c.turned(94, 128, -0.05, () => {
    c.box(54, 98, 80, 56, 6, Ink.woodDark);
    c.box(54, 95, 80, 56, 6, Ink.woodLight);
    c.box(61, 102, 66, 42, 3, clothDark);
    for (let i = 0; i < 3; i++) {
      const k = Math.max(0, Math.min(1, written - i));
      if (k > 0.02) c.stroke([Offset(70, 111 + i * 11), Offset(70 + (ends[i] - 70) * k, 111 + i * 11)], 4, Ink.white);
    }
    // The sponge on its string.
    const s = wave(t, 2.8) * 4;
    c.bend(Offset(58, 144), Offset(46, 142), Offset(44 + s * 0.6, 152), 2.4, Ink.creamDark);
    c.oval(44 + s * 0.8, 156, 14, 11, Ink.straw);
  });
  c.oval(62, 122, 14, 16, Ink.skin);
  c.bend(Offset(74, 100), Offset(50, 112), Offset(56, 121), 15, Ink.blueDark);
  c.oval(60, 124, 13, 13, Ink.skin);

  // Writing hand with the chalk.
  const hx = 70 + (ends[row] - 70) * along, hy = 107 + row * 11;
  const px = 100 + (hx - 100) * 0.55 + 22, py = hy + 13;
  c.stroke([Offset(px - 13, py - 10), Offset(px - 3, py - 2)], 5, Ink.white);
  c.bend(Offset(127, 100), Offset(150, 118), Offset(px + 10, py + 3), 15, Ink.blueDark);
  c.oval(px, py, 14, 13, Ink.skin);
}

/** The forms for baptism and supper: the font, and the table with bread and cup. */
export function paintBronFormulieren(c: Canvas, t: number): void {
  // Table with a white cloth.
  c.stroke([Offset(112, 140), Offset(110, 163)], 8, Ink.woodDark);
  c.stroke([Offset(180, 140), Offset(182, 163)], 8, Ink.woodDark);
  c.shape(Ink.cream, (p) => p.moveTo(110, 104).lineTo(180, 104).lineTo(192, 118).lineTo(98, 118).close());
  c.shape(Ink.creamDark, (p) =>
    p.moveTo(98, 117).lineTo(192, 117).lineTo(192, 146).quadraticBezierTo(180, 139, 169, 146).quadraticBezierTo(157, 153, 145, 146).quadraticBezierTo(133, 139, 121, 146).quadraticBezierTo(109, 153, 98, 146).close(),
  );
  for (const x of [121, 145, 169]) c.stroke([Offset(x, 123), Offset(x, 138)], 3, Ink.sandDark);

  // Silver cup.
  c.shape(Ink.stoneLight, (p) =>
    p.moveTo(134, 56).lineTo(172, 56).cubicTo(172, 76, 166, 86, 153, 86).cubicTo(140, 86, 134, 76, 134, 56).close(),
  );
  c.shape(Ink.stone, (p) => p.moveTo(158, 56).lineTo(172, 56).cubicTo(172, 76, 166, 86, 153, 86).cubicTo(160, 80, 160, 68, 158, 56).close());
  c.oval(153, 56, 38, 10, Ink.stoneDark);
  c.oval(153, 57, 31, 6.5, Ink.coralDark);
  c.box(149, 84, 8, 18, 3, Ink.stone);
  c.oval(153, 92, 13, 8, Ink.stoneLight);
  c.shape(Ink.stoneDark, (p) => p.moveTo(137, 109).quadraticBezierTo(140, 100, 153, 99).quadraticBezierTo(166, 100, 169, 109).quadraticBezierTo(153, 114, 137, 109).close());
  c.stroke([Offset(141, 64), Offset(143, 73)], 4, Ink.white);
  // Bread on a plate.
  c.oval(118, 110, 36, 9, Ink.stone);
  c.oval(118, 103, 30, 17, Ink.strawDark);
  c.oval(117, 101, 29, 15, Ink.straw);
  c.stroke([Offset(111, 97), Offset(109, 103)], 2.6, Ink.strawDark);
  c.stroke([Offset(119, 96), Offset(118, 103)], 2.6, Ink.strawDark);

  // The font: basin, stem and foot of stone.
  c.box(18, 153, 78, 14, 4, Ink.stoneDark);
  c.box(27, 142, 60, 13, 4, Ink.stone);
  c.shape(Ink.stone, (p) => p.moveTo(43, 100).lineTo(71, 100).lineTo(75, 144).lineTo(39, 144).close());
  c.shape(Ink.stoneDark, (p) => p.moveTo(61, 100).lineTo(71, 100).lineTo(75, 144).lineTo(61, 144).close());
  c.box(36, 105, 42, 9, 4.5, Ink.stoneLight);
  const basin = new Path().moveTo(4, 62).lineTo(110, 62).cubicTo(108, 90, 88, 105, 71, 106).lineTo(43, 106).cubicTo(26, 105, 6, 90, 4, 62).close();
  c.drawPath(basin, fill(Ink.stoneLight));
  c.within(basin, () => {
    c.shape(Ink.stone, (p) => p.moveTo(80, 60).cubicTo(82, 84, 76, 98, 62, 108).lineTo(114, 108).lineTo(114, 60).close());
    for (const x of [22, 45]) c.drawPath(arch(x - 7, x + 7, 77, 95), fill(Ink.stone));
    c.drawPath(arch(62, 74, 78, 94), fill(Ink.stone));
    c.drawPath(arch(86, 96, 76, 90), fill(Ink.stoneDark));
  });
  c.oval(57, 61, 112, 29, Ink.stoneDark);
  c.oval(57, 58, 112, 29, Ink.stoneLight);
  const water = new Path().addOval(Rect.fromCenter({ center: Offset(57, 59), width: 96, height: 21 }));
  c.drawPath(water, fill(Ink.blue));
  // Rings that widen over the water.
  c.within(water, () => {
    c.oval(57, 53, 96, 14, Ink.blueDark);
    c.oval(57, 61, 96, 20, Ink.blue);
    for (const d of [0.25, 0.75]) {
      const k = mod(t / 5 + d, 1);
      const ring = new Path().addOval(Rect.fromCenter({ center: Offset(55, 60), width: 100 * k, height: 21 * k }));
      c.drawPath(ring, line(alpha(Ink.white, 0.9 * (1 - k)), 3));
    }
  });
  c.twinkle(28, 34, 10 + wave(t, 3.4) * 4, Ink.blueLight);
  c.twinkle(84, 30, 8 + wave(t, 4.2, 0.5) * 4, Ink.blueLight);
  c.twinkle(174, 42, 12 * (1 - now(t, { every: 5.2, length: 3 })), Ink.straw);
}

/** Prayers for morning, evening and mealtime: grace at the table, by a window where the day goes by. */
export function paintBronGebeden(c: Canvas, t: number): void {
  // The day outside: sun up, sun down, moon up, moon down.
  const day = mod(t / 26 + 0.2, 1);
  const night = ease(day, 0.42, 0.54) - ease(day, 0.92, 1);
  c.box(92, 12, 92, 112, 8, Ink.woodDark);
  const pane = new Path().addRect(Rect.fromLTWH(100, 20, 76, 104));
  c.drawPath(pane, fill(mix(Ink.blueLight, Ink.purpleDark, night)));
  c.within(pane, () => {
    const arcOf = (k: number) => Offset(88 + k * 100, 84 - Math.sin(k * Math.PI) * 48);
    if (day < 0.54) {
      const s = arcOf(day / 0.54);
      c.oval(s.dx, s.dy, 44, 44, alpha(Ink.strawLight, 0.6));
      c.oval(s.dx, s.dy, 29, 29, Ink.straw);
    } else {
      const m = arcOf((day - 0.5) / 0.5);
      c.shape(Ink.strawLight, (p) =>
        p.moveTo(m.dx + 3, m.dy - 13).arcToPoint(Offset(m.dx + 12, m.dy + 6), { radius: 13, largeArc: true, clockwise: false }).arcToPoint(Offset(m.dx + 3, m.dy - 13), { radius: 13 }).close(),
      );
    }
    c.twinkle(114, 34, night * (5 + wave(t, 3)), Ink.strawLight);
    c.twinkle(162, 48, night * (4 + wave(t, 3.6, 0.4)), Ink.strawLight);
    const hill = mix(Ink.leaf, Ink.leafDark, night);
    c.shape(hill, (p) => p.moveTo(96, 96).cubicTo(116, 82, 146, 86, 180, 100).lineTo(180, 126).lineTo(96, 126).close());
  });
  c.box(134, 16, 7, 108, 2, Ink.wood);
  c.box(97, 60, 82, 7, 2, Ink.wood);
  c.box(92, 12, 92, 9, 4, Ink.wood);

  // Stool and feet.
  c.stroke([Offset(28, 142), Offset(24, 163)], 7, Ink.woodDark);
  c.stroke([Offset(62, 142), Offset(66, 163)], 7, Ink.woodDark);
  c.box(18, 136, 58, 9, 4, Ink.wood);
  c.box(84, 157, 27, 10, 5, Ink.woodDark);

  const breath = wave(t, 4.8);
  c.scaled(54, 140, 1, 1 + breath * 0.012, () => {
    c.shape(Ink.coral, (p) =>
      p.moveTo(22, 134).cubicTo(18, 104, 30, 82, 54, 82).cubicTo(76, 82, 82, 98, 83, 114).lineTo(98, 118).quadraticBezierTo(108, 121, 108, 132).lineTo(108, 159).lineTo(83, 159).lineTo(80, 143).lineTo(30, 143).quadraticBezierTo(23, 143, 22, 134).close(),
    );
    c.bend(Offset(37, 98), Offset(30, 116), Offset(34, 135), 4, Ink.coralDark);
  });
  // Head bowed, eyes closed.
  c.turned(56, 84, 0.2 + breath * 0.015, () => {
    const x = 58, y = 56;
    c.oval(x - 13, y, 22, 32, Ink.hair);
    skull(c, x, y, Ink.skin, Ink.skinDark);
    c.box(x - 13, y + 24, 25, 10, 5, Ink.white);
    c.shape(Ink.hair, (p) =>
      p.moveTo(x - 18, y + 12).cubicTo(x - 32, y - 14, x - 16, y - 33, x + 3, y - 29).cubicTo(x + 18, y - 28, x + 25, y - 18, x + 20, y - 9).quadraticBezierTo(x + 6, y - 14, x - 6, y - 13).quadraticBezierTo(x - 8, y - 3, x - 9, y + 2).close(),
    );
    c.oval(x - 13, y + 4, 9, 12, Ink.skinDark);
    eyesShut(c, x, y);
    c.stroke([Offset(x - 3, y - 8), Offset(x + 5, y - 9)], 3.6, Ink.hair);
    c.stroke([Offset(x + 13, y - 9), Offset(x + 18, y - 8)], 3.6, Ink.hair);
    c.oval(x + 11, y + 6, 10, 10, Ink.skinDark);
    smile(c, x, y + 1, Ink.dark, 4);
  });

  // Table: bread, a steaming bowl.
  c.stroke([Offset(112, 138), Offset(110, 163)], 8, Ink.woodDark);
  c.stroke([Offset(178, 138), Offset(182, 163)], 8, Ink.woodDark);
  c.shape(Ink.woodLight, (p) => p.moveTo(98, 114).lineTo(180, 114).lineTo(192, 131).lineTo(88, 131).close());
  c.box(86, 129, 107, 10, 4, Ink.wood);
  for (const [x, ph] of [T(130, 0), T(141, 0.4)]) {
    const s = wave(t, 2.8, ph) * 3;
    c.drawPath(new Path().moveTo(x, 98).cubicTo(x - 5 + s, 90, x + 5 + s, 85, x + s, 76), line(alpha(Ink.white, 0.75), 4));
  }
  c.shape(Ink.teal, (p) => p.moveTo(115, 104).lineTo(157, 104).cubicTo(156, 118, 148, 123, 136, 123).cubicTo(124, 123, 116, 118, 115, 104).close());
  c.shape(Ink.tealDark, (p) => p.moveTo(145, 104).lineTo(157, 104).cubicTo(156, 118, 148, 123, 136, 123).cubicTo(144, 119, 146, 112, 145, 104).close());
  c.oval(136, 104, 42, 11, Ink.tealLight);
  c.oval(136, 105, 34, 7, Ink.strawDark);
  c.oval(172, 118, 26, 16, Ink.strawDark);
  c.oval(171, 116, 25, 14, Ink.straw);
  c.stroke([Offset(166, 112), Offset(164, 118)], 2.6, Ink.strawDark);
  c.stroke([Offset(174, 112), Offset(173, 118)], 2.6, Ink.strawDark);

  // Folded hands above the edge of the table.
  c.stroke([Offset(98, 112), Offset(104, 96)], 10, Ink.skinDark);
  c.stroke([Offset(94, 113), Offset(99, 96)], 10, Ink.skin);
  c.drawPath(new Path().moveTo(56, 100).quadraticBezierTo(60, 128, 72, 126).quadraticBezierTo(82, 124, 91, 115), line(Ink.coralDark, 18));
}

/** The church order: a village church in good order, its bell ringing. */
export function paintBronKerkorde(c: Canvas, t: number): void {
  // Trees behind.
  c.stroke([Offset(178, 164), Offset(178, 136)], 7, Ink.woodDark);
  c.turned(178, 150, wave(t, 5.2) * 0.03, () => {
    c.oval(178, 118, 34, 46, Ink.leafDark);
    c.oval(173, 115, 22, 34, Ink.leaf);
  });

  // Nave: roof, wall, windows.
  c.box(76, 104, 94, 62, 2, Ink.cream);
  c.box(76, 104, 94, 9, 0, Ink.creamDark);
  c.shape(Ink.coral, (p) => p.moveTo(76, 62).lineTo(150, 62).lineTo(178, 107).lineTo(76, 107).close());
  c.shape(Ink.coralDark, (p) => p.moveTo(76, 99).lineTo(173, 99).lineTo(178, 107).lineTo(76, 107).close());
  for (const [x, y] of [T(98, 76), T(122, 76), T(146, 80), T(110, 89), T(134, 89)]) {
    c.stroke([Offset(x, y), Offset(x + 9, y)], 3.4, Ink.coralDark);
  }
  for (const x of [98, 125, 152]) {
    c.drawPath(arch(x - 9, x + 9, 119, 153), fill(Ink.sandDark));
    c.drawPath(arch(x - 6, x + 6, 122, 150), fill(Ink.blueLight));
    c.stroke([Offset(x, 126), Offset(x, 149)], 2.4, Ink.white);
    c.stroke([Offset(x - 5, 137), Offset(x + 5, 137)], 2.4, Ink.white);
  }

  // Tower with its open belfry.
  c.box(28, 66, 52, 100, 2, Ink.sand);
  c.box(62, 66, 18, 100, 2, Ink.sandDark);
  c.drawPath(arch(37, 71, 70, 108), fill(clothDark));
  // The bell, rung in bouts.
  const ring = 0.12 + now(t, { every: 9, length: 6, offset: 3 }) * 0.88;
  const swing = wave(t, 1.6) * 0.3 * ring;
  c.turned(54, 76, swing, () => {
    c.turned(54, 80, -swing * 0.4, () => c.oval(54, 99, 9, 9, Ink.stone));
    c.shape(Ink.straw, (p) => p.moveTo(54, 77).cubicTo(65, 78, 61, 91, 66, 98).lineTo(42, 98).cubicTo(47, 91, 43, 78, 54, 77).close());
    c.shape(Ink.strawDark, (p) => p.moveTo(56, 77).cubicTo(65, 78, 61, 91, 66, 98).lineTo(58, 98).cubicTo(60, 90, 58, 82, 56, 77).close());
  });
  c.stroke([Offset(38, 76), Offset(70, 76)], 5, Ink.wood);
  c.box(24, 106, 60, 8, 3, Ink.sandDark);
  // Spire and weathercock.
  c.shape(Ink.blueDark, (p) => p.moveTo(22, 69).quadraticBezierTo(46, 56, 52, 18).lineTo(56, 18).quadraticBezierTo(62, 56, 86, 69).close());
  c.shape(Ink.blue, (p) => p.moveTo(22, 69).quadraticBezierTo(46, 56, 52, 18).lineTo(54, 18).quadraticBezierTo(54, 52, 50, 69).close());
  c.stroke([Offset(54, 20), Offset(54, 11)], 3, Ink.woodDark);
  const vane = 0.78 + wave(t, 7) * 0.22;
  c.scaled(54, 8, vane, 1, () =>
    c.shape(Ink.straw, (p) =>
      p.moveTo(43, 2).quadraticBezierTo(48, 9, 55, 6).quadraticBezierTo(57, 0, 62, 1).lineTo(67, 5).lineTo(62, 7).quadraticBezierTo(60, 15, 52, 14).quadraticBezierTo(42, 13, 43, 2).close(),
    ),
  );

  // Door and the path to it.
  c.shape(Ink.sand, (p) => p.moveTo(43, 164).lineTo(65, 164).quadraticBezierTo(70, 172, 84, 178).lineTo(38, 178).quadraticBezierTo(44, 172, 43, 164).close());
  c.drawPath(arch(38, 70, 124, 166), fill(Ink.creamDark));
  const door = arch(42, 66, 128, 166);
  c.drawPath(door, fill(Ink.wood));
  c.within(door, () => c.box(54, 120, 14, 50, 0, Ink.woodDark));
  c.oval(50, 150, 4.5, 4.5, Ink.straw);
  // Hedges.
  for (const [x, w] of [T(98, 22), T(118, 26), T(141, 24), T(160, 20), T(18, 20)]) c.oval(x, 163, w, 15, Ink.leaf);
  c.box(12, 163, 24, 6, 3, Ink.leaf);
  c.box(88, 163, 82, 6, 3, Ink.leaf);
}

/** Comfort for the sick: someone sits by the bed and reads. */
export function paintBronZiekentroost(c: Canvas, t: number): void {
  // The visitor behind the bed, reading aloud.
  const breath = 1 + wave(t, 4.2, 0.3) * 0.012;
  mirror(c, 128, () => {
    c.scaled(128, 130, 1, breath, () => {
      c.shape(Ink.teal, (p) => p.moveTo(96, 134).cubicTo(92, 98, 104, 76, 126, 76).cubicTo(150, 76, 160, 98, 158, 134).close());
      c.bend(Offset(106, 98), Offset(101, 112), Offset(103, 128), 4, Ink.tealDark);
    });
    c.turned(126, 78, 0.1 + wave(t, 5.6) * 0.03, () => {
      const x = 126, y = 48;
      skull(c, x, y, Ink.skinDeep, Ink.skinDeepDark);
      // Kerchief over dark hair.
      c.shape(Ink.hair, (p) => p.moveTo(x - 16, y).quadraticBezierTo(x - 6, y - 26, x + 20, y - 11).quadraticBezierTo(x + 2, y - 13, x - 8, y + 4).close());
      c.shape(Ink.straw, (p) =>
        p.moveTo(x + 19, y - 14).cubicTo(x + 10, y - 33, x - 25, y - 33, x - 27, y - 2).cubicTo(x - 28, y + 16, x - 26, y + 32, x - 17, y + 38).quadraticBezierTo(x + 6, y + 42, x + 15, y + 29).quadraticBezierTo(x - 7, y + 26, x - 10, y + 6).quadraticBezierTo(x - 7, y - 14, x + 19, y - 14).close(),
      );
      c.bend(Offset(x + 13, y + 30), Offset(x - 6, y + 32), Offset(x - 17, y + 16), 3.5, Ink.strawDark);
      face(c, x, y, blink(t), Ink.skinDeepDark, Ink.hair, { lookX: 0.6, lookY: 0.7, browWidth: 3.4 });
      smile(c, x, y);
    });
  });

  // Bed: headboard on the left, footboard on the right.
  c.box(8, 72, 13, 94, 5, Ink.woodDark);
  c.oval(14.5, 71, 16, 16, Ink.wood);
  c.box(14, 134, 170, 18, 3, Ink.woodDark);

  c.box(18, 126, 160, 24, 6, Ink.stoneLight);

  // Pillow, and the patient sitting up a little.
  c.turned(38, 104, -0.32, () => {
    c.box(16, 74, 34, 62, 13, Ink.creamDark);
    c.box(16, 72, 28, 60, 13, Ink.cream);
  });
  c.shape(Ink.blueLight, (p) => p.moveTo(44, 106).cubicTo(66, 102, 84, 116, 90, 136).lineTo(24, 136).quadraticBezierTo(26, 110, 44, 106).close());
  c.turned(54, 108, -0.1 + wave(t, 5) * 0.015, () => {
    const x = 54, y = 84;
    c.oval(x - 13, y + 2, 20, 30, Ink.hairGreyDark);
    skull(c, x, y, Ink.skin, Ink.skinDark);
    // Nightcap.
    beard(c, x, y, Ink.hairGrey, -4);
    smile(c, x, y + 1, Ink.skinDark, 4);
    face(c, x, y, Math.min(blink(t, { offset: 2 }), 0.8), Ink.skinDark, Ink.hairGrey, { lookX: 0.8, lookY: -0.4, lift: 1 });
    const s = wave(t, 4.4) * 1.5;
    c.shape(Ink.blueDark, (p) => p.moveTo(x - 19, y - 14).cubicTo(x - 24, y - 26, x - 40, y - 16, x - 38, y + s).lineTo(x - 30, y + 1 + s).quadraticBezierTo(x - 28, y - 8, x - 17, y - 6).close());
    c.shape(Ink.blue, (p) => p.moveTo(x - 20, y - 6).cubicTo(x - 26, y - 36, x + 18, y - 38, x + 21, y - 12).quadraticBezierTo(x, y - 18, x - 20, y - 6).close());
    c.oval(x - 34, y + 3 + s, 12, 12, Ink.coral);
  });

  // The quilt, rising and falling; the hands on it.
  c.scaled(110, 152, 1, 1 + wave(t, 4.4) * 0.03, () => {
    c.shape(Ink.coral, (p) =>
      p.moveTo(56, 152).cubicTo(56, 128, 70, 118, 96, 118).cubicTo(124, 118, 132, 112, 146, 112).cubicTo(166, 112, 180, 122, 180, 152).close(),
    );
    c.shape(Ink.cream, (p) => p.moveTo(52, 152).cubicTo(52, 126, 66, 115, 88, 116).lineTo(92, 126).cubicTo(76, 126, 68, 136, 68, 152).close());
    c.bend(Offset(100, 130), Offset(120, 132), Offset(140, 124), 4, Ink.coralDark);
    c.bend(Offset(120, 142), Offset(146, 142), Offset(164, 134), 4, Ink.coralDark);
  });
  c.bend(Offset(52, 116), Offset(62, 130), Offset(84, 121), 13, mix(Ink.blueLight, Ink.blue, 0.4));
  c.oval(88, 119, 14, 11, Ink.skin);

  // Her book, and her hand on his.
  c.bend(Offset(110, 100), Offset(104, 118), Offset(98, 117), 12, Ink.tealDark);
  c.oval(95, 115, 14, 11, Ink.skinDeep);
  c.turned(142, 104, 0.06 + wave(t, 4.2) * 0.02, () => {
    c.shape(Ink.purpleDark, (p) => p.moveTo(118, 88).lineTo(142, 94).lineTo(166, 88).lineTo(168, 114).lineTo(142, 121).lineTo(116, 114).close());
    c.shape(Ink.purple, (p) => p.moveTo(118, 88).lineTo(142, 94).lineTo(142, 121).lineTo(116, 114).close());
    c.shape(Ink.cream, (p) => p.moveTo(121, 84).quadraticBezierTo(134, 83, 142, 91).quadraticBezierTo(150, 83, 163, 84).lineTo(164, 88).lineTo(142, 95).lineTo(120, 88).close());
  });
  c.bend(Offset(154, 94), Offset(172, 112), Offset(160, 112), 13, Ink.tealDark);
  c.oval(158, 109, 13, 12, Ink.skinDeep);

  // Footboard and feet of the bed, in front.
  c.box(12, 148, 172, 11, 4, Ink.wood);
  c.box(176, 106, 13, 60, 5, Ink.wood);
  c.oval(182.5, 105, 16, 16, Ink.woodLight);
  c.box(8, 150, 13, 16, 4, Ink.woodDark);
}

export const libraryArt: Record<string, ArtPainter> = {
  bronBelijdenissen: paintBronBelijdenissen,
  bronNgb: paintBronNgb,
  bronHeidelberg: paintBronHeidelberg,
  bronDordt: paintBronDordt,
  bronKortBegrip: paintBronKortBegrip,
  bronHellenbroek: paintBronHellenbroek,
  bronLedeboer: paintBronLedeboer,
  bronFormulieren: paintBronFormulieren,
  bronGebeden: paintBronGebeden,
  bronKerkorde: paintBronKerkorde,
  bronZiekentroost: paintBronZiekentroost,
};

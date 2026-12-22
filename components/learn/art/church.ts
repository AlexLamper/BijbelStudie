// Generated from the app's path_art/art_church.dart; numbers must stay identical to it.
import { type Canvas, Ink, Offset, Path, Radius, Rect, RRect, alpha, blink, line, now, wave, type ArtPainter } from './kit';

/** A Dart record. */
const T = <A extends unknown[]>(...items: A): A => items;

export const churchArt: Record<string, ArtPainter> = {
  'letter': paintLetter,
  'prayer': paintPrayer,
  'runner': paintRunner,
  'house': paintHouse,
  'wisdom': paintWisdom,
  'flames': paintFlames,
  'ship': paintShip,
  'armour': paintArmour,
  'vine': paintVine,
  'city': paintCity,
};

// ---------------------------------------------------------------- people
// Heads are drawn looking right; wrap them in [_mirror] to look left.

/// Draws [body] flipped around the vertical line at [x].
function _mirror(c: Canvas, x: number, body: () => void): void { c.scaled(x, 0, -1, 1, body); }

/// Many ovals (x, y, w, h) of one colour in a single draw.
function _ovals(c: Canvas, color: string, all: [number, number, number, number][]): void { c.shape(color, (p) => {
  for (const [x, y, w, h] of all) {
    p.addOval(Rect.fromCenter({center: Offset(x, y), width: w, height: h }));
  }
}); }

/// Many short lines (x0, y0, x1, y1) of one colour in a single draw.
function _dashes(c: Canvas, width: number, color: string, all: [number, number, number, number][]): void {
  const p = new Path();
  for (const [x0, y0, x1, y1] of all) {
    p
      .moveTo(x0, y0)
      .lineTo(x1, y1);
  }
  c.drawPath(p, line(color, width));
}

/// A pair of the kit's eyes at [x0] and [x1], in two draws.
function _eyes(c: Canvas, x0: number, x1: number, y: number, open: number, lookX: number, lookY: number): void {
  if (open < .15) {
    _dashes(c, 2.4, Ink.dark, [
      T(x0 - 4.5, y, x0 + 4.5, y),
      T(x1 - 4.5, y, x1 + 4.5, y),
    ]);
    return;
  }
  const dx = lookX * 2, py = y + lookY * 2;
  _ovals(c, Ink.white, [T(x0, y, 10, 11.5 * open), T(x1, y, 10, 11.5 * open)]);
  _ovals(c, Ink.dark, [
    T(x0 + dx, py, 5.5, 6.2 * open),
    T(x1 + dx, py, 5.5, 6.2 * open),
  ]);
}

/// Neck, skull and ear around ([x], [y]); about 38 x 42.
function _skull(c: Canvas, x: number, y: number, skin: string, shade: string): void {
  c.box(x - 9, y + 8, 18, 24, 8, shade);
  c.box(x - 19, y - 21, 39, 42, 18, skin);
  c.oval(x - 13, y + 3, 9, 12, shade);
}

/// Eyes, brows and nose for a [_skull] at the same spot.
function _face(c: Canvas, x: number, y: number, open: number, shade: string, brow: string, { lookX = .5, lookY = 0, lift = 0, browWidth = 4 }: { lookX?: number; lookY?: number; lift?: number; browWidth?: number } = {}): void {
  _eyes(c, x + 1, x + 14, y - 2, open, lookX, lookY);
  _dashes(c, browWidth, brow, [
    T(x - 4, y - 11 - lift, x + 4, y - 12 - lift),
    T(x + 12, y - 12 - lift, x + 18, y - 11 - lift),
  ]);
  c.oval(x + 10, y + 5, 10, 11, shade);
}

/// A full beard for a [_skull]; [long] stretches it down.
function _beard(c: Canvas, x: number, y: number, color: string, { long = 0 }: { long?: number } = {}): void { c.shape(
      color,
      (p) => p
        .moveTo(x - 17, y - 2)
        .cubicTo(x - 20, y + 22, x - 6, y + 32 + long, x + 5, y + 32 + long)
        .cubicTo(x + 18, y + 32 + long, x + 23, y + 18, x + 20, y + 5)
        .quadraticBezierTo(x + 10, y + 11, x + 1, y + 8)
        .quadraticBezierTo(x - 8, y + 6, x - 10, y - 4)
        .close(),
    ); }

/// A little flame standing on ([x], [y]), [h] high, flickering.
function _flame(c: Canvas, x: number, y: number, h: number, t: number, phase: number = 0): void {
  const lean = wave(t, 1.9, phase) * h * .07;
  function drop(k: number, color: string): void {
    const top = y - h * k * (1 + wave(t, 1.3, phase + .2) * .05);
    const w = h * .36 * k;
    c.shape(
      color,
      (p) => p
        .moveTo(x + lean, top)
        .cubicTo(
          x + w * .4,
          y - h * k * .68,
          x + w,
          y - h * k * .5,
          x + w,
          y - w * .9,
        )
        .cubicTo(x + w, y + w * .1, x - w, y + w * .1, x - w, y - w * .9)
        .cubicTo(
          x - w,
          y - h * k * .5,
          x - w * .2,
          y - h * k * .6,
          x + lean,
          top,
        )
        .close(),
    );
  }

  drop(1, Ink.coral);
  drop(.66, Ink.straw);
}

// ---------------------------------------------------------------- drawings

/// Paul at his desk, writing by the light of an oil lamp.
export function paintLetter(c: Canvas, t: number): void {
  const write = wave(t, 1.6) * 3 + wave(t, 6.4) * 4;
  // Stool and feet.
  c.stroke([Offset(38, 142), Offset(34, 163)], 7, Ink.woodDark);
  c.stroke([Offset(74, 142), Offset(78, 163)], 7, Ink.woodDark);
  c.box(28, 136, 58, 9, 4, Ink.wood);
  c.box(98, 157, 26, 9, 4.5, Ink.skinDark);
  c.box(97, 162, 28, 4, 2, Ink.woodDark);

  // Robe: seated, knees under the desk.
  c.scaled(64, 138, 1, 1 + wave(t, 3.8) * .012, () => {
    c.shape(
      Ink.blue,
      (p) => p
        .moveTo(32, 134)
        .cubicTo(28, 104, 40, 82, 64, 82)
        .cubicTo(88, 82, 96, 100, 96, 116)
        .lineTo(112, 118)
        .quadraticBezierTo(122, 120, 122, 132)
        .lineTo(123, 159)
        .lineTo(94, 159)
        .lineTo(92, 142)
        .lineTo(40, 142)
        .quadraticBezierTo(33, 142, 32, 134)
        .close(),
    );
    // Mantle over the far shoulder and down the back.
    c.shape(
      Ink.coral,
      (p) => p
        .moveTo(32, 134)
        .cubicTo(28, 104, 40, 82, 62, 82)
        .cubicTo(58, 100, 54, 120, 56, 142)
        .lineTo(40, 142)
        .quadraticBezierTo(33, 142, 32, 134)
        .close(),
    );
    c.bend(
      Offset(48, 96),
      Offset(41, 114),
      Offset(44, 134),
      3.5,
      Ink.coralDark,
    );
  });

  // Head: bald on top, dark hair at the back.
  c.turned(66, 82, .1 + wave(t, 6.4) * .03, () => {
    const x = 68.0, y = 56.0;
    c.oval(x - 13, y + 1, 20, 28, Ink.hair);
    _skull(c, x, y, Ink.skin, Ink.skinDark);
    c.oval(x - 17, y - 5, 10, 18, Ink.hair);
    _beard(c, x, y, Ink.hair, { long: 5 });
    c.stroke(
      [Offset(x + 6, y + 16), Offset(x + 13, y + 15)],
      3,
      Ink.skinDark,
    );
    _face(c, x, y, blink(t), Ink.skinDark, Ink.hair, { lookY: .7, browWidth: 5 });
  });

  // Desk, with the letter hanging over its edge.
  c.stroke([Offset(104, 134), Offset(100, 163)], 8, Ink.woodDark);
  c.stroke([Offset(178, 134), Offset(182, 163)], 8, Ink.woodDark);
  c.shape(
    Ink.woodLight,
    (p) => p
      .moveTo(104, 106)
      .lineTo(178, 106)
      .lineTo(188, 128)
      .lineTo(94, 128)
      .close(),
  );
  c.box(93, 127, 96, 9, 3, Ink.wood);
  c.shape(
    Ink.cream,
    (p) => p
      .moveTo(113, 109)
      .lineTo(151, 109)
      .lineTo(155, 127)
      .lineTo(155, 146)
      .lineTo(108, 146)
      .lineTo(108, 127)
      .close(),
  );
  c.box(105, 142, 53, 8, 4, Ink.creamDark);
  for (const [x, y, w] of [T(114.0, 131.0, 34.0), T(114.0, 137.0, 24.0)]) {
    c.stroke([Offset(x, y), Offset(x + w, y)], 2.4, Ink.stoneDark);
  }
  c.stroke([Offset(116, 124), Offset(126, 124)], 2.4, Ink.stoneDark);

  // Lamp.
  c.oval(
    172,
    86,
    40 + wave(t, 1.9) * 2,
    42,
    alpha(Ink.strawLight, .35),
  );
  _flame(c, 177, 102, 20, t);
  c.shape(
    Ink.coralDark,
    (p) => p
      .moveTo(157, 106)
      .quadraticBezierTo(168, 98, 181, 102)
      .quadraticBezierTo(180, 116, 168, 116)
      .quadraticBezierTo(158, 116, 157, 106)
      .close(),
  );

  // Writing arm and reed pen.
  c.moved(write, 0, () => {
    c.stroke([Offset(129, 120), Offset(141, 78)], 4, Ink.strawDark);
    c.stroke([Offset(129, 120), Offset(130, 116)], 4, Ink.dark);
  });
  const hand = Offset(128 + write, 108);
  c.bend(
    Offset(68, 98),
    Offset(84, 124),
    Offset(hand.dx - 10, hand.dy + 3),
    19,
    Ink.blueDark,
  );
  c.oval(hand.dx, hand.dy, 16, 14, Ink.skin);
}

/// A woman on her knees, hands folded.
export function paintPrayer(c: Canvas, t: number): void {
  const breath = wave(t, 4.8);
  // Mat.
  c.box(22, 160, 134, 9, 4.5, Ink.purpleDark);
  for (const x of [40.0, 138.0]) {
    c.box(x, 160, 7, 9, 0, Ink.strawLight);
  }
  c.oval(38, 155, 24, 13, Ink.skinDark);

  // Robe: upright from the knees, sitting back on the heels.
  c.scaled(90, 162, 1, 1 + breath * .012, () => {
    c.shape(
      Ink.teal,
      (p) => p
        .moveTo(88, 78)
        .cubicTo(62, 84, 62, 116, 48, 134)
        .cubicTo(38, 146, 36, 162, 50, 162)
        .lineTo(132, 162)
        .cubicTo(148, 162, 148, 144, 138, 136)
        .cubicTo(126, 126, 126, 112, 124, 100)
        .cubicTo(122, 84, 108, 76, 88, 78)
        .close(),
    );
    c.bend(
      Offset(62, 144),
      Offset(90, 140),
      Offset(118, 150),
      4,
      Ink.tealDark,
    );
    c.bend(
      Offset(52, 154),
      Offset(66, 150),
      Offset(82, 153),
      4,
      Ink.tealDark,
    );

    // Head, bowed a little, eyes closed.
    c.turned(98, 80, .14 + breath * .015, () => {
      const x = 100.0, y = 52.0;
      // Tail of the scarf, moving a little in the air.
      const s = wave(t, 5.6) * 4;
      c.shape(
        Ink.coralDark,
        (p) => p
          .moveTo(82, 44)
          .cubicTo(68, 66, 66 + s * .5, 88, 54 + s, 112)
          .quadraticBezierTo(66 + s, 122, 80 + s * .6, 114)
          .cubicTo(88, 96, 94, 88, 98, 72)
          .close(),
      );
      _skull(c, x, y, Ink.skinDeep, Ink.skinDeepDark);
      c.shape(
        Ink.hair,
        (p) => p
          .moveTo(x - 14, y - 4)
          .quadraticBezierTo(x - 4, y - 24, x + 17, y - 13)
          .quadraticBezierTo(x + 2, y - 14, x - 6, y + 4)
          .close(),
      );
      c.shape(
        Ink.coral,
        (p) => p
          .moveTo(x + 18, y - 14)
          .cubicTo(x + 10, y - 32, x - 24, y - 32, x - 26, y - 2)
          .cubicTo(x - 27, y + 18, x - 24, y + 34, x - 16, y + 40)
          .quadraticBezierTo(x + 8, y + 42, x + 14, y + 26)
          .quadraticBezierTo(x - 6, y + 24, x - 8, y + 4)
          .quadraticBezierTo(x - 5, y - 14, x + 18, y - 14)
          .close(),
      );
      c.bend(
        Offset(x + 14, y + 27),
        Offset(x - 4, y + 30),
        Offset(x - 14, y + 16),
        3.5,
        Ink.coralDark,
      );
      // Closed eyes with lashes, a small smile.
      c.bend(
        Offset(x - 2, y),
        Offset(x + 3, y + 5),
        Offset(x + 7, y),
        2.8,
        Ink.dark,
      );
      c.bend(
        Offset(x + 13, y),
        Offset(x + 16, y + 4),
        Offset(x + 19, y),
        2.8,
        Ink.dark,
      );
      c.oval(x + 12, y + 6, 9, 9, Ink.skinDeepDark);
      c.bend(
        Offset(x + 7, y + 14),
        Offset(x + 10, y + 17),
        Offset(x + 14, y + 14),
        2.4,
        Ink.dark,
      );
    });

    // Folded hands and the near arm.
    c.stroke([Offset(134, 104), Offset(141, 87)], 11, Ink.skinDeepDark);
    c.stroke([Offset(130, 105), Offset(136, 87)], 11, Ink.skinDeep);
    c.drawPath(
      new Path()
        .moveTo(94, 98)
        .quadraticBezierTo(96, 126, 104, 126)
        .quadraticBezierTo(112, 126, 127, 109),
      line(Ink.tealDark, 20),
    );
  });

  // A small lamp keeps watch.
  c.oval(
    172,
    128,
    34 + wave(t, 1.9) * 2,
    38,
    alpha(Ink.strawLight, .35),
  );
  _flame(c, 172, 143, 22, t);
  c.box(159, 142, 26, 9, 4.5, Ink.wood);
  c.box(168, 148, 8, 14, 2, Ink.woodDark);
  c.box(161, 160, 22, 7, 3.5, Ink.wood);
}

/// Running the race, with the wreath waiting at the finish.
export function paintRunner(c: Canvas, t: number): void {
  const a = (t / 2.4 + .25) * 2 * Math.PI;
  const bob = Math.cos(a * 2) * 2.5;

  // Finish post with the wreath.
  c.box(161, 22, 9, 145, 4, Ink.woodDark);
  c.oval(165.5, 21, 15, 15, Ink.straw);
  c.turned(165, 40, wave(t, 4.2) * .06, () => {
    c.shape(
      Ink.coral,
      (p) => p
        .moveTo(161, 82)
        .lineTo(170, 82)
        .lineTo(178, 108)
        .lineTo(169, 104)
        .lineTo(165, 88)
        .lineTo(160, 104)
        .lineTo(151, 107)
        .close(),
    );
    for (let i = 0; i < 7; i++) {
      const r = .35 + i * .44;
      for (const side of [1.0, -1.0]) {
        c.turned(165, 62, side * (Math.PI - r), () => {
          c.turned(
            165,
            42,
            side * -.55,
            () => c.oval(165, 41, 17, 9, i % 2 === 0 ? Ink.leaf : Ink.leafDark),
          );
        });
      }
    }
  });

  // Air behind the runner.
  for (const [x, y, w, ph] of [
    T(14.0, 74.0, 20.0, 0.0),
    T(8.0, 100.0, 26.0, .35),
    T(16.0, 126.0, 16.0, .7),
  ]) {
    const d = wave(t, 1.5, ph) * 4;
    c.stroke([Offset(x + d + 4, y), Offset(x + d + w, y)], 4, Ink.stone);
  }

  c.moved(0, bob, () => {
    const hip = Offset(76, 119), shoulder = Offset(88, 84);
    function swing(from: Offset, angle: number, length: number): Offset { return Offset(from.dx + Math.sin(angle) * length, from.dy + Math.cos(angle) * length); }

    function leg(phase: number, skin: string, strap: string): void {
      const thigh = .18 + .78 * Math.sin(phase);
      const shin = thigh - (.85 + .65 * Math.cos(phase));
      const knee = swing(hip, thigh, 24), ankle = swing(knee, shin, 23);
      c.stroke([hip, knee, ankle], 12, skin);
      c.turned(ankle.dx, ankle.dy, -shin, () => {
        c.box(ankle.dx - 6, ankle.dy - 1, 21, 9, 4.5, skin);
        c.box(ankle.dx - 7, ankle.dy + 5, 23, 4, 2, strap);
      });
    }

    function arm(phase: number, sleeve: string, skin: string): void {
      const upper = -.1 + .75 * Math.sin(phase);
      const elbow = swing(shoulder, upper, 20),
          hand = swing(elbow, upper + 1.6, 19);
      c.stroke([shoulder, elbow, hand], 10, skin);
      c.stroke([shoulder, swing(shoulder, upper, 9)], 16, sleeve);
      c.oval(hand.dx, hand.dy, 14, 14, skin);
    }

    arm(a, Ink.coralDark, Ink.skinDeepDark);
    leg(a + Math.PI, Ink.skinDeepDark, Ink.woodDark);
    leg(a, Ink.skinDeep, Ink.woodDark);

    // Tunic, leaning into it; the hem flaps.
    const flap = Math.sin(a * 2 + 1) * 3;
    c.shape(
      Ink.coral,
      (p) => p
        .moveTo(82, 74)
        .cubicTo(100, 70, 110, 84, 105, 100)
        .lineTo(98, 128)
        .quadraticBezierTo(78, 140, 54, 130 + flap)
        .lineTo(66, 100)
        .cubicTo(66, 86, 72, 76, 82, 74)
        .close(),
    );
    c.shape(
      Ink.coralDark,
      (p) => p
        .moveTo(68, 110)
        .lineTo(76, 112)
        .lineTo(70, 134)
        .quadraticBezierTo(62, 133, 54, 130 + flap)
        .close(),
    );
    c.stroke([Offset(67, 107), Offset(101, 112)], 6, Ink.straw);

    c.turned(94, 76, .1 + Math.sin(a * 2) * .02, () => {
      const x = 96.0, y = 48.0;
      _skull(c, x, y, Ink.skinDeep, Ink.skinDeepDark);
      // Curly hair and a band whose ends stream behind.
      const s = wave(t, 1.5) * 3;
      c.bend(
        Offset(x - 16, y - 11),
        Offset(x - 30, y - 16 + s),
        Offset(x - 38, y - 6 - s),
        5,
        Ink.tealDark,
      );
      c.bend(
        Offset(x - 16, y - 10),
        Offset(x - 26, y - 4 - s),
        Offset(x - 34, y + 5 + s),
        5,
        Ink.teal,
      );
      for (const [dx, dy, r] of [
        T(-16.0, -4.0, 14.0),
        T(-14.0, -18.0, 18.0),
        T(-1.0, -24.0, 20.0),
        T(12.0, -20.0, 15.0),
      ]) {
        c.oval(x + dx, y + dy, r, r, Ink.hair);
      }
      c.bend(
        Offset(x - 18, y - 9),
        Offset(x, y - 17),
        Offset(x + 18, y - 13),
        5,
        Ink.teal,
      );
      _face(
        c,
        x,
        y,
        blink(t),
        Ink.skinDeepDark,
        Ink.hair, {
        lookX: .8,
        browWidth: 3.5,
        lift: -2
      });
      // Big grin.
      c.shape(
        Ink.white,
        (p) => p
          .moveTo(x + 2, y + 11)
          .lineTo(x + 17, y + 11)
          .quadraticBezierTo(x + 10, y + 21, x + 2, y + 11)
          .close(),
      );
    });
    arm(a + Math.PI, Ink.coralDark, Ink.skinDeep);
  });
}

/// Three believers around a low table: old, young and a woman between them.
export function paintHouse(c: Canvas, t: number): void {
  // The woman behind the table, a cup in both hands.
  const sip = now(t, { every: 8, length: 2.4, offset: 2 }) * 5;
  c.scaled(100, 140, 1, 1 + wave(t, 4.2) * .014, () => {
    c.shape(
      Ink.purple,
      (p) => p
        .moveTo(66, 140)
        .cubicTo(62, 96, 76, 78, 100, 78)
        .cubicTo(124, 78, 138, 96, 134, 140)
        .close(),
    );
    c.turned(100, 78, wave(t, 6) * .035, () => {
      const x = 97.0, y = 48.0;
      c.oval(x + 2, y + 6, 54, 66, Ink.strawDark);
      _skull(c, x, y, Ink.skin, Ink.skinDark);
      c.shape(
        Ink.hair,
        (p) => p
          .moveTo(x - 17, y - 2)
          .quadraticBezierTo(x - 10, y - 28, x + 20, y - 10)
          .quadraticBezierTo(x + 2, y - 14, x - 17, y - 2)
          .close(),
      );
      c.shape(
        Ink.straw,
        (p) => p
          .moveTo(x + 21, y - 9)
          .cubicTo(x + 16, y - 34, x - 26, y - 34, x - 26, y + 2)
          .cubicTo(x - 26, y + 22, x - 28, y + 36, x - 18, y + 42)
          .cubicTo(x - 4, y + 49, x + 24, y + 48, x + 25, y + 34)
          .cubicTo(x + 24, y + 22, x - 4, y + 34, x - 13, y + 12)
          .quadraticBezierTo(x - 18, y - 14, x + 21, y - 9)
          .close(),
      );
      _face(
        c,
        x,
        y,
        blink(t, { offset: 1.4 }),
        Ink.skinDark,
        Ink.hair, {
        lookX: .7,
        lookY: .2,
        browWidth: 3
      });
      c.bend(
        Offset(x + 3, y + 13),
        Offset(x + 9, y + 19),
        Offset(x + 15, y + 12),
        2.8,
        Ink.dark,
      );
    });
  });
  c.moved(0, -sip, () => {
    c.shape(
      Ink.coralDark,
      (p) => p
        .moveTo(90, 100)
        .lineTo(110, 100)
        .lineTo(107, 122)
        .lineTo(93, 122)
        .close(),
    );
  });
  c.bend(
    Offset(74, 100),
    Offset(70, 122),
    Offset(88, 113 - sip),
    15,
    Ink.purpleDark,
  );
  c.bend(
    Offset(126, 100),
    Offset(130, 122),
    Offset(112, 113 - sip),
    15,
    Ink.purpleDark,
  );
  c.oval(92, 112 - sip, 12, 12, Ink.skin);
  c.oval(108, 112 - sip, 12, 12, Ink.skin);

  // Low table with bread and a jug.
  c.stroke([Offset(86, 144), Offset(86, 162)], 8, Ink.woodDark);
  c.stroke([Offset(114, 144), Offset(114, 162)], 8, Ink.woodDark);
  c.oval(100, 138, 100, 25, Ink.wood);
  c.oval(100, 134, 100, 25, Ink.woodLight);
  c.oval(97, 129, 40, 21, Ink.strawDark);
  c.oval(97, 126, 40, 19, Ink.straw);
  c.stroke([Offset(88, 121), Offset(85, 129)], 3, Ink.strawDark);
  c.stroke([Offset(99, 120), Offset(97, 130)], 3, Ink.strawDark);
  c.stroke([Offset(109, 122), Offset(108, 129)], 3, Ink.strawDark);

  // The old man on the left, holding a piece of bread.
  c.scaled(42, 166, 1, 1 + wave(t, 4.6, .3) * .012, () => {
    c.shape(
      Ink.coral,
      (p) => p
        .moveTo(12, 158)
        .cubicTo(8, 118, 18, 92, 42, 92)
        .cubicTo(62, 92, 66, 112, 66, 132)
        .cubicTo(84, 136, 88, 166, 70, 166)
        .lineTo(22, 166)
        .quadraticBezierTo(12, 166, 12, 158)
        .close(),
    );
    c.bend(
      Offset(28, 152),
      Offset(50, 142),
      Offset(72, 152),
      4,
      Ink.coralDark,
    );
    c.turned(44, 92, wave(t, 6, .2) * .035, () => {
      const x = 46.0, y = 66.0;
      c.oval(x - 13, y + 2, 20, 28, Ink.hairGreyDark);
      _skull(c, x, y, Ink.skinDeep, Ink.skinDeepDark);
      c.oval(x - 17, y - 4, 10, 18, Ink.hairGreyDark);
      _beard(c, x, y, Ink.hairGrey, { long: 8 });
      c.bend(
        Offset(x + 4, y + 14),
        Offset(x + 10, y + 19),
        Offset(x + 15, y + 13),
        3,
        Ink.skinDeepDark,
      );
      _face(
        c,
        x,
        y,
        blink(t, { offset: 2.6 }),
        Ink.skinDeepDark,
        Ink.hairGrey, {
        lookX: .8,
        browWidth: 5
      });
    });
    const up = wave(t, 5.2) * 2;
    c.oval(76, 112 + up, 15, 13, Ink.straw);
    c.bend(
      Offset(38, 110),
      Offset(44, 138),
      Offset(62, 122 + up),
      17,
      Ink.coralDark,
    );
    c.oval(69, 118 + up, 14, 13, Ink.skinDeep);
  });

  // The young man on the right, telling the story with his hand.
  const tell = now(t, { every: 6, length: 2.6 }) * .5 + wave(t, 5.2, .1) * .05;
  _mirror(
    c,
    100,
    () => c.scaled(42, 166, 1, 1 + wave(t, 3.9, .6) * .012, () => {
      c.shape(
        Ink.teal,
        (p) => p
          .moveTo(12, 158)
          .cubicTo(8, 118, 18, 92, 42, 92)
          .cubicTo(62, 92, 66, 112, 66, 132)
          .cubicTo(84, 136, 88, 166, 70, 166)
          .lineTo(22, 166)
          .quadraticBezierTo(12, 166, 12, 158)
          .close(),
      );
      c.bend(
        Offset(28, 152),
        Offset(50, 142),
        Offset(72, 152),
        4,
        Ink.tealDark,
      );
      c.turned(44, 92, wave(t, 5.2, .5) * .04, () => {
        const x = 46.0, y = 66.0;
        _skull(c, x, y, Ink.skin, Ink.skinDark);
        for (const [dx, dy, r] of [
          T(-16.0, -3.0, 14.0),
          T(-13.0, -16.0, 18.0),
          T(0.0, -21.0, 19.0),
          T(12.0, -18.0, 14.0),
        ]) {
          c.oval(x + dx, y + dy, r, r, Ink.hair);
        }
        _face(
          c,
          x,
          y,
          blink(t, { offset: .5 }),
          Ink.skinDark,
          Ink.hair, {
          lookX: .8,
          lift: -1
        });
        c.oval(x + 10, y + 14, 11, 7 + tell * 4, Ink.dark);
      });
      c.turned(38, 110, -tell, () => {
        c.bend(
          Offset(38, 110),
          Offset(46, 138),
          Offset(64, 118),
          17,
          Ink.tealDark,
        );
        c.stroke([Offset(72, 110), Offset(78, 101)], 5, Ink.skin);
        c.stroke([Offset(72, 112), Offset(82, 107)], 5, Ink.skin);
        c.oval(70, 113, 14, 14, Ink.skin);
      });
    }),
  );
}

/// An old teacher and a child on a bench.
export function paintWisdom(c: Canvas, t: number): void {
  // Bench.
  c.box(28, 140, 10, 26, 3, Ink.woodDark);
  c.box(164, 140, 10, 26, 3, Ink.woodDark);
  c.box(12, 134, 178, 11, 5, Ink.wood);

  // The child, legs dangling, looking up at the finger.
  const kick = wave(t, 2.6) * .16;
  _mirror(c, 151, () => {
    c.turned(166, 142, kick, () => {
      c.stroke([Offset(166, 140), Offset(166, 153)], 9, Ink.skinDark);
      c.box(162, 151, 15, 8, 4, Ink.woodDark);
    });
    c.turned(156, 142, -kick, () => {
      c.stroke([Offset(156, 140), Offset(156, 153)], 9, Ink.skin);
      c.box(152, 151, 15, 8, 4, Ink.woodDark);
    });
    c.scaled(148, 140, 1, 1 + wave(t, 3.4) * .015, () => {
      c.shape(
        Ink.leaf,
        (p) => p
          .moveTo(128, 140)
          .cubicTo(126, 116, 132, 104, 147, 104)
          .cubicTo(160, 104, 163, 118, 164, 126)
          .quadraticBezierTo(174, 128, 173, 144)
          .lineTo(134, 144)
          .quadraticBezierTo(128, 144, 128, 140)
          .close(),
      );
      c.bend(
        Offset(145, 114),
        Offset(145, 132),
        Offset(160, 131),
        11,
        Ink.leafDark,
      );
      c.oval(164, 131, 11, 11, Ink.skin);
      c.turned(
        148,
        102,
        -.2 + wave(t, 5.4) * .03,
        () => c.scaled(150, 82, .92, .92, () => {
          const x = 150.0, y = 82.0;
          _skull(c, x, y, Ink.skin, Ink.skinDark);
          c.shape(
            Ink.hair,
            (p) => p
              .moveTo(x - 18, y + 8)
              .cubicTo(x - 30, y - 16, x - 14, y - 32, x + 2, y - 29)
              .cubicTo(x + 16, y - 28, x + 22, y - 18, x + 20, y - 11)
              .quadraticBezierTo(x + 4, y - 11, x - 7, y - 13)
              .quadraticBezierTo(x - 9, y - 4, x - 10, y - 1)
              .close(),
          );
          c.stroke(
            [Offset(x - 4, y - 27), Offset(x - 9, y - 35)],
            5,
            Ink.hair,
          );
          c.eye(
            x + 1,
            y - 1,
            blink(t, { offset: 1.7 }), {
            size: 12,
            lookX: .5,
            lookY: -.7,
            lid: Ink.dark
          });
          c.eye(
            x + 14,
            y - 1,
            blink(t, { offset: 1.7 }), {
            size: 12,
            lookX: .5,
            lookY: -.7,
            lid: Ink.dark
          });
          c.oval(x + 10, y + 6, 8, 8, Ink.skinDark);
          c.oval(x + 9, y + 14, 8, 7, Ink.dark);
        }),
      );
    });
  });

  // The teacher.
  c.box(84, 157, 26, 9, 4.5, Ink.skinDark);
  c.box(83, 162, 28, 4, 2, Ink.woodDark);
  c.scaled(54, 138, 1, 1 + wave(t, 4.4) * .012, () => {
    c.shape(
      Ink.purple,
      (p) => p
        .moveTo(20, 134)
        .cubicTo(16, 104, 28, 80, 52, 80)
        .cubicTo(76, 80, 83, 100, 84, 118)
        .lineTo(98, 119)
        .quadraticBezierTo(108, 121, 108, 132)
        .lineTo(110, 159)
        .lineTo(80, 159)
        .lineTo(77, 146)
        .lineTo(28, 146)
        .quadraticBezierTo(20, 146, 20, 134)
        .close(),
    );
    c.bend(
      Offset(34, 100),
      Offset(27, 118),
      Offset(32, 138),
      4,
      Ink.purpleDark,
    );
    c.stroke([Offset(95, 130), Offset(97, 153)], 4, Ink.purpleDark);
  });

  // Scroll across the lap.
  c.shape(
    Ink.cream,
    (p) => p
      .moveTo(62, 116)
      .lineTo(96, 116)
      .lineTo(96, 142)
      .lineTo(62, 142)
      .close(),
  );
  c.stroke([Offset(68, 124), Offset(90, 124)], 2.4, Ink.stoneDark);
  c.stroke([Offset(68, 131), Offset(84, 131)], 2.4, Ink.stoneDark);
  c.stroke([Offset(56, 115), Offset(102, 115)], 4, Ink.woodDark);
  c.box(60, 110, 38, 10, 5, Ink.creamDark);
  c.stroke([Offset(56, 142), Offset(102, 142)], 4, Ink.woodDark);
  c.box(60, 137, 38, 10, 5, Ink.creamDark);
  // Near arm holds the scroll.
  c.bend(
    Offset(40, 98),
    Offset(38, 132),
    Offset(56, 128),
    18,
    Ink.purpleDark,
  );
  c.oval(63, 127, 15, 14, Ink.skinDeep);

  // Raised arm, one finger up.
  const point = now(t, { every: 5, length: 1.8 }) * .13 + wave(t, 4.4) * .025;
  c.turned(76, 98, point, () => {
    c.stroke([Offset(111, 62), Offset(111, 45)], 6.5, Ink.skinDeep);
    c.drawPath(
      new Path()
        .moveTo(74, 98)
        .quadraticBezierTo(100, 114, 109, 78),
      line(Ink.purpleDark, 17),
    );
    c.oval(110, 66, 16, 16, Ink.skinDeep);
    c.stroke([Offset(104, 66), Offset(111, 69)], 4, Ink.skinDeepDark);
  });

  // Head in a wrapped cloth, long grey beard.
  c.turned(56, 82, wave(t, 5.6) * .03, () => {
    const x = 58.0, y = 54.0;
    c.oval(x - 13, y + 4, 18, 28, Ink.hairGreyDark);
    _skull(c, x, y, Ink.skinDeep, Ink.skinDeepDark);
    _beard(c, x, y, Ink.hairGrey, { long: 18 });
    c.bend(
      Offset(x - 2, y + 24),
      Offset(x + 2, y + 34),
      Offset(x + 2, y + 42),
      3,
      Ink.hairGreyDark,
    );
    c.bend(
      Offset(x + 4, y + 15),
      Offset(x + 10, y + 20),
      Offset(x + 15, y + 14),
      3,
      Ink.skinDeepDark,
    );
    _face(
      c,
      x,
      y,
      blink(t),
      Ink.skinDeepDark,
      Ink.hairGrey, {
      lookX: .8,
      lookY: .2,
      browWidth: 6
    });
    c.shape(
      Ink.straw,
      (p) => p
        .moveTo(x - 21, y - 4)
        .cubicTo(x - 30, y - 36, x + 24, y - 42, x + 22, y - 13)
        .quadraticBezierTo(x, y - 18, x - 21, y - 4)
        .close(),
    );
    c.bend(
      Offset(x - 20, y - 14),
      Offset(x - 6, y - 28),
      Offset(x + 18, y - 23),
      4,
      Ink.strawDark,
    );
  });
}

/// Acts 2: a small flame above everyone, faces turned up in wonder.
export function paintFlames(c: Canvas, t: number): void {
  function person(x: number, y: number, robe: string, shade: string, skin: string, skinShade: string, look: number, hair: string, phase: number): void {
    c.scaled(x, 166, 1, 1 + wave(t, 4.4, phase) * .012, () => {
      c.shape(
        robe,
        (p) => p
          .moveTo(x - 26, 160)
          .cubicTo(x - 28, y + 36, x - 22, y + 18, x, y + 18)
          .cubicTo(x + 22, y + 18, x + 28, y + 36, x + 26, 160)
          .quadraticBezierTo(x, 172, x - 26, 160)
          .close(),
      );
      // Hands together in front.
      c.drawPath(
        new Path()
          .moveTo(x - 19, y + 36)
          .quadraticBezierTo(x - 18, y + 54, x - 4, y + 50)
          .moveTo(x + 19, y + 36)
          .quadraticBezierTo(x + 18, y + 54, x + 4, y + 50),
        line(shade, 11),
      );
      c.oval(x, y + 49, 13, 11, skin);
    });
    c.turned(x, y + 18, wave(t, 5.8, phase) * .04, () => {
      if (look === 1) c.oval(x, y + 5, 44, 52, hair);
      if (look === 0) c.box(x - 8, y + 8, 16, 16, 7, skinShade);
      c.box(x - 17, y - 18, 34, 37, 16, skin);
      if (look === 1) {
        // Headscarf.
        c.shape(
          hair,
          (p) => p
            .moveTo(x - 20, y + 8)
            .cubicTo(x - 26, y - 32, x + 26, y - 32, x + 20, y + 8)
            .quadraticBezierTo(x + 14, y - 12, x, y - 12)
            .quadraticBezierTo(x - 14, y - 12, x - 20, y + 8)
            .close(),
        );
      } else {
        // Hair, and a beard for look 2.
        c.shape(
          hair,
          (p) => p
            .moveTo(x - 18, y)
            .cubicTo(x - 22, y - 29, x + 22, y - 29, x + 18, y)
            .quadraticBezierTo(x + 13, y - 11, x, y - 11)
            .quadraticBezierTo(x - 13, y - 11, x - 18, y)
            .close(),
        );
        if (look === 2) {
          c.shape(
            hair,
            (p) => p
              .moveTo(x - 17, y)
              .cubicTo(x - 20, y + 32, x + 20, y + 32, x + 17, y)
              .quadraticBezierTo(x + 12, y + 9, x, y + 8)
              .quadraticBezierTo(x - 12, y + 9, x - 17, y)
              .close(),
          );
        }
      }
      const open = blink(t, { every: 4.6, offset: phase * 4.6 });
      _eyes(c, x - 7, x + 7, y - 2, open, 0, -.8);
      c.oval(x, y + 5, 8, 7, skinShade);
      c.bend(
        Offset(x - 5, y + 11.5),
        Offset(x, y + 16),
        Offset(x + 5, y + 11.5),
        2.6,
        look === 2 ? skinShade : Ink.dark,
      );
    });
    _flame(c, x, y - 28 + wave(t, 3.6, phase) * 2, 27, t, phase);
  }

  person(
    68,
    72,
    Ink.purple,
    Ink.purpleDark,
    Ink.skinDeep,
    Ink.skinDeepDark,
    2,
    Ink.hair,
    .2,
  );
  person(
    132,
    72,
    Ink.leaf,
    Ink.leafDark,
    Ink.skin,
    Ink.skinDark,
    1,
    Ink.straw,
    .55,
  );
  person(
    36,
    104,
    Ink.teal,
    Ink.tealDark,
    Ink.skin,
    Ink.skinDark,
    1,
    Ink.coral,
    0,
  );
  person(
    164,
    104,
    Ink.blue,
    Ink.blueDark,
    Ink.skin,
    Ink.skinDark,
    2,
    Ink.hairGrey,
    .75,
  );
  person(
    100,
    104,
    Ink.straw,
    Ink.strawDark,
    Ink.skinDeep,
    Ink.skinDeepDark,
    0,
    Ink.hair,
    .4,
  );
}

/// A Roman ship under sail, with a lookout on the bow.
export function paintShip(c: Canvas, t: number): void {
  const swell = wave(t, 4.4);
  // Sea behind the hull.
  function sea(y: number, shift: number, left: number, right: number, color: string): void {
    c.shape(color, (p) => {
      p.moveTo(left, y + 8);
      const step = (right - left - 12) / 4;
      for (let i = 0; i < 4; i++) {
        const x = left + 6 + i * step + shift;
        p.quadraticBezierTo(x + step * .3, y - 9, x + step * .62, y);
        p.quadraticBezierTo(
          x + step * .8,
          y + 5,
          i === 3 ? right : x + step,
          i === 3 ? y + 8 : y + 1,
        );
      }
      p.cubicTo(right, 172, right - 30, 176, 100, 176);
      p.cubicTo(left + 30, 176, left, 172, left, y + 8);
      p.close();
    });
  }

  sea(141, -wave(t, 5.6) * 4, 10, 190, Ink.blueDark);

  c.moved(
    0,
    swell * 2,
    () => c.turned(100, 150, wave(t, 4.4, .2) * .028, () => {
      // Mast, yard and pennant.
      c.stroke([Offset(92, 16), Offset(92, 126)], 7, Ink.woodDark);
      const f = wave(t, 2.2) * 3;
      c.shape(
        Ink.teal,
        (p) => p
          .moveTo(93, 12)
          .quadraticBezierTo(108, 8 - f, 126, 17 + f)
          .quadraticBezierTo(108, 19 - f, 93, 25)
          .close(),
      );

      // Sail in five cloths, filled by the wind.
      const b = 15 + wave(t, 3.7) * 2.5;
      function top(i: number): number { return 46 + 17.6 * i; }
      function foot(i: number): number { return 40 + 20.4 * i; }
      for (let i = 0; i < 5; i++) {
        c.shape(
          i % 2 === 0 ? Ink.coral : Ink.cream,
          (p) => p
            .moveTo(top(i), 36)
            .lineTo(top(i + 1) + .4, 36)
            .quadraticBezierTo(
              foot(i + 1) + b,
              74,
              foot(i + 1) + .4,
              106 - (i === 4 ? 0 : 5),
            )
            .quadraticBezierTo(
              foot(i) + 10,
              i === 0 || i === 4 ? 101 : 99,
              foot(i),
              106 - (i === 0 ? 0 : 5),
            )
            .quadraticBezierTo(foot(i) + b, 74, top(i), 36)
            .close(),
        );
      }
      c.stroke([Offset(40, 36), Offset(140, 36)], 7, Ink.wood);
      c.stroke([Offset(41, 106), Offset(32, 124)], 2.4, Ink.woodDark);
      c.stroke([Offset(142, 106), Offset(146, 126)], 2.4, Ink.woodDark);

      // The lookout, shading his eyes.
      c.scaled(160, 126, 1, 1 + wave(t, 3.2) * .015, () => {
        c.shape(
          Ink.teal,
          (p) => p
            .moveTo(148, 130)
            .cubicTo(146, 106, 150, 98, 159, 98)
            .cubicTo(169, 98, 172, 108, 171, 130)
            .close(),
        );
        c.turned(160, 98, wave(t, 5.8) * .06, () => {
          c.box(148, 71, 26, 28, 12, Ink.skin);
          c.shape(
            Ink.straw,
            (p) => p
              .moveTo(146, 84)
              .cubicTo(144, 62, 176, 60, 176, 78)
              .quadraticBezierTo(160, 76, 146, 84)
              .close(),
          );
          c.bend(
            Offset(148, 80),
            Offset(142, 84),
            Offset(138, 91 + f * .5),
            4.5,
            Ink.strawDark,
          );
          c.eye(163, 85, blink(t), { size: 7.5, lookX: .8, lid: Ink.dark });
          c.eye(171.5, 85, blink(t), { size: 7.5, lookX: .8, lid: Ink.dark });
          c.oval(169, 90, 7, 7, Ink.skinDark);
          c.bend(
            Offset(162, 94),
            Offset(166, 97),
            Offset(170, 94),
            2.2,
            Ink.dark,
          );
          c.stroke(
            [Offset(155, 107), Offset(146, 93), Offset(161, 78)],
            7.5,
            Ink.tealDark,
          );
          c.stroke([Offset(163, 77), Offset(177, 77)], 6.5, Ink.skinDark);
        });
      });

      // Hull: high curled stern on the left, bow on the right.
      c.shape(
        Ink.wood,
        (p) => p
          .moveTo(30, 120)
          .lineTo(150, 124)
          .cubicTo(168, 124, 178, 118, 186, 106)
          .cubicTo(186, 134, 172, 164, 142, 166)
          .lineTo(58, 166)
          .cubicTo(28, 164, 14, 138, 16, 104)
          .cubicTo(16, 94, 21, 86, 30, 86)
          .cubicTo(38, 86, 41, 97, 33, 99)
          .cubicTo(27, 100, 26, 110, 30, 120)
          .close(),
      );
      c.shape(
        Ink.woodLight,
        (p) => p
          .moveTo(24, 118)
          .lineTo(150, 122)
          .cubicTo(168, 122, 178, 116, 187, 103)
          .cubicTo(186, 118, 172, 133, 152, 133)
          .lineTo(26, 129)
          .close(),
      );
      c.stroke([Offset(30, 141), Offset(164, 145)], 3, Ink.woodDark);
      for (const x of [56.0, 80.0, 104.0, 128.0]) {
        c.oval(x, 126, 8, 7, Ink.woodDark);
      }
      // Steering oar.
      c.stroke([Offset(44, 108), Offset(26, 156)], 5, Ink.woodDark);
    }),
  );

  sea(154, wave(t, 5.6) * 4, 6, 194, Ink.blue);
  const foam = alpha(Ink.blueLight, .9);
  for (const [x, y, w] of [
    T(40.0, 166.0, 20.0),
    T(96.0, 169.0, 26.0),
    T(146.0, 165.0, 16.0),
  ]) {
    const d = wave(t, 5.6, x / 200) * 4;
    c.stroke([Offset(x + d, y), Offset(x + d + w, y)], 3.5, foam);
  }
}

/// Ephesians 6: the armour on its stand, polished and ready.
export function paintArmour(c: Canvas, t: number): void {
  // Stand.
  c.stroke([Offset(106, 60), Offset(106, 160)], 9, Ink.woodDark);
  c.stroke([Offset(76, 163), Offset(138, 163)], 9, Ink.wood);

  // Breastplate with leather strips.
  for (let i = 0; i < 5; i++) {
    c.box(82 + i * 10.0, 124, 9, 24, 4, i % 2 === 0 ? Ink.coral : Ink.coralDark);
  }
  c.shape(
    Ink.straw,
    (p) => p
      .moveTo(78, 86)
      .quadraticBezierTo(84, 78, 94, 78)
      .quadraticBezierTo(106, 92, 118, 78)
      .quadraticBezierTo(128, 78, 134, 86)
      .quadraticBezierTo(128, 98, 132, 108)
      .quadraticBezierTo(134, 122, 130, 132)
      .quadraticBezierTo(106, 140, 82, 132)
      .quadraticBezierTo(78, 122, 80, 108)
      .quadraticBezierTo(84, 98, 78, 86)
      .close(),
  );
  c.bend(
    Offset(88, 104),
    Offset(97, 114),
    Offset(106, 104),
    4,
    Ink.strawDark,
  );
  c.bend(
    Offset(106, 104),
    Offset(115, 114),
    Offset(124, 104),
    4,
    Ink.strawDark,
  );
  c.stroke([Offset(106, 104), Offset(106, 128)], 4, Ink.strawDark);

  // Helmet, looking right; the plume sways.
  const s = wave(t, 4.2);
  c.turned(106, 72, s * .012, () => {
    c.shape(
      Ink.coral,
      (p) => p
        .moveTo(134, 30)
        .cubicTo(138 + s, 8, 106 + s * 2, 6, 88 + s * 2, 16)
        .cubicTo(68 + s * 3, 26, 62 + s * 3, 48, 62 + s * 4, 72)
        .quadraticBezierTo(72 + s * 3, 78, 78 + s, 66)
        .lineTo(88, 40)
        .close(),
    );
    for (const [x0, y0, x1, y1] of [
      T(118.0, 28.0, 121.0, 16.0),
      T(102.0, 28.0, 98.0, 17.0),
      T(89.0, 36.0, 78.0, 27.0),
      T(82.0, 50.0, 68.0, 46.0),
    ]) {
      c.stroke([Offset(x0, y0), Offset(x1 + s * 2, y1)], 3.5, Ink.coralDark);
    }
    c.shape(
      Ink.stone,
      (p) => p
        .moveTo(78, 60)
        .cubicTo(74, 34, 92, 26, 108, 26)
        .cubicTo(128, 26, 138, 40, 136, 56)
        .lineTo(118, 58)
        .lineTo(122, 80)
        .quadraticBezierTo(112, 88, 104, 78)
        .lineTo(100, 68)
        .quadraticBezierTo(90, 78, 70, 78)
        .quadraticBezierTo(76, 70, 78, 60)
        .close(),
    );
    c.shape(
      Ink.stoneDark,
      (p) => p
        .moveTo(100, 58)
        .lineTo(118, 58)
        .lineTo(122, 80)
        .quadraticBezierTo(112, 88, 104, 78)
        .close(),
    );
    c.bend(
      Offset(80, 54),
      Offset(108, 60),
      Offset(139, 52),
      7,
      Ink.straw,
    );
    c.bend(
      Offset(90, 44),
      Offset(94, 35),
      Offset(104, 33),
      4.5,
      Ink.stoneLight,
    );
  });

  // Sword leaning on the stand, point on the ground.
  c.turned(158, 164, -.3, () => {
    c.shape(
      Ink.stoneLight,
      (p) => p
        .moveTo(150, 96)
        .lineTo(158, 96)
        .lineTo(158, 165)
        .lineTo(150, 152)
        .close(),
    );
    c.shape(
      Ink.stoneDark,
      (p) => p
        .moveTo(158, 96)
        .lineTo(166, 96)
        .lineTo(166, 152)
        .lineTo(158, 165)
        .close(),
    );
    c.box(143, 89, 30, 9, 4.5, Ink.straw);
    c.box(153, 70, 10, 20, 4, Ink.woodDark);
    c.oval(158, 67, 15, 15, Ink.straw);
  });

  // Shield.
  c.turned(56, 164, -.09, () => {
    c.box(24, 80, 64, 86, 15, Ink.straw);
    c.box(30, 86, 52, 74, 10, Ink.teal);
    c.within(
      new Path().addRRect(
        RRect.fromRectAndRadius(
          Rect.fromLTWH(30, 86, 52, 74),
          Radius.circular(10),
        ),
      ),
      () => {
        c.box(56, 86, 26, 74, 0, Ink.tealDark);
      },
    );
    for (const [x, y] of [
      T(39.0, 96.0),
      T(73.0, 96.0),
      T(39.0, 150.0),
      T(73.0, 150.0),
    ]) {
      c.oval(x, y, 8, 8, Ink.straw);
    }
    c.bend(
      Offset(43, 106),
      Offset(56, 96),
      Offset(69, 106),
      4.5,
      Ink.straw,
    );
    c.bend(
      Offset(43, 140),
      Offset(56, 150),
      Offset(69, 140),
      4.5,
      Ink.straw,
    );
    c.oval(56, 123, 26, 26, Ink.straw);
    c.oval(56, 123, 15, 15, Ink.strawLight);
  });

  // Glints, one after the other.
  const g = 1 - now(t, { every: 6, length: 3 });
  c.twinkle(36, 88, 13 * g, Ink.white);
  c.twinkle(145, 122, 13 * now(t, { every: 6, length: 2.4 }), Ink.white);
}

/// John 15: a vine on its trellis, heavy with grapes, and a small visitor.
export function paintVine(c: Canvas, t: number): void {
  function leaf(x: number, y: number, size: number, angle: number, color: string): void { c.turned(x, y, angle + wave(t, 4.6, x / 200) * .07, () => {
        c.shape(color, (p) => {
          for (const [dx, dy, w, h] of [
            T(0.0, .62, .8, 1.05),
            T(-.42, .42, .8, .68),
            T(.42, .42, .8, .68),
            T(-.3, .1, .68, .56),
            T(.3, .1, .68, .56),
          ]) {
            p.addOval(
              Rect.fromCenter({
                center: Offset(x + dx * size, y + dy * size),
                width: w * size,
                height: h * size
              }),
            );
          }
        });
        c.stroke(
          [Offset(x, y), Offset(x, y + size * .72)],
          2.4,
          color === Ink.leaf ? Ink.leafDark : Ink.leaf,
        );
      }); }

  function bunch(x: number, y: number, phase: number): void { c.turned(
    x,
    y,
    wave(t, 5.2, phase) * .045,
    () => {
      c.stroke([Offset(x, y), Offset(x, y + 14)], 5, Ink.woodDark);
      function grapes(color: string, w: number, shift: number): void { c.shape(color, (p) => {
        for (const [row, n] of [T(0, 2), T(1, 3), T(2, 3), T(3, 2), T(4, 1)]) {
          for (let i = 0; i < n; i++) {
            p.addOval(
              Rect.fromCenter({
                center: Offset(
                  x + (i - (n - 1) / 2) * 11.5 + shift,
                  y + 19 + row * 11.5 + shift,
                ),
                width: w,
                height: w
              }),
            );
          }
        }
      }); }
      grapes(Ink.purpleDark, 15.5, 0);
      grapes(Ink.purple, 10.5, -1);
    },
  ); }

  // Trellis.
  c.stroke([Offset(30, 30), Offset(30, 163)], 9, Ink.wood);
  c.stroke([Offset(172, 30), Offset(172, 163)], 9, Ink.wood);
  c.stroke([Offset(24, 104), Offset(178, 104)], 6, Ink.woodLight);
  c.stroke([Offset(16, 48), Offset(184, 48)], 9, Ink.woodLight);

  // The vine itself, winding up and along the top bar.
  c.drawPath(
    new Path()
      .moveTo(48, 164)
      .cubicTo(70, 140, 26, 124, 44, 98)
      .cubicTo(58, 78, 30, 66, 48, 50)
      .cubicTo(68, 36, 84, 60, 108, 48)
      .cubicTo(130, 38, 146, 58, 166, 46),
    line(Ink.woodDark, 9),
  );
  c.bend(
    Offset(40, 165),
    Offset(48, 158),
    Offset(58, 165),
    8,
    Ink.woodDark,
  );

  leaf(86, 44, 30, .5, Ink.leafDark);
  leaf(128, 46, 30, -.4, Ink.leafDark);
  leaf(166, 50, 30, -.35, Ink.leafDark);
  bunch(68, 54, 0);
  bunch(108, 60, .3);
  bunch(148, 54, .6);
  leaf(50, 40, 32, .35, Ink.leaf);
  leaf(92, 40, 27, .15, Ink.leaf);
  leaf(130, 42, 25, -.1, Ink.leaf);
  leaf(166, 40, 28, -.45, Ink.leaf);
  leaf(42, 104, 25, .8, Ink.leaf);
  leaf(50, 128, 22, -.8, Ink.leafDark);

  // Basket with the first harvest.
  c.shape(Ink.purpleDark, (p) => {
    for (const [x, y] of [
      T(102.0, 141.0),
      T(114.0, 136.0),
      T(126.0, 138.0),
      T(138.0, 142.0),
    ]) {
      p.addOval(Rect.fromCenter({center: Offset(x, y), width: 17, height: 17 }));
    }
  });
  c.shape(
    Ink.strawDark,
    (p) => p
      .moveTo(90, 143)
      .lineTo(150, 143)
      .lineTo(143, 164)
      .quadraticBezierTo(142, 168, 137, 168)
      .lineTo(103, 168)
      .quadraticBezierTo(98, 168, 97, 164)
      .close(),
  );
  c.box(87, 140, 66, 8, 4, Ink.straw);
  for (const [x, dx] of [
    T(103.0, 3.0),
    T(114.0, 1.0),
    T(126.0, -1.0),
    T(137.0, -3.0),
  ]) {
    c.stroke([Offset(x, 153), Offset(x + dx, 162)], 4, Ink.straw);
  }

  // The bird on the bar: a little hop, a look around.
  const hop = now(t, { every: 5.5, length: .9 }) * 5;
  c.stroke([Offset(107, 34), Offset(107, 43)], 2.6, Ink.strawDark);
  c.stroke([Offset(113, 34), Offset(113, 43)], 2.6, Ink.strawDark);
  c.moved(
    0,
    -hop,
    () => c.turned(110, 40, wave(t, 5.5) * .05, () => {
      c.stroke([Offset(122, 28), Offset(136, 34)], 7, Ink.blueDark);
      c.oval(110, 25, 32, 27, Ink.blue);
      c.oval(103, 29, 18, 17, Ink.strawLight);
      c.oval(118, 26, 18, 12, Ink.blueDark);
      c.shape(
        Ink.coral,
        (p) => p
          .moveTo(97, 18)
          .lineTo(86, 23)
          .lineTo(96, 26)
          .close(),
      );
      c.eye(102, 20, blink(t), { size: 8, lookX: -.5, lid: Ink.dark });
    }),
  );
}

/// Revelation 21-22: the city on the hill, gates open, the river and the tree.
export function paintCity(c: Canvas, t: number): void {
  // Soft light behind it.
  const glow = 1 + wave(t, 5) * .02;
  c.scaled(100, 80, glow, glow, () => {
    c.oval(100, 80, 150, 126, alpha(Ink.strawLight, .28));
    c.oval(100, 80, 114, 100, alpha(Ink.strawLight, .35));
  });

  // Hill.
  c.shape(
    Ink.leafDark,
    (p) => p
      .moveTo(8, 164)
      .cubicTo(30, 150, 34, 108, 100, 106)
      .cubicTo(166, 108, 170, 150, 192, 164)
      .quadraticBezierTo(100, 184, 8, 164)
      .close(),
  );

  function tower(x: number, top: number, w: number, foot: number, roof: string, roofShade: string): void {
    c.box(x - w / 2, top, w, foot - top, 2, Ink.sand);
    c.box(x + w * .12, top, w * .38, foot - top, 2, Ink.sandDark);
    c.oval(x, top - w * .84, 6, 6, Ink.straw);
    c.shape(
      roof,
      (p) => p
        .moveTo(x - w * .62, top + 3)
        .cubicTo(
          x - w * .66,
          top - w * .55,
          x - w * .3,
          top - w * .76,
          x,
          top - w * .76,
        )
        .cubicTo(
          x + w * .3,
          top - w * .76,
          x + w * .66,
          top - w * .55,
          x + w * .62,
          top + 3,
        )
        .close(),
    );
    c.shape(
      roofShade,
      (p) => p
        .moveTo(x + w * .16, top + 3)
        .cubicTo(
          x + w * .24,
          top - w * .4,
          x + w * .14,
          top - w * .7,
          x,
          top - w * .76,
        )
        .cubicTo(
          x + w * .3,
          top - w * .76,
          x + w * .66,
          top - w * .55,
          x + w * .62,
          top + 3,
        )
        .close(),
    );
    c.box(x - 3.5, top + 11, 7, 12, 3.5, Ink.woodDark);
  }

  tower(74, 56, 22, 110, Ink.purple, Ink.purpleDark);
  tower(127, 50, 22, 110, Ink.coral, Ink.coralDark);
  tower(100, 42, 28, 110, Ink.teal, Ink.tealDark);

  // Wall with battlements.
  c.shape(Ink.sand, (p) => {
    p.addRect(Rect.fromLTWH(42, 88, 116, 36));
    for (let i = 0; i < 7; i++) {
      p.addRect(Rect.fromLTWH(46 + i * 16, 82, 10, 7));
    }
  });
  _dashes(c, 3, Ink.sandDark, [
    T(58, 104, 67, 104),
    T(62, 113, 70, 113),
    T(134, 102, 142, 102),
    T(130, 112, 138, 112),
  ]);
  tower(42, 78, 24, 146, Ink.coral, Ink.coralDark);
  tower(158, 78, 24, 146, Ink.purple, Ink.purpleDark);

  // Near slope, in front of the wall.
  c.shape(
    Ink.leaf,
    (p) => p
      .moveTo(8, 164)
      .cubicTo(12, 134, 46, 125, 100, 125)
      .cubicTo(154, 125, 188, 134, 192, 164)
      .quadraticBezierTo(100, 184, 8, 164)
      .close(),
  );

  // Gate house, light inside, doors wide open.
  c.box(78, 80, 44, 46, 5, Ink.sandDark);
  c.shape(
    Ink.strawLight,
    (p) => p
      .moveTo(86, 126)
      .lineTo(86, 104)
      .cubicTo(86, 86, 114, 86, 114, 104)
      .lineTo(114, 126)
      .close(),
  );
  c.shape(
    Ink.wood,
    (p) => p
      .moveTo(86, 98)
      .lineTo(76, 104)
      .lineTo(76, 131)
      .lineTo(86, 126)
      .close(),
  );
  c.shape(
    Ink.wood,
    (p) => p
      .moveTo(114, 98)
      .lineTo(124, 104)
      .lineTo(124, 131)
      .lineTo(114, 126)
      .close(),
  );

  // River out of the gate and down the hill.
  c.shape(
    Ink.blue,
    (p) => p
      .moveTo(94, 118)
      .lineTo(106, 118)
      .cubicTo(110, 134, 98, 140, 112, 150)
      .cubicTo(122, 158, 134, 162, 136, 172)
      .quadraticBezierTo(108, 176, 80, 174)
      .cubicTo(84, 162, 72, 156, 80, 146)
      .cubicTo(88, 138, 92, 132, 94, 118)
      .close(),
  );
  for (const [x, y, w, ph] of [
    T(94.0, 137.0, 8.0, 0.0),
    T(88.0, 151.0, 13.0, .3),
    T(101.0, 163.0, 17.0, .6),
  ]) {
    const d = wave(t, 4, ph) * 2.5;
    c.stroke([Offset(x + d, y), Offset(x + d + w, y)], 3, Ink.blueLight);
  }

  // Tree of life beside it.
  c.stroke([Offset(150, 164), Offset(150, 142)], 8, Ink.woodDark);
  c.turned(150, 150, wave(t, 5.2) * .035, () => {
    _ovals(c, Ink.leafDark, [
      T(138, 137, 27, 25),
      T(163, 137, 27, 25),
      T(150, 125, 34, 31),
    ]);
    c.oval(146, 129, 30, 27, Ink.leaf);
    _ovals(c, Ink.coral, [
      T(140, 124, 7, 7),
      T(154, 131, 7, 7),
      T(138, 139, 7, 7),
      T(165, 137, 7, 7),
      T(153, 117, 7, 7),
    ]);
  });

  // Twinkles, taking turns.
  c.twinkle(38, 40, 8 + wave(t, 3.6, .1) * 3, Ink.straw);
  c.twinkle(162, 36, 9 + wave(t, 4.2, .5) * 3, Ink.straw);
  c.twinkle(54, 24, 5 + wave(t, 3.2, .7) * 2, Ink.straw);
}

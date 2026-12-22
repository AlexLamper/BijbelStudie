// Generated from the app's path_art/art_jesus.dart; numbers must stay identical to it.
import { type Canvas, Ink, Offset, Path, Rect, alpha, blink, fill, line, now, wave, type ArtPainter } from './kit';

/** A Dart record. */
const T = <A extends unknown[]>(...items: A): A => items;

/// Scenes from the gospels, told through the people and things around them.
export const jesusArt: Record<string, ArtPainter> = {
  'camel': paintCamel,
  'baptist': paintBaptist,
  'boat': paintBoat,
  'fisherman': paintFisherman,
  'bread': paintBread,
  'sower': paintSower,
  'mat': paintMat,
  'lamp': paintLamp,
  'cross': paintCross,
  'tomb': paintTomb,
};

// ---------------------------------------------------------------- shared parts

/// A fish of [len] long around ([x], [y]), nose to the left, turned by [angle].
function _fish(c: Canvas, x: number, y: number, angle: number, { len = 40, base = Ink.blue, dark = Ink.blueDark, wag = 0, flip = false }: { len?: number; base?: string; dark?: string; wag?: number; flip?: boolean } = {}): void {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.scale(flip ? -len / 40 : len / 40, len / 40);
  c.turned(9, 0, wag, () => {
    c.shape(
      dark,
      (p) => p
        .moveTo(6, 0)
        .lineTo(20, -10)
        .quadraticBezierTo(16, 0, 20, 10)
        .close(),
    );
  });
  c.shape(
    dark,
    (p) => p
      .moveTo(-8, -7)
      .quadraticBezierTo(2, -15, 6, -5)
      .close(),
  );
  c.shape(
    base,
    (p) => p
      .moveTo(-20, 1)
      .cubicTo(-12, -13, 4, -11, 12, 0)
      .cubicTo(4, 11, -12, 13, -20, 1)
      .close(),
  );
  c.bend(
    Offset(-6, -5),
    Offset(-3, 0),
    Offset(-6, 6),
    2,
    dark,
  );
  c.oval(-12, -2, 5.5, 5.5, Ink.white);
  c.oval(-12.4, -2, 3, 3, Ink.dark);
  c.restore();
}

/// A small round bird standing at ([x], [y]) (its feet), looking left.
function _bird(c: Canvas, x: number, y: number, t: number, { base = Ink.blue, dark = Ink.blueDark, nod = 0, gape = 0 }: { base?: string; dark?: string; nod?: number; gape?: number } = {}): void {
  c.stroke([Offset(x - 3, y - 7), Offset(x - 3, y - 1)], 2.4, Ink.strawDark);
  c.stroke([Offset(x + 4, y - 7), Offset(x + 4, y - 1)], 2.4, Ink.strawDark);
  c.stroke([Offset(x + 8, y - 14), Offset(x + 18, y - 20)], 6, dark);
  c.turned(x, y - 8, nod, () => {
    c.shape(
      Ink.strawDark,
      (p) => p
        .moveTo(x - 9, y - 25)
        .lineTo(x - 19, y - 22 - gape * 4)
        .lineTo(x - 9, y - 20)
        .close(),
    );
    if (gape > 0.05) {
      c.shape(
        Ink.coralDark,
        (p) => p
          .moveTo(x - 9, y - 21)
          .lineTo(x - 17, y - 19 + gape * 3)
          .lineTo(x - 8, y - 17)
          .close(),
      );
    }
    c.oval(x, y - 15, 24, 21, base);
    c.oval(x - 3, y - 22, 18, 17, base);
    c.oval(x - 4, y - 11, 14, 11, Ink.creamDark);
    c.oval(x + 5, y - 15, 13, 10, dark);
    c.eye(x - 6, y - 23, blink(t, { every: 3.7 }), { size: 6, lookX: -.5, lid: dark });
  });
}

/// A sandalled foot whose heel is at ([x], [y]), toes to the right.
function _foot(c: Canvas, x: number, y: number, skin: string): void {
  c.box(x - 6, y - 9, 21, 10, 5, skin);
  c.box(x - 7, y - 2, 24, 4, 2, Ink.woodDark);
  c.stroke([Offset(x + 4, y - 8), Offset(x + 7, y - 2)], 3, Ink.woodDark);
}

/// A flower on a swaying stem; ([x], [y]) is where it leaves the ground.
function _flower(c: Canvas, x: number, y: number, h: number, sway: number, petal: string): void {
  const top = Offset(x + sway, y - h);
  c.bend(Offset(x, y), Offset(x - 2, y - h * .5), top, 3, Ink.leafDark);
  c.oval(x + 4, y - h * .35, 9, 5, Ink.leafDark);
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * .4 - Math.PI / 2;
    c.oval(
      top.dx + Math.cos(a) * 4.4,
      top.dy + Math.sin(a) * 4.4,
      6.6,
      6.6,
      petal,
    );
  }
  c.oval(top.dx, top.dy, 5.5, 5.5, Ink.straw);
}

// ---------------------------------------------------------------- drawings

/// Matthew 2: the wise men's camel, chewing under the star.
export function paintCamel(c: Canvas, t: number): void {
  const glow = 1 + wave(t, 3.2) * .1;
  c.twinkle(166, 34, 21 * glow, Ink.straw);
  c.turned(166, 34, .785, () => c.twinkle(166, 34, 12 * glow, Ink.strawLight));

  // Tail and the far legs.
  const tail = wave(t, 3.4) * .16;
  c.turned(156, 98, tail, () => {
    c.bend(
      Offset(154, 98),
      Offset(172, 104),
      Offset(171, 128),
      5,
      Ink.wood,
    );
    c.oval(171, 132, 10, 15, Ink.woodDark);
  });
  for (const x of [92.0, 148.0]) {
    c.box(x - 6, 112, 12, 50, 6, Ink.wood);
    c.box(x - 11, 157, 19, 9, 4.5, Ink.woodDark);
  }

  // Neck, then the body that breathes, then the near legs.
  c.bend(
    Offset(80, 106),
    Offset(36, 128),
    Offset(47, 64),
    21,
    Ink.woodLight,
  );
  for (const x of [76.0, 133.0]) {
    c.box(x - 7, 110, 14, 52, 7, Ink.woodLight);
    c.oval(x, 138, 16, 13, Ink.woodLight);
    c.box(x - 13, 156, 22, 10, 5, Ink.wood);
  }
  c.scaled(110, 130, 1, 1 + wave(t, 3.8) * .012, () => {
    c.shape(
      Ink.woodLight,
      (p) => p
        .moveTo(62, 106)
        .cubicTo(64, 86, 82, 90, 90, 72)
        .cubicTo(98, 54, 124, 54, 132, 72)
        .cubicTo(140, 90, 160, 84, 161, 106)
        .cubicTo(161, 128, 140, 131, 112, 131)
        .cubicTo(82, 131, 62, 128, 62, 106)
        .close(),
    );
    // Treasure on top, blanket over the hump.
    c.box(91, 40, 42, 25, 4, Ink.wood);
    c.box(89, 34, 46, 13, 6, Ink.woodDark);
    c.box(97, 34, 6, 30, 1, Ink.straw);
    c.box(121, 34, 6, 30, 1, Ink.straw);
    c.box(107, 42, 10, 11, 3, Ink.straw);
    for (let i = 0; i < 6; i++) {
      const x = 84.0 + i * 11;
      c.stroke(
        [Offset(x, 112), Offset(x + wave(t, 3, i * .1), 121)],
        4.5,
        Ink.straw,
      );
    }
    c.shape(
      Ink.purple,
      (p) => p
        .moveTo(92, 62)
        .quadraticBezierTo(112, 56, 131, 62)
        .quadraticBezierTo(143, 84, 145, 114)
        .lineTo(78, 114)
        .quadraticBezierTo(80, 84, 92, 62)
        .close(),
    );
    c.shape(
      Ink.coral,
      (p) => p
        .moveTo(80, 94)
        .lineTo(143, 94)
        .lineTo(144.5, 105)
        .lineTo(78.5, 105)
        .close(),
    );
    for (const x of [92.0, 111.5, 131.0]) {
      c.turned(x, 99.5, .785, () => c.box(x - 3, 96.5, 6, 6, 1, Ink.straw));
    }
  });

  // Head: heavy eyelids, a sideways chew and a slow sway.
  c.turned(47, 72, wave(t, 5.2) * .04, () => {
    const chew = wave(t, 1.6);
    c.oval(59, 47, 9, 15, Ink.wood);
    c.box(24 + chew * 2.2, 62, 21, 14, 7, Ink.wood);
    c.oval(46, 57, 32, 29, Ink.woodLight);
    c.box(17, 51, 32, 19, 9.5, Ink.woodLight);
    c.oval(21, 57, 5, 3.6, Ink.woodDark);
    c.stroke([Offset(21, 66.5), Offset(32, 67)], 2.4, Ink.woodDark);
    c.oval(47, 41, 15, 9, Ink.wood);
    c.stroke([Offset(37, 51), Offset(39, 71)], 4, Ink.coral);
    c.stroke([Offset(38, 59), Offset(60, 63)], 4, Ink.coral);
    c.eye(46, 51, blink(t), { size: 11, lookX: -.7, lookY: .2, lid: Ink.woodDark });
    c.shape(
      Ink.wood,
      (p) => p
        .moveTo(39, 51.5)
        .quadraticBezierTo(46, 40, 53, 51.5)
        .close(),
    );
  });
}

/// Mark 1: John the Baptist in the Jordan, face to face with his lunch.
export function paintBaptist(c: Canvas, t: number): void {
  // River.
  c.oval(100, 158, 180, 38, Ink.blue);
  const drift = wave(t, 5) * 4;
  c.stroke(
    [Offset(24 + drift, 156), Offset(38 + drift, 156)],
    4,
    Ink.blueLight,
  );
  c.stroke(
    [Offset(154 - drift, 160), Offset(172 - drift, 160)],
    4,
    Ink.blueLight,
  );
  c.stroke(
    [Offset(56 - drift, 170), Offset(78 - drift, 170)],
    4,
    Ink.blueLight,
  );
  const ring = wave(t, 3.6);
  c.oval(84, 156, 104 + ring * 4, 20 + ring, Ink.blueLight);

  const hop = now(t, { every: 5.6, length: .9 });
  c.scaled(84, 158, 1, 1 + wave(t, 3.6) * .01, () => {
    // Wild hair behind everything.
    c.turned(84, 80, wave(t, 5.4) * .02, () => _mane(c));
    // Hand on the hip, behind the cloak's edge.
    c.bend(
      Offset(54, 104),
      Offset(24, 122),
      Offset(52, 134),
      14,
      Ink.skinDark,
    );

    // Camel-hair cloak with shaggy tufts and a leather belt.
    c.shape(
      Ink.wood,
      (p) => p
        .moveTo(66, 84)
        .cubicTo(44, 86, 42, 104, 42, 124)
        .lineTo(40, 154)
        .quadraticBezierTo(84, 168, 128, 154)
        .lineTo(126, 122)
        .cubicTo(126, 102, 124, 86, 102, 84)
        .close(),
    );
    c.shape(
      Ink.woodDark,
      (p) => p
        .moveTo(108, 86)
        .cubicTo(124, 90, 126, 104, 126, 122)
        .lineTo(128, 154)
        .quadraticBezierTo(118, 158, 106, 160)
        .quadraticBezierTo(112, 120, 108, 86)
        .close(),
    );
    for (const [x, y] of [
      T(52.0, 108.0),
      T(66.0, 116.0),
      T(99.0, 116.0),
      T(53.0, 147.0),
      T(70.0, 149.0),
      T(90.0, 149.0),
    ]) {
      c.bend(
        Offset(x, y - 5),
        Offset(x + 1, y),
        Offset(x - 3, y + 5),
        3,
        Ink.woodDark,
      );
      c.bend(
        Offset(x + 6, y - 3),
        Offset(x + 7, y + 2),
        Offset(x + 3, y + 7),
        3,
        Ink.woodLight,
      );
    }
    c.shape(
      Ink.hair,
      (p) => p
        .moveTo(41, 127)
        .quadraticBezierTo(84, 139, 127, 127)
        .lineTo(127.5, 137)
        .quadraticBezierTo(84, 149, 40.5, 137)
        .close(),
    );
    c.box(76, 130, 16, 15, 4, Ink.straw);
    c.box(80, 134, 8, 7, 2, Ink.hair);

    // Raised arm with the locust on one finger.
    c.stroke([Offset(154, 88), Offset(154, 70)], 6.5, Ink.skin);
    c.drawPath(
      new Path()
        .moveTo(116, 102)
        .quadraticBezierTo(150, 128, 152, 92),
      line(Ink.skin, 14),
    );
    c.oval(152, 90, 19, 18, Ink.skin);
    c.oval(110, 99, 27, 25, Ink.wood);

    _baptistHead(c, t, hop);
  });
  c.moved(0, -hop * 7, () => _locust(c, 154, 62, t));
}

function _mane(c: Canvas): void {
  c.shape(Ink.hair, (p) => {
    const n = 13;
    for (let i = 0; i <= n; i++) {
      const a = Math.PI * .5 + i * 2 * Math.PI / n;
      const m = a - Math.PI / n;
      const r = i % 2 === 0 ? 44.0 : 39.0;
      const tip = Offset(84 + Math.cos(a) * r, 56 + Math.sin(a) * r * .95);
      if (i === 0) {
        p.moveTo(tip.dx, tip.dy);
      } else {
        p.quadraticBezierTo(
          84 + Math.cos(m) * 28,
          56 + Math.sin(m) * 27,
          tip.dx,
          tip.dy,
        );
      }
    }
    p.close();
  });
  c.oval(84, 58, 68, 66, Ink.hair);
}

function _baptistHead(c: Canvas, t: number, hop: number): void {
  c.oval(84, 57, 50, 52, Ink.skin);
  // Beard: a broad ragged bib from ear to ear.
  c.shape(
    Ink.hair,
    (p) => p
      .moveTo(58, 54)
      .quadraticBezierTo(64, 68, 84, 66)
      .quadraticBezierTo(104, 68, 110, 54)
      .quadraticBezierTo(116, 78, 108, 96)
      .lineTo(101, 91)
      .lineTo(95, 107)
      .lineTo(87, 97)
      .lineTo(78, 110)
      .lineTo(72, 95)
      .lineTo(62, 101)
      .quadraticBezierTo(52, 78, 58, 54)
      .close(),
  );
  // Fringe.
  c.shape(
    Ink.hair,
    (p) => p
      .moveTo(56, 50)
      .quadraticBezierTo(60, 26, 86, 26)
      .quadraticBezierTo(110, 28, 112, 50)
      .lineTo(103, 40)
      .lineTo(96, 45)
      .lineTo(87, 37)
      .lineTo(78, 45)
      .lineTo(68, 39)
      .close(),
  );
  c.oval(87, 78, 13, 6 + hop * 7, Ink.coralDark);
  const open = blink(t);
  c.eye(76, 54, open, { size: 13, lookX: .8, lookY: .1 });
  c.eye(97, 54, open, { size: 13, lookX: .8, lookY: .1 });
  c.stroke([Offset(69, 45 - hop * 3), Offset(81, 44 - hop * 3)], 4.5, Ink.hair);
  c.stroke(
    [Offset(92, 44 - hop * 3), Offset(104, 45 - hop * 3)],
    4.5,
    Ink.hair,
  );
  c.oval(88, 63, 13, 12, Ink.skinDark);
}

/// A locust looking left, its feet at ([x], [y]).
function _locust(c: Canvas, x: number, y: number, t: number): void {
  const feel = wave(t, 1.9) * 2;
  c.bend(
    Offset(x - 11, y - 16),
    Offset(x - 14, y - 28),
    Offset(x - 22 + feel, y - 30),
    2.4,
    Ink.leafDark,
  );
  c.bend(
    Offset(x - 8, y - 16),
    Offset(x - 8, y - 28),
    Offset(x - 14 + feel, y - 34),
    2.4,
    Ink.leafDark,
  );
  c.stroke([Offset(x - 5, y - 4), Offset(x - 6, y + 5)], 3, Ink.leafDark);
  c.stroke([Offset(x + 3, y - 4), Offset(x + 3, y + 5)], 3, Ink.leafDark);
  c.shape(
    Ink.leaf,
    (p) => p
      .moveTo(x - 14, y - 8)
      .quadraticBezierTo(x - 6, y - 18, x + 28, y - 9)
      .quadraticBezierTo(x + 10, y + 3, x - 10, y - 1)
      .close(),
  );
  c.stroke(
    [Offset(x + 4, y - 4), Offset(x + 16, y - 21), Offset(x + 23, y + 3)],
    4.5,
    Ink.leafDark,
  );
  c.oval(x - 11, y - 10, 15, 16, Ink.leaf);
  c.eye(
    x - 13,
    y - 12,
    blink(t, { every: 3.1 }), {
    size: 7,
    lookX: -.6,
    lid: Ink.leafDark
  });
}

/// Mark 4: the fishing boat on the lake, and a fish that jumps now and then.
export function paintBoat(c: Canvas, t: number): void {
  c.oval(100, 158, 184, 40, Ink.blue);

  c.save();
  c.translate(8, 164);
  c.scale(.88, .96);
  c.translate(-6, -164);
  c.moved(0, wave(t, 4.4) * 1.8, () => {
    c.turned(88, 150, wave(t, 5.6) * .035, () => {
      // Mast, yard and a sail that fills and slackens.
      c.box(84, 18, 8, 116, 4, Ink.woodDark);
      const puff = wave(t, 5.6, .2) * 3;
      function sail(): Path { return new Path()
        .moveTo(44, 36)
        .lineTo(134, 36)
        .quadraticBezierTo(152 + puff, 72, 138, 108)
        .quadraticBezierTo(92 + puff, 96, 40, 108)
        .quadraticBezierTo(58 + puff, 72, 44, 36)
        .close(); }
      c.drawPath(sail(), fill(Ink.creamDark));
      c.within(sail(), () => {
        for (const x of [62.0, 114.0]) {
          c.bend(
            Offset(x, 30),
            Offset(x + 17 + puff, 72),
            Offset(x - 1, 114),
            14,
            Ink.coral,
          );
        }
      });
      c.stroke([Offset(38, 35), Offset(140, 35)], 7, Ink.wood);
      c.shape(
        Ink.teal,
        (p) => p
          .moveTo(91, 17)
          .lineTo(113, 21 + wave(t, 2.2) * 2)
          .lineTo(91, 28)
          .close(),
      );

      // Hull.
      c.shape(
        Ink.wood,
        (p) => p
          .moveTo(14, 108)
          .quadraticBezierTo(24, 127, 48, 127)
          .lineTo(132, 127)
          .quadraticBezierTo(154, 127, 164, 106)
          .quadraticBezierTo(172, 104, 171, 112)
          .quadraticBezierTo(162, 166, 122, 170)
          .lineTo(60, 170)
          .quadraticBezierTo(18, 166, 7, 114)
          .quadraticBezierTo(6, 105, 14, 108)
          .close(),
      );
      c.bend(
        Offset(20, 135),
        Offset(28, 141),
        Offset(50, 141),
        3.5,
        Ink.woodDark,
      );
      c.stroke([Offset(50, 141), Offset(136, 141)], 3.5, Ink.woodDark);
      c.bend(
        Offset(136, 141),
        Offset(152, 141),
        Offset(159, 134),
        3.5,
        Ink.woodDark,
      );
      c.drawPath(
        new Path()
          .moveTo(12, 111)
          .quadraticBezierTo(24, 128, 48, 128)
          .lineTo(132, 128)
          .quadraticBezierTo(156, 128, 166, 109),
        line(Ink.woodLight, 7),
      );

      // Net over the side.
      function net(): Path { return new Path()
        .moveTo(98, 123)
        .lineTo(142, 123)
        .quadraticBezierTo(142, 146, 134, 152)
        .quadraticBezierTo(116, 160, 102, 150)
        .quadraticBezierTo(97, 140, 98, 123)
        .close(); }
      c.drawPath(net(), fill(Ink.tealDark));
      c.within(net(), () => {
        for (let i = 0; i < 6; i++) {
          const x = 78.0 + i * 13;
          c.stroke([Offset(x, 120), Offset(x + 36, 160)], 2.2, Ink.tealLight);
          c.stroke(
            [Offset(x + 30, 120), Offset(x - 6, 160)],
            2.2,
            Ink.tealLight,
          );
        }
      });
      c.stroke([Offset(98, 123), Offset(142, 123)], 5, Ink.straw);
    });
  });

  c.restore();

  // The fish: up out of the lake and back in, behind the front wave.
  const u = (t % 6 - 1.6) / 1.5;
  if (u > 0 && u < 1) {
    const x = 182 - u * 18;
    const y = 178 - Math.sin(u * Math.PI) * 88;
    c.within(new Path().addRect(Rect.fromLTWH(0, 0, 200, 158)), () => {
      _fish(
        c,
        x,
        y,
        (.5 - u) * 2.8, {
        len: 34,
        base: Ink.straw,
        dark: Ink.strawDark,
        wag: wave(t, .7) * .3
      });
    });
  }

  // Front water, sliding past the hull.
  const s = wave(t, 5) * 4;
  c.within(new Path().addOval(Rect.fromLTWH(8, 138, 184, 40)), () => {
    c.shape(Ink.blue, (p) => {
      p.moveTo(-20 + s, 160);
      for (let i = 0; i < 7; i++) {
        const x = -20 + s + i * 34;
        p.quadraticBezierTo(x + 8.5, 154, x + 17, 159);
        p.quadraticBezierTo(x + 25.5, 164, x + 34, 159);
      }
      p.lineTo(230, 190);
      p.lineTo(-20, 190);
      p.close();
    });
    c.stroke([Offset(40 + s, 168), Offset(62 + s, 168)], 4, Ink.blueLight);
    c.stroke([Offset(112 - s, 172), Offset(136 - s, 172)], 4, Ink.blueLight);
  });
}

/// Luke 5: a fisherman leaning into a net that is rather full.
export function paintFisherman(c: Canvas, t: number): void {
  const haul = wave(t, 3.8);

  // Net with the catch.
  function net(): Path { return new Path()
    .moveTo(114, 100)
    .quadraticBezierTo(126, 94, 134, 98)
    .cubicTo(150, 104, 188, 110, 190, 146)
    .cubicTo(191, 162, 182, 168, 168, 169)
    .quadraticBezierTo(146, 172, 124, 169)
    .cubicTo(104, 166, 104, 148, 109, 132)
    .quadraticBezierTo(114, 116, 114, 100)
    .close(); }
  c.drawPath(net(), fill(Ink.tealDark));
  c.within(net(), () => {
    _fish(
      c,
      138,
      116,
      .75 + wave(t, 2.3) * .06, {
      len: 38,
      base: Ink.straw,
      dark: Ink.strawDark,
      wag: wave(t, 1.3) * .25
    });
    _fish(
      c,
      153,
      134,
      -.1 + wave(t, 2.6, .3) * .05, {
      len: 58,
      base: Ink.coral,
      dark: Ink.coralDark,
      wag: wave(t, 1.5, .4) * .25,
      flip: true
    });
    _fish(
      c,
      145,
      155,
      .06 + wave(t, 2.9, .6) * .04, {
      len: 66,
      base: Ink.blue,
      dark: Ink.blueDark,
      wag: wave(t, 1.4, .2) * .25
    });
    for (let i = 0; i < 5; i++) {
      const x = 76.0 + i * 26;
      c.stroke(
        [Offset(x, 94), Offset(x + 56, 174)],
        1.8,
        alpha(Ink.sand, .75),
      );
      c.stroke(
        [Offset(x + 56, 94), Offset(x, 174)],
        1.8,
        alpha(Ink.sand, .75),
      );
    }
  });
  c.drawPath(net(), line(Ink.sand, 4));

  // Feet are planted; everything above leans with the pull.
  for (const x of [46.0, 78.0]) {
    c.stroke([Offset(x, 140), Offset(x, 160)], 13, Ink.skinDeep);
    _foot(c, x, 166, Ink.skinDeep);
  }
  c.turned(62, 160, -.09 - haul * .025, () => {
    // Far arm.
    c.stroke([Offset(84, 102), Offset(121, 100)], 14, Ink.skinDeepDark);
    c.stroke([Offset(84, 101), Offset(98, 101)], 20, Ink.coralDark);
    // Tunic.
    c.shape(
      Ink.coral,
      (p) => p
        .moveTo(50, 78)
        .cubicTo(26, 84, 24, 116, 26, 146)
        .quadraticBezierTo(62, 158, 100, 146)
        .cubicTo(102, 112, 100, 84, 78, 78)
        .close(),
    );
    c.shape(
      Ink.coralDark,
      (p) => p
        .moveTo(50, 78)
        .cubicTo(26, 84, 24, 116, 26, 146)
        .quadraticBezierTo(34, 149, 43, 150.5)
        .quadraticBezierTo(34, 110, 50, 78)
        .close(),
    );
    c.bend(
      Offset(28, 129),
      Offset(64, 140),
      Offset(99, 129),
      8,
      Ink.straw,
    );

    // Head with a big grey beard and a tied headcloth.
    c.turned(66, 80, haul * .03, () => {
      c.oval(66, 56, 50, 50, Ink.skinDeep);
      c.shape(
        Ink.hairGrey,
        (p) => p
          .moveTo(42, 52)
          .quadraticBezierTo(52, 68, 70, 65)
          .quadraticBezierTo(86, 66, 91, 52)
          .cubicTo(98, 78, 90, 104, 70, 105)
          .cubicTo(46, 104, 36, 78, 42, 52)
          .close(),
      );
      c.oval(75, 75, 13, 6, Ink.coralDark);
      c.shape(
        Ink.hairGreyDark,
        (p) => p
          .moveTo(74, 65)
          .quadraticBezierTo(60, 64, 54, 76)
          .quadraticBezierTo(66, 78, 75, 71)
          .quadraticBezierTo(84, 78, 94, 74)
          .quadraticBezierTo(88, 64, 74, 65)
          .close(),
      );
      c.shape(
        Ink.blue,
        (p) => p
          .moveTo(38, 48)
          .cubicTo(36, 18, 92, 14, 94, 44)
          .quadraticBezierTo(66, 36, 38, 48)
          .close(),
      );
      c.bend(
        Offset(39, 47),
        Offset(66, 34),
        Offset(94, 43),
        8,
        Ink.blueDark,
      );
      c.turned(40, 48, wave(t, 3.2) * .1, () => {
        c.stroke([Offset(38, 48), Offset(24, 58)], 7, Ink.blueDark);
        c.stroke([Offset(38, 48), Offset(30, 66)], 7, Ink.blue);
      });
      const open = blink(t, { offset: 1 });
      c.eye(
        65,
        54,
        open, {
        size: 11,
        lookX: .8,
        lookY: .3,
        lid: Ink.skinDeepDark
      });
      c.eye(
        83,
        54,
        open, {
        size: 11,
        lookX: .8,
        lookY: .3,
        lid: Ink.skinDeepDark
      });
      c.stroke([Offset(58, 46), Offset(70, 43.5)], 5, Ink.hairGrey);
      c.stroke([Offset(80, 43.5), Offset(90, 46)], 5, Ink.hairGrey);
      c.oval(77, 62, 15, 13, Ink.skinDeepDark);
    });

    // Near arm, sleeve rolled up, both fists on the rope.
    c.bend(
      Offset(52, 104),
      Offset(74, 126),
      Offset(111, 110),
      16,
      Ink.skinDeep,
    );
    c.oval(51, 101, 30, 30, Ink.coralDark);
  });
  c.moved(-haul * 1.6, 0, () => {
    c.stroke([Offset(100, 101), Offset(122, 109)], 9, Ink.sand);
    c.oval(118, 99, 17, 17, Ink.skinDeepDark);
    c.oval(108, 106, 19, 18, Ink.skinDeep);
  });
}

/// John 6: five loaves and two fish.
export function paintBread(c: Canvas, t: number): void {
  // Steam.
  for (let i = 0; i < 3; i++) {
    const x = 68.0 + i * 32;
    const a = .42 + wave(t, 4.5, i * .3) * .22;
    const lift = wave(t, 4.5, i * .3 + .1) * 3;
    c.drawPath(
      new Path()
        .moveTo(x, 44 - lift)
        .quadraticBezierTo(
          x - 9 + wave(t, 3.6, i * .2) * 3,
          37 - lift,
          x,
          31 - lift,
        )
        .quadraticBezierTo(
          x + 9 + wave(t, 3.6, i * .2) * 3,
          25 - lift,
          x,
          18 - lift,
        ),
      line(alpha(Ink.stone, a), 6),
    );
  }

  // Loaves, rising a hair as if still warm, and the fish on top of them.
  c.scaled(100, 110, 1, 1 + wave(t, 4) * .012, () => {
    _loaf(c, 72, 70, 62, -.12, Ink.wood, Ink.woodDark);
    _loaf(c, 128, 70, 62, .12, Ink.wood, Ink.woodDark);
    _loaf(c, 49, 91, 56, -.14, Ink.woodLight, Ink.wood);
    _loaf(c, 151, 91, 56, .14, Ink.woodLight, Ink.wood);
    _loaf(c, 100, 84, 66, 0, Ink.woodLight, Ink.wood);
  });
  c.box(32, 94, 136, 16, 6, Ink.woodDark);
  _fish(c, 66, 94, -.24 + wave(t, 5) * .012, { len: 68 });
  _fish(
    c,
    134,
    94,
    .24 - wave(t, 5) * .012, {
    len: 68,
    base: Ink.teal,
    dark: Ink.tealDark,
    flip: true
  });

  // Basket.
  function basket(): Path { return new Path()
    .moveTo(28, 108)
    .lineTo(172, 108)
    .quadraticBezierTo(170, 140, 158, 160)
    .quadraticBezierTo(155, 167, 146, 167)
    .lineTo(54, 167)
    .quadraticBezierTo(45, 167, 42, 160)
    .quadraticBezierTo(30, 140, 28, 108)
    .close(); }
  c.drawPath(basket(), fill(Ink.woodDark));
  c.within(basket(), () => {
    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 6 + row % 2; i++) {
        c.box(
          24 + i * 26 - (row % 2) * 13,
          120.0 + row * 16,
          22,
          13,
          5,
          row % 2 === 0 ? Ink.wood : Ink.woodLight,
        );
      }
    }
  });
  c.box(22, 105, 156, 13, 6.5, Ink.woodLight);
  for (let i = 0; i < 9; i++) {
    c.stroke(
      [Offset(34.0 + i * 16, 115), Offset(39.0 + i * 16, 108)],
      3,
      Ink.wood,
    );
  }
}

function _loaf(c: Canvas, x: number, y: number, w: number, angle: number, base: string, dark: string): void {
  c.turned(x, y, angle, () => {
    c.oval(x, y, w, w * .68, dark);
    c.oval(x, y - 2, w * .93, w * .56, base);
    for (const d of [-.2, 0.0, .2]) {
      c.stroke(
        [
          Offset(x + w * (d - .04), y - w * .06),
          Offset(x + w * (d + .04), y - w * .2),
        ],
        4,
        Ink.strawLight,
      );
    }
  });
}

/// Mark 4: the sower, generous with his seed.
export function paintSower(c: Canvas, t: number): void {
  // Sprouts behind him.
  for (const [x, h] of [T(18.0, 19.0), T(36.0, 11.0)]) {
    const s = wave(t, 4, x / 60) * 1.5;
    c.stroke([Offset(x, 166), Offset(x + s * .5, 166 - h)], 3.5, Ink.leafDark);
    c.turned(
      x + s * .5,
      166 - h,
      -.6 + s * .04,
      () => c.oval(x - 6, 165 - h, 14, 8, Ink.leaf),
    );
    c.turned(
      x + s * .5,
      166 - h,
      .6 + s * .04,
      () => c.oval(x + 6, 165 - h, 14, 8, Ink.leafDark),
    );
  }

  const swing = wave(t, 3.6);
  // The throw, from the hand to the soil.
  for (let i = 0; i < 8; i++) {
    const u = (t / 3.6 + i / 8) % 1;
    const reach = 12.0 + (i * 5 % 8) * 3.4;
    const r = 6.5 * Math.min(1, Math.sin(u * Math.PI) * 2.5);
    c.oval(
      142 + reach * u,
      84 - 26 * u + 106 * u * u,
      r,
      r * .8,
      Ink.strawDark,
    );
  }

  // Hopeful bird.
  _bird(
    c,
    175,
    167 - now(t, { every: 4.8, length: .7 }) * 6,
    t, {
    nod: .12,
    gape: .5 + wave(t, 2.4) * .3
  });

  // Striding legs.
  c.stroke([Offset(72, 134), Offset(56, 158)], 13, Ink.skinDeepDark);
  c.turned(52, 164, .35, () => _foot(c, 52, 166, Ink.skinDeepDark));
  c.stroke([Offset(94, 134), Offset(112, 160)], 13, Ink.skinDeep);
  _foot(c, 112, 166, Ink.skinDeep);

  c.moved(0, wave(t, 3.6, .1) * 1, () => {
    // Throwing arm, on the far side.
    c.turned(100, 96, swing * .07, () => {
      c.bend(
        Offset(98, 96),
        Offset(120, 110),
        Offset(140, 87),
        13,
        Ink.skinDeepDark,
      );
      c.stroke([Offset(98, 96), Offset(116, 101)], 19, Ink.purpleDark);
      c.oval(142, 85, 18, 15, Ink.skinDeepDark);
      c.stroke([Offset(144, 81), Offset(153, 79)], 5.5, Ink.skinDeepDark);
      c.stroke([Offset(146, 87), Offset(154, 87)], 5.5, Ink.skinDeepDark);
    });

    // Robe, blown back by the stride.
    c.shape(
      Ink.purple,
      (p) => p
        .moveTo(74, 78)
        .cubicTo(52, 84, 50, 116, 42, 142)
        .quadraticBezierTo(78, 154, 116, 143)
        .cubicTo(118, 116, 116, 84, 98, 78)
        .close(),
    );
    c.shape(
      Ink.purpleDark,
      (p) => p
        .moveTo(74, 78)
        .cubicTo(52, 84, 50, 116, 42, 142)
        .quadraticBezierTo(50, 146, 60, 147)
        .quadraticBezierTo(62, 108, 74, 78)
        .close(),
    );

    // Seed bag on its strap.
    c.stroke([Offset(101, 84), Offset(62, 122)], 6, Ink.woodDark);
    c.shape(
      Ink.sandDark,
      (p) => p
        .moveTo(50, 114)
        .lineTo(86, 114)
        .cubicTo(96, 134, 92, 146, 68, 146)
        .cubicTo(44, 146, 40, 134, 50, 114)
        .close(),
    );
    c.oval(68, 114, 36, 11, Ink.strawDark);
    c.oval(68, 112, 28, 9, Ink.straw);
    // Near arm holds it open.
    c.bend(
      Offset(72, 95),
      Offset(54, 108),
      Offset(82, 121),
      13,
      Ink.skinDeep,
    );
    c.stroke([Offset(73, 93), Offset(65, 103)], 19, Ink.purple);
    c.oval(84, 121, 16, 14, Ink.skinDeep);

    // Head in a headscarf.
    c.turned(88, 78, wave(t, 3.6, .15) * .03, () => {
      c.shape(
        Ink.straw,
        (p) => p
          .moveTo(64, 46)
          .cubicTo(56, 62, 60, 78, 50, 90)
          .quadraticBezierTo(70, 96, 84, 84)
          .lineTo(90, 50)
          .close(),
      );
      c.oval(91, 55, 47, 49, Ink.skinDeep);
      c.shape(
        Ink.hair,
        (p) => p
          .moveTo(72, 58)
          .quadraticBezierTo(80, 68, 94, 66)
          .quadraticBezierTo(108, 68, 114, 58)
          .cubicTo(116, 80, 106, 90, 95, 89)
          .cubicTo(78, 88, 70, 76, 72, 58)
          .close(),
      );
      c.shape(
        Ink.straw,
        (p) => p
          .moveTo(64, 68)
          .cubicTo(54, 22, 114, 14, 116, 45)
          .quadraticBezierTo(90, 36, 78, 48)
          .quadraticBezierTo(74, 60, 74, 72)
          .close(),
      );
      c.bend(
        Offset(64, 46),
        Offset(86, 27),
        Offset(114, 38),
        6,
        Ink.coral,
      );
      c.bend(
        Offset(92, 74),
        Offset(98, 80),
        Offset(105, 73),
        4,
        Ink.cream,
      );
      const open = blink(t, { offset: 2 });
      c.eye(
        88,
        54,
        open, {
        size: 10.5,
        lookX: .8,
        lookY: .3,
        lid: Ink.skinDeepDark
      });
      c.eye(
        105,
        54,
        open, {
        size: 10.5,
        lookX: .8,
        lookY: .3,
        lid: Ink.skinDeepDark
      });
      c.stroke([Offset(83, 46), Offset(93, 45)], 4, Ink.hair);
      c.stroke([Offset(101, 45), Offset(110, 46)], 4, Ink.hair);
      c.oval(100, 62, 12, 11, Ink.skinDeepDark);
    });
  });
}

/// Mark 2: he came lying on it, he leaves carrying it.
export function paintMat(c: Canvas, t: number): void {
  // An unhurried walk on the spot.
  const step = wave(t, 2.4, .12);
  const bob = -(step * step) * 2.5;

  function leg(hip: number, s: number, skin: string): void {
    const lift = Math.max(0.0, wave(t, 2.4, s > 0 ? .37 : .87)) * 5;
    const x = hip + step * s * 15;
    c.stroke([Offset(hip, 134 + bob), Offset(x, 157 - lift)], 14, skin);
    c.turned(x, 160 - lift, -lift * .03, () => _foot(c, x, 166 - lift, skin));
  }

  leg(88, -1, Ink.skinDark);
  leg(104, 1, Ink.skin);

  c.moved(0, bob, () => {
    // The waving arm, on the far side.
    c.turned(120, 94, wave(t, 2.4) * .1, () => {
      c.bend(
        Offset(114, 96),
        Offset(148, 104),
        Offset(154, 66),
        13,
        Ink.skinDark,
      );
      c.stroke([Offset(114, 96), Offset(131, 97)], 19, Ink.tealDark);
      c.oval(155, 60, 18, 19, Ink.skinDark);
      for (const [dx, dy] of [
        T(-8.0, -12.0),
        T(0.0, -15.0),
        T(8.0, -12.0),
      ]) {
        c.stroke(
          [Offset(155 + dx * .5, 57), Offset(155 + dx, 60 + dy)],
          5,
          Ink.skinDark,
        );
      }
      c.stroke([Offset(149, 62), Offset(142, 58)], 5, Ink.skinDark);
    });

    // Tunic.
    c.shape(
      Ink.teal,
      (p) => p
        .moveTo(82, 80)
        .cubicTo(60, 86, 62, 116, 58, 142)
        .quadraticBezierTo(96, 153, 132, 142)
        .cubicTo(130, 114, 132, 86, 110, 80)
        .close(),
    );
    c.shape(
      Ink.tealDark,
      (p) => p
        .moveTo(82, 80)
        .cubicTo(60, 86, 62, 116, 58, 142)
        .quadraticBezierTo(66, 145, 74, 146)
        .quadraticBezierTo(70, 108, 82, 80)
        .close(),
    );

    // Rolled mat, seen from its end, clamped under the near arm.
    c.turned(90, 122, -.12 + wave(t, 2.4, .2) * .015, () => {
      c.box(20, 109, 104, 28, 14, Ink.straw);
      c.box(34, 109, 9, 28, 1, Ink.coral);
      c.box(48, 109, 4, 28, 1, Ink.coral);
      c.box(98, 109, 6, 28, 1, Ink.coral);
      c.oval(122, 123, 24, 28, Ink.strawDark);
      c.oval(122, 123, 16, 19, Ink.strawLight);
      c.oval(122.5, 123, 8, 10, Ink.strawDark);
    });
    c.bend(
      Offset(80, 98),
      Offset(64, 130),
      Offset(88, 137),
      14,
      Ink.skin,
    );
    c.stroke([Offset(80, 96), Offset(75, 109)], 20, Ink.teal);
    c.oval(90, 136, 18, 15, Ink.skin);

    // Curly head with a grin.
    c.turned(98, 80, wave(t, 2.4, .1) * .035, () => {
      for (const [x, y, r] of [
        T(76.0, 56.0, 24.0),
        T(76.0, 40.0, 26.0),
        T(90.0, 28.0, 27.0),
        T(107.0, 28.0, 26.0),
        T(119.0, 38.0, 20.0),
      ]) {
        c.oval(x, y, r, r, Ink.hair);
      }
      c.oval(100, 56, 48, 50, Ink.skin);
      for (const [x, y, r] of [
        T(82.0, 34.0, 19.0),
        T(97.0, 29.0, 19.0),
        T(112.0, 32.0, 17.0),
      ]) {
        c.oval(x, y, r, r, Ink.hair);
      }
      c.oval(78, 60, 12, 14, Ink.skinDark);
      c.shape(
        Ink.dark,
        (p) => p
          .moveTo(92, 67)
          .quadraticBezierTo(107, 70, 119, 65)
          .quadraticBezierTo(116, 80, 105, 80)
          .quadraticBezierTo(94, 79, 92, 67)
          .close(),
      );
      c.shape(
        Ink.white,
        (p) => p
          .moveTo(93, 67.5)
          .quadraticBezierTo(107, 70, 118, 65.5)
          .lineTo(116, 70)
          .quadraticBezierTo(106, 74, 94, 71.5)
          .close(),
      );
      const open = blink(t, { offset: .5 });
      c.eye(96, 54, open, { size: 11, lookX: .6, lookY: -.1 });
      c.eye(114, 54, open, { size: 11, lookX: .6, lookY: -.1 });
      c.bend(
        Offset(90, 45),
        Offset(96, 41),
        Offset(102, 45),
        4,
        Ink.hair,
      );
      c.bend(
        Offset(110, 45),
        Offset(115, 41),
        Offset(120, 46),
        4,
        Ink.hair,
      );
      c.oval(108, 62, 12, 10, Ink.skinDark);
    });
  });
}

/// Matthew 5: a lamp on its stand, giving light to the whole house.
export function paintLamp(c: Canvas, t: number): void {
  const f = wave(t, 1.7) * .5 + wave(t, 2.9, .3) * .5;
  c.oval(142, 58, 104 + f * 4, 104 + f * 4, alpha(Ink.straw, .2));
  c.oval(142, 58, 72 + f * 5, 72 + f * 5, alpha(Ink.straw, .3));

  // Stand.
  c.stroke([Offset(92, 142), Offset(58, 161)], 11, Ink.woodDark);
  c.stroke([Offset(92, 142), Offset(126, 161)], 11, Ink.woodDark);
  c.box(82, 112, 20, 53, 7, Ink.wood);
  c.box(94, 112, 8, 53, 4, Ink.woodDark);
  c.box(77, 128, 30, 9, 4.5, Ink.woodLight);
  c.box(44, 110, 96, 12, 6, Ink.wood);
  c.box(44, 110, 96, 6, 3, Ink.woodLight);

  // Flame: rooted on the wick, only the tip wanders.
  const lean = wave(t, 2.3) * 3 + wave(t, 3.7, .4) * 2;
  const tall = f * 3;
  c.shape(
    Ink.coral,
    (p) => p
      .moveTo(142, 82)
      .cubicTo(120, 78, 128, 54, 142 + lean, 28 - tall)
      .cubicTo(154, 52, 166, 76, 142, 82)
      .close(),
  );
  c.shape(
    Ink.straw,
    (p) => p
      .moveTo(142, 81)
      .cubicTo(128, 77, 134, 60, 142 + lean * .6, 44 - tall)
      .cubicTo(150, 60, 157, 76, 142, 81)
      .close(),
  );
  c.oval(142, 74, 9, 12, Ink.cream);

  // Clay lamp: handle, bowl and spout.
  c.drawCircle(Offset(40, 88), 12, line(Ink.coralDark, 8));
  c.stroke([Offset(136, 86), Offset(142, 79)], 5, Ink.dark);
  c.shape(
    Ink.coral,
    (p) => p
      .moveTo(42, 82)
      .quadraticBezierTo(82, 66, 116, 82)
      .quadraticBezierTo(130, 86, 146, 80)
      .quadraticBezierTo(156, 80, 152, 90)
      .cubicTo(138, 106, 120, 112, 88, 112)
      .cubicTo(56, 112, 40, 102, 42, 82)
      .close(),
  );
  c.shape(
    Ink.coralDark,
    (p) => p
      .moveTo(43, 92)
      .cubicTo(62, 104, 122, 104, 152, 90)
      .cubicTo(138, 106, 120, 112, 88, 112)
      .cubicTo(60, 112, 46, 104, 43, 92)
      .close(),
  );
  c.oval(80, 79, 32, 9, Ink.coralDark);
  c.oval(80, 79.5, 20, 5, Ink.dark);
}

/// Mark 15-16: three empty crosses on the hill while the sun comes up.
export function paintCross(c: Canvas, t: number): void {
  const rise = wave(t, 14) * 5;
  c.save();
  c.clipRect(Rect.fromLTWH(0, 0, 200, 158));
  c.moved(0, -rise, () => {
    c.oval(100, 104, 150, 150, alpha(Ink.straw, .18));
    c.oval(
      100,
      104,
      116 + wave(t, 5) * 3,
      116 + wave(t, 5) * 3,
      alpha(Ink.straw, .32),
    );
    c.oval(100, 104, 82, 82, Ink.straw);
  });
  c.restore();

  function cross(x: number, top: number, foot: number, w: number, arm: number, lean: number): void {
    c.turned(x, foot, lean, () => {
      c.box(x - w / 2, top, w, foot - top, 3, Ink.woodDark);
      c.box(x - w / 2, top, w * .62, foot - top, 3, Ink.wood);
      const y = top + (foot - top) * .26;
      c.box(x - arm, y, arm * 2, w, 3, Ink.woodDark);
      c.box(x - arm, y, arm * 2, w * .62, 3, Ink.wood);
    });
  }

  cross(46, 72, 146, 10, 20, -.015);
  cross(154, 72, 146, 10, 20, .015);
  cross(100, 28, 134, 13, 30, 0);

  // Hill.
  c.shape(
    Ink.leaf,
    (p) => p
      .moveTo(12, 168)
      .cubicTo(30, 134, 66, 122, 100, 122)
      .cubicTo(134, 122, 170, 134, 188, 168)
      .quadraticBezierTo(100, 184, 12, 168)
      .close(),
  );
  c.shape(
    Ink.leafDark,
    (p) => p
      .moveTo(188, 168)
      .cubicTo(174, 142, 150, 130, 126, 125)
      .cubicTo(150, 142, 128, 156, 86, 175.5)
      .quadraticBezierTo(140, 177, 188, 168)
      .close(),
  );
  for (const [x, y] of [T(74.0, 142.0), T(118.0, 146.0), T(92.0, 161.0)]) {
    const s = wave(t, 4.2, x / 80) * 1.5;
    c.stroke([Offset(x, y), Offset(x - 5 + s, y - 8)], 3, Ink.leafDark);
    c.stroke([Offset(x + 3, y), Offset(x + 5 + s, y - 9)], 3, Ink.leafDark);
  }
  _flower(c, 38, 166, 18, wave(t, 4) * 2, Ink.coral);
  _flower(c, 54, 169, 13, wave(t, 4, .2) * 1.6, Ink.cream);
  _flower(c, 160, 168, 16, wave(t, 4, .5) * 2, Ink.cream);
}

/// Matthew 28: the stone rolled away and nobody there.
export function paintTomb(c: Canvas, t: number): void {
  // Rock.
  c.shape(
    Ink.stoneDark,
    (p) => p
      .moveTo(12, 166)
      .cubicTo(10, 118, 22, 96, 38, 82)
      .cubicTo(44, 46, 76, 24, 106, 28)
      .cubicTo(138, 30, 154, 56, 162, 78)
      .cubicTo(180, 98, 188, 130, 188, 166)
      .quadraticBezierTo(100, 178, 12, 166)
      .close(),
  );
  c.shape(
    Ink.stone,
    (p) => p
      .moveTo(12, 166)
      .cubicTo(10, 118, 22, 96, 38, 82)
      .cubicTo(44, 46, 76, 24, 106, 28)
      .cubicTo(130, 40, 142, 66, 146, 92)
      .cubicTo(152, 120, 150, 150, 150, 171)
      .quadraticBezierTo(80, 174, 12, 166)
      .close(),
  );
  c.stroke([Offset(34, 104), Offset(44, 98)], 4, Ink.stoneDark);
  c.stroke([Offset(102, 48), Offset(112, 53)], 4, Ink.stoneDark);
  // Green on the ledge.
  c.oval(84, 30, 34, 13, Ink.leafDark);
  c.oval(70, 34, 24, 13, Ink.leaf);
  c.oval(98, 28, 22, 12, Ink.leaf);

  // The doorway, with light breathing inside.
  function arch(inset: number): Path { return new Path()
    .moveTo(46 + inset, 168)
    .lineTo(46 + inset, 104)
    .cubicTo(46 + inset, 62 + inset, 114 - inset, 62 + inset, 114 - inset, 104)
    .lineTo(114 - inset, 168)
    .close(); }
  const g = wave(t, 5);
  c.drawPath(arch(0), fill(Ink.stoneDark));
  c.drawPath(arch(6), fill(Ink.strawDark));
  c.within(arch(6), () => {
    c.oval(80, 128, 66 + g * 3, 96 + g * 4, Ink.straw);
    c.oval(80, 134, 44 + g * 3, 70 + g * 4, Ink.strawLight);
    // The ledge with the folded linen.
    c.box(48, 144, 64, 26, 2, Ink.stone);
    c.box(48, 144, 64, 6, 2, Ink.stoneLight);
    c.box(62, 132, 36, 13, 5, Ink.cream);
    c.box(62, 139, 36, 6, 3, Ink.creamDark);
  });
  c.shape(
    alpha(Ink.straw, .4 + g * .1),
    (p) => p
      .moveTo(52, 168)
      .lineTo(108, 168)
      .lineTo(122, 179)
      .lineTo(40, 179)
      .close(),
  );

  // The round stone, set aside.
  c.oval(150, 134, 72, 72, Ink.stoneDark);
  c.oval(146, 134, 68, 70, Ink.stoneLight);
  c.bend(
    Offset(119, 140),
    Offset(124, 156),
    Offset(140, 161),
    4,
    Ink.stone,
  );
  c.stroke([Offset(134, 118), Offset(143, 113)], 4, Ink.stone);
  c.stroke([Offset(152, 134), Offset(162, 129)], 4, Ink.stone);
  c.stroke([Offset(138, 141), Offset(144, 138)], 4, Ink.stone);

  _bird(
    c,
    148,
    101 - now(t, { every: 5, length: .7 }) * 5,
    t, {
    nod: wave(t, 4.4) * .06
  });

  _flower(c, 24, 170, 24, wave(t, 4) * 2, Ink.coral);
  _flower(c, 38, 173, 16, wave(t, 4, .2) * 2, Ink.purple);
  _flower(c, 180, 172, 18, wave(t, 4, .5) * 2, Ink.coral);
}

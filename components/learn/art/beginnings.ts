// Generated from the app's path_art/art_beginnings.dart; numbers must stay identical to it.
import { type Canvas, Ink, Offset, Path, Radius, Rect, alpha, blink, fill, line, now, wave, type ArtPainter } from './kit';

/** A Dart record. */
const T = <A extends unknown[]>(...items: A): A => items;

export const beginningsArt: Record<string, ArtPainter> = {
  'creation': paintCreation,
  'tree': paintTree,
  'ark': paintArk,
  'tent': paintTent,
  'coat': paintCoat,
  'basket': paintBasket,
  'bush': paintBush,
  'shepherd': paintShepherd,
  'jug': paintJug,
};

/// A pointed leaf that grows from ([x], [y]) towards [angle] (0 = right).
function _leaf(c: Canvas, x: number, y: number, len: number, w: number, angle: number, color: string): void {
  c.turned(x, y, angle, () => {
    c.shape(
      color,
      (p) => p
        .moveTo(x, y)
        .quadraticBezierTo(x + len * .35, y - w, x + len, y)
        .quadraticBezierTo(x + len * .35, y + w, x, y)
        .close(),
    );
  });
}

/// A flame tongue standing on ([x], [y]); its tip leans by [lean].
function _flame(c: Canvas, x: number, y: number, w: number, h: number, lean: number, color: string): void {
  c.shape(
    color,
    (p) => p
      .moveTo(x + lean, y - h)
      .cubicTo(
        x + lean * .4 + w * .1,
        y - h * .7,
        x + w * .62,
        y - h * .5,
        x + w * .5,
        y - h * .2,
      )
      .cubicTo(
        x + w * .42,
        y + h * .04,
        x - w * .42,
        y + h * .04,
        x - w * .5,
        y - h * .2,
      )
      .cubicTo(
        x - w * .58,
        y - h * .5,
        x + lean * .4 - w * .16,
        y - h * .6,
        x + lean,
        y - h,
      )
      .close(),
  );
}

/// Two eyes, brows and a nose around ([x], [y]), the middle between the eyes.
function _face(c: Canvas, x: number, y: number, open: number, { shade, brow, gap = 9, size = 10, lookX = 0, lookY = 0, browLift = 0 }: { shade: string; brow: string; gap?: number; size?: number; lookX?: number; lookY?: number; browLift?: number }): void {
  c.eye(x - gap, y, open, { size: size, lookX: lookX, lookY: lookY, lid: shade });
  c.eye(x + gap, y, open, { size: size, lookX: lookX, lookY: lookY, lid: shade });
  const by = y - size * .95 - browLift;
  c.bend(
    Offset(x - gap - 5, by + 1),
    Offset(x - gap, by - 3),
    Offset(x - gap + 5, by + 1),
    3.4,
    brow,
  );
  c.bend(
    Offset(x + gap - 5, by + 1),
    Offset(x + gap, by - 3),
    Offset(x + gap + 5, by + 1),
    3.4,
    brow,
  );
  c.oval(x + lookX * 2, y + size * .75, 8.5, 10, shade);
}

/// A sandalled foot, toes at the front.
function _foot(c: Canvas, x: number, skin: string): void {
  c.box(x - 9, 156, 18, 9, 4.5, skin);
  c.box(x - 10, 162, 20, 5, 2.5, Ink.woodDark);
  c.stroke([Offset(x - 1, 157), Offset(x + 4, 162)], 3, Ink.woodDark);
}

/// Genesis 1: a young hill with the first plant and bird, sun and moon above.
export function paintCreation(c: Canvas, t: number): void {
  const drift = wave(t, 9);
  // Sun and moon take turns rising.
  c.moved(drift * 3, -drift * 6, () => {
    c.turned(46, 44, t * .12, () => {
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        c.stroke(
          [
            Offset(46 + Math.cos(a) * 25, 44 + Math.sin(a) * 25),
            Offset(46 + Math.cos(a) * 30, 44 + Math.sin(a) * 30),
          ],
          5.5,
          Ink.straw,
        );
      }
    });
    c.oval(46, 44, 39, 39, Ink.straw);
    c.oval(41, 39, 16, 14, Ink.strawLight);
  });
  c.moved(-drift * 3, drift * 6, () => {
    c.shape(
      Ink.purple,
      (p) => p
        .moveTo(150, 24)
        .arcToPoint(
          Offset(169, 61), {
          radius: Radius.circular(21),
          largeArc: true,
          clockwise: false
        })
        .arcToPoint(Offset(150, 24), { radius: Radius.circular(23) })
        .close(),
    );
    c.twinkle(170, 38, 8 + wave(t, 3) * 1.2, Ink.straw);
    c.twinkle(118, 30, 5 - wave(t, 3.4) * .8, Ink.straw);
  });

  // Hill.
  const hill = new Path()
    .moveTo(18, 162)
    .quadraticBezierTo(100, 74, 182, 162)
    .quadraticBezierTo(184, 172, 172, 172)
    .lineTo(28, 172)
    .quadraticBezierTo(16, 172, 18, 162)
    .close();
  c.drawPath(hill, fill(Ink.leaf));
  c.within(hill, () => {
    c.oval(168, 186, 130, 76, Ink.leafDark);
    c.oval(34, 190, 90, 50, Ink.leafDark);
  });
  c.oval(52, 146, 8, 8, Ink.cream);
  c.oval(52, 146, 3.6, 3.6, Ink.straw);
  c.oval(104, 150, 8, 8, Ink.cream);
  c.oval(104, 150, 3.6, 3.6, Ink.straw);

  // Sprout.
  c.oval(80, 124, 34, 13, Ink.woodDark);
  c.turned(80, 122, wave(t, 4.4) * .05, () => {
    c.bend(
      Offset(80, 122),
      Offset(76, 104),
      Offset(81, 88),
      6,
      Ink.leafDark,
    );
    _leaf(c, 80, 94, 34, 17, -2.55 + wave(t, 4.4, .1) * .05, Ink.leaf);
    _leaf(c, 80, 92, 38, 19, -.65 - wave(t, 4.4, .1) * .05, Ink.leafDark);
  });

  // Bird, with a small hop now and then.
  const hop = now(t, { every: 5.6, length: .9 });
  c.moved(0, -hop * 6, () => {
    c.stroke([Offset(131, 122), Offset(131, 130)], 3, Ink.strawDark);
    c.stroke([Offset(140, 122), Offset(140, 133)], 3, Ink.strawDark);
    c.shape(
      Ink.coralDark,
      (p) => p
        .moveTo(146, 106)
        .lineTo(168, 98)
        .quadraticBezierTo(170, 106, 164, 109)
        .lineTo(148, 120)
        .close(),
    );
    c.oval(136, 108, 38, 34, Ink.coral);
    c.shape(
      Ink.strawDark,
      (p) => p
        .moveTo(119, 97)
        .lineTo(108, 103)
        .lineTo(120, 107)
        .close(),
    );
    c.turned(136, 106, -hop * .5 + wave(t, 3.6) * .03, () => {
      _leaf(c, 134, 108, 25, 14, .25, Ink.coralDark);
    });
    c.eye(127, 101, blink(t), { size: 9, lookX: -.5, lid: Ink.coralDark });
  });
}

/// Genesis 3: the tree in the garden and the sly one round its trunk.
export function paintTree(c: Canvas, t: number): void {
  const sway = wave(t, 5.2);
  // The snake's far side, seen past the trunk.
  c.stroke([Offset(122, 146), Offset(80, 130)], 13, Ink.purpleDark);
  // Trunk with two boughs and roots.
  c.shape(
    Ink.wood,
    (p) => p
      .moveTo(88, 92)
      .quadraticBezierTo(92, 140, 72, 167)
      .quadraticBezierTo(100, 172, 128, 167)
      .quadraticBezierTo(110, 140, 114, 92)
      .close(),
  );
  c.shape(
    Ink.woodDark,
    (p) => p
      .moveTo(104, 92)
      .quadraticBezierTo(102, 144, 112, 169)
      .lineTo(128, 167)
      .quadraticBezierTo(110, 140, 114, 92)
      .close(),
  );

  // Crown: dark mass behind, lighter clumps in front.
  c.moved(
    0,
    -5,
    () => c.turned(100, 110, sway * .014, () => {
      c.oval(56, 78, 72, 56, Ink.leafDark);
      c.oval(146, 78, 72, 56, Ink.leafDark);
      c.oval(102, 84, 80, 46, Ink.leafDark);
      c.moved(sway * 1.2, 0, () => {
        c.oval(66, 60, 72, 58, Ink.leaf);
        c.oval(136, 58, 74, 58, Ink.leaf);
        c.oval(102, 44, 74, 56, Ink.leaf);
        c.oval(100, 68, 60, 36, Ink.leaf);
      });
      for (const [x, y, s] of [
        T(48.0, 70.0, 0.0),
        T(80.0, 44.0, .3),
        T(112.0, 72.0, .6),
        T(142.0, 44.0, .2),
        T(158.0, 78.0, .8),
        T(76.0, 86.0, .5),
      ]) {
        c.turned(x, y - 10, wave(t, 3.8, s) * .12, () => {
          c.stroke([Offset(x, y - 10), Offset(x, y - 5)], 3, Ink.woodDark);
          c.oval(x, y, 15, 15, Ink.coral);
          c.oval(x - 3, y - 3, 4.5, 4.5, Ink.cream);
        });
      }
    }),
  );

  // Snake in front: tail on the grass, two coils, head round the corner.
  const peek = wave(t, 4.6);
  c.drawPath(
    new Path()
      .moveTo(40, 160)
      .quadraticBezierTo(52, 170, 64, 161)
      .quadraticBezierTo(74, 152, 122, 146),
    line(Ink.purple, 13),
  );
  const head = Offset(155 + peek * 2, 125 - peek * 1.5);
  c.drawPath(
    new Path()
      .moveTo(80, 130)
      .cubicTo(100, 132, 116, 134, 128, 130)
      .quadraticBezierTo(138, 128, head.dx - 4, head.dy),
    line(Ink.purple, 13),
  );
  for (const [x, y] of [
    T(62.0, 162.0),
    T(84.0, 152.0),
    T(104.0, 149.0),
    T(98.0, 131.5),
    T(118.0, 131.5),
  ]) {
    c.oval(x, y, 7, 6, Ink.purpleDark);
  }
  const flick = now(t, { every: 3.6, length: .8, offset: .4 });
  c.moved(head.dx - 150, head.dy - 118, () => {
    if (flick > .02) {
      const x = 164 + flick * 13;
      c.stroke([Offset(162, 121), Offset(x, 122)], 2.6, Ink.coral);
      c.stroke(
        [
          Offset(x + 4 * flick, 118.5),
          Offset(x, 122),
          Offset(x + 4 * flick, 125.5),
        ],
        2.4,
        Ink.coral,
      );
    }
    c.oval(153, 116, 32, 23, Ink.purple);
    // Heavy, slanted lids make it sly.
    for (const [x, tilt] of [T(148.0, .22), T(161.0, -.22)]) {
      c.oval(x, 109, 16, 17, Ink.purple);
      c.eye(
        x,
        109,
        blink(t, { every: 5 }), {
        size: 11,
        lookX: .6,
        lookY: .3,
        lid: Ink.purpleDark
      });
      c.turned(
        x,
        109,
        tilt,
        () => c.shape(
          Ink.purpleDark,
          (p) => p
            .addArc(
              Rect.fromCenter({center: Offset(x, 108), width: 14, height: 15 }),
              Math.PI,
              Math.PI,
            )
            .close(),
        ),
      );
    }
    c.bend(
      Offset(148, 121),
      Offset(158, 126),
      Offset(166, 118),
      2.4,
      Ink.purpleDark,
    );
  });
}

/// One layer of water from x 12 to 188 with a rolling top.
function _sea(c: Canvas, top: number, shift: number, color: string): void {
  c.shape(color, (p) => {
    p.moveTo(12, top + 10);
    for (let x = 12.0; x <= 188; x += 4) {
      const edge = Math.min(1.0, Math.min(x - 12, 188 - x) / 16);
      p.lineTo(
        x,
        top + (1 - edge) * 10 + Math.sin(x / 28 * Math.PI + shift) * 3.4,
      );
    }
    p.quadraticBezierTo(190, 178, 160, 178);
    p.lineTo(40, 178);
    p.quadraticBezierTo(10, 178, 12, top + 10);
    p.close();
  });
}

/// Genesis 8: the ark afloat, with company on deck and the dove coming back.
export function paintArk(c: Canvas, t: number): void {
  _sea(c, 146, 1 - wave(t, 6) * .9, Ink.blueDark);
  c.moved(
    0,
    wave(t, 4.6) * 2,
    () => c.turned(100, 150, wave(t, 4.6, .2) * .025, () => {
      // Giraffe behind the rail.
      c.turned(50, 120, wave(t, 5.2, .4) * .03, () => {
        c.stroke([Offset(52, 120), Offset(46, 58)], 17, Ink.straw);
        for (const [x, y] of [T(50.0, 74.0), T(45.0, 88.0), T(54.0, 98.0)]) {
          c.oval(x, y, 9, 10, Ink.wood);
        }
        c.stroke([Offset(44, 46), Offset(42, 34)], 4, Ink.wood);
        c.stroke([Offset(53, 46), Offset(54, 34)], 4, Ink.wood);
        c.oval(42, 33, 7, 7, Ink.woodDark);
        c.oval(54, 33, 7, 7, Ink.woodDark);
        _leaf(c, 56, 49, 16, 8, -.2, Ink.strawDark);
        c.oval(47, 52, 26, 24, Ink.straw);
        c.oval(35, 60, 27, 17, Ink.strawLight);
        c.oval(27, 57, 3, 3.6, Ink.woodDark);
        c.eye(
          43,
          48,
          blink(t, { offset: 1 }), {
          size: 9,
          lookX: -.5,
          lid: Ink.woodDark
        });
      });
      // Elephant on the other side.
      c.turned(154, 116, wave(t, 5.6) * .025, () => {
        c.drawPath(
          new Path()
            .moveTo(164, 102)
            .cubicTo(180, 104, 185, 98, 184 + wave(t, 5.6) * 2, 78),
          line(Ink.stone, 10),
        );
        c.oval(156, 96, 40, 40, Ink.stone);
        c.oval(142, 96, 24, 32, Ink.stoneDark);
        c.eye(
          163,
          90,
          blink(t, { offset: 2.3 }), {
          size: 9,
          lookX: .5,
          lid: Ink.stoneDark
        });
      });
      // Cabin, roof and Noah at the window.
      c.box(72, 80, 62, 44, 4, Ink.woodLight);
      c.box(118, 80, 16, 44, 4, Ink.wood);
      c.shape(
        Ink.coral,
        (p) => p
          .moveTo(62, 84)
          .lineTo(78, 58)
          .lineTo(128, 58)
          .lineTo(144, 84)
          .close(),
      );
      c.stroke([Offset(64, 83), Offset(142, 83)], 5, Ink.coralDark);
      c.box(84, 88, 32, 34, 14, Ink.woodDark);
      c.oval(100, 105, 22, 24, Ink.skin);
      c.oval(100, 98, 24, 10, Ink.hairGrey);
      c.oval(100, 115, 26, 16, Ink.hairGrey);
      c.eye(95, 105, blink(t), { size: 6, lid: Ink.skinDark });
      c.eye(105, 105, blink(t), { size: 6, lid: Ink.skinDark });
      c.oval(100, 109, 5.5, 6, Ink.skinDark);
      // Hull.
      const hull = new Path()
        .moveTo(18, 104)
        .quadraticBezierTo(100, 132, 182, 104)
        .quadraticBezierTo(180, 158, 140, 168)
        .lineTo(60, 168)
        .quadraticBezierTo(20, 158, 18, 104)
        .close();
      c.drawPath(hull, fill(Ink.wood));
      c.within(hull, () => {
        c.bend(
          Offset(14, 122),
          Offset(100, 150),
          Offset(186, 122),
          3,
          Ink.woodDark,
        );
        c.bend(
          Offset(14, 137),
          Offset(100, 165),
          Offset(186, 137),
          3,
          Ink.woodDark,
        );
      });
      c.bend(
        Offset(20, 106),
        Offset(100, 133),
        Offset(180, 106),
        8,
        Ink.woodLight,
      );
    }),
  );
  _sea(c, 154, wave(t, 6) * 1.1, Ink.blue);
  c.bend(
    Offset(44 + wave(t, 6) * 3, 167),
    Offset(54 + wave(t, 6) * 3, 162),
    Offset(64 + wave(t, 6) * 3, 167),
    3,
    Ink.blueLight,
  );
  c.bend(
    Offset(122 - wave(t, 6) * 3, 169),
    Offset(132 - wave(t, 6) * 3, 164),
    Offset(142 - wave(t, 6) * 3, 169),
    3,
    Ink.blueLight,
  );

  // Dove with the olive twig.
  c.moved(wave(t, 7) * 4, wave(t, 3.5) * 2.5, () => {
    const flap = wave(t, 1.4) * .3;
    c.turned(148, 38, flap, () => _leaf(c, 146, 40, 32, 13, -1.0, Ink.stone));
    c.shape(
      Ink.stoneLight,
      (p) => p
        .moveTo(156, 36)
        .lineTo(178, 34)
        .lineTo(174, 41)
        .lineTo(178, 48)
        .lineTo(154, 48)
        .close(),
    );
    c.oval(148, 42, 30, 18, Ink.stoneLight);
    c.oval(133, 35, 17, 16, Ink.stoneLight);
    c.turned(
      150,
      40,
      -flap,
      () => _leaf(c, 144, 42, 32, 14, -.75, Ink.stoneDark),
    );
    c.oval(131, 34, 3.6, 4, Ink.dark);
    c.bend(
      Offset(123, 38),
      Offset(116, 40),
      Offset(111, 46),
      2.4,
      Ink.leafDark,
    );
    _leaf(c, 119, 39, 11, 5, -2.2, Ink.leaf);
    _leaf(c, 115, 42, 11, 5, 1.3, Ink.leaf);
    _leaf(c, 112, 45, 10, 5, 2.8, Ink.leaf);
    c.shape(
      Ink.strawDark,
      (p) => p
        .moveTo(127, 33)
        .lineTo(119, 38)
        .lineTo(127, 40)
        .close(),
    );
  });
}

/// Genesis 15: Abraham before his tent, counting stars.
export function paintTent(c: Canvas, t: number): void {
  for (const [x, y, r, s] of [
    T(118.0, 34.0, 9.0, .2),
    T(144.0, 22.0, 7.0, .55),
    T(178.0, 30.0, 13.0, 0.0),
    T(88.0, 46.0, 7.0, .8),
    T(30.0, 40.0, 8.0, .4),
    T(96.0, 20.0, 5.0, .7),
  ]) {
    c.twinkle(x, y, r * (1 + wave(t, 3.4, s) * .18), Ink.straw);
  }
  // Ridge tent: side cloth, front, opening.
  c.stroke([Offset(54, 70), Offset(54, 48)], 6, Ink.woodDark);
  c.stroke([Offset(132, 76), Offset(132, 56)], 6, Ink.woodDark);
  const side = new Path()
    .moveTo(54, 56)
    .quadraticBezierTo(94, 72, 132, 62)
    .quadraticBezierTo(146, 116, 172, 156)
    .lineTo(168, 164)
    .lineTo(56, 166)
    .close();
  c.drawPath(side, fill(Ink.coralDark));
  c.within(side, () => {
    c.stroke([Offset(66, 92), Offset(160, 92)], 6, Ink.straw);
    c.stroke([Offset(66, 134), Offset(180, 134)], 8, Ink.straw);
  });
  const front = new Path()
    .moveTo(54, 56)
    .quadraticBezierTo(68, 116, 102, 160)
    .quadraticBezierTo(104, 166, 98, 166)
    .lineTo(14, 166)
    .quadraticBezierTo(8, 166, 11, 159)
    .quadraticBezierTo(42, 116, 54, 56)
    .close();
  c.drawPath(front, fill(Ink.coral));
  c.shape(
    Ink.purpleDark,
    (p) => p
      .moveTo(54, 80)
      .quadraticBezierTo(62, 128, 82, 166)
      .lineTo(30, 166)
      .quadraticBezierTo(46, 128, 54, 80)
      .close(),
  );
  const flap = wave(t, 5) * 1.6;
  c.shape(
    Ink.sand,
    (p) => p
      .moveTo(54, 80)
      .quadraticBezierTo(50, 126, 40 + flap, 140)
      .quadraticBezierTo(36, 154, 38 + flap, 166)
      .lineTo(24, 166)
      .quadraticBezierTo(44, 126, 54, 80)
      .close(),
  );

  // Abraham on his rug.
  c.box(106, 160, 84, 9, 4.5, Ink.purple);
  c.scaled(148, 164, 1, 1 + wave(t, 3.8) * .012, () => {
    // Pointing arm, behind the head.
    c.turned(166, 122, wave(t, 5) * .05, () => {
      c.stroke([Offset(181, 92), Offset(184, 80)], 4.5, Ink.skin);
      c.oval(180, 94, 12, 12, Ink.skin);
      c.stroke([Offset(164, 124), Offset(177, 103)], 16, Ink.tealDark);
    });
    c.shape(
      Ink.teal,
      (p) => p
        .moveTo(148, 100)
        .cubicTo(172, 100, 176, 126, 180, 146)
        .cubicTo(190, 154, 188, 164, 176, 164)
        .lineTo(120, 164)
        .cubicTo(108, 164, 106, 154, 116, 146)
        .cubicTo(120, 126, 124, 100, 148, 100)
        .close(),
    );
    // Crossed knees.
    c.shape(
      Ink.tealDark,
      (p) => p
        .moveTo(114, 152)
        .quadraticBezierTo(148, 140, 182, 152)
        .quadraticBezierTo(186, 164, 174, 164)
        .lineTo(122, 164)
        .quadraticBezierTo(110, 164, 114, 152)
        .close(),
    );
    c.turned(148, 104, .1 + wave(t, 6) * .025, () => {
      // Scarf behind, face, beard, scarf over.
      c.box(125, 66, 46, 52, 20, Ink.sandDark);
      c.oval(148, 86, 38, 40, Ink.skin);
      c.shape(
        Ink.hairGrey,
        (p) => p
          .moveTo(129, 90)
          .quadraticBezierTo(148, 96, 167, 90)
          .cubicTo(170, 116, 160, 134, 147, 138)
          .cubicTo(134, 132, 126, 114, 129, 90)
          .close(),
      );
      c.oval(148, 101, 13, 6, Ink.skinDark);
      c.bend(
        Offset(136, 99),
        Offset(142, 92),
        Offset(148, 96),
        6,
        Ink.hairGreyDark,
      );
      c.bend(
        Offset(160, 99),
        Offset(154, 92),
        Offset(148, 96),
        6,
        Ink.hairGreyDark,
      );
      _face(
        c,
        148,
        83,
        blink(t), {
        shade: Ink.skinDark,
        brow: Ink.hairGrey,
        lookX: .4,
        lookY: -.9,
        browLift: 1
      });
      c.shape(
        Ink.sand,
        (p) => p
          .moveTo(125, 86)
          .cubicTo(122, 52, 174, 52, 171, 86)
          .quadraticBezierTo(166, 72, 148, 72)
          .quadraticBezierTo(130, 72, 125, 86)
          .close(),
      );
      c.bend(
        Offset(127, 75),
        Offset(148, 64),
        Offset(169, 75),
        5,
        Ink.purple,
      );
    });
    // Other hand on the knee.
    c.bend(
      Offset(128, 122),
      Offset(116, 136),
      Offset(126, 148),
      14,
      Ink.tealDark,
    );
    c.oval(130, 150, 12, 11, Ink.skin);
  });
}

const _stripes = [Ink.coral, Ink.straw, Ink.teal, Ink.purple, Ink.blue];

/// Genesis 37: Joseph and his new robe.
export function paintCoat(c: Canvas, t: number): void {
  const sway = wave(t, 4.4);
  _foot(c, 86, Ink.skinDeep);
  _foot(c, 114, Ink.skinDeep);
  c.turned(100, 164, sway * .022, () => {
    // Wide sleeves, thrown open; the hands first.
    for (const side of [-1.0, 1.0]) {
      c.save();
      c.translate(100 + side * 17, 100);
      c.scale(side, 1);
      c.rotate(-.3 + wave(t, 4.4, side > 0 ? .1 : .3) * .05);
      c.oval(57, -1, 17, 16, Ink.skinDeep);
      c.stroke([Offset(58, -5), Offset(58, -12)], 5.5, Ink.skinDeep);
      const sleeve = new Path()
        .moveTo(-8, -10)
        .lineTo(48, -17)
        .quadraticBezierTo(53, -17, 53, -12)
        .lineTo(53, 14)
        .quadraticBezierTo(53, 20, 47, 19)
        .lineTo(-8, 10)
        .close();
      c.within(sleeve, () => {
        for (let i = 0; i < 6; i++) {
          c.drawRect(
            Rect.fromLTWH(-10.0 + i * 11, -20, 11.6, 42),
            fill(_stripes[(i + 2) % 5]),
          );
        }
      });
      c.restore();
    }
    // Robe with fanned stripes.
    const hem = sway * 2.5;
    const robe = new Path()
      .moveTo(84, 84)
      .quadraticBezierTo(100, 78, 116, 84)
      .cubicTo(128, 92, 134, 126, 150 + hem, 150)
      .quadraticBezierTo(152 + hem, 158, 144 + hem, 157)
      .quadraticBezierTo(100, 162, 56 + hem, 157)
      .quadraticBezierTo(48 + hem, 157, 50 + hem, 150)
      .cubicTo(66, 126, 72, 92, 84, 84)
      .close();
    c.within(robe, () => {
      for (let i = 0; i < 9; i++) {
        const a = -57.0 + i * 12.7;
        c.shape(
          _stripes[i % 5],
          (p) => p
            .moveTo(100 + a * .34, 76)
            .lineTo(100 + (a + 13.2) * .34, 76)
            .lineTo(100 + a + 13.2 + hem, 170)
            .lineTo(100 + a + hem, 170)
            .close(),
        );
      }
      c.bend(
        Offset(46 + hem, 153),
        Offset(100 + hem, 160),
        Offset(154 + hem, 153),
        7,
        Ink.cream,
      );
    });
    c.bend(
      Offset(74, 118),
      Offset(100, 128),
      Offset(126, 118),
      8,
      Ink.woodDark,
    );
    c.box(95, 117, 10, 12, 3, Ink.strawLight);

    // Head held high.
    c.turned(100, 82, -sway * .03, () => {
      c.box(91, 72, 18, 17, 8, Ink.skinDeepDark);
      c.oval(77, 58, 10, 12, Ink.skinDeepDark);
      c.oval(123, 58, 10, 12, Ink.skinDeepDark);
      for (const [x, y, r] of [
        T(80.0, 44.0, 20.0),
        T(90.0, 33.0, 22.0),
        T(107.0, 31.0, 24.0),
        T(120.0, 43.0, 20.0),
        T(100.0, 40.0, 40.0),
      ]) {
        c.oval(x, y, r, r, Ink.hair);
      }
      c.oval(100, 58, 43, 45, Ink.skinDeep);
      c.shape(
        Ink.hair,
        (p) => p
          .moveTo(78, 52)
          .cubicTo(78, 28, 122, 28, 122, 52)
          .quadraticBezierTo(114, 40, 104, 44)
          .quadraticBezierTo(90, 48, 78, 52)
          .close(),
      );
      _face(
        c,
        100,
        58,
        blink(t), {
        shade: Ink.skinDeepDark,
        brow: Ink.hair,
        lookX: .3,
        lookY: -.3
      });
      c.shape(
        Ink.white,
        (p) => p
          .moveTo(92, 70)
          .quadraticBezierTo(101, 73, 110, 69)
          .quadraticBezierTo(108, 76.5, 101, 76.5)
          .quadraticBezierTo(94, 76, 92, 70)
          .close(),
      );
    });
  });
}

/// Exodus 2: the basket between the reeds.
export function paintBasket(c: Canvas, t: number): void {
  function reed(x: number, top: number, lean: number, s: number, cattail: boolean): void {
    c.turned(x, 156, wave(t, 5, s) * .025, () => {
      c.bend(
        Offset(x, 156),
        Offset(x, 110),
        Offset(x + lean, top),
        5,
        Ink.leafDark,
      );
      if (cattail) {
        c.stroke(
          [Offset(x + lean * .94, top + 5), Offset(x + lean * .78, top + 26)],
          11,
          Ink.woodDark,
        );
      }
    });
  }

  // Water, reeds behind.
  c.oval(100, 154, 176, 46, Ink.blue);
  reed(26, 44, -6, 0, true);
  reed(46, 24, 4, .2, true);
  reed(156, 30, -2, .5, true);
  reed(176, 52, 6, .7, true);
  c.turned(
    36,
    156,
    wave(t, 5, .1) * .03,
    () => _leaf(c, 36, 156, 92, 11, -1.72, Ink.leaf),
  );
  c.turned(
    166,
    156,
    wave(t, 5, .6) * .03,
    () => _leaf(c, 166, 156, 98, 11, -1.42, Ink.leaf),
  );

  c.moved(
    0,
    wave(t, 4.4) * 1.8,
    () => c.turned(100, 150, wave(t, 4.4, .25) * .028, () => {
      // Hood behind the head.
      c.shape(
        Ink.woodDark,
        (p) => p
          .moveTo(42, 122)
          .cubicTo(36, 62, 84, 52, 104, 78)
          .lineTo(98, 122)
          .close(),
      );
      c.bend(
        Offset(46, 112),
        Offset(46, 64),
        Offset(101, 75),
        9,
        Ink.wood,
      );
      // Pillow, baby, blanket.
      c.oval(78, 108, 54, 26, Ink.creamDark);
      c.scaled(110, 118, 1, 1 + wave(t, 3.4) * .035, () => {
        c.shape(
          Ink.coral,
          (p) => p
            .moveTo(84, 124)
            .cubicTo(84, 84, 146, 84, 152, 124)
            .close(),
        );
      });
      c.oval(80, 98, 42, 42, Ink.cream);
      c.oval(81, 100, 32, 32, Ink.skin);
      c.bend(
        Offset(78, 86),
        Offset(86, 84),
        Offset(83, 91),
        3.4,
        Ink.hair,
      );
      c.bend(
        Offset(69, 100),
        Offset(73, 104),
        Offset(77, 100),
        2.6,
        Ink.hair,
      );
      c.bend(
        Offset(85, 100),
        Offset(89, 104),
        Offset(93, 100),
        2.6,
        Ink.hair,
      );
      c.oval(81, 105, 5.5, 5, Ink.skinDark);
      c.bend(
        Offset(77, 110),
        Offset(81, 113),
        Offset(85, 110),
        2.4,
        Ink.skinDark,
      );
      c.oval(70, 107, 6, 4, alpha(Ink.coral, .5));
      c.oval(92, 107, 6, 4, alpha(Ink.coral, .5));

      // Woven hull.
      const hull = new Path()
        .moveTo(38, 116)
        .lineTo(162, 116)
        .cubicTo(162, 150, 146, 162, 128, 162)
        .lineTo(72, 162)
        .cubicTo(54, 162, 38, 150, 38, 116)
        .close();
      c.drawPath(hull, fill(Ink.wood));
      c.within(hull, () => {
        const weave = new Path();
        for (let row = 0; row < 3; row++) {
          for (let x = 34.0 + (row % 2 === 1 ? 11 : 0); x < 166; x += 22) {
            weave
              .moveTo(x + 4, 129.0 + row * 11)
              .lineTo(x + 14, 129.0 + row * 11);
          }
        }
        c.drawPath(weave, line(Ink.woodDark, 5));
      });
      c.stroke([Offset(38, 117), Offset(162, 117)], 10, Ink.woodLight);
    }),
  );

  // Water in front with rings that widen gently.
  const ring = wave(t, 4.4);
  c.shape(
    Ink.blue,
    (p) => p
      .moveTo(18, 162)
      .quadraticBezierTo(60, 146 + ring, 100, 150)
      .quadraticBezierTo(140, 154 - ring, 182, 162)
      .quadraticBezierTo(150, 178, 100, 177)
      .quadraticBezierTo(50, 178, 18, 162)
      .close(),
  );
  c.bend(
    Offset(46 - ring * 3, 158),
    Offset(100, 168),
    Offset(154 + ring * 3, 158),
    3,
    Ink.blueLight,
  );
  c.bend(
    Offset(76 - ring * 3, 170),
    Offset(100, 173),
    Offset(124 + ring * 3, 170),
    3,
    Ink.blueLight,
  );
  _leaf(c, 24, 168, 40, 7, -1.9 + wave(t, 5, .3) * .03, Ink.leafDark);
  _leaf(c, 24, 168, 34, 7, -1.2 + wave(t, 5, .4) * .03, Ink.leaf);
}

/// Exodus 3: the bush that burns and stays green; sandals off.
export function paintBush(c: Canvas, t: number): void {
  // Flames behind.
  for (const [x, w, h, s] of [
    T(42.0, 42.0, 78.0, .1),
    T(124.0, 42.0, 82.0, .6),
    T(62.0, 48.0, 108.0, .35),
    T(104.0, 48.0, 104.0, .8),
    T(83.0, 58.0, 128.0, 0.0),
  ]) {
    _flame(
      c,
      x,
      146,
      w,
      h * (1 + wave(t, 2.8, s) * .04),
      wave(t, 3.4, s) * 4 + (x - 83) * .08,
      Ink.coral,
    );
  }
  for (const [x, w, h, s] of [
    T(52.0, 32.0, 70.0, .3),
    T(114.0, 32.0, 68.0, .7),
    T(83.0, 42.0, 98.0, .15),
  ]) {
    _flame(
      c,
      x,
      142,
      w,
      h * (1 + wave(t, 2.6, s) * .05),
      wave(t, 3, s) * 4,
      Ink.straw,
    );
  }
  // Stems.
  c.stroke([Offset(83, 164), Offset(83, 120)], 9, Ink.woodDark);
  c.stroke([Offset(80, 162), Offset(54, 132)], 7, Ink.woodDark);
  c.stroke([Offset(86, 162), Offset(112, 132)], 7, Ink.woodDark);
  c.stroke([Offset(83, 130), Offset(83, 98)], 6, Ink.woodDark);
  c.stroke([Offset(72, 138), Offset(58, 108)], 6, Ink.woodDark);
  c.stroke([Offset(94, 138), Offset(108, 108)], 6, Ink.woodDark);
  // Leaves, whole and green.
  for (const [x, y, a, d] of [
    T(58.0, 110.0, -2.75, 0),
    T(58.0, 108.0, -1.85, 1),
    T(108.0, 110.0, -.4, 0),
    T(108.0, 108.0, -1.3, 1),
    T(83.0, 100.0, -2.2, 1),
    T(83.0, 100.0, -.95, 1),
    T(83.0, 98.0, -1.57, 0),
    T(52.0, 132.0, -2.9, 1),
    T(54.0, 126.0, -2.2, 1),
    T(114.0, 132.0, -.25, 1),
    T(112.0, 126.0, -.95, 1),
    T(68.0, 122.0, -1.95, 0),
    T(98.0, 122.0, -1.2, 0),
    T(60.0, 140.0, 2.9, 0),
    T(106.0, 140.0, .2, 0),
    T(62.0, 134.0, -2.6, 0),
    T(104.0, 134.0, -.55, 0),
    T(76.0, 134.0, -2.3, 1),
    T(90.0, 134.0, -.85, 1),
    T(83.0, 134.0, -1.57, 0),
    T(74.0, 144.0, -2.9, 0),
    T(92.0, 144.0, -.25, 0),
  ]) {
    _leaf(
      c,
      x,
      y,
      32,
      15,
      a + wave(t, 4.2, x / 70) * .04,
      d === 1 ? Ink.leafDark : Ink.leaf,
    );
  }
  // Small flames in front.
  for (const [x, y, h, s] of [
    T(60.0, 128.0, 26.0, .2),
    T(106.0, 126.0, 26.0, .65),
    T(83.0, 146.0, 28.0, .45),
  ]) {
    const k = 1 + wave(t, 2.4, s) * .08;
    _flame(c, x, y, 16, h * k, wave(t, 3, s) * 2.5, Ink.straw);
    _flame(c, x, y - 1, 8, h * .5 * k, wave(t, 3, s) * 1.2, Ink.cream);
  }
  // Sandals.
  for (const x of [150.0, 172.0]) {
    c.turned(x, 156, x < 160 ? -.08 : .08, () => {
      c.oval(x, 158, 19, 32, Ink.woodDark);
      c.oval(x, 155.5, 19, 31, Ink.woodLight);
      c.stroke(
        [Offset(x - 8, 156), Offset(x, 146), Offset(x + 8, 156)],
        4.5,
        Ink.coralDark,
      );
    });
  }
}

/// A shepherd at ease, and the sheep that never stops chewing.
export function paintShepherd(c: Canvas, t: number): void {
  const breathe = 1 + wave(t, 3.8) * .012;
  _foot(c, 56, Ink.skin);
  _foot(c, 84, Ink.skin);
  // Staff.
  c.drawPath(
    new Path()
      .moveTo(28, 166)
      .lineTo(28, 44)
      .cubicTo(28, 14, 54, 20, 48, 42),
    line(Ink.wood, 7),
  );
  c.scaled(70, 160, 1, breathe, () => {
    c.shape(
      Ink.blue,
      (p) => p
        .moveTo(70, 82)
        .cubicTo(98, 82, 98, 116, 104, 150)
        .quadraticBezierTo(104, 160, 94, 160)
        .lineTo(46, 160)
        .quadraticBezierTo(36, 160, 36, 150)
        .cubicTo(42, 116, 42, 82, 70, 82)
        .close(),
    );
    // Open cloak down both sides.
    c.shape(
      Ink.blueDark,
      (p) => p
        .moveTo(82, 84)
        .cubicTo(98, 88, 98, 116, 104, 150)
        .quadraticBezierTo(104, 160, 94, 160)
        .lineTo(82, 160)
        .quadraticBezierTo(90, 120, 82, 84)
        .close(),
    );
    c.stroke([Offset(44, 126), Offset(97, 126)], 7, Ink.straw);
    // Left arm to the staff.
    c.bend(
      Offset(50, 102),
      Offset(36, 118),
      Offset(32, 100),
      15,
      Ink.blueDark,
    );
    c.oval(28, 91, 15, 14, Ink.skin);
    c.turned(70, 84, .04 + wave(t, 6.2) * .03, () => {
      c.box(45, 40, 50, 56, 20, Ink.sandDark);
      c.oval(70, 62, 41, 43, Ink.skin);
      c.shape(
        Ink.hair,
        (p) => p
          .moveTo(49, 64)
          .quadraticBezierTo(70, 72, 91, 64)
          .cubicTo(92, 86, 82, 96, 70, 96)
          .cubicTo(58, 96, 48, 86, 49, 64)
          .close(),
      );
      c.oval(70, 77, 16, 7, Ink.skinDark);
      c.bend(
        Offset(59, 75),
        Offset(66, 69),
        Offset(70, 72),
        5,
        Ink.hair,
      );
      c.bend(
        Offset(81, 75),
        Offset(74, 69),
        Offset(70, 72),
        5,
        Ink.hair,
      );
      _face(
        c,
        70,
        59,
        blink(t), {
        shade: Ink.skinDark,
        brow: Ink.hair,
        lookX: .7,
        lookY: .3
      });
      c.shape(
        Ink.sand,
        (p) => p
          .moveTo(45, 64)
          .cubicTo(42, 26, 98, 26, 95, 64)
          .quadraticBezierTo(90, 47, 70, 47)
          .quadraticBezierTo(50, 47, 45, 64)
          .close(),
      );
      c.bend(
        Offset(47, 51),
        Offset(70, 38),
        Offset(93, 51),
        5.5,
        Ink.coral,
      );
    });
  });

  // Sheep.
  for (const x of [122.0, 136.0, 158.0, 170.0]) {
    c.box(x, 146, 8, 20, 4, Ink.hair);
  }
  c.scaled(148, 150, 1 + wave(t, 3.4, .3) * .012, 1, () => {
    for (const [x, y, r] of [
      T(126.0, 134.0, 30.0),
      T(138.0, 122.0, 32.0),
      T(158.0, 122.0, 32.0),
      T(170.0, 134.0, 30.0),
      T(132.0, 144.0, 28.0),
      T(164.0, 144.0, 28.0),
      T(148.0, 138.0, 44.0),
    ]) {
      c.oval(x, y, r, r, Ink.creamDark);
    }
  });
  // Hand on the sheep's back.
  c.bend(
    Offset(91, 101),
    Offset(100, 114),
    Offset(114, 113),
    15,
    Ink.blueDark,
  );
  c.oval(123, 115, 15, 13, Ink.skin);
  const chew = wave(t, 1.5);
  c.moved(
    4,
    0,
    () => c.turned(156, 130, wave(t, 5.4) * .04, () => {
      _leaf(c, 142, 112, 18, 9, 2.8, Ink.hair);
      _leaf(c, 170, 112, 18, 9, .34, Ink.hair);
      c.oval(156 + chew * 1.8, 133 + Math.abs(chew) * .8, 21, 16, Ink.skinDeepDark);
      c.oval(156, 118, 28, 34, Ink.hair);
      c.stroke(
        [Offset(162 + chew * 2, 134), Offset(172 + chew * 3, 130)],
        3,
        Ink.leaf,
      );
      c.oval(156, 129, 20, 14, Ink.skinDeepDark);
      c.oval(152, 127, 3, 3, Ink.dark);
      c.oval(160, 127, 3, 3, Ink.dark);
      c.eye(
        149,
        114,
        blink(t, { offset: 2 }), {
        size: 10,
        lookX: -.4,
        lid: Ink.stone
      });
      c.eye(
        163,
        114,
        blink(t, { offset: 2 }), {
        size: 10,
        lookX: -.4,
        lid: Ink.stone
      });
      for (const [x, y, r] of [
        T(147.0, 101.0, 15.0),
        T(156.0, 98.0, 17.0),
        T(165.0, 101.0, 15.0),
      ]) {
        c.oval(x, y, r, r, Ink.cream);
      }
    }),
  );
}

/// The woman at the well, her jug on her shoulder.
export function paintJug(c: Canvas, t: number): void {
  // Well frame and swinging bucket.
  c.stroke([Offset(116, 124), Offset(116, 58)], 8, Ink.woodDark);
  c.stroke([Offset(176, 124), Offset(176, 58)], 8, Ink.woodDark);
  c.stroke([Offset(108, 58), Offset(184, 58)], 9, Ink.wood);
  c.oval(146, 118, 76, 20, Ink.stoneDark);
  c.oval(146, 119, 60, 12, Ink.dark);
  c.turned(148, 58, wave(t, 3.8) * .06, () => {
    c.stroke([Offset(148, 58), Offset(148, 80)], 3.5, Ink.sandDark);
    c.bend(
      Offset(137, 90),
      Offset(148, 70),
      Offset(159, 90),
      3,
      Ink.stoneDark,
    );
    c.shape(
      Ink.woodLight,
      (p) => p
        .moveTo(135, 88)
        .lineTo(161, 88)
        .lineTo(158, 109)
        .quadraticBezierTo(148, 113, 138, 109)
        .close(),
    );
    c.stroke([Offset(137, 97), Offset(159, 97)], 3.5, Ink.woodDark);
  });
  // Round wall of stones.
  const wall = new Path()
    .moveTo(108, 118)
    .quadraticBezierTo(146, 138, 184, 118)
    .lineTo(182, 160)
    .quadraticBezierTo(146, 176, 110, 160)
    .close();
  c.drawPath(wall, fill(Ink.stone));
  c.within(wall, () => {
    for (const [x, y, w] of [
      T(104.0, 134.0, 24.0),
      T(131.0, 138.0, 28.0),
      T(162.0, 135.0, 26.0),
      T(112.0, 150.0, 30.0),
      T(146.0, 153.0, 28.0),
      T(177.0, 149.0, 20.0),
    ]) {
      c.box(x, y, w, 11, 5, x < 140 ? Ink.stoneLight : Ink.stoneDark);
    }
  });
  c.bend(
    Offset(109, 121),
    Offset(146, 139),
    Offset(183, 121),
    9,
    Ink.stoneLight,
  );

  // Woman.
  _foot(c, 52, Ink.skinDeep);
  _foot(c, 78, Ink.skinDeep);
  c.turned(66, 162, wave(t, 4.8) * .014, () => {
    c.shape(
      Ink.purple,
      (p) => p
        .moveTo(66, 88)
        .cubicTo(90, 88, 90, 118, 98, 150)
        .quadraticBezierTo(99, 160, 90, 160)
        .lineTo(42, 160)
        .quadraticBezierTo(33, 160, 34, 150)
        .cubicTo(42, 118, 42, 88, 66, 88)
        .close(),
    );
    c.shape(
      Ink.purpleDark,
      (p) => p
        .moveTo(60, 126)
        .quadraticBezierTo(76, 140, 74, 160)
        .lineTo(90, 160)
        .quadraticBezierTo(99, 160, 98, 150)
        .quadraticBezierTo(92, 128, 88, 112)
        .close(),
    );
    c.stroke([Offset(45, 122), Offset(88, 122)], 7, Ink.straw);
    // Hand on the rim.
    c.bend(
      Offset(84, 104),
      Offset(94, 122),
      Offset(105, 120),
      14,
      Ink.purpleDark,
    );
    c.oval(113, 121, 14, 12, Ink.skinDeep);

    // Veil behind, head, veil over.
    c.turned(70, 92, wave(t, 5.6, .1) * .025, () => {
      c.shape(
        Ink.coralDark,
        (p) => p
          .moveTo(47, 64)
          .cubicTo(46, 100, 50, 108, 58, 112)
          .lineTo(86, 112)
          .cubicTo(94, 104, 96, 90, 95, 64)
          .close(),
      );
      c.oval(72, 70, 40, 43, Ink.skinDeep);
      c.shape(
        Ink.hair,
        (p) => p
          .moveTo(52, 68)
          .cubicTo(52, 44, 92, 44, 92, 68)
          .quadraticBezierTo(86, 56, 72, 54)
          .quadraticBezierTo(60, 58, 52, 68)
          .close(),
      );
      _face(
        c,
        73,
        70,
        blink(t), {
        shade: Ink.skinDeepDark,
        brow: Ink.hair,
        lookX: .6,
        lookY: .1
      });
      c.bend(
        Offset(66, 83),
        Offset(74, 89),
        Offset(82, 82),
        3,
        Ink.skinDeepDark,
      );
      c.shape(
        Ink.coral,
        (p) => p
          .moveTo(46, 82)
          .cubicTo(38, 30, 100, 30, 96, 80)
          .cubicTo(92, 54, 80, 50, 71, 50)
          .cubicTo(58, 52, 54, 68, 56, 94)
          .quadraticBezierTo(48, 92, 46, 82)
          .close(),
      );
    });
    // Jug on the shoulder, arm round it.
    c.turned(34, 96, -.16 + wave(t, 4.8, .15) * .02, () => {
      c.box(23, 42, 22, 9, 4, Ink.woodDark);
      c.box(27, 46, 14, 16, 3, Ink.wood);
      c.bend(
        Offset(26, 54),
        Offset(12, 56),
        Offset(17, 70),
        4.5,
        Ink.woodDark,
      );
      c.oval(34, 76, 38, 42, Ink.wood);
      c.bend(
        Offset(18, 70),
        Offset(34, 78),
        Offset(50, 70),
        4,
        Ink.woodLight,
      );
    });
    c.bend(
      Offset(50, 104),
      Offset(24, 116),
      Offset(22, 98),
      14,
      Ink.purpleDark,
    );
    c.oval(23, 88, 13, 14, Ink.skinDeep);
  });
}

// Port of the app's path_art/art_reading_sill.dart; numbers must stay identical to it.
import { type Canvas, Ink, Offset, Path, Rect, alpha, fill, line, wave } from './kit';

/** A Dart record. */
const T = <A extends unknown[]>(...items: A): A => items;

// A reading place that is still in use: the book lies open on a stone sill,
// its ribbon hanging, an olive sprig beside it and the lamp still burning.
// On the same 200 x 200 board as the drawings beside the path, in their flat
// two-tone shading; only the flame moves.
export function paintReadingSill(c: Canvas, t: number): void {
  c.moved(0, -6, () => {
    // Where the stone stands on the floor.
    c.oval(100, 177, 164, 9, alpha(Ink.dark, .18));
    archWindow(c);
    sill(c);
    olive(c);
    book(c);
    lamp(c, t);
  });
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

function arch(left: number, right: number, top: number, bottom: number): Path {
  const r = (right - left) / 2;
  return new Path()
    .moveTo(left, bottom)
    .lineTo(left, top + r)
    .arcToPoint(Offset(right, top + r), { radius: r })
    .lineTo(right, bottom)
    .close();
}

function archWindow(c: Canvas): void {
  // Stone surround, the right side in shade.
  const surround = arch(36, 164, 8, 154);
  c.drawPath(surround, fill(Ink.creamDark));
  c.within(surround, () => {
    c.drawRect(Rect.fromLTWH(100, 0, 70, 160), fill(Ink.sand));
  });

  const opening = arch(46, 154, 18, 154);
  c.drawPath(opening, fill(Ink.blueLight));
  c.within(opening, () => {
    // Two hills and two cypresses.
    c.shape(
      Ink.leaf,
      (p) => p
        .moveTo(46, 112)
        .cubicTo(70, 94, 100, 106, 120, 124)
        .lineTo(120, 154)
        .lineTo(46, 154)
        .close(),
    );
    for (const [x, top] of [T(112.0, 90.0), T(124.0, 104.0)]) {
      c.shape(
        Ink.leafDark,
        (p) => p
          .moveTo(x, top)
          .cubicTo(x + 9, top + 16, x + 8, 134, x, 138)
          .cubicTo(x - 8, 134, x - 9, top + 16, x, top)
          .close(),
      );
    }
    c.shape(
      Ink.leafDark,
      (p) => p
        .moveTo(46, 140)
        .cubicTo(80, 132, 110, 122, 154, 114)
        .lineTo(154, 154)
        .lineTo(46, 154)
        .close(),
    );
    // The depth of the wall, along the left of the opening.
    // (Dart's Path.combine difference: everything here except the inner arch.)
    const depth = new Path().addRect(Rect.fromLTWH(0, 0, 200, 200));
    depth.d.addPath(arch(52, 164, 23, 170).d);
    c.ctx.fillStyle = Ink.sandDark;
    c.ctx.fill(depth.d, 'evenodd');
  });
}

// The wooden sill on its stone footing, which everything rests on.
function sill(c: Canvas): void {
  // Footing, flat on the floor.
  c.box(30, 160, 140, 18, 3, Ink.stone);
  c.drawRect(Rect.fromLTWH(30, 160, 140, 5), fill(Ink.stoneDark));
  c.stroke([Offset(77, 168), Offset(77, 175)], 1.6, Ink.stoneDark);
  c.stroke([Offset(126, 168), Offset(126, 175)], 1.6, Ink.stoneDark);
  // Board.
  c.box(10, 150, 180, 13, 3, Ink.woodDark);
  c.box(10, 150, 180, 7, 3, Ink.wood);
  // Where the jar, the book and the lamp stand on it.
  c.oval(26, 154, 28, 4, Ink.woodDark);
  c.oval(83, 154, 100, 5, Ink.woodDark);
  c.oval(144, 153.5, 34, 4, Ink.woodDark);
}

// An olive sprig in a small jar.
function olive(c: Canvas): void {
  c.moved(-4, 0, () => {
    const stem = mix(Ink.leafDark, Ink.woodDark, .5);
    c.bend(
      Offset(30, 136),
      Offset(27, 108),
      Offset(35, 78),
      2,
      stem,
    );
    c.bend(
      Offset(29, 134),
      Offset(24, 118),
      Offset(12, 102),
      1.8,
      stem,
    );
    for (const [x, y, a, color] of [
      T(35.0, 78.0, -1.25, Ink.leaf),
      T(32.0, 88.0, -2.55, Ink.leafDark),
      T(31.0, 91.0, -.55, Ink.leaf),
      T(29.0, 103.0, -2.6, Ink.leaf),
      T(29.0, 107.0, -.5, Ink.leafDark),
      T(28.0, 119.0, -.7, Ink.leaf),
      T(12.0, 102.0, -2.1, Ink.leaf),
      T(16.0, 106.0, -.9, Ink.leafDark),
      T(19.0, 111.0, 2.9, Ink.leafDark),
    ]) {
      leaf(c, x, y, a, color);
    }
  });
  // The jar.
  c.save();
  c.translate(-4, 0);
  c.shape(
    Ink.teal,
    (p) => p
      .moveTo(24, 131)
      .lineTo(36, 131)
      .cubicTo(36, 136, 45, 137, 44, 144)
      .cubicTo(43, 150, 40, 153, 38, 154)
      .lineTo(22, 154)
      .cubicTo(20, 153, 17, 150, 16, 144)
      .cubicTo(15, 137, 24, 136, 24, 131)
      .close(),
  );
  c.shape(
    Ink.tealDark,
    (p) => p
      .moveTo(32, 131)
      .lineTo(36, 131)
      .cubicTo(36, 136, 45, 137, 44, 144)
      .cubicTo(43, 150, 40, 153, 38, 154)
      .lineTo(30, 154)
      .cubicTo(38, 147, 37, 138, 32, 131)
      .close(),
  );
  c.box(22.5, 128.5, 15, 4, 2, Ink.tealDark);
  c.bend(
    Offset(21, 144),
    Offset(21, 139),
    Offset(25, 137),
    1.8,
    Ink.tealLight,
  );
  c.restore();
}

// A slim olive leaf from ([x], [y]) towards [angle] (0 = right).
function leaf(c: Canvas, x: number, y: number, angle: number, color: string): void {
  c.turned(x, y, angle, () => {
    c.shape(
      color,
      (p) => p
        .moveTo(x, y)
        .quadraticBezierTo(x + 6, y - 4.4, x + 14, y)
        .quadraticBezierTo(x + 6, y + 4.4, x, y)
        .close(),
    );
  });
}

// The open book, its pages arching up from the spine.
function book(c: Canvas): void {
  const spine = 83.0;
  // Cover, showing around the pages.
  c.shape(
    Ink.tealDark,
    (p) => p
      .moveTo(spine - 40, 128)
      .quadraticBezierTo(spine - 20, 121, spine, 130)
      .quadraticBezierTo(spine + 20, 121, spine + 40, 128)
      .lineTo(spine + 47, 153)
      .quadraticBezierTo(spine + 22, 149, spine, 156)
      .quadraticBezierTo(spine - 22, 149, spine - 47, 153)
      .close(),
  );
  for (const side of [-1.0, 1.0]) {
    const x = (d: number) => spine + side * d;
    // The stack of leaves under the open page.
    c.shape(
      Ink.sandDark,
      (p) => p
        .moveTo(x(0), 139)
        .lineTo(x(43), 143)
        .lineTo(x(44), 150)
        .quadraticBezierTo(x(22), 146, x(0), 153)
        .close(),
    );
    const page = () => new Path()
      .moveTo(x(0), 128)
      .cubicTo(x(8), 119, x(26), 119, x(38), 123)
      .lineTo(x(43), 147)
      .cubicTo(x(28), 142, x(12), 142, x(0), 150)
      .close();
    c.drawPath(page(), fill(Ink.cream));
    c.within(page(), () => {
      // The curve down into the fold.
      c.drawRect(
        Rect.fromLTWH(spine - 7, 110, 14, 46),
        fill(Ink.creamDark),
      );
    });
    // Lines of text, following the arch of the page.
    for (let i = 0; i < 4; i++) {
      const y = 127.5 + i * 4.4;
      const end = i === 3 ? 24.0 : 34.0 + i * .9;
      c.bend(
        Offset(x(7), y + 1),
        Offset(x(19), y - 3),
        Offset(x(end), y - .5),
        1.3,
        mix(Ink.sandDark, Ink.woodDark, .25),
      );
    }
  }
  // The ribbon that keeps the place, over the edge of the ledge.
  const sway = 0;
  c.shape(
    Ink.coral,
    (p) => p
      .moveTo(spine - .5, 129)
      .cubicTo(spine + 4, 140, spine + 3, 150, spine + 6, 156)
      .quadraticBezierTo(spine + 8, 166, spine + 6 + sway, 179)
      .lineTo(spine + 9.5 + sway, 176)
      .lineTo(spine + 13 + sway, 179)
      .quadraticBezierTo(spine + 15, 164, spine + 11, 154)
      .cubicTo(spine + 8, 147, spine + 9, 138, spine + 3, 129)
      .close(),
  );
  c.bend(
    Offset(spine + 6, 156),
    Offset(spine + 9, 160),
    Offset(spine + 10.5 + sway * .5, 171),
    1.6,
    Ink.coralDark,
  );
}

// A brass oil lamp with a glass chimney.
function lamp(c: Canvas, t: number): void {
  const x = 144.0;
  const flicker = wave(t, 1.3) * .6 + wave(t, .47) * .4;
  // Foot and reservoir.
  c.shape(
    Ink.strawDark,
    (p) => p
      .moveTo(x - 7, 143)
      .lineTo(x + 7, 143)
      .lineTo(x + 13, 153)
      .lineTo(x - 13, 153)
      .close(),
  );
  c.oval(x, 137, 34, 17, Ink.strawDark);
  c.within(
    new Path().addOval(
      Rect.fromCenter({ center: Offset(x, 137), width: 34, height: 17 }),
    ),
    () => c.oval(x - 6, 133, 34, 14, Ink.straw),
  );
  c.bend(
    Offset(x - 11, 134),
    Offset(x - 7, 131),
    Offset(x - 1, 130.5),
    1.8,
    Ink.strawLight,
  );
  c.box(x - 8, 124, 16, 7, 2.5, Ink.woodDark);

  const glass = new Path()
    .moveTo(x - 7, 125)
    .cubicTo(x - 16, 112, x - 11, 104, x - 6.5, 96)
    .lineTo(x - 6.5, 87)
    .lineTo(x + 6.5, 87)
    .lineTo(x + 6.5, 96)
    .cubicTo(x + 11, 104, x + 16, 112, x + 7, 125)
    .close();
  c.drawPath(glass, fill(Ink.cream));
  // The flame inside it.
  flame(c, x + flicker * .5, 121, 9, 20 + flicker * 1.6, Ink.coral);
  flame(c, x + flicker * .3, 121, 6.4, 14 + flicker, Ink.straw);
  flame(c, x, 121, 3.4, 8, Ink.strawLight);

  c.drawPath(glass, line(Ink.stone, 1.6));
  c.bend(
    Offset(x - 8, 118),
    Offset(x - 11, 111),
    Offset(x - 5.5, 101),
    1.6,
    alpha(Ink.white, .8),
  );
  c.box(x - 8, 84.5, 16, 3.5, 1.75, Ink.strawDark);
}

// A flame standing on ([x], [y]), pointed at the top and round below.
function flame(c: Canvas, x: number, y: number, w: number, h: number, color: string): void {
  c.shape(
    color,
    (p) => p
      .moveTo(x, y - h)
      .cubicTo(
        x + w * .15,
        y - h * .65,
        x + w * .5,
        y - h * .45,
        x + w * .5,
        y - h * .22,
      )
      .cubicTo(
        x + w * .5,
        y + h * .07,
        x - w * .5,
        y + h * .07,
        x - w * .5,
        y - h * .22,
      )
      .cubicTo(x - w * .5, y - h * .45, x - w * .15, y - h * .65, x, y - h)
      .close(),
  );
}

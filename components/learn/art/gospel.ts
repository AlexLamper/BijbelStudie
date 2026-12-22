// Generated from the app's path_art/art_gospel.dart; numbers must stay identical to it.
import { type Canvas, Ink, Offset, alpha, blink, now, wave } from './kit';

/** A Dart record. */
const T = <A extends unknown[]>(...items: A): A => items;

/// Luke 2: the manger, with a lamb beside it and the star above.
export function paintManger(c: Canvas, t: number): void {
  // Star, with a tail towards the manger.
  const glow = 1 + wave(t, 3.2) * .1;
  c.shape(
    alpha(Ink.strawLight, .35),
    (p) => p
      .moveTo(92, 38)
      .lineTo(56, 96)
      .lineTo(128, 96)
      .lineTo(100, 38)
      .close(),
  );
  c.turned(96, 30, wave(t, 6.4) * .06, () => {
    c.twinkle(96, 30, 21 * glow, Ink.straw);
    c.turned(96, 30, .785, () => c.twinkle(96, 30, 12 * glow, Ink.strawLight));
  });

  // Crossed legs.
  c.stroke([Offset(52, 163), Offset(76, 122)], 10, Ink.woodDark);
  c.stroke([Offset(132, 163), Offset(108, 122)], 10, Ink.woodDark);
  c.stroke([Offset(50, 122), Offset(74, 163)], 10, Ink.wood);
  c.stroke([Offset(134, 122), Offset(110, 163)], 10, Ink.wood);

  // Hay behind, then the wrapped bundle that breathes.
  c.oval(92, 101, 108, 34, Ink.strawDark);
  for (const [x, y, dx] of [
    T(44.0, 98.0, -9.0),
    T(58.0, 91.0, -5.0),
    T(128.0, 91.0, 6.0),
    T(141.0, 98.0, 9.0),
  ]) {
    c.stroke(
      [Offset(x, y + 8), Offset(x + dx + wave(t, 4, x / 90) * 1.5, y - 10)],
      5,
      Ink.straw,
    );
  }
  c.scaled(92, 104, 1, 1 + wave(t, 3.6) * .025, () => {
    c.shape(
      Ink.cream,
      (p) => p
        .moveTo(54, 104)
        .cubicTo(52, 80, 72, 72, 90, 76)
        .cubicTo(116, 78, 134, 88, 132, 106)
        .close(),
    );
    c.shape(
      Ink.creamDark,
      (p) => p
        .moveTo(78, 76)
        .quadraticBezierTo(96, 86, 92, 106)
        .lineTo(102, 106)
        .quadraticBezierTo(106, 86, 90, 76)
        .close(),
    );
    c.shape(
      Ink.creamDark,
      (p) => p
        .moveTo(110, 82)
        .quadraticBezierTo(120, 92, 117, 106)
        .lineTo(125, 106)
        .quadraticBezierTo(127, 92, 117, 84)
        .close(),
    );
  });
  // Hay in front of the bundle.
  c.oval(92, 108, 116, 18, Ink.straw);

  // Trough: two planks, wider at the top.
  c.shape(
    Ink.wood,
    (p) => p
      .moveTo(30, 104)
      .lineTo(154, 104)
      .quadraticBezierTo(158, 104, 156, 109)
      .lineTo(145, 138)
      .quadraticBezierTo(143, 142, 138, 142)
      .lineTo(46, 142)
      .quadraticBezierTo(41, 142, 39, 138)
      .lineTo(28, 109)
      .quadraticBezierTo(26, 104, 30, 104)
      .close(),
  );
  c.shape(
    Ink.woodLight,
    (p) => p
      .moveTo(30, 104)
      .lineTo(154, 104)
      .quadraticBezierTo(158, 104, 156, 109)
      .lineTo(155, 112)
      .lineTo(29, 112)
      .lineTo(28, 109)
      .quadraticBezierTo(26, 104, 30, 104)
      .close(),
  );
  c.stroke([Offset(38, 125), Offset(146, 125)], 3, Ink.woodDark);
  for (const [x, dx] of [
    T(50.0, -4.0),
    T(74.0, 3.0),
    T(116.0, -3.0),
    T(136.0, 5.0),
  ]) {
    c.stroke([Offset(x, 105), Offset(x + dx, 118)], 4.5, Ink.straw);
  }

  // The lamb, nodding now and then.
  const nod = now(t, { every: 5, length: 1.4 }) * .16;
  c.box(151, 148, 6, 18, 3, Ink.dark);
  c.box(172, 148, 6, 18, 3, Ink.dark);
  c.scaled(165, 154, 1 + wave(t, 3.6, .3) * .015, 1, () => {
    for (const [x, y, r] of [
      T(152.0, 142.0, 19.0),
      T(164.0, 136.0, 22.0),
      T(177.0, 142.0, 19.0),
      T(164.0, 148.0, 26.0),
    ]) {
      c.oval(x, y, r, r, Ink.cream);
    }
  });
  c.turned(156, 134, nod, () => {
    c.oval(139, 119, 11, 6, Ink.dark);
    c.oval(150, 126, 21, 25, Ink.dark);
    c.oval(153, 114, 20, 13, Ink.cream);
    c.eye(
      147,
      124,
      blink(t), {
      size: 7.5,
      lookX: -.6,
      lookY: -.3,
      lid: Ink.stone
    });
  });
}

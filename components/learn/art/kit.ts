// Port of the app's path_art/art_kit.dart: palette, motion and canvas helpers.
// Dart's Canvas and Path are mirrored closely so the drawings translate line by line.

/** One drawing on a 200 x 200 board; `t` is in seconds and `t === 0` is a good still. */
export type ArtPainter = (c: Canvas, t: number) => void;

/** Where feet, hulls and table legs stand on the 200 x 200 board. */
export const artFloor = 166;

export const Ink = {
  teal: '#2BB5A5',
  tealDark: '#0F8579',
  tealLight: '#9BE3D9',
  skin: '#D99A72',
  skinDark: '#C07F58',
  skinDeep: '#A9683F',
  skinDeepDark: '#8E5432',
  hair: '#4A3428',
  hairGrey: '#B9BEC6',
  hairGreyDark: '#9AA1AC',
  wood: '#C08248',
  woodDark: '#9A6233',
  woodLight: '#DDA869',
  straw: '#F4C95D',
  strawDark: '#DFAA38',
  strawLight: '#FBDF93',
  cream: '#FBF3E4',
  creamDark: '#E7D8BD',
  coral: '#EE7B62',
  coralDark: '#D25F48',
  purple: '#9A83D8',
  purpleDark: '#7C64BE',
  blue: '#5CA9E6',
  blueDark: '#3F88C5',
  blueLight: '#B5DBF7',
  leaf: '#66B36B',
  leafDark: '#46904F',
  stone: '#B4BAC5',
  stoneDark: '#9098A6',
  stoneLight: '#D3D8E0',
  sand: '#EBCF9C',
  sandDark: '#D5B378',
  white: '#FFFFFF',
  dark: '#2E2A33',
} as const;

/** `color.withValues(alpha: a)` for a #RRGGBB colour. */
export function alpha(color: string, a: number): string {
  const n = parseInt(color.slice(1), 16);
  return `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}

// ---------------------------------------------------------------- motion

/** Dart's `%`: never negative for a positive divisor. */
export function mod(a: number, b: number): number {
  return ((a % b) + b) % b;
}

/** A smooth to-and-fro between -1 and 1 that takes `period` seconds and starts at 0. */
export function wave(t: number, period: number, phase = 0): number {
  return Math.sin((t / period + phase) * 2 * Math.PI);
}

/** How far the eyes are open: 1 nearly always, dipping to 0 for a blink. */
export function blink(t: number, { every = 4.2, offset = 0 } = {}): number {
  const x = mod(t + offset + 1, every);
  if (x > 0.22) return 1;
  return Math.abs(x / 0.11 - 1);
}

/** 0 for most of the time, then one hump 0 - 1 - 0 of `length` seconds, every `every` seconds. */
export function now(
  t: number,
  { every, length, offset = 0 }: { every: number; length: number; offset?: number },
): number {
  const x = mod(t + offset, every) - (every - length) / 2;
  if (x <= 0 || x >= length) return 0;
  const s = Math.sin((x / length) * Math.PI);
  return s * s;
}

// ---------------------------------------------------------------- geometry

export type Offset = { dx: number; dy: number };
export function Offset(dx: number, dy: number): Offset {
  return { dx, dy };
}

export type Rect = { left: number; top: number; width: number; height: number };
export const Rect = {
  fromLTWH: (left: number, top: number, width: number, height: number): Rect => ({ left, top, width, height }),
  fromLTRB: (left: number, top: number, right: number, bottom: number): Rect => ({
    left,
    top,
    width: right - left,
    height: bottom - top,
  }),
  fromCenter: ({ center, width, height }: { center: Offset; width: number; height: number }): Rect => ({
    left: center.dx - width / 2,
    top: center.dy - height / 2,
    width,
    height,
  }),
  fromCircle: ({ center, radius }: { center: Offset; radius: number }): Rect => ({
    left: center.dx - radius,
    top: center.dy - radius,
    width: radius * 2,
    height: radius * 2,
  }),
};

export const Radius = { circular: (r: number): number => r, zero: 0 };

type Corners = { topLeft?: number; topRight?: number; bottomRight?: number; bottomLeft?: number };
export type RRect = { rect: Rect; radii: [number, number, number, number] };
export const RRect = {
  fromRectAndRadius: (rect: Rect, r: number): RRect => ({ rect, radii: [r, r, r, r] }),
  fromRectAndCorners: (
    rect: Rect,
    { topLeft = 0, topRight = 0, bottomRight = 0, bottomLeft = 0 }: Corners,
  ): RRect => ({ rect, radii: [topLeft, topRight, bottomRight, bottomLeft] }),
};

/** Dart's Path on top of Path2D; every method returns the path, for chaining. */
export class Path {
  readonly d = new Path2D();
  private x = 0;
  private y = 0;
  private startX = 0;
  private startY = 0;
  private empty = true;

  moveTo(x: number, y: number): this {
    this.d.moveTo(x, y);
    this.x = this.startX = x;
    this.y = this.startY = y;
    this.empty = false;
    return this;
  }

  /** Like Skia, a path that begins with a line or curve starts at the origin. */
  private begin(): void {
    if (this.empty) this.moveTo(0, 0);
  }

  lineTo(x: number, y: number): this {
    this.begin();
    this.d.lineTo(x, y);
    this.x = x;
    this.y = y;
    return this;
  }

  quadraticBezierTo(cx: number, cy: number, x: number, y: number): this {
    this.begin();
    this.d.quadraticCurveTo(cx, cy, x, y);
    this.x = x;
    this.y = y;
    return this;
  }

  cubicTo(ax: number, ay: number, bx: number, by: number, x: number, y: number): this {
    this.begin();
    this.d.bezierCurveTo(ax, ay, bx, by, x, y);
    this.x = x;
    this.y = y;
    return this;
  }

  /** The circular SVG-style arc from the current point to `end`. */
  arcToPoint(end: Offset, { radius = 0, largeArc = false, clockwise = true } = {}): this {
    this.begin();
    const hx = (this.x - end.dx) / 2;
    const hy = (this.y - end.dy) / 2;
    const d2 = hx * hx + hy * hy;
    if (d2 === 0) return this;
    if (radius === 0) return this.lineTo(end.dx, end.dy);
    // A radius too small to reach is grown until it does.
    const r = Math.max(radius, Math.sqrt(d2));
    const k = (largeArc !== clockwise ? 1 : -1) * Math.sqrt(Math.max(0, (r * r - d2) / d2));
    const cx = (this.x + end.dx) / 2 + k * hy;
    const cy = (this.y + end.dy) / 2 - k * hx;
    this.d.arc(cx, cy, r, Math.atan2(this.y - cy, this.x - cx), Math.atan2(end.dy - cy, end.dx - cx), !clockwise);
    this.x = end.dx;
    this.y = end.dy;
    return this;
  }

  /** A separate piece of an ellipse, angles in radians, clockwise from the right. */
  addArc(rect: Rect, start: number, sweep: number): this {
    const rx = rect.width / 2;
    const ry = rect.height / 2;
    const cx = rect.left + rx;
    const cy = rect.top + ry;
    const end = start + sweep;
    this.moveTo(cx + rx * Math.cos(start), cy + ry * Math.sin(start));
    this.d.ellipse(cx, cy, rx, ry, 0, start, end, sweep < 0);
    this.x = cx + rx * Math.cos(end);
    this.y = cy + ry * Math.sin(end);
    return this;
  }

  addOval(rect: Rect): this {
    return this.addArc(rect, 0, Math.PI * 2).close();
  }

  addRect({ left, top, width, height }: Rect): this {
    this.moveTo(left, top);
    this.d.rect(left, top, width, height);
    return this;
  }

  addRRect({ rect: { left, top, width, height }, radii }: RRect): this {
    this.moveTo(left + radii[0], top);
    this.d.roundRect(left, top, width, height, radii);
    return this;
  }

  close(): this {
    this.d.closePath();
    this.x = this.startX;
    this.y = this.startY;
    return this;
  }
}

// ---------------------------------------------------------------- shapes

export type Paint = { color: string; width?: number };

export function fill(color: string): Paint {
  return { color };
}

export function line(color: string, width: number): Paint {
  return { color, width };
}

/** The part of Dart's Canvas the drawings use, plus the kit's helpers. */
export class Canvas {
  constructor(readonly ctx: CanvasRenderingContext2D) {}

  save(): void {
    this.ctx.save();
  }

  restore(): void {
    this.ctx.restore();
  }

  translate(x: number, y: number): void {
    this.ctx.translate(x, y);
  }

  rotate(radians: number): void {
    this.ctx.rotate(radians);
  }

  scale(x: number, y: number = x): void {
    this.ctx.scale(x, y);
  }

  clipPath(path: Path): void {
    this.ctx.clip(path.d);
  }

  clipRect(rect: Rect): void {
    this.clipPath(new Path().addRect(rect));
  }

  drawPath(path: Path, paint: Paint): void {
    const ctx = this.ctx;
    if (paint.width === undefined) {
      ctx.fillStyle = paint.color;
      ctx.fill(path.d);
      return;
    }
    ctx.strokeStyle = paint.color;
    ctx.lineWidth = paint.width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke(path.d);
  }

  drawRect(rect: Rect, paint: Paint): void {
    this.drawPath(new Path().addRect(rect), paint);
  }

  drawRRect(rrect: RRect, paint: Paint): void {
    this.drawPath(new Path().addRRect(rrect), paint);
  }

  drawOval(rect: Rect, paint: Paint): void {
    this.drawPath(new Path().addOval(rect), paint);
  }

  drawCircle(center: Offset, radius: number, paint: Paint): void {
    this.drawOval(Rect.fromCircle({ center, radius }), paint);
  }

  drawArc(rect: Rect, start: number, sweep: number, useCenter: boolean, paint: Paint): void {
    const path = new Path();
    path.addArc(rect, start, sweep);
    if (useCenter) path.lineTo(rect.left + rect.width / 2, rect.top + rect.height / 2).close();
    this.drawPath(path, paint);
  }

  /** An ellipse around a centre. */
  oval(cx: number, cy: number, w: number, h: number, color: string): void {
    this.drawOval(Rect.fromCenter({ center: Offset(cx, cy), width: w, height: h }), fill(color));
  }

  /** A rounded box from its top left corner. */
  box(x: number, y: number, w: number, h: number, r: number, color: string): void {
    this.drawRRect(RRect.fromRectAndRadius(Rect.fromLTWH(x, y, w, h), r), fill(color));
  }

  /** Any shape. */
  shape(color: string, build: (p: Path) => void): void {
    const p = new Path();
    build(p);
    this.drawPath(p, fill(color));
  }

  /** A round-ended line through `points`. */
  stroke(points: Offset[], width: number, color: string): void {
    const p = new Path().moveTo(points[0].dx, points[0].dy);
    for (const o of points.slice(1)) p.lineTo(o.dx, o.dy);
    this.drawPath(p, line(color, width));
  }

  /** A round-ended bend from `a` to `b`, pulled towards `via`. */
  bend(a: Offset, via: Offset, b: Offset, width: number, color: string): void {
    this.drawPath(new Path().moveTo(a.dx, a.dy).quadraticBezierTo(via.dx, via.dy, b.dx, b.dy), line(color, width));
  }

  /** Draws `body` turned by `radians` around (x, y). */
  turned(x: number, y: number, radians: number, body: () => void): void {
    this.save();
    this.translate(x, y);
    this.rotate(radians);
    this.translate(-x, -y);
    body();
    this.restore();
  }

  /** Draws `body` moved by (dx, dy). */
  moved(dx: number, dy: number, body: () => void): void {
    this.save();
    this.translate(dx, dy);
    body();
    this.restore();
  }

  /** Draws `body` scaled around (x, y). */
  scaled(x: number, y: number, sx: number, sy: number, body: () => void): void {
    this.save();
    this.translate(x, y);
    this.scale(sx, sy);
    this.translate(-x, -y);
    body();
    this.restore();
  }

  /** Draws `body` inside `clip` only. */
  within(clip: Path, body: () => void): void {
    this.save();
    this.clipPath(clip);
    body();
    this.restore();
  }

  /** The house eye: a white oval with a dark pupil, closed by `open`. */
  eye(
    cx: number,
    cy: number,
    open: number,
    { size = 11, lookX = 0, lookY = 0, lid = Ink.skinDark as string } = {},
  ): void {
    if (open < 0.15) {
      this.stroke([Offset(cx - size * 0.45, cy), Offset(cx + size * 0.45, cy)], 2.4, lid);
      return;
    }
    this.oval(cx, cy, size, size * 1.15 * open, Ink.white);
    this.oval(cx + lookX * size * 0.2, cy + lookY * size * 0.2, size * 0.55, size * 0.62 * open, Ink.dark);
  }

  /** A four-pointed twinkle, `r` from middle to tip. */
  twinkle(cx: number, cy: number, r: number, color: string): void {
    if (r <= 0) return;
    this.shape(color, (p) => {
      p.moveTo(cx, cy - r);
      p.quadraticBezierTo(cx + r * 0.14, cy - r * 0.14, cx + r, cy);
      p.quadraticBezierTo(cx + r * 0.14, cy + r * 0.14, cx, cy + r);
      p.quadraticBezierTo(cx - r * 0.14, cy + r * 0.14, cx - r, cy);
      p.quadraticBezierTo(cx - r * 0.14, cy - r * 0.14, cx, cy - r);
    });
  }
}

/** The soft patch every drawing stands on. */
export function paintArtGround(c: Canvas, color: string): void {
  c.oval(100, 164, 176, 34, color);
}

// The works in the library as things you can take from a shelf: a bound book,
// or a scroll between two wooden rollers. The drawing of the work (library.ts)
// is the picture on its cover or its parchment.
// The app has the same file: path_art/art_volumes.dart, edit both.
import { type ArtPainter, type Canvas, Ink, Offset, Path, RRect, Rect, fill, line, wave } from './kit';
import { libraryArt } from './library';

/**
 * What is drawn inside a frame: `art` scaled by `scale` so that its point
 * (x, y) lands in the middle, before a `sky` and on a `ground`.
 */
interface Scene {
  art: ArtPainter;
  x: number;
  y: number;
  scale: number;
  sky: string;
  ground: string;
}

const scene = (art: ArtPainter, x: number, y: number, scale: number, sky: string, ground: string): Scene => ({
  art,
  x,
  y,
  scale,
  sky,
  ground,
});

function paintScene(c: Canvas, t: number, s: Scene, r: Rect, radius: number): void {
  c.within(new Path().addRRect(RRect.fromRectAndRadius(r, radius)), () => {
    c.drawRect(r, fill(s.sky));
    c.translate(r.left + r.width / 2, r.top + r.height / 2);
    c.scale(s.scale);
    c.translate(-s.x, -s.y);
    c.drawRect(Rect.fromLTWH(-100, 154, 400, 200), fill(s.ground));
    s.art(c, t);
  });
}

interface Binding {
  cover: string;
  shade: string;
  scene: Scene;
  trim?: string;
  ribbon?: string;
  ribbonDark?: string;
  clasps?: boolean;
  corners?: boolean;
}

/**
 * A closed book, front cover towards the reader: the rounded back on the left,
 * the pages along the right and the bottom, a ribbon out of them.
 */
function book({
  cover,
  shade,
  scene,
  trim = Ink.straw,
  ribbon = Ink.coral,
  ribbonDark = Ink.coralDark,
  clasps = false,
  corners = false,
}: Binding): ArtPainter {
  return (c, t) => {
    // Ribbon, hanging from the pages over the lower board.
    const s = wave(t, 4.6) * 1.6;
    const tail = (x: number, y: number, to: number, color: string) =>
      c.shape(color, (p) =>
        p.moveTo(x, y)
          .lineTo(x + 11, y)
          .lineTo(x + 11 + s, to)
          .lineTo(x + 5.5 + s, to - 6)
          .lineTo(x + s, to)
          .close(),
      );

    // Back board, then the pages between the boards.
    c.box(24, 12, 158, 160, 9, shade);
    c.box(34, 14, 141, 151, 5, Ink.cream);
    c.box(34, 157, 141, 8, 3, Ink.creamDark);
    c.stroke([Offset(44, 159.5), Offset(171, 159.5)], 1.8, Ink.sandDark);
    for (const x of [169, 172.5]) c.stroke([Offset(x, 20), Offset(x, 156)], 1.6, Ink.sandDark);
    tail(132, 158, 188, ribbonDark);
    tail(130, 158, 186, ribbon);

    // Front board with the back of the book.
    c.box(20, 5, 146, 150, 9, cover);
    c.within(new Path().addRRect(RRect.fromRectAndRadius(Rect.fromLTWH(20, 5, 146, 150), 9)), () => {
      c.drawRect(Rect.fromLTWH(20, 5, 21, 150), fill(shade));
      for (const y of [22, 76, 130]) c.drawRect(Rect.fromLTWH(20, y, 21, 5), fill(trim));
      if (corners) {
        for (const y of [5, 155]) {
          const d = y < 50 ? 13 : -13;
          c.shape(trim, (p) => p.moveTo(166, y).lineTo(166 - 13, y).lineTo(166, y + d).close());
        }
      }
    });

    // The picture in its frame, and two lines of gilt lettering.
    c.box(48, 14, 110, 114, 8, trim);
    paintScene(c, t, scene, Rect.fromLTWH(51, 17, 104, 108), 6);
    c.stroke([Offset(70, 137), Offset(136, 137)], 4.4, trim);
    c.stroke([Offset(84, 146), Offset(122, 146)], 3.4, trim);

    if (clasps) {
      for (const y of [44, 102]) {
        c.box(160, y, 20, 10, 4, Ink.strawDark);
        c.oval(163, y + 5, 12, 12, Ink.straw);
      }
    }
  };
}

/** A scroll, opened between two standing rollers: a picture, then the text. */
function scroll({ scene, seal = false }: { scene: Scene; seal?: boolean }): ArtPainter {
  return (c, t) => {
    // The sheet, sagging a little between the rollers.
    const sheet = (drop: number, color: string) =>
      c.shape(color, (p) =>
        p.moveTo(24, 22 + drop)
          .quadraticBezierTo(100, 30 + drop, 176, 22 + drop)
          .lineTo(176, 148 + drop)
          .quadraticBezierTo(100, 156 + drop, 24, 148 + drop)
          .close(),
      );
    sheet(5, Ink.sandDark);
    sheet(0, Ink.cream);

    c.box(42.5, 30.5, 115, 91, 7, Ink.sandDark);
    paintScene(c, t, scene, Rect.fromLTWH(45, 33, 110, 86), 5);
    c.stroke([Offset(50, 131), Offset(150, 131)], 3.6, Ink.sandDark);
    c.stroke([Offset(50, 141), Offset(seal ? 112 : 128, 141)], 3.6, Ink.sandDark);
    if (seal) {
      const s = wave(t, 4.6) * 1.2;
      for (const [x, lean] of [[132, -3], [142, 3]]) {
        c.stroke([Offset(x, 142), Offset(x + lean + s, 168)], 7, Ink.coralDark);
      }
      c.oval(137, 142, 25, 25, Ink.coralDark);
      c.oval(137, 141, 18, 18, Ink.coral);
    }

    // Rollers: a wooden rod with knobs, the rest of the sheet wound around it.
    for (const x of [24, 176]) {
      c.box(x - 6, 6, 12, 172, 5, Ink.woodDark);
      for (const y of [8, 176]) {
        c.oval(x, y, 17, 14, Ink.wood);
        c.oval(x - 2.5, y - 2, 6, 4.5, Ink.woodLight);
      }
      c.box(x - 16, 11, 32, 8, 4, Ink.wood);
      c.box(x - 16, 161, 32, 8, 4, Ink.wood);
      c.box(x - 13, 17, 26, 146, 5, Ink.sand);
      c.box(x + 2, 17, 11, 146, 5, Ink.sandDark);
      c.stroke([Offset(x - 7, 24), Offset(x - 7, 156)], 3, Ink.cream);
    }
  };
}

/** The question of a catechism, with two small stars. */
function question(c: Canvas, t: number): void {
  c.drawPath(
    new Path().moveTo(66, 70).cubicTo(66, 24, 136, 24, 136, 70).cubicTo(136, 98, 101, 96, 101, 128),
    line(Ink.purple, 22),
  );
  c.oval(101, 162, 25, 25, Ink.purple);
  const s = wave(t, 3.6) * 2;
  c.twinkle(38, 118, 13 + s, Ink.straw);
  c.twinkle(163, 116, 16 - s, Ink.straw);
}

function star(c: Canvas, t: number): void {
  const s = wave(t, 3.6) * 2;
  c.twinkle(100, 100, 56 + s, Ink.straw);
  c.twinkle(44, 48, 14 - s, Ink.strawDark);
  c.twinkle(156, 152, 14 - s, Ink.strawDark);
}

const {
  bronBelijdenissen,
  bronNgb,
  bronHeidelberg,
  bronDordt,
  bronHellenbroek,
  bronLedeboer,
  bronFormulieren,
  bronGebeden,
  bronKerkorde,
  bronZiekentroost,
} = libraryArt;

/**
 * Scrolls for the creeds of the early church, the confession that was thrown
 * over the castle wall and the short prayers; everything longer is a book.
 */
export const volumesArt: Record<string, ArtPainter> = {
  rolBelijdenissen: scroll({ scene: scene(bronBelijdenissen, 100, 86, 0.54, Ink.purpleDark, Ink.purple) }),
  rolNgb: scroll({ seal: true, scene: scene(bronNgb, 102, 88, 0.54, Ink.blueDark, Ink.leafDark) }),
  rolGebeden: scroll({ scene: scene(bronGebeden, 103, 93, 0.56, Ink.tealLight, Ink.teal) }),
  boekHeidelberg: book({
    cover: Ink.blue,
    shade: Ink.blueDark,
    corners: true,
    scene: scene(bronHeidelberg, 100, 96, 0.56, Ink.strawLight, Ink.blue),
  }),
  boekDordt: book({
    cover: Ink.coral,
    shade: Ink.coralDark,
    ribbon: Ink.teal,
    ribbonDark: Ink.tealDark,
    clasps: true,
    scene: scene(bronDordt, 100, 94, 0.59, Ink.woodDark, Ink.tealDark),
  }),
  boekKortBegrip: book({
    cover: Ink.purple,
    shade: Ink.purpleDark,
    clasps: true,
    scene: scene(question, 100, 100, 0.56, Ink.cream, Ink.cream),
  }),
  boekHellenbroek: book({
    cover: Ink.teal,
    shade: Ink.tealDark,
    corners: true,
    scene: scene(bronHellenbroek, 108, 92, 0.57, Ink.strawLight, Ink.sandDark),
  }),
  boekLedeboer: book({
    cover: Ink.straw,
    shade: Ink.strawDark,
    trim: Ink.cream,
    scene: scene(bronLedeboer, 97, 96, 0.64, Ink.tealLight, Ink.leaf),
  }),
  boekFormulieren: book({
    cover: Ink.wood,
    shade: Ink.woodDark,
    corners: true,
    scene: scene(bronFormulieren, 98, 98, 0.54, Ink.purple, Ink.purpleDark),
  }),
  boekZiekentroost: book({
    cover: Ink.purple,
    shade: Ink.purpleDark,
    scene: scene(bronZiekentroost, 98, 96, 0.56, Ink.strawLight, Ink.sandDark),
  }),
  boekKerkorde: book({
    cover: Ink.leaf,
    shade: Ink.leafDark,
    clasps: true,
    scene: scene(bronKerkorde, 104, 92, 0.55, Ink.blueLight, Ink.leaf),
  }),
  /** A work without a drawing of its own yet. */
  boek: book({
    cover: Ink.teal,
    shade: Ink.tealDark,
    scene: scene(star, 100, 100, 0.56, Ink.cream, Ink.cream),
  }),
};

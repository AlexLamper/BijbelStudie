'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { Ink, alpha, wave } from './kit';
import { calmClock, onThemeChange } from './motion';

/** What lies at the foot of the path, after the book that is being read. */
export type PathMood = 'leaves' | 'stars' | 'water';

const WATER = ['mark', 'matt', 'luk', 'johannes', 'jona', 'noach', 'handel', 'mozes', 'exodus', 'storm'];
const STARS = [
  'genesis',
  'abraham',
  'psalm',
  'job',
  'jesaja',
  'dani',
  'openbaring',
  'david',
  'numeri',
  'deuteron',
  'levit',
  'prediker',
];

export function moodOf(title: string): PathMood {
  const s = title.toLowerCase();
  if (WATER.some((w) => s.includes(w))) return 'water';
  if (STARS.some((w) => s.includes(w))) return 'stars';
  return 'leaves';
}

const COLOUR: Record<PathMood, string> = { stars: Ink.straw, water: Ink.blue, leaves: Ink.leaf };

/** (level, lift, speed, alpha) per hill. */
const HILLS = [
  [104, 14, 0.05, 0.06],
  [54, 12, 0.09, 0.08],
] as const;

function paintHills(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  mood: PathMood,
  dark: boolean,
  t: number,
  offset: number,
) {
  const water = mood === 'water';
  // Sideways drift: with the scroll, and for water also by itself.
  for (const [level, lift, speed, opacity] of HILLS) {
    const shift = offset * speed + (water ? wave(t, 11, speed * 4) * 14 : 0) + level;
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w + 12; x += 12) {
      const u = (x + shift) / w;
      ctx.lineTo(x, h - level - lift * wave(u, water ? 0.8 : 1.25) - lift * 0.35 * wave(u, 0.55, 0.2));
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fillStyle = alpha(COLOUR[mood], opacity * (dark ? 0.7 : 1));
    ctx.fill();
  }
}

/**
 * The ground behind the path: two low, faint hills at the bottom and nothing
 * else. Fills its (positioned) parent; `scrollRef` is the element that scrolls
 * the path, so the hills drift along.
 */
export function PathBackdrop({
  mood,
  scrollRef,
}: {
  mood: PathMood;
  scrollRef?: RefObject<HTMLElement | null>;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const scroller = scrollRef?.current ?? null;
    let t = 0;
    let offset = scroller?.scrollTop ?? 0;

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      const ratio = window.devicePixelRatio || 1;
      const width = Math.round(w * ratio);
      const height = Math.round(h * ratio);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const root = document.documentElement;
      const dark = root.classList.contains('dark') || root.dataset.theme === 'dark';
      paintHills(ctx, w, h, mood, dark, t, offset);
    };

    const clock = calmClock(20, (now) => {
      t = now;
      draw();
    });
    const seen = new IntersectionObserver(([entry]) => clock.setVisible(entry.isIntersecting));
    seen.observe(canvas);
    const resized = new ResizeObserver(draw);
    resized.observe(canvas);
    const unwatchTheme = onThemeChange(draw);
    // The pane beside us, or on a narrow screen whatever scrolls around us.
    const onScroll = (event: Event) => {
      const el = event.target === document ? document.scrollingElement : (event.target as Element);
      if (!el || (el !== scroller && !el.contains(canvas))) return;
      offset = el.scrollTop;
      draw();
    };
    window.addEventListener('scroll', onScroll, { capture: true, passive: true });
    draw();

    return () => {
      seen.disconnect();
      resized.disconnect();
      clock.stop();
      unwatchTheme();
      window.removeEventListener('scroll', onScroll, { capture: true });
    };
  }, [mood, scrollRef]);

  // The hills are low, so the canvas is too; it sticks to the bottom of the
  // screen when the parent is taller than that, as it does on a narrow screen.
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex flex-col justify-end">
      <canvas ref={ref} className="sticky bottom-0 block h-[140px] max-h-full w-full flex-none" />
    </div>
  );
}

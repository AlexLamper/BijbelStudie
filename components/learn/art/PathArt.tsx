'use client';

import { useEffect, useRef } from 'react';
import { ART_SIZE } from './layout';
import { calmClock, onThemeChange } from './motion';

/** Nearly without colour, for what is still to come. Canvas filters are not in every browser. */
function grey(ctx: CanvasRenderingContext2D, width: number, height: number) {
  const image = ctx.getImageData(0, 0, width, height);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i];
    const g = d[i + 1];
    const b = d[i + 2];
    d[i] = 0.32 * r + 0.61 * g + 0.07 * b;
    d[i + 1] = 0.18 * r + 0.75 * g + 0.07 * b;
    d[i + 2] = 0.18 * r + 0.61 * g + 0.21 * b;
  }
  ctx.putImageData(image, 0, 0);
}

/** One drawing beside the path. It only moves while it is on screen. */
export function PathArt({
  name,
  mirrored = false,
  awake = true,
  size = ART_SIZE,
  ground = true,
  still = false,
  className = '',
}: {
  name: string;
  mirrored?: boolean;
  awake?: boolean;
  size?: number;
  /** The soft patch below the drawing. */
  ground?: boolean;
  /** One frame, for a small mark in a row of text. */
  still?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    let cleanup = () => {};
    let gone = false;

    // The drawings are big; they load after the page.
    void Promise.all([import('./index'), import('./kit')]).then(([{ ART }, { Canvas, paintArtGround }]) => {
      if (gone) return;
      const board = new Canvas(ctx);
      let t = 0;
      const draw = () => {
        const pixels = Math.round(size * (window.devicePixelRatio || 1));
        if (canvas.width !== pixels) canvas.width = canvas.height = pixels;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, pixels, pixels);
        ctx.scale(pixels / 200, pixels / 200);
        if (mirrored) {
          ctx.translate(200, 0);
          ctx.scale(-1, 1);
        }
        if (ground) paintArtGround(board, getComputedStyle(canvas).getPropertyValue('--line').trim() || '#E5E7EB');
        ART[name]?.(board, t);
        if (!awake) grey(ctx, pixels, pixels);
      };
      draw();

      const unwatchTheme = onThemeChange(draw);
      // A new device pixel ratio (zoom, another screen) comes with a resize.
      window.addEventListener('resize', draw);
      const clock = awake && !still
        ? calmClock(30, (now) => {
            t = now;
            draw();
          })
        : null;
      const seen = clock && new IntersectionObserver(([entry]) => clock.setVisible(entry.isIntersecting));
      seen?.observe(canvas);

      cleanup = () => {
        seen?.disconnect();
        clock?.stop();
        unwatchTheme();
        window.removeEventListener('resize', draw);
      };
    });

    return () => {
      gone = true;
      cleanup();
    };
  }, [name, mirrored, awake, size, ground, still]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none block flex-none ${awake ? '' : 'opacity-50 dark:opacity-40'} ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

'use client';

/** The end of a lesson: a ring that fills to the score, the XP counting up, confetti. */
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useReducedMotion } from 'framer-motion';
import { Check, Flame, Zap } from 'lucide-react';
import { play, vibrate } from './sound';
import { MainButton, TEAL_TEXT } from './ui';

const LENGTH = 2800;
/** The point in the timeline where the ring is full. */
const LANDED = 0.42;

const easeOut = (t: number) => 1 - (1 - t) ** 3;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

export default function Finish({
  title,
  xp,
  correct,
  total,
  streak,
  saveHref,
  onDone,
}: {
  title: string;
  xp: number;
  correct: number;
  total: number;
  streak: number | null;
  /** A guest's way to keep this in an account. */
  saveHref?: string;
  onDone: () => void;
}) {
  const still = useReducedMotion();
  const [t, setT] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const celebrate = () => {
      play('complete');
      vibrate([60, 70, 30, 100, 30]);
    };
    if (still) {
      setT(1);
      celebrate();
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const next = Math.min(1, (now - start) / LENGTH);
      setT(next);
      if (next < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const timer = window.setTimeout(celebrate, LENGTH * LANDED);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [still]);

  useEffect(() => {
    if (!still) drawConfetti(canvas.current, Math.min(1, Math.max(0, (t - LANDED) / (1 - LANDED))));
  }, [t, still]);

  const part = (from: number, to: number) => Math.min(1, Math.max(0, (t - from) / (to - from)));
  const score = total === 0 ? 1 : Math.min(1, correct / total);
  const fill = easeInOut(part(0.02, LANDED));
  const rays = easeOut(part(LANDED, 0.62));
  const below = rays;
  const pop = part(LANDED, 0.6);
  const bump = 1 + 0.12 * Math.sin(pop * Math.PI) * (1 - pop * 0.5);
  const arc = 2 * Math.PI * 84;

  return (
    <div data-finish className="relative flex h-full flex-col px-5 py-4">
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center text-center">
        <div
          className="relative h-[230px] w-[230px] flex-none"
          role="img"
          aria-label={total === 0 ? 'Klaar' : `${correct} van ${total} goed`}
        >
          <svg viewBox="-115 -115 230 230" className="h-full w-full">
            <circle r={84} fill="none" strokeWidth={18} className="stroke-line" />
            {score * fill > 0 ? (
              <circle
                r={84}
                fill="none"
                strokeWidth={18}
                strokeLinecap="round"
                className="stroke-teal"
                transform="rotate(-90)"
                strokeDasharray={`${arc * score * fill} ${arc}`}
              />
            ) : null}
            {rays > 0
              ? Array.from({ length: 12 }, (_, i) => {
                  const start = 98 + 6 * rays;
                  return (
                    <line
                      key={i}
                      x1={start}
                      x2={start + (i % 2 ? 6 : 11) * rays}
                      transform={`rotate(${i * 30 + 15})`}
                      strokeWidth={4}
                      strokeLinecap="round"
                      className="stroke-[#EA580C] dark:stroke-[#FB923C]"
                    />
                  );
                })
              : null}
          </svg>
          <div aria-hidden className="absolute inset-0 flex items-center justify-center" style={{ transform: `scale(${bump})` }}>
            {total === 0 ? (
              <Check size={96} className="text-teal" />
            ) : (
              <span className="flex items-baseline font-bold leading-none tabular-nums">
                <span className="text-[68px] text-ink">{Math.round(correct * fill)}</span>
                <span className="text-[28px] text-ink-muted">/{total}</span>
              </span>
            )}
          </div>
        </div>
        <h1 className="mt-[34px] max-w-[320px] text-[28px] font-bold leading-[1.2] tracking-[-0.5px] text-ink">{title}</h1>
        <div className="mt-[22px] flex gap-3" style={{ opacity: below, transform: `translateY(${18 * (1 - below)}px)` }}>
          {xp > 0 ? (
            <Reward icon={<Zap size={26} className={`fill-current ${TEAL_TEXT}`} aria-hidden />} text={`+${Math.round(xp * easeOut(part(LANDED, 0.72)))} XP`} />
          ) : null}
          {streak ? (
            <Reward
              label={`Leesreeks: ${streak}`}
              icon={<Flame size={26} className="fill-[#EA580C] text-[#EA580C] dark:fill-[#FB923C] dark:text-[#FB923C]" aria-hidden />}
              text={String(streak)}
            />
          ) : null}
        </div>
      </div>
      <div className="relative flex-none">
        {saveHref ? (
          <Link href={saveHref} className={`mb-3 block rounded text-center text-[14px] font-bold outline-none focus-visible:ring-2 focus-visible:ring-teal ${TEAL_TEXT}`}>
            Bewaar je voortgang
          </Link>
        ) : null}
        <MainButton label="Verder op je pad" onClick={onDone} />
      </div>
    </div>
  );
}

function Reward({ icon, text, label }: { icon: React.ReactNode; text: string; label?: string }) {
  return (
    <div aria-label={label} className="flex items-center gap-[7px] rounded-[16px] border border-line bg-surface py-2.5 pl-3.5 pr-[18px]">
      {icon}
      <span className="text-[21px] font-bold leading-none tabular-nums text-ink">{text}</span>
    </div>
  );
}

/** Thrown from the ring, then falling and fading. */
function drawConfetti(canvas: HTMLCanvasElement | null, t: number) {
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) return;
  const { clientWidth: w, clientHeight: h } = canvas;
  const ratio = window.devicePixelRatio || 1;
  if (canvas.width !== Math.round(w * ratio)) canvas.width = Math.round(w * ratio);
  if (canvas.height !== Math.round(h * ratio)) canvas.height = Math.round(h * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, w, h);
  if (t <= 0 || t >= 1) return;
  const out = easeOut(t);
  let seed = 7;
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const colours = ['#0D9488', '#EA580C', '#059669', '#7C3AED'];
  ctx.globalAlpha = t < 0.7 ? 1 : (1 - t) / 0.3;
  for (let i = 0; i < 54; i += 1) {
    const angle = -Math.PI / 2 + (random() - 0.5) * Math.PI * 1.7;
    const speed = 0.45 + random() * 0.75;
    const spin = (random() - 0.5) * 14;
    const size = 6 + random() * 6;
    const reach = w * 0.62 * speed * out;
    ctx.save();
    ctx.translate(w / 2 + Math.cos(angle) * reach, h * 0.33 + Math.sin(angle) * reach + h * 0.5 * t * t);
    ctx.rotate(spin * t);
    ctx.fillStyle = colours[i % 4];
    ctx.beginPath();
    if (i % 3 === 0) ctx.arc(0, 0, size / 2, 0, Math.PI * 2);
    else ctx.roundRect(-size / 2, -size * 0.275, size, size * 0.55, 2);
    ctx.fill();
    ctx.restore();
  }
}

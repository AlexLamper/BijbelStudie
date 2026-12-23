'use client';

/**
 * The graded steps: choose, put in order, connect. Each owns its picks and hands
 * the runner its check through `onReady`; once checked it is `locked`.
 */
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Undo2, X } from 'lucide-react';
import type { Step } from '../../lib/leerpad/types';
import { selectFeel, vibrate } from './sound';
import { BAD_BORDER_SOFT, BAD_FILL, BAD_TEXT, FOCUS, OK_BORDER, OK_FILL, Question } from './ui';

type Of<T extends Step['t']> = Extract<Step, { t: T }>;

interface QuestionProps<T extends Step['t']> {
  step: Of<T>;
  locked: boolean;
  /** The check of this question, or null while it is not complete. */
  onReady: (check: (() => boolean) | null) => void;
}

/** Indices in a fixed order per question that is never the original. */
function shuffled(n: number, seed: string): number[] {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const random = () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
  const list = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  if (n > 1 && list.every((v, i) => v === i)) list.push(list.shift() as number);
  return list;
}

const CARD = `w-full rounded-[14px] text-left transition-[background-color,border-color,opacity,transform] duration-200 ${FOCUS}`;
const LIVE = 'cursor-pointer active:scale-[0.98] motion-reduce:transform-none';

function Mark({ right }: { right: boolean }) {
  const Icon = right ? Check : X;
  return (
    <span className={`flex h-[calc(24*var(--u,1px))] w-[calc(24*var(--u,1px))] flex-none items-center justify-center rounded-full text-white ${right ? OK_FILL : BAD_FILL}`}>
      <Icon size={15} strokeWidth={3} className="h-[calc(15*var(--u,1px))] w-[calc(15*var(--u,1px))]" aria-hidden />
      <span className="sr-only">{right ? 'Goed' : 'Fout'}</span>
    </span>
  );
}

// ── Choose ──────────────────────────────────────────────────────────────

export function Choice({ step, locked, onReady }: QuestionProps<'mc'>) {
  const [order] = useState(() =>
    step.options.length === 2 && step.options[0] === 'Waar' && step.options[1] === 'Onwaar'
      ? [0, 1]
      : shuffled(step.options.length, step.id),
  );
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => {
    onReady(picked === null ? null : () => picked === step.answer);
  }, [picked, step.answer, onReady]);

  return (
    <div>
      <Question eyebrow={step.kind} title={step.q} />
      {order.map((i, place) => {
        const mine = picked === i;
        const right = locked && i === step.answer;
        const wrong = locked && mine && !right;
        const border = right
          ? `border-2 ${OK_BORDER}`
          : wrong
            ? `border-[1.5px] ${BAD_BORDER_SOFT}`
            : mine
              ? 'border-2 border-teal'
              : 'border-[1.5px] border-line';
        return (
          <button
            key={i}
            type="button"
            data-option={locked ? undefined : place + 1}
            data-index={i}
            disabled={locked}
            aria-pressed={mine}
            onClick={() => {
              selectFeel();
              setPicked(i);
            }}
            className={`${CARD} mb-2.5 flex items-center gap-3 px-4 py-[calc(14*var(--u,1px))] ${border} ${
              mine && !locked ? 'bg-[var(--teal-wash)]' : 'bg-surface'
            } ${locked ? (right || wrong ? '' : 'opacity-55') : `${LIVE} ${mine ? '' : 'hover:border-line-strong'}`}`}
          >
            {right || wrong ? (
              <Mark right={right} />
            ) : (
              <span
                aria-hidden
                className={`flex h-[calc(24*var(--u,1px))] w-[calc(24*var(--u,1px))] flex-none items-center justify-center rounded-full text-[length:calc(12*var(--u,1px))] font-bold ${
                  mine ? 'bg-teal text-white' : 'bg-line-soft text-ink-muted'
                }`}
              >
                {String.fromCharCode(65 + place)}
              </span>
            )}
            <span className="min-w-0 flex-1 text-[length:calc(16*var(--u,1px))] font-semibold leading-[1.35] text-ink">{step.options[i]}</span>
          </button>
        );
      })}
    </div>
  );
}

// ── Put in order ────────────────────────────────────────────────────────

/**
 * One list that sorts itself: a tapped card takes the next number and glides up
 * behind the numbered ones. Another tap lets it go again.
 */
export function Order({ step, locked, onReady }: QuestionProps<'order'>) {
  const [pool] = useState(() => shuffled(step.items.length, step.id));
  const [placed, setPlaced] = useState<number[]>([]);
  const [short, setShort] = useState(false);
  const still = useReducedMotion();
  const list = useRef<HTMLDivElement>(null);
  const focused = useRef<number | null>(null);
  const n = step.items.length;
  const rows = [...placed, ...pool.filter((i) => !placed.includes(i))];
  // A checked answer on a small screen: the panel takes half of it, so the question steps back.
  const tight = locked && short;

  useEffect(() => {
    setShort(window.innerHeight < 740);
  }, []);

  useEffect(() => {
    onReady(placed.length === n ? () => placed.every((item, i) => step.items[item] === step.items[i]) : null);
  }, [placed, n, step.items, onReady]);

  // Moving a card in the DOM can drop keyboard focus.
  useLayoutEffect(() => {
    if (focused.current === null) return;
    list.current?.querySelector<HTMLElement>(`[data-item="${focused.current}"]`)?.focus({ preventScroll: true });
    focused.current = null;
  }, [placed]);

  function tap(item: number, keyboard: boolean) {
    selectFeel();
    if (keyboard) focused.current = item;
    setPlaced((all) => (all.includes(item) ? all.filter((i) => i !== item) : [...all, item]));
  }

  return (
    <div>
      {tight ? null : (
        <Question eyebrow="Volgorde" title={step.q} hint={locked ? undefined : 'Tik aan wat eerst komt, dan wat volgt.'} compact />
      )}
      <div ref={list} className={`grid auto-rows-fr ${tight ? 'gap-1.5' : 'gap-2'}`}>
        {rows.map((item, row) => {
          const slot = placed.indexOf(item);
          const is = slot >= 0;
          const checked = locked && is;
          const right = checked && step.items[item] === step.items[slot];
          const border = checked ? (right ? OK_BORDER : BAD_BORDER_SOFT) : is ? 'border-ink-faint' : 'border-line';
          return (
            <motion.button
              key={item}
              layout={still ? false : 'position'}
              transition={{ duration: 0.32, ease: [0.33, 1, 0.68, 1] }}
              type="button"
              data-option={locked ? undefined : row + 1}
              data-item={item}
              disabled={locked}
              aria-pressed={is}
              onClick={(e) => tap(item, e.detail === 0)}
              className={`flex w-full items-center rounded-[14px] border-[1.5px] bg-surface px-3 text-left ${tight ? 'min-h-[calc(44*var(--u,1px))] py-1' : 'min-h-[calc(46*var(--u,1px))] py-2'} ${FOCUS} ${border} ${locked ? '' : 'cursor-pointer'}`}
            >
              <span
                className={`flex h-[calc(26*var(--u,1px))] w-[calc(26*var(--u,1px))] flex-none items-center justify-center rounded-full border-[1.5px] text-[length:calc(13*var(--u,1px))] font-bold text-ink-muted ${
                  is ? 'border-line bg-line' : 'border-line-strong'
                }`}
              >
                {is ? slot + 1 : null}
              </span>
              <span className="mx-3 min-w-0 flex-1 text-[length:calc(15*var(--u,1px))] font-semibold leading-[1.25] text-ink">{step.items[item]}</span>
              <span className="flex w-6 flex-none justify-center">
                {!checked ? (
                  is ? <Undo2 size={18} className="text-ink-faint" aria-hidden /> : null
                ) : right ? (
                  <Mark right />
                ) : (
                  // Where this one belongs.
                  <span className={`flex h-6 w-6 items-center justify-center rounded-full bg-[#FEF2F2] text-[length:calc(12*var(--u,1px))] font-bold dark:bg-[#3A1A1A] ${BAD_TEXT}`}>
                    <span className="sr-only">Hoort op plaats </span>
                    {item + 1}
                  </span>
                )}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

// ── Connect ─────────────────────────────────────────────────────────────

/** A pair keeps the colour of its left card: [light, dark]. */
const PAIRS = [
  '[--pair:#0D9488] dark:[--pair:#2DD4BF]',
  '[--pair:#6D6FD1] dark:[--pair:#A5A7F3]',
  '[--pair:#C27A1A] dark:[--pair:#E8B563]',
  '[--pair:#B45C87] dark:[--pair:#E29BBE]',
  '[--pair:#4B84C4] dark:[--pair:#8DB9EA]',
];

interface Line {
  key: string;
  d: string;
  a: [number, number];
  b: [number, number];
  pair: string;
  dashed: boolean;
}

/** Two columns joined by drawn lines: tap a card, then the one it belongs to. */
export function Match({ step, locked, onReady }: QuestionProps<'match'>) {
  const n = step.pairs.length;
  const [rightOrder] = useState(() => shuffled(n, step.id));
  const [links, setLinks] = useState<Record<number, number>>({});
  const [left, setLeft] = useState<number | null>(null);
  const [right, setRight] = useState<number | null>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const still = useReducedMotion();
  const board = useRef<HTMLDivElement>(null);
  const lefts = useRef<(HTMLButtonElement | null)[]>([]);
  const rights = useRef<(HTMLButtonElement | null)[]>([]);

  const linkRight = (l: number) => step.pairs[links[l]][1] === step.pairs[l][1];
  const leftOf = (r: number) => {
    const found = Object.keys(links).map(Number).find((l) => links[l] === r);
    return found ?? null;
  };

  useEffect(() => {
    const keys = Object.keys(links).map(Number);
    onReady(keys.length === n ? () => keys.every((l) => step.pairs[links[l]][1] === step.pairs[l][1]) : null);
  }, [links, n, step.pairs, onReady]);

  useLayoutEffect(() => {
    const el = board.current;
    if (!el) return;
    const measure = () => {
      const curve = (l: number, r: number, key: string, pair: string, dashed: boolean): Line | null => {
        const from = lefts.current[l];
        const to = rights.current[r];
        if (!from || !to) return null;
        // Offsets, not client rects, so a shake or press does not bend the lines.
        const a: [number, number] = [from.offsetLeft + from.offsetWidth, from.offsetTop + from.offsetHeight / 2];
        const b: [number, number] = [to.offsetLeft, to.offsetTop + to.offsetHeight / 2];
        const bend = (b[0] - a[0]) * 0.55;
        return { key, a, b, pair, dashed, d: `M${a} C${a[0] + bend},${a[1]} ${b[0] - bend},${b[1]} ${b}` };
      };
      const next: (Line | null)[] = [];
      for (const l of Object.keys(links).map(Number)) {
        const good = step.pairs[links[l]][1] === step.pairs[l][1];
        const colour = !locked
          ? PAIRS[l % PAIRS.length]
          : good
            ? '[--pair:#059669] dark:[--pair:#34D399]'
            : '[--pair:rgba(220,38,38,.45)] dark:[--pair:#7A3B3B]';
        next.push(curve(l, links[l], `${l}-${links[l]}`, colour, false));
        // Where it should have gone.
        if (locked && !good) next.push(curve(l, l, `answer-${l}`, '[--pair:#059669] dark:[--pair:#34D399]', true));
      }
      setLines(next.filter((line): line is Line => line !== null));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    lefts.current.concat(rights.current).forEach((card) => card && observer.observe(card));
    return () => observer.disconnect();
  }, [links, locked, step.pairs]);

  function link(l: number | null, r: number | null) {
    if (l === null || r === null) {
      setLeft(l);
      setRight(r);
      return;
    }
    vibrate(10);
    setLinks((all) => ({ ...all, [l]: r }));
    setLeft(null);
    setRight(null);
  }
  const unlink = (l: number) =>
    setLinks((all) => {
      const next = { ...all };
      delete next[l];
      return next;
    });

  function tapLeft(i: number) {
    selectFeel();
    if (i in links) {
      unlink(i);
      setLeft(null);
      return;
    }
    link(left === i ? null : i, right);
  }

  function tapRight(i: number) {
    selectFeel();
    const linked = leftOf(i);
    if (linked !== null) {
      unlink(linked);
      setRight(null);
      return;
    }
    link(left, right === i ? null : i);
  }

  function card(side: 'left' | 'right', i: number, text: string, selected: boolean, linked: number | null, onClick: () => void) {
    const good = linked !== null && locked && linkRight(linked);
    const border =
      linked !== null
        ? !locked
          ? 'border-2 border-[var(--pair)]'
          : good
            ? `border-2 ${OK_BORDER}`
            : `border-2 ${BAD_BORDER_SOFT}`
        : selected
          ? 'border-2 border-teal'
          : 'border-[1.5px] border-line-strong';
    const fill = selected ? 'bg-[var(--teal-wash)]' : 'bg-surface';
    const tint = linked !== null && !locked ? { backgroundImage: 'linear-gradient(color-mix(in srgb, var(--pair) 8%, transparent), color-mix(in srgb, var(--pair) 8%, transparent))' } : undefined;
    return (
      <button
        key={i}
        ref={(el) => {
          (side === 'left' ? lefts : rights).current[i] = el;
        }}
        type="button"
        data-match={`${side}-${i}`}
        disabled={locked}
        aria-pressed={selected || linked !== null}
        aria-label={linked !== null ? `${text}, gekoppeld aan ${side === 'left' ? step.pairs[links[linked]][1] : step.pairs[linked][0]}` : undefined}
        onClick={onClick}
        style={tint}
        className={`${CARD} flex min-h-[calc(64*var(--u,1px))] items-center px-[calc(13*var(--u,1px))] py-[calc(13*var(--u,1px))] text-[length:calc(15*var(--u,1px))] font-semibold leading-[1.3] text-ink ${fill} ${border} ${linked !== null ? PAIRS[linked % PAIRS.length] : ''} ${locked ? '' : LIVE}`}
      >
        {text}
      </button>
    );
  }

  return (
    <div>
      <Question eyebrow="Koppelen" title="Wat hoort bij elkaar?" hint={locked ? undefined : 'Tik links en dan rechts op wat erbij hoort.'} />
      <div ref={board} className="relative grid grid-cols-2 items-center gap-x-[52px] lg:gap-x-[max(52px,14%)]">
        <div className="flex flex-col gap-3.5">
          {step.pairs.map(([text], i) => card('left', i, text, left === i, i in links ? i : null, () => tapLeft(i)))}
        </div>
        <div className="flex flex-col gap-3.5">
          {rightOrder.map((r) => card('right', r, step.pairs[r][1], right === r, leftOf(r), () => tapRight(r)))}
        </div>
        <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          {lines.map((line) => (
            <g key={line.key} className={line.pair}>
              <motion.path
                d={line.d}
                fill="none"
                stroke="var(--pair)"
                strokeWidth={line.dashed ? 2.5 : 3.5}
                strokeLinecap="round"
                strokeDasharray={line.dashed ? '4 9' : undefined}
                initial={still ? false : line.dashed ? { opacity: 0 } : { pathLength: 0 }}
                animate={line.dashed ? { opacity: 1 } : { pathLength: 1 }}
                transition={{ duration: line.dashed ? 0.5 : 0.34, ease: 'easeInOut' }}
              />
              <circle cx={line.a[0]} cy={line.a[1]} r={5} fill="var(--pair)" />
              <circle cx={line.b[0]} cy={line.b[1]} r={5} fill="var(--pair)" />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

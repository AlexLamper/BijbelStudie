'use client';

import { refLabel } from "../../lib/i18n/books";
import { tr } from "../../lib/i18n";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Brain, Check, Lock, Play, RotateCcw } from 'lucide-react';
import { ChestIcon, CrownIcon } from './icons';
import { Btn } from '../kit/Btn';
import { PathArt } from './art/PathArt';
import { placeArt, type ArtRect as Rect } from './art/layout';
import type { LearnNode } from './types';

/** All sizes below are for a phone; `scale` makes them larger on a larger screen. */

/** The zigzag, relative to the middle. Repeats every eight nodes. */
const WAVE = [0, -48, -70, -40, 12, 56, 62, 30];
const STEP = 86;
/** Room the open card takes under its node: the part that scales, and its button, which does not. */
const CARD_SPACE = 121;
const CARD_BUTTON = 48;
const CARD_WIDTH = 300;
/** Max steps in one block before a long run gets a neutral split. */
const MAX_BLOCK = 5;
/** The path is laid out in a column of at most this wide, as on a phone. */
const MAX_WIDTH = 430;
/** The zigzag needs this much width at scale 1. */
const MIN_WIDTH = 360;

/** Scale per viewport width, the widest first. */
const SCALES: [string, number][] = [
  ['(min-width: 1680px)', 1.2],
  ['(min-width: 1280px)', 1.1],
  ['(min-width: 768px)', 1.05],
];

function watchScale(onChange: () => void) {
  const queries = SCALES.map(([query]) => window.matchMedia(query));
  queries.forEach((q) => q.addEventListener('change', onChange));
  return () => queries.forEach((q) => q.removeEventListener('change', onChange));
}
const readScale = () => SCALES.find(([query]) => window.matchMedia(query).matches)?.[1] ?? 1;
const serverScale = () => 1;

/** Phone pixels to pixels at this scale. */
const scaler = (scale: number) => (v: number) => Math.round(v * scale);

function Icon({ node, size }: { node: LearnNode; size: number }) {
  if (node.kind === 'practice') return <Brain size={size} />;
  if (node.kind === 'chest') return <ChestIcon size={size} />;
  if (node.kind === 'test') return <CrownIcon size={size} />;
  if (node.state === 'done') return <Check size={size} strokeWidth={2.5} />;
  if (node.state === 'locked') return <Lock size={size} />;
  return <Play size={size} />;
}

/** "Deel N" where a new part starts, "Deel N · vervolg" inside a long one. */
function sectionLabels(nodes: LearnNode[]): Map<number, string> {
  const labels = new Map<number, string>();
  let group = 0;
  for (let i = 0; i < nodes.length; ) {
    let end = i + 1;
    while (end < nodes.length && nodes[end].part === nodes[i].part) end += 1;
    group += 1;
    const number = nodes[i].part > 0 ? nodes[i].part : group;
    const count = end - i;
    const blocks = Math.ceil(count / MAX_BLOCK);
    const size = Math.ceil(count / blocks);
    for (let b = 0; b < blocks; b += 1) labels.set(i + b * size, b === 0 ? tr("components.learn.PathNodes.deel", { number: number }) : tr("components.learn.PathNodes.deel-vervolg", { number: number }));
    i = end;
  }
  return labels;
}

/** "Les 3 van 16 - Markus 3 - 13 min": the time is left out. */
const withoutTime = (subtitle: string) => subtitle.replace(/\s+-\s+[^-\d]*\d+\s*min\.?\s*$/, '');

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

const buzz = (ms: number) => {
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) navigator.vibrate(ms);
};

function Caret({ at, size, className }: { at: number; size: number; className: string }) {
  return (
    <span
      aria-hidden
      className={`absolute rotate-45 border-l border-t border-line ${className}`}
      style={{ left: at - size / 2, top: -size / 2 - 1, width: size, height: size }}
    />
  );
}

/**
 * The path. The current node carries the ring, the START tag and its card; a
 * finished node opens its card on a click, a locked one shakes and says why in
 * a bubble of its own. The same layout as the app's path_view.dart.
 */
export default function PathNodes({
  nodes,
  currentId,
  busy,
  onStart,
}: {
  nodes: LearnNode[];
  currentId: string | null;
  busy: boolean;
  onStart: (node: LearnNode) => void;
}) {
  const [openId, setOpenId] = useState<string | null>(currentId);
  const [lockedId, setLockedId] = useState<string | null>(null);
  const [width, setWidth] = useState(390);
  const screenScale = useSyncExternalStore(watchScale, readScale, serverScale);
  // Beside the side column the path can be narrower than the screen suggests;
  // in steps of 0.05, so dragging the window does not redraw on every pixel.
  const scale = Math.min(screenScale, Math.max(1, Math.floor((width / MIN_WIDTH) * 20) / 20));
  const px = scaler(scale);
  const box = useRef<HTMLDivElement>(null);
  const currentRef = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const currentIndex = nodes.findIndex((n) => n.id === currentId);
  const labelled = useMemo(() => sectionLabels(nodes).has(currentIndex), [nodes, currentIndex]);

  useEffect(() => setOpenId(currentId), [currentId]);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    // The current step comes right under the banner, with nothing of the step
    // before it peeking out. Another scale moves every node, so again then.
    const el = currentRef.current;
    if (!el) return;
    const scrollers: HTMLElement[] = [];
    for (let up = el.parentElement; up; up = up.parentElement) {
      if (/auto|scroll/.test(getComputedStyle(up).overflowY)) scrollers.push(up);
    }
    // The choice of a book may have left the page scrolled down.
    if (currentIndex === 0) {
      for (const s of scrollers) s.scrollTop = 0;
      return;
    }
    const scroller = scrollers.find((s) => s.scrollHeight > s.clientHeight);
    if (!scroller) return;
    const settle = () => {
      const banner = document.querySelector('[data-path-banner]')?.getBoundingClientRect().bottom ?? 0;
      const edge = Math.max(banner + 12, scroller.getBoundingClientRect().top);
      const top = scroller.scrollTop + el.getBoundingClientRect().top - scaler(scale)(labelled ? 122 : 92) - edge;
      // Not smooth: the second time measures where the first one ended.
      scroller.scrollTo({ top, behavior: 'instant' });
    };
    settle();
    // Again: on a narrow screen the banner only sticks once the page has moved.
    const frame = requestAnimationFrame(settle);
    return () => cancelAnimationFrame(frame);
  }, [currentId, currentIndex, labelled, scale]);
  useEffect(() => {
    if (!lockedId) return;
    const timer = setTimeout(() => setLockedId(null), 4000);
    return () => clearTimeout(timer);
  }, [lockedId]);

  const { placed, dividers, height, arts } = useMemo(() => {
    const currentIndex = nodes.findIndex((n) => n.id === currentId);
    // The wave is shifted so the current node sits in the middle.
    const base = currentIndex < 0 ? 0 : WAVE[currentIndex % WAVE.length];
    const openIndex = nodes.findIndex((n) => n.id === openId);
    const labels = sectionLabels(nodes);
    const lines: { label: string; y: number }[] = [];
    const s = scaler(scale);
    const cardSpace = s(CARD_SPACE) + CARD_BUTTON;
    let y = s(26);
    const at = nodes.map((node, i) => {
      const label = labels.get(i);
      if (label) {
        lines.push({ label, y: y - s(22) });
        y += s(44);
      }
      if (i === currentIndex) y += s(42);
      const spot = { node, x: width / 2 + s(WAVE[i % WAVE.length] - base), y };
      y += s(STEP) + (i === openIndex && node.state !== 'locked' ? cardSpace : 0);
      return spot;
    });
    const taken: Rect[] = lines.map((l) => ({ left: 0, top: l.y - s(10), width, height: s(20) }));
    for (const { node, x, y: top } of at) {
      const side = s(node.id === currentId ? 92 : 68);
      taken.push({ left: x - side / 2, top: top + s(2) - side / 2, width: side, height: side });
      if (node.id === currentId) taken.push({ left: x - s(48), top: top - s(91), width: s(96), height: s(40) });
      if (node.id === openId && node.state !== 'locked') taken.push({ left: 0, top: top + s(48), width, height: cardSpace });
    }
    return {
      placed: at,
      dividers: lines,
      height: y + s(60),
      arts: placeArt({ nodes, centres: at.map(({ x, y: top }) => ({ x, y: top })), taken, width, currentIndex, scale }),
    };
  }, [nodes, currentId, openId, width, scale]);

  return (
    <div
      ref={box}
      className="relative mx-auto w-full flex-none"
      style={{ height, maxWidth: MAX_WIDTH * screenScale }}
      onClick={() => setLockedId(null)}
    >
      {arts.map((art) => (
        <div key={art.lesson} className="pointer-events-none absolute" style={{ left: art.rect.left, top: art.rect.top }}>
          <PathArt name={art.name} mirrored={art.mirrored} awake={art.awake} size={art.rect.width} />
        </div>
      ))}
      {dividers.map(({ label, y }) => (
        <div key={label + y} className="absolute inset-x-0 flex items-center font-bold text-ink-muted" style={{ top: y - px(12), height: px(24), gap: px(12), fontSize: scale * 11.8 }}>
          <span className="h-0.5 flex-1 bg-line" />
          {label}
          <span className="h-0.5 flex-1 bg-line" />
        </div>
      ))}
      {placed.map(({ node, x, y: top }) => {
        // Even, so the middle falls on a whole pixel.
        const size = 2 * px(node.kind === 'lesson' ? 30 : 26);
        const ring = size + px(22);
        const depth = px(6);
        // The face is less tall than wide, so it needs 50% corners: `rounded-full`
        // leaves a flat piece at the top and bottom. With its edge it is round.
        // A button centres its content, so `items-start` keeps the face at the top
        // and the edge inside the button: only then is the ring around the middle.
        const locked = node.state === 'locked';
        const current = node.id === currentId;
        const open = node.id === openId;
        const bubble = locked && node.id === lockedId;
        const cardWidth = Math.min(px(CARD_WIDTH), width - 24);
        const cardLeft = clamp(x - cardWidth / 2, 12, Math.max(12, width - cardWidth - 12));
        return (
          <div key={node.id} ref={current ? currentRef : undefined} className="absolute left-0 w-full" style={{ top, height: 0, zIndex: bubble ? 5 : open ? 4 : 1 }}>
            {current ? (
              <>
                <svg
                  aria-hidden
                  width={ring}
                  height={ring}
                  viewBox="0 0 100 100"
                  className="pointer-events-none absolute"
                  style={{ left: x - ring / 2, top: (1 - ring) / 2 }}
                >
                  <circle cx="50" cy="50" r="45" fill="none" stroke="var(--line)" strokeWidth="7" />
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#0D9488" strokeWidth="7" strokeLinecap="round" strokeDasharray="113 283" transform="rotate(-90 50 50)" />
                </svg>
                <div className="absolute z-[2] flex justify-center" style={{ left: x - px(60), top: -px(86), width: px(120) }}>
                  <span
                    className="bs-a-bob border border-line bg-surface text-center font-bold leading-[1.5] text-link shadow-[0_2px_8px_rgba(17,24,39,.10)]"
                    style={{ borderRadius: px(10), padding: `${px(5.5)}px 0`, width: px(73), fontSize: scale * 13.2 }}
                  >{tr("components.learn.PathNodes.start")}</span>
                </div>
              </>
            ) : null}
            <motion.button
              type="button"
              animate={bubble && !still ? { x: [0, 8, -7, 5, -3, 0] } : { x: 0 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => {
                e.stopPropagation();
                if (locked) {
                  buzz(30);
                  setLockedId(bubble ? null : node.id);
                  return;
                }
                buzz(15);
                setLockedId(null);
                setOpenId(open && !current ? currentId : node.id);
              }}
              aria-label={`${node.title}${locked ? tr("components.learn.PathNodes.op-slot") : node.state === 'done' ? tr("components.learn.PathNodes.klaar") : ''}`}
              aria-expanded={locked ? bubble : open}
              className={`absolute flex items-start rounded-full outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 ${locked ? '[--edge:#b8babe] [--face:var(--line)] dark:[--edge:#2d2d2d] dark:[--face:#454545]' : '[--edge:var(--teal-edge)] [--face:#0D9488]'} group`}
              style={{ left: x - size / 2, top: -size / 2, width: size, height: size + 1 }}
            >
              <span
                className={`flex items-center justify-center rounded-[50%] bg-[var(--face)] [box-shadow:0_var(--depth)_0_var(--edge)] transition-[transform,box-shadow] duration-75 group-active:translate-y-[calc(var(--depth)-1px)] group-active:[box-shadow:0_1px_0_var(--edge)] ${locked ? 'text-ink-faint' : 'text-white'}`}
                style={{ width: size, height: size + 1 - depth, '--depth': `${depth}px` } as CSSProperties}
              >
                <Icon node={node} size={Math.round(size * (node.kind === 'lesson' ? (locked ? 0.4 : 0.43) : 0.45))} />
              </span>
            </motion.button>
            {open && !locked ? (
              <div
                onClick={(e) => e.stopPropagation()}
                className="bs-a-rise absolute z-[3] rounded-card border border-line bg-surface text-left shadow-pop"
                style={{ left: cardLeft, width: cardWidth, top: px(56), padding: '16px 18px' }}
              >
                <Caret at={x - cardLeft} size={px(12)} className="bg-surface" />
                <h2 className="bs-h2">{node.title}</h2>
                <p className="bs-meta mb-3 mt-0.5">{withoutTime(node.subtitle).split(' - ').map(refLabel).join(' - ')}</p>
                <Btn
                  full
                  kind={node.state === 'done' ? 's' : 'p'}
                  disabled={busy || (node.kind === 'chest' && node.state === 'done')}
                  onClick={() => onStart(node)}
                >
                  {node.kind === 'chest' ? null : node.state === 'done' ? <RotateCcw size={16} /> : <Play size={16} fill="currentColor" />}
                  {node.button}
                </Btn>
              </div>
            ) : null}
            {bubble ? (
              <motion.div
                role="status"
                initial={still ? false : { opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 520, damping: 26 }}
                className="absolute rounded-card border border-line bg-surface text-center font-bold leading-[1.35] text-ink-muted shadow-[0_4px_0_var(--line)] dark:bg-[#333] dark:shadow-[0_4px_0_#222]"
                style={{
                  left: cardLeft,
                  width: cardWidth,
                  top: px(44),
                  padding: `${px(18)}px ${px(22)}px`,
                  fontSize: px(15),
                  transformOrigin: `${x - cardLeft}px 0`,
                }}
              >
                <Caret at={x - cardLeft} size={px(12)} className="bg-surface dark:bg-[#333]" />{tr("components.learn.PathNodes.rond-eerst-alle-stappen-hierboven-af")}</motion.div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

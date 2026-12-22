'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Brain, Check, Lock, Play, RotateCcw } from 'lucide-react';
import { ChestIcon, CrownIcon } from './icons';
import { Btn } from './ui';
import { PathArt } from './art/PathArt';
import { ART_SIZE, placeArt, type ArtRect as Rect } from './art/layout';
import type { LearnNode } from './types';

/** The zigzag, relative to the middle. Repeats every eight nodes. */
const WAVE = [0, -48, -70, -40, 12, 56, 62, 30];
const STEP = 86;
/** Room the open card takes under its node. */
const CARD_SPACE = 150;
const CARD_WIDTH = 300;
/** Max steps in one block before a long run gets a neutral split. */
const MAX_BLOCK = 5;
/** The path is laid out in a column of at most this wide, as on a phone. */
const MAX_WIDTH = 430;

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
    for (let b = 0; b < blocks; b += 1) labels.set(i + b * size, b === 0 ? `Deel ${number}` : `Deel ${number} · vervolg`);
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

function Caret({ at, className }: { at: number; className: string }) {
  return <span aria-hidden className={`absolute -top-[7px] h-3 w-3 rotate-45 border-l border-t border-line ${className}`} style={{ left: at - 6 }} />;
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
  const box = useRef<HTMLDivElement>(null);
  const currentRef = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();

  useEffect(() => setOpenId(currentId), [currentId]);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    // Only where the path scrolls by itself: on a narrow screen this would
    // scroll the whole page past the banner and the counters.
    if (window.matchMedia('(min-width: 1024px)').matches) {
      currentRef.current?.scrollIntoView({ block: 'center' });
    }
  }, [currentId]);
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
    let y = 60;
    const at = nodes.map((node, i) => {
      const label = labels.get(i);
      if (label) {
        lines.push({ label, y: i === 0 ? 22 : y - 22 });
        y += i === 0 ? 40 : 44;
      }
      if (i === currentIndex) y += 30;
      const spot = { node, x: width / 2 + WAVE[i % WAVE.length] - base, y };
      y += STEP + (i === openIndex && node.state !== 'locked' ? CARD_SPACE : 0);
      return spot;
    });
    const taken: Rect[] = lines.map((l) => ({ left: 0, top: l.y - 10, width, height: 20 }));
    for (const { node, x, y: top } of at) {
      const side = node.id === currentId ? 92 : 68;
      taken.push({ left: x - side / 2, top: top + 2 - side / 2, width: side, height: side });
      if (node.id === currentId) taken.push({ left: x - 48, top: top - 86, width: 96, height: 40 });
      if (node.id === openId && node.state !== 'locked') taken.push({ left: 0, top: top + 42, width, height: CARD_SPACE });
    }
    return {
      placed: at,
      dividers: lines,
      height: y + 60,
      arts: placeArt({ nodes, centres: at.map(({ x, y: top }) => ({ x, y: top })), taken, width, currentIndex }),
    };
  }, [nodes, currentId, openId, width]);

  return (
    <div
      ref={box}
      className="relative mx-auto w-full flex-none"
      style={{ height, maxWidth: MAX_WIDTH }}
      onClick={() => setLockedId(null)}
    >
      {arts.map((art) => (
        <div key={art.lesson} className="pointer-events-none absolute" style={{ left: art.rect.left, top: art.rect.top }}>
          <PathArt name={art.name} mirrored={art.mirrored} awake={art.awake} size={ART_SIZE} />
        </div>
      ))}
      {dividers.map(({ label, y }) => (
        <div key={label + y} className="absolute inset-x-0 flex h-6 items-center gap-3 text-[12px] font-bold text-ink-muted" style={{ top: y - 12 }}>
          <span className="h-0.5 flex-1 bg-line" />
          {label}
          <span className="h-0.5 flex-1 bg-line" />
        </div>
      ))}
      {placed.map(({ node, x, y: top }) => {
        const size = node.kind === 'lesson' ? 60 : 52;
        const locked = node.state === 'locked';
        const current = node.id === currentId;
        const open = node.id === openId;
        const bubble = locked && node.id === lockedId;
        const cardWidth = Math.min(CARD_WIDTH, width - 24);
        const cardLeft = clamp(x - cardWidth / 2, 12, Math.max(12, width - cardWidth - 12));
        return (
          <div key={node.id} ref={current ? currentRef : undefined} className="absolute left-0 w-full" style={{ top, height: 0, zIndex: bubble ? 5 : open ? 4 : 1 }}>
            {current ? (
              <>
                <svg
                  aria-hidden
                  width={size + 22}
                  height={size + 22}
                  viewBox="0 0 100 100"
                  className="pointer-events-none absolute"
                  style={{ left: x - (size + 22) / 2, top: -(size + 22) / 2 + 1 }}
                >
                  <circle cx="50" cy="50" r="45" fill="none" stroke="var(--line)" strokeWidth="7" />
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#0D9488" strokeWidth="7" strokeLinecap="round" strokeDasharray="113 283" transform="rotate(-90 50 50)" />
                </svg>
                <div className="absolute z-[2] flex w-[120px] justify-center" style={{ left: x - 60, top: -84 }}>
                  <span className="rounded-[10px] border border-line bg-surface px-3.5 py-1.5 text-[14px] font-bold text-teal-dark shadow-[0_2px_8px_rgba(17,24,39,.10)] dark:text-teal-400">
                    START
                  </span>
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
              aria-label={`${node.title}${locked ? ', op slot' : node.state === 'done' ? ', klaar' : ''}`}
              aria-expanded={locked ? bubble : open}
              className={`absolute rounded-full outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 ${locked ? '[--edge:#b8babe] [--face:var(--line)] dark:[--edge:#2d2d2d] dark:[--face:#454545]' : '[--edge:#0a766d] [--face:#0D9488]'} group`}
              style={{ left: x - size / 2, top: -size / 2, width: size, height: size + 1 }}
            >
              <span
                className={`flex items-center justify-center rounded-full bg-[var(--face)] shadow-[0_6px_0_var(--edge)] transition-[transform,box-shadow] duration-75 group-active:translate-y-[5px] group-active:shadow-[0_1px_0_var(--edge)] ${locked ? 'text-ink-faint' : 'text-white'}`}
                style={{ width: size, height: size - 5 }}
              >
                <Icon node={node} size={Math.round(size * 0.45)} />
              </span>
            </motion.button>
            {open && !locked ? (
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute z-[3] rounded-card border border-line bg-surface px-4 pb-3.5 pt-3.5 text-left shadow-[0_8px_24px_rgba(17,24,39,.12)]"
                style={{ left: cardLeft, width: cardWidth, top: 45 }}
              >
                <Caret at={x - cardLeft} className="bg-surface" />
                <div className="text-[16px] font-bold text-ink">{node.title}</div>
                <div className="mb-3 mt-0.5 text-[13px] text-ink-muted">{withoutTime(node.subtitle)}</div>
                <Btn
                  raised
                  kind={node.state === 'done' ? 'secondary' : 'primary'}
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
                className="absolute rounded-card border border-line bg-surface px-[22px] py-[18px] text-center text-[15px] font-bold leading-[1.35] text-ink-muted shadow-[0_4px_0_var(--line)] dark:bg-[#333] dark:shadow-[0_4px_0_#222]"
                style={{ left: cardLeft, width: cardWidth, top: 44, transformOrigin: `${x - cardLeft}px 0` }}
              >
                <Caret at={x - cardLeft} className="bg-surface dark:bg-[#333]" />
                Rond eerst alle stappen hierboven af om deze te openen
              </motion.div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { Brain, Check, Lock, Play } from 'lucide-react';
import { ChestIcon, CrownIcon } from './icons';
import { Btn } from './ui';
import type { LearnNode } from './types';

/** The zigzag, relative to the middle. Repeats every eight nodes. */
const WAVE = [0, -48, -70, -40, 12, 56, 62, 30];
const STEP = 86;
/** Room the open card takes under its node. */
const CARD_SPACE = 150;

function Icon({ node, size }: { node: LearnNode; size: number }) {
  if (node.kind === 'practice') return <Brain size={size} />;
  if (node.kind === 'chest') return <ChestIcon size={size} />;
  if (node.kind === 'test') return <CrownIcon size={size} />;
  if (node.state === 'done') return <Check size={size} strokeWidth={2.5} />;
  if (node.state === 'locked') return <Lock size={size} />;
  return <Play size={size} />;
}

/**
 * The path. The current node carries the ring, the START tag and its card;
 * a finished node opens its card on a click, a locked one does nothing.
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
  const currentRef = useRef<HTMLDivElement>(null);

  useEffect(() => setOpenId(currentId), [currentId]);
  useEffect(() => {
    // Only where the path scrolls by itself: on a narrow screen this would
    // scroll the whole page past the banner and the counters.
    if (window.matchMedia('(min-width: 1024px)').matches) {
      currentRef.current?.scrollIntoView({ block: 'center' });
    }
  }, [currentId]);

  const currentIndex = nodes.findIndex((n) => n.id === currentId);
  // The wave is shifted so the current node sits in the middle.
  const base = currentIndex < 0 ? 0 : WAVE[currentIndex % WAVE.length];
  const openIndex = nodes.findIndex((n) => n.id === openId);

  let y = 60;
  const placed = nodes.map((node, i) => {
    if (i === currentIndex) y += 30;
    const at = { node, x: WAVE[i % WAVE.length] - base, y };
    y += STEP + (i === openIndex ? CARD_SPACE : 0);
    return at;
  });

  return (
    <div className="relative mx-auto w-full max-w-[640px] flex-none" style={{ height: y + 20 }}>
      {placed.map(({ node, x, y: top }) => {
        const size = node.kind === 'lesson' ? 60 : 52;
        const locked = node.state === 'locked';
        const current = node.id === currentId;
        const open = node.id === openId;
        return (
          <div key={node.id} ref={current ? currentRef : undefined} className="absolute left-1/2 h-0 w-0" style={{ top }}>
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
            <button
              type="button"
              disabled={locked}
              onClick={() => setOpenId(open && !current ? currentId : node.id)}
              aria-label={`${node.title}${locked ? ', op slot' : node.state === 'done' ? ', klaar' : ''}`}
              aria-expanded={open}
              className={`absolute flex items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 ${locked ? 'cursor-default bg-line text-ink-faint shadow-[0_6px_0_var(--line-strong)]' : 'bg-teal text-white shadow-[0_6px_0_#0F766E] transition-transform active:translate-y-[2px]'}`}
              style={{ left: x - size / 2, top: -size / 2, width: size, height: size - 5 }}
            >
              <Icon node={node} size={Math.round(size * 0.45)} />
            </button>
            {open && !locked ? (
              <div
                className="absolute z-[3] w-[300px] rounded-card border border-line bg-surface px-4 pb-[18px] pt-3.5 text-left shadow-[0_8px_24px_rgba(17,24,39,.12)] md:w-[320px]"
                style={{ left: Math.max(-150, Math.min(-10, x - 110)), top: 52 }}
              >
                <div
                  aria-hidden
                  className="absolute -top-[7px] h-3 w-3 rotate-45 border-l border-t border-line bg-surface"
                  style={{ left: x - Math.max(-150, Math.min(-10, x - 110)) - 6 }}
                />
                <div className="text-[16px] font-bold text-ink">{node.title}</div>
                <div className="mb-3 mt-0.5 text-[13px] text-ink-muted">{node.subtitle}</div>
                <Btn
                  kind={node.state === 'done' ? 'secondary' : 'primary'}
                  disabled={busy || (node.kind === 'chest' && node.state === 'done')}
                  onClick={() => onStart(node)}
                >
                  {node.button}
                </Btn>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

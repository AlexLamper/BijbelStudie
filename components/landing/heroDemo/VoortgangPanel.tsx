'use client';

import { useEffect, useState } from 'react';
import { BookOpen, Check, Lock, Play, Zap } from 'lucide-react';
import { HD, HERO_DEMO, type VoortgangPanelProps } from './shared';
import { StreakFlame } from "../../kit/StreakIcons"

/** The lesson lands this long after the scene opens: the node ticks, the XP
    goal fills and the next node opens. Well inside the scene's dwell. */
const REWARD_AFTER_MS = 1100;

const CSS = `
@keyframes hd-voortgang-node { from { transform: scale(0.6); } 60% { transform: scale(1.15); } to { transform: none; } }
@media (prefers-reduced-motion: no-preference) {
  .hd-voortgang-node { animation: hd-voortgang-node 420ms cubic-bezier(0.34, 1.56, 0.64, 1) both; }
}
`;

type NodeState = 'done' | 'current' | 'locked';

/** A step on "Mijn pad": the app's raised, slightly flattened round button. */
function PathNode({ state, pop }: { state: NodeState; pop: boolean }) {
  const lit = state !== 'locked';
  return (
    <span className="relative flex h-[58px] w-[60px] items-center justify-center">
      {state === 'current' && (
        <span aria-hidden className="absolute -inset-[5px] rounded-full border-[4px]" style={{ borderColor: HD.border, borderTopColor: HD.teal, borderRightColor: HD.teal }} />
      )}
      <span
        key={state}
        className={`flex h-[42px] w-[48px] items-center justify-center rounded-[50%] ${pop ? 'hd-voortgang-node' : ''}`}
        style={{
          backgroundColor: lit ? HD.teal : HD.sunken,
          color: lit ? '#fff' : HD.faint,
          boxShadow: `0 5px 0 ${lit ? '#0F766E' : HD.border}`,
        }}
      >
        {state === 'done' && <Check size={20} strokeWidth={3.5} aria-hidden />}
        {state === 'current' && <Play size={17} fill="currentColor" strokeWidth={0} aria-hidden />}
        {state === 'locked' && <Lock size={15} aria-hidden />}
      </span>
    </span>
  );
}

/**
 * The last scene, `voortgang`: "Mijn pad" as the app shows it - the book, the
 * reading streak, today's XP goal, the lesson banner and the path. The lesson
 * just watched is finished while you look: the node ticks, the goal fills and
 * the next step opens.
 *
 * Under reduced motion it starts no timers and renders the finished state.
 */
export default function VoortgangPanel({ reduce }: VoortgangPanelProps) {
  const { book, chapter, chaptersInBook, voortgang } = HERO_DEMO;
  const { xp, goal, xpBefore, streakDays, lessonTitle } = voortgang;
  const [rewarded, setRewarded] = useState<boolean>(reduce);

  useEffect(() => {
    if (reduce) {
      setRewarded(true);
      return;
    }
    const id = window.setTimeout(() => setRewarded(true), REWARD_AFTER_MS);
    return () => window.clearTimeout(id);
  }, [reduce]);

  const today = rewarded ? Math.min(goal, xpBefore + xp) : xpBefore;
  const rise = reduce ? '' : 'hd-rise';
  const pill = 'flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-[12px] font-bold tabular-nums';
  const pillStyle = { borderColor: HD.border, backgroundColor: HD.surface, color: HD.text };

  return (
    <div className="flex h-full w-full flex-col gap-2.5 overflow-hidden p-3.5 sm:gap-3 sm:p-5" style={{ backgroundColor: HD.sunken }}>
      <style>{CSS}</style>

      <div className="flex flex-none items-center justify-between gap-2">
        <span className={pill} style={pillStyle}>
          <BookOpen size={14} style={{ color: HD.teal }} aria-hidden /> {book}
        </span>
        <span className="flex gap-2">
          <span className={pill} style={pillStyle}>
            <StreakFlame size={14} style={{ color: HD.warn }} /> {rewarded ? streakDays : streakDays - 1}
          </span>
          <span className={pill} style={pillStyle}>
            <Zap size={14} style={{ color: HD.teal }} aria-hidden /> ∞
          </span>
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-2.5 sm:flex-row sm:gap-5">
        <div className="flex flex-none flex-col justify-center gap-3 sm:w-[52%]">
          <div className={`flex-none ${rise}`}>
            <div className="flex items-baseline justify-between text-[11.5px] font-bold" style={{ color: HD.text }}>
              <span>Dagelijks doel</span>
              <span className="tabular-nums" style={{ color: HD.muted }}>{today} van {goal} XP</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full" style={{ backgroundColor: HD.border }} aria-hidden>
              <div className="h-full rounded-full transition-[width] duration-700 ease-out" style={{ width: `${(today / goal) * 100}%`, backgroundColor: HD.teal }} />
            </div>
          </div>

          <div className={`flex-none rounded-2xl p-3 text-white sm:p-4 ${rise}`} style={{ backgroundColor: '#0F766E', boxShadow: '0 5px 0 #0a4f49', animationDelay: reduce ? undefined : '80ms' }}>
            <p className="text-[10px] font-bold uppercase tracking-[0.08em]">
              Les {chapter} van {chaptersInBook} - {book} {chapter}
            </p>
            <p className="mt-0.5 text-[15px] font-bold leading-snug sm:text-[17px]">{lessonTitle}</p>
            <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/30" aria-hidden>
              <div className="h-full rounded-full bg-white transition-[width] duration-700 ease-out" style={{ width: `${((rewarded ? chapter : chapter - 1) / chaptersInBook) * 100}%` }} />
            </div>
          </div>
        </div>

        <div className={`relative flex min-h-0 flex-1 flex-row items-center justify-center gap-6 sm:flex-col sm:gap-4 ${rise}`} style={{ animationDelay: reduce ? undefined : '160ms' }}>
          <span className="sm:-translate-x-6">
            <PathNode state="done" pop={false} />
          </span>
          <span className="relative sm:translate-x-5">
            <PathNode state={rewarded ? 'done' : 'current'} pop={!reduce && rewarded} />
            <span
              className={`absolute left-full top-1/2 ml-2 hidden -translate-y-1/2 whitespace-nowrap rounded-full px-2 py-1 text-[11px] font-bold text-white sm:block ${rewarded ? (reduce ? '' : 'hd-pop') : 'invisible'}`}
              style={{ backgroundColor: HD.teal }}
            >
              +{xp} XP
            </span>
          </span>
          <span className="sm:-translate-x-4">
            <PathNode state={rewarded ? 'current' : 'locked'} pop={!reduce && rewarded} />
          </span>
        </div>
      </div>
    </div>
  );
}

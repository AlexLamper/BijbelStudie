'use client';

import React from 'react';
import { ChevronRight } from 'lucide-react';
import { PathArt } from './art/PathArt';
import { Btn, Eyebrow } from './ui';
import { CrownIcon } from './icons';

/** The cards beside the path. Presentational only; PathScreen feeds them. */

const CARD = 'rounded-card border border-line bg-surface px-5 py-[18px] text-ink';
const CLICKABLE =
  'block w-full text-left no-underline outline-none transition-colors hover:border-line-strong focus-visible:ring-2 focus-visible:ring-teal';

const clampPct = (n: number) => (Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : 0);

/** A drawing in the house style, held at its size while it loads. */
function Art({ name, size, className = '' }: { name: string; size: number; className?: string }) {
  return (
    <span className={`block flex-none ${className}`} style={{ width: size, height: size }}>
      <PathArt name={name} size={size} ground={false} />
    </span>
  );
}

export function ContinueCard({ number, count, pct, onContinue }: { number: number; count: number; pct: number; onContinue: () => void }) {
  const width = clampPct(pct);
  const complete = width >= 100;
  return (
    <div className={CARD}>
      <Eyebrow>Verder waar je was</Eyebrow>
      <div className="mt-1.5 flex items-baseline justify-between gap-3">
        <span className="text-[20px] font-bold leading-tight">Les {number} van {count}</span>
        <span className="text-[14px] font-bold tabular-nums text-ink-muted">{Math.round(width)}%</span>
      </div>
      <div className="relative mt-3 flex h-9 items-center pr-4" aria-hidden>
        <div className="h-4 w-full overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full bg-teal motion-safe:transition-[width] motion-safe:duration-500"
            style={{ width: `${width}%` }}
          />
        </div>
        {/* The finish: the crown the path itself ends on */}
        <span
          className={`absolute right-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border-2 ${
            complete ? 'border-[#DFAA38] bg-[#F4C95D] text-[#6B4218]' : 'border-line-strong bg-surface text-[#B07F1C] dark:text-[#F4C95D]'
          }`}
        >
          <CrownIcon size={18} />
        </span>
      </div>
      <div className="mt-3.5">
        <Btn raised onClick={onContinue}>Verder met les {number}</Btn>
      </div>
    </div>
  );
}

export function DailyGoalCard({ xpToday, xpGoal, xpTotal, onClick }: { xpToday: number; xpGoal: number; xpTotal: number; onClick: () => void }) {
  // Without a goal there is nothing to reach, so the chest stays shut.
  const hasGoal = xpGoal > 0;
  const reached = hasGoal && xpToday >= xpGoal;
  const raw = hasGoal ? clampPct((xpToday / xpGoal) * 100) : 0;
  // A first few XP still show as a rounded stub instead of a sliver.
  const pct = raw > 0 ? Math.max(raw, 8) : 0;
  const label = hasGoal ? `${xpToday} / ${xpGoal}` : `${xpToday} XP`;
  const goalLine = reached ? 'Dagdoel gehaald' : hasGoal ? `Verdien ${xpGoal} XP` : 'Verdien XP met een les';
  const aria = hasGoal
    ? `Dagdoel: ${xpToday} van ${xpGoal} XP${reached ? ', gehaald' : ''}. ${xpTotal} XP in totaal. Bekijk hoe je vooruitgaat.`
    : `Dagdoel: ${xpToday} XP vandaag. ${xpTotal} XP in totaal. Bekijk hoe je vooruitgaat.`;

  return (
    <button type="button" onClick={onClick} aria-label={aria} className={`${CARD} ${CLICKABLE}`}>
      <span className="block text-[17px] font-bold leading-tight">Dagdoel</span>
      <span className="mt-3 flex items-center gap-3">
        <Art name="bolt" size={52} />
        <span className="min-w-0 flex-1">
          <span className={`block text-[16px] font-bold leading-tight ${reached ? 'text-teal-dark dark:text-teal-400' : 'text-ink'}`}>
            {goalLine}
          </span>
          <span className="relative -mt-1 flex h-[46px] items-center pr-5">
            {/* One label colour that reads on both the track and the fill, so no digit is cut in two. */}
            <span className="relative block h-5 w-full overflow-hidden rounded-full bg-line">
              <span
                className="absolute inset-y-0 left-0 rounded-full bg-[#F4C95D] dark:bg-[#956C18] motion-safe:transition-[width] motion-safe:duration-500"
                style={{ width: `${pct}%` }}
              />
              <span className="absolute inset-0 flex items-center justify-center pr-6 text-[13px] font-bold leading-none tabular-nums text-[#2E2A33] dark:text-white">
                {label}
              </span>
            </span>
            <Art name={reached ? 'chestOpen' : 'chestClosed'} size={46} className="absolute right-0 top-0" />
          </span>
        </span>
      </span>
      <span className="mt-2.5 flex items-center gap-1.5 border-t border-line pt-3 text-[14px] text-ink-muted">
        <Art name="bolt" size={20} />
        <span><b className="tabular-nums text-ink">{xpTotal}</b> XP in totaal</span>
      </span>
    </button>
  );
}

function Fact({ art, label, value }: { art: string; label: string; value: string }) {
  return (
    <span className="flex items-center gap-3.5">
      <Art name={art} size={40} />
      <span className="min-w-0">
        <span className="block text-[12.5px] leading-tight text-ink-muted">{label}</span>
        <span className="mt-0.5 block text-[15px] font-bold leading-snug">{value}</span>
      </span>
    </span>
  );
}

export function StudyFactsCard({ onClick, type, count, hours, done }: { onClick: () => void; type: string; count: number; hours: string; done: number }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Over deze studie. Soort: ${type}. Lessen: ${done} van ${count} klaar. Tijd: ${hours}.`}
      className={`${CARD} ${CLICKABLE}`}
    >
      <span className="flex items-center justify-between gap-3">
        <span className="text-[17px] font-bold leading-tight">Over deze studie</span>
        <ChevronRight size={20} className="flex-none text-ink-faint" aria-hidden />
      </span>
      <span className="mt-3.5 flex flex-col gap-3.5">
        <Fact art="bookOpen" label="Soort" value={type} />
        <Fact art="trail" label="Lessen" value={`${done} van ${count} klaar`} />
        <Fact art="hourglass" label="Tijd" value={hours} />
      </span>
    </button>
  );
}

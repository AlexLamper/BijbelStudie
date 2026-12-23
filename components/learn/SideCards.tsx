'use client';

import React from 'react';
import Link from 'next/link';
import { BookOpen, ChevronRight, Clock, Route } from 'lucide-react';
import { Btn, Eyebrow } from './ui';
import { CrownIcon } from './icons';

/** The cards beside the path. Presentational only; PathScreen feeds them. */

const CARD = 'rounded-card border border-line bg-surface px-5 py-[18px] text-ink';
const CLICKABLE =
  'block w-full text-left no-underline outline-none transition-colors hover:border-line-strong focus-visible:ring-2 focus-visible:ring-teal';

const clampPct = (n: number) => (Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : 0);

/** A filled lightning bolt: orange, with a lit left half. */
function BoltArt({ size, className }: { size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden>
      <path d="M28.5 3.5 9 27.2h12.2L18 44.5l21-25.6H26.4z" fill="#EA580C" stroke="#C2410C" strokeWidth={3} strokeLinejoin="round" />
      <path d="M28.5 3.5 9 27.2h12.2L26.4 18.9z" fill="#FB923C" />
      <path d="M23.6 12.6 15.8 22" stroke="#FED7AA" strokeWidth={2.6} strokeLinecap="round" />
    </svg>
  );
}

/** Wooden chest with teal bands. Shut until the goal is met, then the lid is up. */
function ChestArt({ open, size, className }: { open: boolean; size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" className={className} aria-hidden>
      {open ? (
        <>
          {/* Lid tipped back, its inside showing */}
          <path d="M8 25 11 10.5Q12 6 17 6h22q5 0 6 4.5L48 25z" fill="#92531F" stroke="#5B3214" strokeWidth={2.5} strokeLinejoin="round" />
          <path d="M13.5 23 15.6 13q.5-2.5 3-2.5h18.8q2.5 0 3 2.5l2.1 10z" fill="#5B3214" />
          <path d="M15 7.2h5L18.4 25h-6zM41 7.2h-5L37.6 25h6z" fill="#2DD4BF" />
          {/* Light from inside */}
          <path d="M10 30q18-17 36 0z" fill="#99F6E4" />
          <path d="M17 30q11-10 22 0z" fill="#F0FDFA" />
        </>
      ) : (
        <>
          <path d="M6 28v-5Q6 11 18 11h20q12 0 12 12v5z" fill="#B4692B" stroke="#5B3214" strokeWidth={2.5} strokeLinejoin="round" />
          <path d="M11 20q2-5 8-5h18q6 0 8 5" fill="none" stroke="#D08B4A" strokeWidth={2.5} strokeLinecap="round" />
          <path d="M13 12.3q2.4-1.3 5-1.3h1.5v17H13zM43 12.3q-2.4-1.3-5-1.3h-1.5v17H43z" fill="#0D9488" />
        </>
      )}
      {/* Box */}
      <path d="M6 28h44v16q0 4-4 4H10q-4 0-4-4z" fill={open ? '#C67A38' : '#A35C22'} stroke="#5B3214" strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M9 38h38" stroke="#7A4318" strokeWidth={2} />
      <path d="M13 29.2h6.5v17.6H13zM36.5 29.2H43v17.6h-6.5z" fill={open ? '#14B8A6' : '#0D9488'} />
      {/* Lock */}
      <rect x="23" y="25.5" width="10" height="11.5" rx="2.5" fill={open ? '#5EEAD4' : '#CBD5E1'} stroke="#5B3214" strokeWidth={2} />
      <path d="M28 30v3" stroke="#5B3214" strokeWidth={2.4} strokeLinecap="round" />
    </svg>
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
            complete ? 'border-teal-dark bg-teal text-white' : 'border-line-strong bg-surface text-ink-muted'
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
  const text = 'absolute inset-0 flex items-center justify-center pr-5 text-[13px] font-bold tabular-nums';

  return (
    <button type="button" onClick={onClick} aria-label={aria} className={`${CARD} ${CLICKABLE}`}>
      <span className="block text-[17px] font-bold leading-tight">Dagdoel</span>
      <span className="mt-3 flex items-center gap-3">
        <BoltArt size={44} className="flex-none" />
        <span className="min-w-0 flex-1">
          <span className={`block text-[15px] font-bold leading-tight ${reached ? 'text-teal-dark dark:text-teal-400' : 'text-ink'}`}>
            {goalLine}
          </span>
          <span className="relative mt-1 flex h-11 items-center pr-5">
            {/* The label is drawn twice: ink on the track, white on the fill.
                The fill is clipped, so each letter has the right contrast. */}
            <span className="relative block h-[22px] w-full overflow-hidden rounded-full bg-line">
              <span className={`${text} text-ink`}>{label}</span>
              <span
                className={`${text} bg-teal-dark text-white motion-safe:transition-[clip-path] motion-safe:duration-500`}
                style={{ clipPath: `inset(0 ${100 - pct}% 0 0 round 12px)` }}
              >
                {label}
              </span>
            </span>
            <ChestArt open={reached} size={44} className="absolute right-0 top-0" />
          </span>
        </span>
      </span>
      <span className="mt-2.5 flex items-center gap-1.5 border-t border-line pt-3 text-[14px] text-ink-muted">
        <BoltArt size={16} className="flex-none" />
        <span><b className="tabular-nums text-ink">{xpTotal}</b> XP in totaal</span>
      </span>
    </button>
  );
}

function Fact({ icon, tone, label, value }: { icon: React.ReactNode; tone: string; label: string; value: string }) {
  return (
    <span className="flex items-center gap-3">
      <span className={`flex h-10 w-10 flex-none items-center justify-center rounded-[12px] ${tone}`}>{icon}</span>
      <span className="min-w-0">
        <span className="block text-[12.5px] leading-tight text-ink-muted">{label}</span>
        <span className="mt-0.5 block text-[15px] font-bold leading-snug">{value}</span>
      </span>
    </span>
  );
}

export function StudyFactsCard({ href, type, count, hours, done }: { href: string; type: string; count: number; hours: string; done: number }) {
  return (
    <Link href={href} className={`${CARD} ${CLICKABLE}`}>
      <span className="flex items-center justify-between gap-3">
        <span className="text-[17px] font-bold leading-tight">Over deze studie</span>
        <ChevronRight size={20} className="flex-none text-ink-faint" aria-hidden />
      </span>
      <span className="mt-3.5 flex flex-col gap-3">
        <Fact
          icon={<BookOpen size={20} aria-hidden />}
          tone="bg-teal-500/15 text-teal-700 dark:text-teal-300"
          label="Soort"
          value={type}
        />
        <Fact
          icon={<Route size={20} aria-hidden />}
          tone="bg-violet-500/15 text-violet-700 dark:text-violet-300"
          label="Lessen"
          value={`${done} van ${count} klaar`}
        />
        <Fact
          icon={<Clock size={20} aria-hidden />}
          tone="bg-sky-500/15 text-sky-700 dark:text-sky-300"
          label="Tijd"
          value={hours}
        />
      </span>
    </Link>
  );
}

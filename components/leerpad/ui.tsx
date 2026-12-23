'use client';

/** The lesson's own building blocks, shared by its steps. */
import React from 'react';
import {
  ArrowRight, BedDouble, BookOpen, CalendarDays, Church, CircleHelp, Droplet, Fish, Hand, HandHeart, Heart,
  House, Mountain, MountainSnow, Pencil, Route, ScrollText, Search, Sprout, Star, Sunrise, TriangleAlert,
  Trophy, Users, Utensils, Waves,
} from 'lucide-react';
import { tapFeel } from './sound';

const ICONS: Record<string, typeof BookOpen> = {
  pen: Pencil, people: Users, crowd: Users, family: Users, calendar: CalendarDays, water: Waves,
  dove: Droplet, desert: MountainSnow, mountain: Mountain, fish: Fish, heal: HandHeart, pray: Sunrise,
  house: House, road: Route, crown: Trophy, cross: Church, food: Utensils, warning: TriangleAlert,
  question: CircleHelp, hand: Hand, scroll: ScrollText, search: Search, heart: Heart, grain: Sprout,
  bed: BedDouble, star: Star,
};

export function LessonIcon({ name, size, strokeWidth }: { name: string; size: number; strokeWidth?: number }) {
  const Icon = ICONS[name] ?? BookOpen;
  return <Icon size={size} strokeWidth={strokeWidth} aria-hidden />;
}

/** The lesson column: 600px, and the middle half of a wide screen. */
export const COLUMN = 'mx-auto w-full max-w-[max(600px,50vw)]';
/** As wide as the rail on the left, so the column is centred in the screen. */
export const RAIL_BALANCE = 'lg:pr-16';

/** The scrolling part of a step. */
export const BODY = 'min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-5 pb-6';
/** Text left, the thing it is about right; under each other on a small screen. */
export const TWO = 'grid grid-cols-1 items-start gap-[18px] lg:grid-cols-2 lg:gap-7';

export const TITLE = 'text-[20px] font-bold leading-[1.3] tracking-[-0.3px] text-ink';
export const TEXT = 'text-[15.5px] leading-[1.55] text-ink-body';
export const SOFT = 'text-[13.5px] leading-[1.5] text-ink-muted';

/** A wrong answer shakes, the way a head says no. */
export const SHAKE = { x: [0, 6, -5, 4, -3, 1, 0] };
export const SHAKE_TIME = { duration: 0.42, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] };

// ── The raised answer card ──────────────────────────────────────────────

export type OptionState = 'idle' | 'on' | 'ok' | 'bad' | 'dim';

const OPTION: Record<OptionState, string> = {
  idle: 'border border-line bg-surface px-3.5 py-2.5 shadow-[0_3px_0_var(--line)]',
  on: 'border-2 border-teal bg-teal-faint px-[13px] py-[9px] shadow-[0_3px_0_var(--teal)]',
  ok: 'border-2 border-success-fill bg-success-wash px-[13px] py-[9px] shadow-[0_3px_0_var(--success-fill)]',
  bad: 'border-2 border-danger-ink bg-danger-wash px-[13px] py-[9px] shadow-[0_3px_0_var(--danger)]',
  dim: 'border border-line bg-surface px-3.5 py-2.5 opacity-55 shadow-[0_3px_0_var(--line)]',
};

export function optionClass(state: OptionState, locked = false) {
  return `flex w-full items-center gap-3 rounded-[14px] text-left font-semibold leading-[1.35] text-ink [transition:transform_.08s,box-shadow_.08s,background-color_.2s,border-color_.2s,opacity_.2s] ${OPTION[state]} ${
    locked ? 'cursor-default' : `cursor-pointer active:translate-y-0.5 active:shadow-[0_1px_0_var(--line)] ${state === 'idle' ? 'hover:border-line-strong' : ''}`
  }`;
}

const DOT: Record<OptionState | 'empty', string> = {
  idle: 'bg-line-soft text-ink-muted',
  dim: 'bg-line-soft text-ink-muted',
  on: 'bg-teal text-white',
  ok: 'bg-success-fill text-white',
  bad: 'bg-danger text-white',
  empty: 'border-[1.5px] border-line-strong',
};

/** The round letter or number in front of an answer. */
export function Dot({ state, children }: { state: OptionState | 'empty'; children?: React.ReactNode }) {
  return (
    <span className={`flex h-[26px] w-[26px] flex-none items-center justify-center rounded-full text-[12px] font-bold ${DOT[state]}`}>
      {children}
    </span>
  );
}

/** The part of the lesson, with the kind of question behind it. */
export function Stage({ children, kind }: { children?: React.ReactNode; kind?: string }) {
  return (
    <p className="bs-eyebrow">
      {children}
      {kind ? <span className="text-ink-muted"> - {kind}</span> : null}
    </p>
  );
}

const MAIN = { p: 'bs-btn-p', ok: 'bs-btn-ok', bad: 'bs-btn-bad' };

/** The main button of a screen. Enter presses it (see LessonPlayer). */
export function MainButton({
  label,
  onClick,
  kind = 'p',
  off = false,
  busy = false,
  arrow = true,
}: {
  label: string;
  onClick?: () => void;
  kind?: 'p' | 'ok' | 'bad';
  off?: boolean;
  busy?: boolean;
  arrow?: boolean;
}) {
  return (
    <button
      type="button"
      data-main
      disabled={off || busy}
      onClick={() => {
        tapFeel();
        onClick?.();
      }}
      className={`bs-btn bs-btn-lg w-full max-w-[420px] disabled:!opacity-100 ${off || busy ? 'bs-btn-off' : MAIN[kind]}`}
    >
      <span className="bs-trunc min-w-0">{label}</span>
      {arrow && !off && !busy ? <ArrowRight size={18} className="flex-none" aria-hidden /> : null}
    </button>
  );
}

/** The bar at the bottom that holds the main button. */
export function Foot({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-none flex-col items-center px-5 pb-[max(16px,env(safe-area-inset-bottom))] pt-2.5">{children}</div>;
}

'use client';

/** The lesson's own building blocks, shared by its steps. */
import React from 'react';
import {
  ArrowRight, BedDouble, BookOpen, CalendarDays, Church, CircleHelp, Droplet, Fish, Hand, HandHeart, Heart,
  House, Mountain, MountainSnow, Pencil, Route, ScrollText, Search, Sprout, Star, Sunrise, TriangleAlert,
  Trophy, Users, Utensils, Waves,
} from 'lucide-react';
import { btnClass, Eyebrow as BaseEyebrow } from '../learn/ui';
import { tapFeel } from './sound';

const ICONS: Record<string, typeof BookOpen> = {
  pen: Pencil, people: Users, crowd: Users, family: Users, calendar: CalendarDays, water: Waves,
  dove: Droplet, desert: MountainSnow, mountain: Mountain, fish: Fish, heal: HandHeart, pray: Sunrise,
  house: House, road: Route, crown: Trophy, cross: Church, food: Utensils, warning: TriangleAlert,
  question: CircleHelp, hand: Hand, scroll: ScrollText, search: Search, heart: Heart, grain: Sprout,
  bed: BedDouble, star: Star,
};

export function LessonIcon({ name, size, className }: { name: string; size: number; className?: string }) {
  const Icon = ICONS[name] ?? BookOpen;
  return <Icon size={size} className={className} aria-hidden />;
}

/**
 * The lesson column: up to 560px on phones and tablets, the middle half of the
 * screen from lg. `--u` is one design pixel; it is 1px up to about 1300px wide
 * and then grows with the column, so lines keep a readable length. Dialogs sit
 * in a portal outside the column and fall back to 1px.
 */
export const COLUMN =
  'mx-auto w-full max-w-[560px] lg:max-w-[max(560px,50vw)] lg:[--u:clamp(1px,calc(0.47px+0.041vw),1.7px)]';
/** As wide as the rail on the left, so the column is centred in the screen. */
export const RAIL_BALANCE = 'lg:pr-16';

export const FOCUS = 'outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-background';
export const OK_TEXT = 'text-[#047857] dark:text-[#34D399]';
export const BAD_TEXT = 'text-[#DC2626] dark:text-[#CD9A9A]';
export const OK_BORDER = 'border-[#059669] dark:border-[#34D399]';
export const BAD_BORDER = 'border-[#DC2626] dark:border-[#B45454]';
export const BAD_BORDER_SOFT = 'border-[#DC2626]/55 dark:border-[#B45454]/70';
export const OK_FILL = 'bg-[#059669] dark:bg-[#34D399]';
export const BAD_FILL = 'bg-[#DC2626] dark:bg-[#901F1F]';
export const TEAL_TEXT = 'text-teal-dark dark:text-teal-400';

export const CARD = 'rounded-[16px] border border-line bg-surface';

export function Title({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <h1 className={`text-[length:calc(24*var(--u,1px))] font-bold leading-[1.2] tracking-[-0.5px] text-ink ${className}`}>{children}</h1>;
}

export function Eyebrow({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <BaseEyebrow className={`lg:text-[length:calc(11*var(--u,1px))] ${className}`}>{children}</BaseEyebrow>;
}

/** The kind of question, its text and a hint. */
export function Question({ eyebrow, title, hint, compact = false }: { eyebrow: string; title: string; hint?: string; compact?: boolean }) {
  return (
    <div className={compact ? 'mb-3' : 'mb-[18px]'}>
      <Eyebrow className="!text-ink-muted">{eyebrow}</Eyebrow>
      <h1 className={`font-bold leading-[1.25] tracking-[-0.5px] text-ink ${compact ? 'mt-1 text-[length:calc(19*var(--u,1px))]' : 'mt-1.5 text-[length:calc(22*var(--u,1px))]'}`}>
        {title}
      </h1>
      {hint ? <p className={`text-[length:calc(14*var(--u,1px))] leading-[1.55] text-ink-muted ${compact ? 'mt-1' : 'mt-1.5'}`}>{hint}</p> : null}
    </div>
  );
}

/** The main button of a screen. Enter presses it (see LessonPlayer). */
export function MainButton({
  label,
  onClick,
  off = false,
  busy = false,
  arrow = true,
}: {
  label: string;
  onClick?: () => void;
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
      className={`${btnClass(off ? 'off' : 'primary')} ${off ? '!opacity-100' : ''} lg:mx-auto lg:h-[calc(48*var(--u,1px))] lg:max-w-[calc(480*var(--u,1px))] lg:text-[length:calc(15*var(--u,1px))] transition-transform focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] motion-reduce:transform-none`}
    >
      {label}
      {arrow && !off ? <ArrowRight size={18} aria-hidden /> : null}
    </button>
  );
}

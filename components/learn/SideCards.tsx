'use client';

import { INTL_LOCALE } from "../../lib/i18n/locale";
import { tr, rich } from "../../lib/i18n";
import React from 'react';
import { PathArt } from './art/PathArt';
import { Btn } from '../kit/Btn';

/** The cards beside the path. Presentational only; PathScreen feeds them. */

const CLICKABLE =
  'w-full text-left outline-none transition-colors hover:border-line-strong focus-visible:ring-2 focus-visible:ring-teal';

const clampPct = (n: number) => (Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : 0);

export function ContinueCard({ number, count, pct, onContinue }: { number: number; count: number; pct: number; onContinue: () => void }) {
  const width = clampPct(pct);
  return (
    <div className="bs-card flex h-[121px] flex-none flex-col justify-between !py-3.5">
      <div className="flex items-baseline gap-2">
        <h2 className="bs-h3 flex-1">{rich(tr("components.learn.SideCards.verder-met-les"), { number: number })}</h2>
        <span className="bs-meta bs-num font-bold">{Math.round(width)}%</span>
      </div>
      <div className="bs-bar !h-2.5" role="img" aria-label={tr("components.learn.SideCards.les-van", { number: number, count: count })}>
        <i style={{ width: `${width}%` }} />
      </div>
      <Btn full className="h-10" onClick={onContinue} aria-label={tr("components.learn.SideCards.verder-met-les", { number: number })}>{tr("components.learn.SideCards.verder")}</Btn>
    </div>
  );
}

const GOAL_LABEL = 'bs-num absolute inset-0 flex items-center justify-center text-[12.5px] font-bold';

export function DailyGoalCard({ xpToday, xpGoal, xpTotal, onClick }: { xpToday: number; xpGoal: number; xpTotal: number; onClick: () => void }) {
  // Without a goal there is nothing to reach, so the chest stays shut.
  const hasGoal = xpGoal > 0;
  const reached = hasGoal && xpToday >= xpGoal;
  const pct = hasGoal ? clampPct((xpToday / xpGoal) * 100) : 0;
  const label = hasGoal ? `${xpToday} / ${xpGoal}` : `${xpToday} XP`;
  const goalLine = reached ? tr("components.learn.SideCards.dagdoel-gehaald") : hasGoal ? tr("components.learn.SideCards.verdien-xp", { xpGoal: xpGoal }) : tr("components.learn.SideCards.verdien-xp-met-een-les");
  const total = xpTotal.toLocaleString(INTL_LOCALE);
  const aria = hasGoal
    ? tr("components.learn.SideCards.dagdoel-van-xp-xp-in-totaal", { xpToday: xpToday, xpGoal: xpGoal, gehaald: reached ? tr("components.learn.SideCards.gehaald") : '', total: total })
    : tr("components.learn.SideCards.dagdoel-xp-vandaag-xp-in-totaal", { xpToday: xpToday, total: total });

  return (
    <button type="button" onClick={onClick} aria-label={aria} className={`bs-card flex flex-none flex-col gap-2.5 ${CLICKABLE}`}>
      <span className="bs-h3 block">{tr("components.learn.SideCards.dagdoel")}</span>
      <span className="bs-row">
        <PathArt name="bolt" size={50} ground={false} />
        <span className="block min-w-0 flex-1">
          <span className="block font-bold">{goalLine}</span>
          <span className="relative flex h-10 items-center pr-[18px]">
            <span className="relative block h-5 flex-1 overflow-hidden rounded-full bg-line">
              <span className={`${GOAL_LABEL} text-ink`}>{label}</span>
              {/* The same label in white on the green part, cut off where the bar ends. */}
              <span
                aria-hidden
                className={`${GOAL_LABEL} bg-[#0F766E] text-white motion-safe:transition-[clip-path] motion-safe:duration-500`}
                style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
              >
                {label}
              </span>
            </span>
            <PathArt name={reached ? 'chestOpen' : 'chestClosed'} size={44} ground={false} className="absolute -right-1 -top-[3px]" />
          </span>
        </span>
      </span>
      <span className="bs-divider block" />
      <span className="bs-meta block">{rich(tr("components.learn.SideCards.xp-in-totaal"), { b: <b className="bs-num text-ink">{total}</b> })}</span>
    </button>
  );
}

function Fact({ art, label, value }: { art: string; label: string; value: string }) {
  return (
    <span className="bs-row">
      <PathArt name={art} size={38} ground={false} />
      <span className="block min-w-0">
        <span className="bs-small block">{label}</span>
        <span className="block font-bold">{value}</span>
      </span>
    </span>
  );
}

/** The study type stays the Dutch key in the data; this is what the reader sees. */
const TYPE_LABELS: Record<string, string> = {
  Persoon: tr("components.learn.SideCards.persoon"),
  Gedeelte: tr("components.learn.SideCards.gedeelte"),
  Onderwerp: tr("components.learn.SideCards.onderwerp"),
};

export function StudyFactsCard({ onClick, type, count, hours, done }: { onClick: () => void; type: string; count: number; hours: string; done: number }) {
  // Every book study is one bible book; the catalogue calls it "Boek".
  const kind = type === 'Boek' ? tr("components.learn.SideCards.bijbelboek") : TYPE_LABELS[type] ?? type;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={tr("components.learn.SideCards.over-deze-studie-soort-lessen-van", { kind: kind, done: done, count: count, hours: hours })}
      className={`bs-card flex flex-none flex-col gap-3 ${CLICKABLE}`}
    >
      <span className="bs-h3 block">{tr("components.learn.SideCards.over-deze-studie")}</span>
      <Fact art="bookOpen" label={tr("components.learn.SideCards.soort")} value={kind} />
      <Fact art="trail" label={tr("components.learn.SideCards.lessen")} value={tr("components.learn.SideCards.van-klaar", { done: done, count: count })} />
      <Fact art="hourglass" label={tr("components.learn.SideCards.tijd")} value={hours} />
    </button>
  );
}

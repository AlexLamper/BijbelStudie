"use client"

import { tr, rich } from "../../lib/i18n";
import { useEffect, useState } from "react"
import Link from "next/link"
import { Check } from "lucide-react"
import { Card } from "../kit/primitives"
import GoalRing from "./GoalRing"
import { DAILY_GOAL_OPTIONS, useDailyGoal } from "./useDailyGoal"

/**
 * "Dagdoel" in the dashboard rail: the daily goal ring and the level with its
 * XP bar. The web twin of the app's Start strip (lib/features/daily_goal/present/start_progress_strip.dart).
 *
 * The goal is picked right here (5 / 10 / 15 / 20) as well as in
 * Instellingen; it is one stored value for web and app (lib/dailyGoal.ts).
 * When the goal is met the ring and its check turn `--success-fill` - the
 * same green the app paints (AppTheme.positive) - and a short line celebrates
 * it, once per day per browser. Not gold: gold is the Pro plate, so a gold ring
 * read as something bought rather than something done.
 */

const CELEBRATED_KEY = "bs_goal_celebrated"

export default function DailyGoalCard({
  level,
  xpIntoLevel,
  xpForNextLevel,
}: {
  level: number
  xpIntoLevel: number
  xpForNextLevel: number
}) {
  const { goal, loading, choose } = useDailyGoal()
  const [celebrate, setCelebrate] = useState(false)
  const [picking, setPicking] = useState(false)

  useEffect(() => {
    if (!goal?.reached) return
    try {
      if (window.localStorage.getItem(CELEBRATED_KEY) === goal.day) return
      window.localStorage.setItem(CELEBRATED_KEY, goal.day)
    } catch {
      /* private mode: celebrate anyway */
    }
    setCelebrate(true)
  }, [goal?.reached, goal?.day])

  const minutes = goal?.minutes ?? 10
  const read = Math.min(goal?.minutesRead ?? 0, 999)
  const xpPct = xpForNextLevel > 0 ? Math.min(100, Math.round((xpIntoLevel / xpForNextLevel) * 100)) : 0

  return (
    <Card className="flex-none p-[18px]">
      <div className="flex items-center gap-[14px]">
        <button
          type="button"
          onClick={() => setPicking(v => !v)}
          aria-label={goal?.chosen ? tr("components.dailyGoal.DailyGoalCard.doel-aanpassen") : tr("components.dailyGoal.DailyGoalCard.kies-je-doel")}
          aria-expanded={picking}
          className="flex-none cursor-pointer rounded-full transition hover:scale-105 hover:bg-teal-tint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
        >
          <GoalRing progress={goal?.progress ?? 0}>
            {goal?.reached ? (
              <Check size={22} strokeWidth={3} className="text-success-fill" aria-hidden />
            ) : (
              <span className="text-[13px] font-bold tabular-nums text-ink">{loading ? "" : read}</span>
            )}
          </GoalRing>
        </button>
        <div className="min-w-0 flex-1">
          <div className="text-[15px] font-bold text-ink">{tr("components.dailyGoal.DailyGoalCard.dagdoel")}</div>
          <div className="mt-[2px] text-[13px] text-ink-muted tabular-nums">
            {goal?.reached
              ? tr("components.dailyGoal.DailyGoalCard.minuten-gelezen-vandaag", { minutes: minutes })
              : tr("components.dailyGoal.DailyGoalCard.van-minuten-vandaag", { read: read, minutes: minutes })}
          </div>
          <button
            type="button"
            onClick={() => setPicking(v => !v)}
            className="mt-[5px] text-[12.5px] font-semibold text-teal hover:text-teal-dark dark:text-teal-400"
          >
            {goal?.chosen ? tr("components.dailyGoal.DailyGoalCard.doel-aanpassen") : tr("components.dailyGoal.DailyGoalCard.kies-je-doel")}
          </button>
        </div>
      </div>

      {celebrate && (
        <p
          role="status"
          className="mt-3 animate-slide-up rounded-btn bg-teal-tint px-3 py-2 text-[13px] font-semibold text-teal-dark dark:text-teal-300"
        >{tr("components.dailyGoal.DailyGoalCard.dagdoel-gehaald-10-xp")}</p>
      )}

      {picking && (
        <div className="mt-3 flex gap-2" role="group" aria-label={tr("components.dailyGoal.DailyGoalCard.dagdoel-in-minuten")}>
          {DAILY_GOAL_OPTIONS.map(option => {
            const active = goal?.chosen && option === minutes
            return (
              <button
                key={option}
                type="button"
                aria-pressed={active}
                onClick={async () => {
                  const ok = await choose(option, "web_dashboard")
                  if (ok) setPicking(false)
                }}
                className={`h-9 flex-1 rounded-[9px] border text-[13px] font-semibold transition-colors ${
                  active
                    ? "border-teal bg-teal text-white"
                    : "border-line bg-surface text-ink-body hover:border-line-strong"
                }`}
              >
                {rich(tr("components.dailyGoal.DailyGoalCard.min"), { option: option })}</button>
            )
          })}
        </div>
      )}

      <Link href="/profiel" className="mt-4 block border-t border-line-soft pt-[13px] no-underline">
        <div className="flex items-center gap-[10px]">
          <span className="text-[13.5px] font-semibold text-ink">{rich(tr("components.dailyGoal.DailyGoalCard.niveau"), { level: level })}</span>
          <span className="ml-auto text-[12px] text-ink-faint tabular-nums">
            {rich(tr("components.dailyGoal.DailyGoalCard.xp"), { xpIntoLevel: xpIntoLevel, xpForNextLevel: xpForNextLevel })}</span>
        </div>
        <div
          className="mt-[9px] h-[6px] overflow-hidden rounded-full bg-line"
          role="progressbar"
          aria-label={tr("components.dailyGoal.DailyGoalCard.xp-naar-niveau", { level: level + 1 })}
          aria-valuenow={xpPct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="h-full rounded-full bg-teal transition-[width] duration-700" style={{ width: `${xpPct}%` }} />
        </div>
      </Link>
    </Card>
  )
}

"use client"

import { tr, rich } from "../../lib/i18n";
import { useEffect, useState } from "react"
import Link from "next/link"
import { Check } from "lucide-react"
import GoalRing from "../dailyGoal/GoalRing"
import { DAILY_GOAL_OPTIONS, useDailyGoal } from "../dailyGoal/useDailyGoal"

/**
 * "Dagdoel lezen" in the dashboard rail: the goal ring and the level with its
 * XP bar. The goal is picked right here (5 / 10 / 15 / 20) as well as in
 * Instellingen; it is one stored value for web and app (lib/dailyGoal.ts).
 */

const CELEBRATED_KEY = "bs_goal_celebrated"

export default function GoalCard({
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
  const pickLabel = goal && !goal.chosen ? tr("components.dashboard.GoalCard.kies-je-doel") : tr("components.dashboard.GoalCard.doel-aanpassen")

  return (
    <section className="bs-card">
      <div className="flex items-center gap-[14px]">
        <button
          type="button"
          onClick={() => setPicking(v => !v)}
          aria-label={pickLabel}
          aria-expanded={picking}
          className="flex-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
        >
          <GoalRing progress={goal?.progress ?? 0} size={60} stroke={7}>
            {goal?.reached ? (
              <Check size={24} strokeWidth={3} className="text-success-fill" aria-hidden />
            ) : (
              <b className="bs-num text-[16px] text-ink">{loading ? "" : read}</b>
            )}
          </GoalRing>
        </button>
        <div className="min-w-0 flex-1">
          <h2 className="bs-h3">{tr("components.dashboard.GoalCard.dagdoel-lezen")}</h2>
          <p className="bs-meta bs-num">
            {goal?.reached ? tr("components.dashboard.GoalCard.minuten-gelezen-vandaag", { minutes: minutes }) : tr("components.dashboard.GoalCard.van-minuten-vandaag", { read: read, minutes: minutes })}
          </p>
          <button type="button" onClick={() => setPicking(v => !v)} className="bs-link mt-0.5">
            {pickLabel}
          </button>
        </div>
      </div>

      {celebrate && (
        <p role="status" className="bs-a-rise mt-3 rounded-[12px] bg-teal-tint px-3 py-2 text-[13px] font-bold text-link">{tr("components.dashboard.GoalCard.dagdoel-gehaald-10-xp")}</p>
      )}

      {picking && (
        <div className="bs-a-rise mt-3 grid grid-cols-2 gap-2" role="group" aria-label={tr("components.dashboard.GoalCard.dagdoel-in-minuten")}>
          {DAILY_GOAL_OPTIONS.map(option => {
            const active = Boolean(goal?.chosen) && option === minutes
            return (
              <button
                key={option}
                type="button"
                aria-pressed={active}
                onClick={async () => {
                  const ok = await choose(option, "web_dashboard")
                  if (ok) setPicking(false)
                }}
                className={active ? "bs-btn bs-btn-p bs-btn-sm px-0" : "bs-btn bs-btn-s bs-btn-sm px-0"}
              >
                {rich(tr("components.dashboard.GoalCard.min"), { option: option })}</button>
            )
          })}
        </div>
      )}

      <Link href="/profiel" className="mt-3.5 block border-t border-line pt-3 no-underline">
        <span className="flex items-baseline">
          <b className="flex-1 text-[14.5px] text-ink">{rich(tr("components.dashboard.GoalCard.niveau"), { level: level })}</b>
          <span className="bs-meta bs-num">{rich(tr("components.dashboard.GoalCard.xp"), { xpIntoLevel: xpIntoLevel, xpForNextLevel: xpForNextLevel })}</span>
        </span>
        <span
          className="bs-bar bs-sm mt-2 block"
          role="progressbar"
          aria-label={tr("components.dashboard.GoalCard.xp-naar-niveau", { level: level + 1 })}
          aria-valuenow={xpPct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <i style={{ width: `${xpPct}%` }} />
        </span>
      </Link>
    </section>
  )
}

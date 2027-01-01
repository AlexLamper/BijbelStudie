"use client"

import { tr, rich } from "../../lib/i18n";
import { useEffect, useState } from "react"
import { Switch } from "../ui/switch"
import { DAILY_GOAL_OPTIONS, useDailyGoal } from "../dailyGoal/useDailyGoal"

/**
 * Two cards on /instellingen -> Meldingen: the daily goal (lib/dailyGoal.ts)
 * and the win-back mail switch (lib/emailPrefs.ts). Both are the same stored
 * values the app's Instellingen change.
 */

function DailyGoalSetting() {
  const { goal, choose } = useDailyGoal()
  const [failed, setFailed] = useState(false)

  return (
    <div id="instelling-dagdoel" className="bs-card flex-none scroll-mt-6">
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="min-w-0 flex-1">
          <h2 className="bs-h2 text-ink">{tr("components.settings.RetentionSettings.dagdoel")}</h2>
          <p className="bs-meta mt-0.5 [text-wrap:pretty]">{tr("components.settings.RetentionSettings.hoeveel-minuten-je-per-dag-wilt")}</p>
        </div>
        <div className="bs-seg self-start sm:self-auto" role="group" aria-label={tr("components.settings.RetentionSettings.dagdoel-in-minuten")}>
          {DAILY_GOAL_OPTIONS.map(option => {
            const active = Boolean(goal?.chosen) && goal?.minutes === option
            return (
              <button
                key={option}
                type="button"
                aria-pressed={active}
                onClick={async () => {
                  setFailed(false)
                  if (!(await choose(option, "web_settings"))) setFailed(true)
                }}
                className={`whitespace-nowrap ${active ? "bs-on" : ""}`}
              >
                {rich(tr("components.settings.RetentionSettings.min"), { option: option })}</button>
            )
          })}
        </div>
      </div>
      {failed && (
        <p role="alert" className="mt-2 text-[12px] text-danger">{tr("components.settings.RetentionSettings.opslaan-is-niet-gelukt-probeer-het")}</p>
      )}
    </div>
  )
}

function WinbackEmailSetting() {
  const [on, setOn] = useState<boolean | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    fetch("/api/v1/email-prefs", { cache: "no-store" })
      .then(res => (res.ok ? res.json() : Promise.reject()))
      .then(data => setOn(Boolean(data?.winback) && Boolean(data?.all)))
      .catch(() => setFailed(true))
  }, [])

  function change(next: boolean) {
    const previous = on
    setOn(next)
    setFailed(false)
    fetch("/api/v1/email-prefs", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ winback: next }),
    })
      .then(res => {
        if (!res.ok) throw new Error()
      })
      .catch(() => {
        setOn(previous)
        setFailed(true)
      })
  }

  return (
    <div id="instelling-email" className="bs-card flex-none scroll-mt-6">
      <div className="flex items-center justify-between gap-6">
        <div className="min-w-0 flex-1">
          <h2 className="bs-h2 text-ink">{tr("components.settings.RetentionSettings.e-mail-als-je-een-tijdje")}</h2>
          <p className="bs-meta mt-0.5 [text-wrap:pretty]">{tr("components.settings.RetentionSettings.na-3-7-en-14-dagen")}</p>
        </div>
        <div className="flex flex-shrink-0 items-center sm:justify-end">
          <Switch
            checked={on ?? true}
            disabled={on === null}
            onCheckedChange={change}
            aria-label={tr("components.settings.RetentionSettings.e-mail-als-je-een-tijdje")}
          />
        </div>
      </div>
      {failed && (
        <p role="alert" className="mt-2 text-[12px] text-danger">{tr("components.settings.RetentionSettings.opslaan-of-laden-is-niet-gelukt")}</p>
      )}
    </div>
  )
}

export default function RetentionSettings() {
  return (
    <>
      <DailyGoalSetting />
      <WinbackEmailSetting />
    </>
  )
}

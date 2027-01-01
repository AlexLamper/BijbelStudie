import { tr } from "../../lib/i18n";
import { Check } from "lucide-react"
import { StreakFlame, StreakFrost } from "../kit/StreakIcons"

export interface WeekDay {
  label: string
  count: number
  isToday: boolean
  frozen: boolean
}

/** "Je leesreeks": the run, the last seven days and the vriesdagen. */
export default function StreakCard({
  streak,
  freezes,
  week,
}: {
  streak: number
  freezes: number
  /** From GET /api/v1/dashboard; empty while loading. */
  week: WeekDay[]
}) {
  return (
    <section aria-label={tr("components.profile.StreakCard.leesreeks")} className="bs-card">
      <div className="bs-row">
        <StreakFlame size={44} quiet={streak === 0} className="text-line-strong" />
        <div className="min-w-0 flex-1">
          <h2 className="bs-h3 text-ink">{tr("components.profile.StreakCard.je-leesreeks")}</h2>
          <p className="bs-body font-bold !text-ink">
            {streak === 0 ? tr("components.profile.StreakCard.nog-geen-reeks") : tr("components.profile.StreakCard.op-rij", { streak: streak, dagen: streak === 1 ? tr("components.profile.StreakCard.dag") : tr("components.profile.StreakCard.dagen") })}
          </p>
        </div>
      </div>
      <ol className="mt-3.5 flex min-h-[56px] gap-1.5">
        {week.map((day, i) => {
          const done = day.count > 0
          return (
            <li key={i} className="flex flex-1 flex-col items-center gap-[5px]">
              <span
                title={day.frozen ? tr("components.profile.StreakCard.vriesdag-je-reeks-bleef-staan") : undefined}
                aria-label={done ? tr("components.profile.StreakCard.gelezen") : day.frozen ? tr("components.profile.StreakCard.vriesdag") : tr("components.profile.StreakCard.niet-gelezen")}
                className={`flex h-[34px] w-[34px] items-center justify-center rounded-full ${
                  done ? "bg-teal text-white" : "bg-line"
                } ${day.isToday && !done ? "shadow-[inset_0_0_0_2px_#0D9488]" : ""}`}
              >
                {done && <Check size={16} strokeWidth={3.2} aria-hidden />}
                {day.frozen && <StreakFrost size={16} style={{ color: "var(--frost)" }} />}
              </span>
              <span className={`bs-small ${day.isToday ? "font-bold !text-link" : "font-semibold"}`}>{day.label}</span>
            </li>
          )
        })}
      </ol>
      <div className="bs-divider mb-3 mt-3.5" />
      <div className="flex items-start gap-[9px]">
        <StreakFrost size={16} className="mt-px" style={{ color: "var(--frost)" }} />
        <p className="bs-meta">
          {freezes === 0
            ? tr("components.profile.StreakCard.nog-geen-vriesdagen-lees-zeven-dagen")
            : tr("components.profile.StreakCard.je-hebt-gespaard-mis-je-een", { freezes: freezes, vriesdagen: freezes === 1 ? tr("components.profile.StreakCard.vriesdag") : tr("components.profile.StreakCard.vriesdagen") })}
        </p>
      </div>
    </section>
  )
}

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
    <section aria-label="Leesreeks" className="bs-card">
      <div className="bs-row">
        <StreakFlame size={44} quiet={streak === 0} className="text-line-strong" />
        <div className="min-w-0 flex-1">
          <h2 className="bs-h3 text-ink">Je leesreeks</h2>
          <p className="bs-body font-bold !text-ink">
            {streak === 0 ? "Nog geen reeks" : `${streak} ${streak === 1 ? "dag" : "dagen"} op rij`}
          </p>
        </div>
      </div>
      <ol className="mt-3.5 flex min-h-[56px] gap-1.5">
        {week.map((day, i) => {
          const done = day.count > 0
          return (
            <li key={i} className="flex flex-1 flex-col items-center gap-[5px]">
              <span
                title={day.frozen ? "Vriesdag - je reeks bleef staan" : undefined}
                aria-label={done ? "gelezen" : day.frozen ? "vriesdag" : "niet gelezen"}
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
            ? "Nog geen vriesdagen. Lees zeven dagen op rij, dan krijg je er een: die vangt een dag op die je mist."
            : `Je hebt ${freezes} ${freezes === 1 ? "vriesdag" : "vriesdagen"} gespaard: mis je een dag, dan blijft je reeks staan. Je krijgt er een bij elke zevende dag op rij.`}
        </p>
      </div>
    </section>
  )
}

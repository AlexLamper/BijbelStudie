"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { StreakFlame } from "../kit/StreakIcons"

/**
 * The three figures at the top of the profile - the app's `_StatTiles`: a soft
 * shadow, no border, the label up top and the number at the foot.
 */
export default function ProfileStats({
  books,
  days,
  streak,
}: {
  /** Null while loading, or when the server cannot say. */
  books: number | null
  days: number | null
  streak: number | null
}) {
  return (
    <div className="grid grid-cols-3 gap-[10px] lg:gap-5">
      <Tile label="Bijbelboeken" value={books} unit="/66" unitGap="ml-px" href="/profiel/bijbel" />
      <Tile label="Dagen in de app dit jaar" value={days} />
      <Tile
        label="Leesreeks"
        value={streak}
        unit={streak === 1 ? "dag" : "dagen"}
        unitGap="ml-1 lg:ml-2"
        href="/dashboard"
        icon={<StreakFlame className="-my-1 mr-1 h-[22px] w-[22px] self-center text-warn dark:text-orange-400 lg:mr-2 lg:h-10 lg:w-10" />}
      />
    </div>
  )
}

function Tile({
  label,
  value,
  unit,
  unitGap = "",
  icon,
  href,
}: {
  label: string
  value: number | null
  unit?: string
  unitGap?: string
  icon?: ReactNode
  href?: string
}) {
  const cls =
    "flex min-w-0 flex-col justify-between gap-3 rounded-[14px] bg-surface px-[11px] py-[11px] shadow-[0_1px_2px_rgba(17,24,39,0.06)] lg:gap-6 lg:rounded-[18px] lg:px-6 lg:py-5"
  const body = (
    <>
      {/* Two lines, always reserved, so the three numbers share a line. */}
      <span className="block min-h-[25px] text-[9px] font-semibold uppercase leading-[1.35] tracking-[0.7px] text-ink-faint sm:text-[11px] lg:min-h-0 lg:text-[13px] lg:tracking-[1px]">
        {label}
      </span>
      <span className="flex flex-wrap items-baseline">
        {icon}
        <span className="text-[21px] font-bold leading-none tracking-[-0.6px] text-ink tabular-nums lg:text-[40px] lg:tracking-[-1.4px]">
          {value ?? "-"}
        </span>
        {unit && value !== null && (
          <span className={`text-[11px] font-medium leading-none text-ink-faint lg:text-[18px] ${unitGap}`}>{unit}</span>
        )}
      </span>
    </>
  )
  return href ? (
    <Link href={href} className={`press no-underline transition-shadow hover:shadow-[0_2px_8px_rgba(17,24,39,0.10)] ${cls}`}>{body}</Link>
  ) : (
    <div className={cls}>{body}</div>
  )
}

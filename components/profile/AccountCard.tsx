"use client"

import { signOut } from "next-auth/react"
import { LogOut } from "lucide-react"
import { ProgressBar } from "../kit/primitives"
import { CARD, InfoRow, OUTLINE_BUTTON, SectionTitle } from "./ui"

/** The plain facts of the account, the level, and signing out. */
export default function AccountCard({
  rows,
  level,
}: {
  rows: { label: string; value: string }[]
  level: { level: number; percent: number; xpInto: number; xpFor: number } | null
}) {
  return (
    <section aria-label="Account">
      <SectionTitle>Account</SectionTitle>
      <div className={`${CARD} px-4 py-[5px] lg:px-6 lg:py-2`}>
        <dl className="m-0">
          {rows.map((row, i) => (
            <InfoRow key={row.label} label={row.label} value={row.value} last={!level && i === rows.length - 1} />
          ))}
        </dl>
        {level && (
          <div className="py-[13px]">
            <p className="mb-2 flex items-baseline gap-3 tabular-nums">
              <span className="flex-1 text-[13px] font-semibold text-ink lg:text-[14px]">Niveau {level.level}</span>
              <span className="text-[12px] text-ink-muted lg:text-[13px]">
                {level.xpInto} / {level.xpFor} XP
              </span>
            </p>
            <ProgressBar value={level.percent} height={6} />
          </div>
        )}
      </div>
      <button type="button" onClick={() => signOut({ callbackUrl: "/" })} className={`${OUTLINE_BUTTON} mt-3`}>
        <LogOut size={16} aria-hidden /> Uitloggen
      </button>
    </section>
  )
}

"use client"

import { tr, rich } from "../../lib/i18n";
import { signOut } from "next-auth/react"
import { LogOut } from "lucide-react"
import { Btn } from "../kit/Btn"

/** The plain facts of the account, the level, and signing out. */
export default function AccountCard({
  rows,
  level,
}: {
  rows: { label: string; value: string }[]
  level: { level: number; percent: number; xpInto: number; xpFor: number } | null
}) {
  return (
    <section aria-label={tr("components.profile.AccountCard.account")} className="bs-card">
      <h2 className="bs-h3 text-ink">{tr("components.profile.AccountCard.account")}</h2>
      <dl className="bs-rows mt-1">
        {rows.map(row => (
          <div key={row.label} className="flex gap-3 py-[9px]">
            <dt className="bs-meta flex-1 whitespace-nowrap">{row.label}</dt>
            <dd className="bs-meta bs-trunc bs-num min-w-0 font-bold !text-ink" title={row.value}>{row.value}</dd>
          </div>
        ))}
      </dl>
      {level && (
        <>
          <div className="flex items-baseline border-t border-line pt-3">
            <span className="bs-meta flex-1 font-bold !text-ink">{rich(tr("components.profile.AccountCard.niveau"), { level: level.level })}</span>
            <span className="bs-small bs-num">{rich(tr("components.profile.AccountCard.xp"), { xpInto: level.xpInto, xpFor: level.xpFor })}</span>
          </div>
          <div
            className="bs-bar bs-sm mt-2"
            role="progressbar"
            aria-label={tr("components.profile.AccountCard.niveau", { level: level.level })}
            aria-valuenow={Math.round(level.percent)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <i style={{ width: `${level.percent}%` }} />
          </div>
        </>
      )}
      <Btn kind="d" full className="mt-4" onClick={() => signOut({ callbackUrl: "/" })}>
        <LogOut size={17} aria-hidden />{tr("components.profile.AccountCard.uitloggen")}</Btn>
    </section>
  )
}

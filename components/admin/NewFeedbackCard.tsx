"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { ArrowRight, MessageSquare } from "lucide-react"
import { TILE } from "./adminSurface"

/**
 * "Nieuwe feedback" on /beheer: how many items nobody has looked at yet, and
 * the way into exactly that list. The owner reads feedback here rather than
 * through alerts, so this count is the alert.
 *
 * One indexed count (`GET /api/admin/feedback?summary=1`), fetched on its own
 * so a slow stats call never holds it up.
 */
export default function NewFeedbackCard() {
  const [count, setCount] = useState<number | null>(null)

  useEffect(() => {
    let cancelled = false
    fetch("/api/admin/feedback?summary=1", { cache: "no-store", credentials: "include" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && typeof data?.newCount === "number") setCount(data.newCount)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <Link href="/beheer/feedback?status=new" className={`mb-[3px] flex flex-none items-center gap-3 p-4 sm:p-[17px] ${TILE}`}>
        <MessageSquare size={18} className="flex-none text-teal" aria-hidden />
        <div className="min-w-0 flex-1">
          <p className="text-[16px] font-bold text-ink">Nieuwe feedback</p>
          <p className="mt-0.5 text-[13px] text-ink-muted">
            {count === null ? "Laden..." : count === 0 ? "Alles is bekeken" : "Nog niet bekeken"}
          </p>
        </div>
        <span className="text-[22px] font-bold text-ink tabular-nums">{count ?? "-"}</span>
        <span className="bs-link inline-flex items-center gap-1">
          Bekijken
          <ArrowRight size={15} aria-hidden />
        </span>
    </Link>
  )
}

"use client"

import { INTL_LOCALE } from "../../lib/i18n/locale";
import { tr, rich } from "../../lib/i18n";
import { useEffect, useRef, useState } from "react"
import { Card } from "../kit/primitives"
import type { MineItem, MineStatus } from "../../lib/feedbackMine"

/**
 * "Mijn feedback": what the reader sent, where it stands, and any answer.
 *
 * Opening the list marks answers as seen (one POST, only when there is
 * something unseen), which is also what retires the dashboard's closed-loop
 * card. The unseen answers keep their highlight for this visit.
 */

const STEPS: { key: MineStatus; label: string }[] = [
  { key: "ontvangen", label: tr("components.feedback.MyFeedbackList.ontvangen") },
  { key: "bekeken", label: tr("components.feedback.MyFeedbackList.bekeken") },
  { key: "gepland", label: tr("components.feedback.MyFeedbackList.gepland") },
  { key: "opgelost", label: tr("components.feedback.MyFeedbackList.opgelost") },
]

function formatDate(iso: string): string {
  if (!iso) return ""
  return new Date(iso).toLocaleDateString(INTL_LOCALE, { day: "numeric", month: "long", year: "numeric" })
}

export default function MyFeedbackList({ onSeen }: { onSeen?: () => void }) {
  const [items, setItems] = useState<MineItem[] | null>(null)
  const [error, setError] = useState(false)
  const onSeenRef = useRef(onSeen)
  onSeenRef.current = onSeen

  useEffect(() => {
    let cancelled = false
    fetch("/api/v1/feedback/mine", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data) => {
        if (cancelled) return
        const list: MineItem[] = Array.isArray(data?.items) ? data.items : []
        setItems(list)
        if (list.some((item) => item.hasUnseenReply)) {
          void fetch("/api/v1/feedback/mine", { method: "POST" })
            .then(() => onSeenRef.current?.())
            .catch(() => {})
        }
      })
      .catch(() => {
        if (!cancelled) setError(true)
      })
    return () => {
      cancelled = true
    }
  }, [])

  if (error) {
    return (
      <Card className="!p-[22px]">
        <p className="text-[13.5px] text-ink-muted">{tr("components.feedback.MyFeedbackList.je-feedback-kon-niet-worden-geladen")}</p>
      </Card>
    )
  }

  if (items === null) {
    return (
      <Card className="p-[22px]" aria-busy="true">
        <div className="h-4 w-1/3 animate-pulse rounded bg-line-soft" />
        <div className="mt-3 h-3 w-2/3 animate-pulse rounded bg-line-soft" />
      </Card>
    )
  }

  if (items.length === 0) {
    return (
      <Card className="!p-[22px]">
        <h2 className="text-[16px] font-bold text-ink">{tr("components.feedback.MyFeedbackList.nog-geen-feedback")}</h2>
        <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink-muted">{tr("components.feedback.MyFeedbackList.wat-je-hier-via-het-formulier")}</p>
      </Card>
    )
  }

  return (
    <div className="flex flex-col gap-[14px]">
      {items.map((item) => {
        const stepIndex = STEPS.findIndex((step) => step.key === item.status)
        return (
          <article
            key={item.id}
            className={`bs-card bs-a-rise !px-[22px] !py-[18px] ${item.hasUnseenReply ? "!border-teal" : ""}`}
          >
            <div className="flex flex-wrap items-baseline gap-x-[10px] gap-y-1">
              <h2 className="bs-h3 min-w-0 flex-1 break-words text-ink">
                {item.subject || item.message.split("\n")[0].slice(0, 90)}
              </h2>
              <span className="bs-small">{formatDate(item.createdAt)}</span>
            </div>
            {item.subject && (
              <p className="bs-body mt-1 line-clamp-3 whitespace-pre-wrap break-words">{item.message}</p>
            )}

            <ol className="mt-4 grid grid-cols-4 gap-2" aria-label={tr("components.feedback.MyFeedbackList.status", { statusLabel: item.statusLabel })}>
              {STEPS.map((step, i) => (
                <li key={step.key} aria-current={i === stepIndex ? "step" : undefined} className="min-w-0">
                  <div className="bs-bar bs-sm">
                    <i style={{ width: i <= stepIndex ? "100%" : 0 }} />
                  </div>
                  <span
                    className="bs-small mt-[5px] block"
                    style={i === stepIndex ? { fontWeight: 700, color: "var(--accent-ink)" } : { fontWeight: 500 }}
                  >
                    {step.label}
                  </span>
                </li>
              ))}
            </ol>

            {item.replies.map((reply, i) => (
              <div key={i} className="mt-[14px] rounded-[14px] bg-teal-faint px-4 py-3">
                <p className="bs-eyebrow !text-[12px] !normal-case !tracking-normal">{rich(tr("components.feedback.MyFeedbackList.antwoord-van-de-maker"), { at: formatDate(reply.at) })}
                </p>
                <p className="bs-body mt-1 whitespace-pre-wrap break-words !text-ink">{reply.body}</p>
              </div>
            ))}
          </article>
        )
      })}
    </div>
  )
}

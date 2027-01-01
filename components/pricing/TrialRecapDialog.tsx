"use client"

import { tr, rich } from "../../lib/i18n";
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { BookOpen, Flame, GraduationCap, MessageCircle, NotebookPen } from "lucide-react"

import {
  PRO_FEATURE_NAMES,
  dutchList,
  freeIncludes,
  type ProFeature,
} from "../../lib/entitlements"
import type { TrialSummary } from "../../lib/reverseTrialRules"
import { track } from "../../lib/analytics"

/** What GET /api/v1/reverse-trial answers, as far as the recap uses it. */
interface RecapData {
  isPro: boolean
  trial: TrialSummary | null
  streak: number
  personal: { feature: ProFeature; headline: string | null; limitLine: string } | null
}

/**
 * "Je Pro-dagen zitten erop" - shown once, on the first visit after a new
 * account's reverse trial ended (lib/reverseTrial.ts): what the reader did
 * with Pro, what changes now (their personal limit, in the same words the
 * routes enforce), a way to keep Pro and a way to carry on for free.
 *
 * Mounted in the root layout, which passes `pending` from the session, so an
 * account without a recap due costs no request at all. Once shown it is
 * marked seen on the server, so the app does not show it a second time.
 */
export default function TrialRecapDialog({ pending }: { pending: boolean }) {
  const router = useRouter()
  const [data, setData] = useState<RecapData | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!pending) return
    let cancelled = false
    fetch("/api/v1/reverse-trial", { cache: "no-store" })
      .then((res) => (res.ok ? (res.json() as Promise<RecapData>) : null))
      .catch(() => null)
      .then((next) => {
        if (cancelled || !next?.trial?.recapPending || next.isPro) return
        setData(next)
        setOpen(true)
        void fetch("/api/v1/reverse-trial", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "recap_seen", platform: "web" }),
        }).catch(() => undefined)
      })
    return () => {
      cancelled = true
    }
  }, [pending])

  if (!data?.trial) return null
  const { trial, personal } = data
  const feature = personal?.feature ?? null
  const report = (action: "upgrade" | "continue_free") =>
    track("trial_recap_action", { action, feature: feature ?? "none" })

  const stats = [
    { icon: BookOpen, value: trial.usage.chapters, label: trial.usage.chapters === 1 ? tr("components.pricing.TrialRecapDialog.hoofdstuk-gelezen") : tr("components.pricing.TrialRecapDialog.hoofdstukken-gelezen") },
    // Lessons take the notes tile when they were the reader's thing.
    feature === "studies"
      ? { icon: GraduationCap, value: trial.usage.lessons, label: trial.usage.lessons === 1 ? tr("components.pricing.TrialRecapDialog.les-gedaan") : tr("components.pricing.TrialRecapDialog.lessen-gedaan") }
      : { icon: NotebookPen, value: trial.usage.notes, label: trial.usage.notes === 1 ? tr("components.pricing.TrialRecapDialog.notitie") : tr("components.pricing.TrialRecapDialog.notities") },
    { icon: MessageCircle, value: trial.usage.ai, label: trial.usage.ai === 1 ? tr("components.pricing.TrialRecapDialog.ai-vraag") : tr("components.pricing.TrialRecapDialog.ai-vragen") },
    { icon: Flame, value: data.streak, label: data.streak === 1 ? tr("components.pricing.TrialRecapDialog.dag-op-rij") : tr("components.pricing.TrialRecapDialog.dagen-op-rij") },
  ]

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[130] bg-black/50 data-[state=open]:animate-in data-[state=open]:fade-in-0 motion-reduce:animate-none" />
        <DialogPrimitive.Content
          aria-describedby="trial-recap-summary"
          className="bs-modal fixed left-1/2 top-1/2 z-[131] flex max-h-[calc(100dvh-40px)] w-[calc(100%-40px)] max-w-[460px] -translate-x-1/2 -translate-y-1/2 flex-col overflow-y-auto outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 motion-reduce:animate-none"
        >
          <p className="bs-eyebrow">{tr("components.pricing.TrialRecapDialog.bijbelstudie-pro")}</p>
          <DialogPrimitive.Title className="bs-h1 mt-[5px] text-ink">{tr("components.pricing.TrialRecapDialog.je-pro-dagen-zitten-erop")}</DialogPrimitive.Title>
          <p id="trial-recap-summary" className="bs-body mt-[5px] !text-ink-muted">{rich(tr("components.pricing.TrialRecapDialog.dit-deed-je-in-met-pro"), { dagen: trial.daysUsed === 1 ? tr("components.pricing.TrialRecapDialog.je-ene-dag") : tr("components.pricing.TrialRecapDialog.je-dagen", { daysUsed: trial.daysUsed }) })}</p>

          <dl className="mt-4 grid grid-cols-2 gap-2.5">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="rounded-[16px] border border-line bg-sunken px-3.5 py-3">
                <Icon size={16} aria-hidden className="text-ink-muted" />
                <dt className="sr-only">{label}</dt>
                <dd className="mt-1.5 text-[22px] font-bold leading-none tabular-nums text-ink">{value}</dd>
                <dd className="mt-1 text-[12.5px] text-ink-muted">{label}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-5 text-[11px] font-semibold uppercase tracking-[1.1px] text-ink-faint">{tr("components.pricing.TrialRecapDialog.wat-er-nu-verandert")}</h3>
          {personal ? (
            <p className="mt-1.5 text-[14px] leading-[1.55] text-ink-body">
              {rich(tr("components.pricing.TrialRecapDialog.omdat-je-het-meest-gebruikte-houd"), { headline: personal.headline ? `${personal.headline}. ` : "", feature: PRO_FEATURE_NAMES[personal.feature], strong: <strong className="font-semibold text-ink">{personal.limitLine}</strong> })}</p>
          ) : (
            <p className="mt-1.5 text-[14px] leading-[1.55] text-ink-body">{tr("components.pricing.TrialRecapDialog.je-gaat-verder-met-de-gratis")}</p>
          )}
          <p className="mt-1.5 text-[13.5px] leading-[1.55] text-ink-muted">{rich(tr("components.pricing.TrialRecapDialog.gratis-blijft"), { feature: dutchList(freeIncludes(feature)) })}</p>

          <button
            type="button"
            onClick={() => {
              report("upgrade")
              setOpen(false)
              router.push("/abonnement?source=trial_recap")
            }}
            className="bs-btn bs-btn-p bs-btn-lg bs-btn-full mt-5 flex-none"
          >{tr("components.pricing.TrialRecapDialog.houd-pro")}</button>
          <button
            type="button"
            onClick={() => {
              report("continue_free")
              setOpen(false)
            }}
            className="bs-btn bs-btn-t bs-btn-full mt-1 flex-none !text-ink-muted"
          >{tr("components.pricing.TrialRecapDialog.gratis-verder")}</button>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

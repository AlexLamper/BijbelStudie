"use client"

import { tr } from "../../lib/i18n";
import { useEffect, useState } from "react"
import { Switch } from "../ui/switch"

/**
 * "Korte vragen over BijbelStudie", on /instellingen -> Meldingen.
 *
 * The switch is ON when questions are allowed; turning it off sets
 * `FeedbackState.optedOut` through `/api/v1/feedback/opt-out`, which every
 * prompt check honours. The thumbs a reader taps on their own and the
 * /feedback page are not questions and stay available.
 */

export default function FeedbackPromptsSetting() {
  const [allowed, setAllowed] = useState<boolean | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    fetch("/api/v1/feedback/opt-out", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => setAllowed(!data?.optedOut))
      .catch(() => setFailed(true))
  }, [])

  function change(next: boolean) {
    const previous = allowed
    setAllowed(next)
    setFailed(false)
    fetch("/api/v1/feedback/opt-out", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ optedOut: !next }),
    })
      .then((res) => {
        if (!res.ok) throw new Error()
      })
      .catch(() => {
        setAllowed(previous)
        setFailed(true)
      })
  }

  return (
    <div id="instelling-feedback-vragen" className="bs-card flex-none scroll-mt-6">
      <div className="flex items-center justify-between gap-6">
        <div className="min-w-0 flex-1">
          <h2 className="bs-h2 text-ink">{tr("components.settings.FeedbackPromptsSetting.korte-vragen")}</h2>
          <p className="bs-meta mt-0.5 [text-wrap:pretty]">{tr("components.settings.FeedbackPromptsSetting.af-en-toe-een-vraag-over")}</p>
        </div>
        <div className="flex flex-shrink-0 items-center sm:justify-end">
          <Switch
            checked={allowed ?? true}
            disabled={allowed === null}
            onCheckedChange={change}
            aria-label={tr("components.settings.FeedbackPromptsSetting.korte-vragen-over-bijbelstudie")}
          />
        </div>
      </div>
      {failed && (
        <p role="alert" className="mt-2 text-[12px] text-danger">{tr("components.settings.FeedbackPromptsSetting.opslaan-of-laden-is-niet-gelukt")}</p>
      )}
    </div>
  )
}

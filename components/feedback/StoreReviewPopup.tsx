"use client"

import { tr } from "../../lib/i18n";
import { useSession } from "next-auth/react"
import { useEffect, useState } from "react"
import { ExternalLink } from "lucide-react"

import { APP_STORE_REVIEW_URL, PLAY_STORE_REVIEW_URL, STORE_NAMES } from "../../lib/storeReviewCta"
import { rememberReviewPopup, shouldOfferReviewPopup } from "../../lib/storeReviewPopup"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog"

const SHOW_DELAY_MS = 5000

const STORES = [
  { name: STORE_NAMES.android, url: PLAY_STORE_REVIEW_URL },
  { name: STORE_NAMES.apple, url: APP_STORE_REVIEW_URL },
]

/** Any dialog or question already on screen, the cookie bar included. */
const OTHER_DIALOG = '[role="dialog"], [role="alertdialog"], [aria-modal="true"]'

/**
 * Asks a signed-in reader on the dashboard for a store review, on every device.
 *
 * Everyone gets the same question: no rating or opinion is asked first, and
 * there is no reward, now or later - both stores forbid filtering and paying
 * for reviews. Web only; never port this into the app (lib/storeReviewCta.ts).
 */
export default function StoreReviewPopup() {
  const { data: session } = useSession()
  const user = session?.user
  // Not during a first visit or beside a one-time trial dialog.
  const eligible = Boolean(
    user?.profileResolved &&
      user.onboardingCompleted &&
      !user.trial?.recapPending &&
      !user.trial?.announce &&
      !user.proGift,
  )
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!eligible || !shouldOfferReviewPopup()) return
    const timer = window.setTimeout(() => {
      // Something else has the reader's attention: leave it for a later visit.
      if (document.querySelector(OTHER_DIALOG)) return
      setOpen(true)
    }, SHOW_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [eligible])

  function close(outcome: "dismissed" | "store") {
    rememberReviewPopup(outcome)
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={(next) => { if (!next) close("dismissed") }}>
      <DialogContent className="max-w-[420px]">
        <DialogHeader>
          <DialogTitle className="leading-snug">{tr("components.feedback.StoreReviewPopup.wil-je-een-beoordeling-achterlaten")}</DialogTitle>
          <DialogDescription>{tr("components.feedback.StoreReviewPopup.deel-je-eerlijke-mening-over-bijbelstudie")}</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-2.5 sm:flex-row">
          {STORES.map((store) =>
            store.url ? (
              <a
                key={store.name}
                href={store.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => close("store")}
                className="bs-btn bs-btn-p flex-1"
              >
                {store.name}
                <ExternalLink size={14} aria-hidden />
              </a>
            ) : null,
          )}
        </div>
        <button
          type="button"
          onClick={() => close("dismissed")}
          className="bs-btn bs-btn-t !text-ink-muted"
        >{tr("components.feedback.StoreReviewPopup.niet-nu")}</button>
      </DialogContent>
    </Dialog>
  )
}

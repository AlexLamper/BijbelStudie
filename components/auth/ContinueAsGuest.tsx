"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { guestTarget } from "../../lib/guestTarget"
import { markGuestOnboardingPending } from "../../lib/guestOnboarding"
import { Modal } from "../ui/modal"
import { Button } from "../ui/button"

/**
 * The quiet way past the auth form: a text link into the app without an
 * account, under the buttons of /inloggen and /registreren.
 *
 * `next` is the raw parameter from the URL; lib/guestTarget validates it and
 * falls back to the reader (/lezen) when it points at an account-only page.
 *
 * "Je voortgang wordt niet bewaard" is the body of a short confirmation dialog
 * (the app's ordinary Modal), so it is read once, at the moment it matters.
 */
export default function ContinueAsGuest({ next }: { next: string | null }) {
  const router = useRouter()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const target = guestTarget(next)

  const proceed = () => {
    // Tells the root layout's GuestOnboardingWrapper to run the first-run
    // flow on the very next render, wherever `target` lands, now that there is
    // no account whose `onboardingCompleted` flag could carry the same signal.
    markGuestOnboardingPending()
    setConfirmOpen(false)
    router.push(target)
  }

  return (
    <div className="mt-[18px] text-center">
      <button
        type="button"
        onClick={() => setConfirmOpen(true)}
        className="rounded text-[13px] font-semibold text-ink-body outline-none transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-teal"
      >
        Doorgaan als gast <span aria-hidden>&rarr;</span>
      </button>

      <Modal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Doorgaan als gast"
      >
        <p className="text-left text-sm leading-relaxed text-gray-600 dark:text-muted-foreground">
          Zonder account lees je de Bijbel en volg je de studies. Je voortgang wordt niet
          bewaard - maak later gratis een account aan om verder te gaan waar je gebleven was.
        </p>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <Button type="button" variant="outline" onClick={() => setConfirmOpen(false)}>
            Annuleren
          </Button>
          <Button
            type="button"
            data-track="auth_continue_as_guest"
            onClick={proceed}
            className="bg-teal-700 text-white hover:bg-teal-800"
          >
            Doorgaan als gast
          </Button>
        </div>
      </Modal>
    </div>
  )
}

"use client"

import { tr, rich } from "../../lib/i18n";
import { useEffect, useState } from "react"
import Link from "next/link"
import { signOut, useSession } from "next-auth/react"
import { ConfirmDialog } from "../ui/ConfirmDialog"

/**
 * Account verwijderen, the danger zone at the bottom of /instellingen -> Account.
 *
 * DELETE /api/user/account runs the same archive-then-delete as the app
 * (lib/accountDeletion.ts). The list below follows lib/accountPurge.ts and
 * app/account-verwijderen - keep the three in step.
 */

const DELETED = [
  tr("components.settings.DeleteAccountSection.je-profiel-naam-e-mailadres-en"),
  tr("components.settings.DeleteAccountSection.je-voortgang-gelezen-hoofdstukken-reeksen-xp"),
  tr("components.settings.DeleteAccountSection.je-notities-markeringen-en-bladwijzers"),
  tr("components.settings.DeleteAccountSection.je-voortgang-in-studies-en-leesplannen"),
  tr("components.settings.DeleteAccountSection.je-berichten-in-groepen-je-verlaat"),
  tr("components.settings.DeleteAccountSection.je-inlogsessies-op-alle-apparaten"),
]

const FIELD = "bs-field text-[14.5px] text-ink outline-none disabled:cursor-not-allowed disabled:opacity-60"

type Status = {
  hasPassword: boolean
  isProtected: boolean
  stripeBlocking: boolean
  storeSubscription: boolean
}

export default function DeleteAccountSection() {
  const { data: session } = useSession()
  const email = session?.user?.email ?? ""
  const [status, setStatus] = useState<Status | null>(null)
  const [open, setOpen] = useState(false)
  const [typedEmail, setTypedEmail] = useState("")
  const [password, setPassword] = useState("")
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    fetch("/api/user/account")
      .then(r => (r.ok ? r.json() : null))
      .then((data: Status | null) => { if (data) setStatus(data) })
      .catch(() => {})
  }, [])

  const emailMatches = email.length > 0 && typedEmail.trim().toLowerCase() === email.trim().toLowerCase()
  const ready = emailMatches && (!status?.hasPassword || password.length > 0)
  const blocked = !status || status.isProtected || status.stripeBlocking

  function close() {
    if (pending) return
    setOpen(false)
    setTypedEmail("")
    setPassword("")
    setError("")
  }

  async function confirmDelete() {
    if (!ready || pending) return
    setPending(true)
    setError("")
    try {
      const res = await fetch("/api/user/account", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: typedEmail, password: status?.hasPassword ? password : undefined }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(typeof data.error === "string" ? data.error : tr("components.settings.DeleteAccountSection.er-ging-iets-mis-probeer-het"))
        setPending(false)
        return
      }
      // A full navigation follows, so no toast: it would never be seen.
      await signOut({ callbackUrl: "/" })
    } catch {
      setError(tr("components.settings.DeleteAccountSection.er-ging-iets-mis-probeer-het"))
      setPending(false)
    }
  }

  return (
    <section id="instelling-account-verwijderen" className="flex-none scroll-mt-6">
      <div className="bs-card">
        <h2 className="bs-h2 text-ink">{tr("components.settings.DeleteAccountSection.account-verwijderen")}</h2>
        <p className="bs-meta mt-0.5">{tr("components.settings.DeleteAccountSection.verwijdert-je-account-en-alles-wat")}</p>

        {status?.isProtected && (
          <p className="bs-meta mt-2.5">{tr("components.settings.DeleteAccountSection.dit-is-een-beheerdersaccount-een-beheerdersaccou")}</p>
        )}

        {status && !status.isProtected && status.stripeBlocking && (
          <p className="bs-meta mt-2.5 !text-warn">{tr("components.settings.DeleteAccountSection.je-hebt-nog-een-lopend-abonnement")}</p>
        )}

        {status && !status.isProtected && status.storeSubscription && (
          <p className="bs-meta mt-2.5 !text-warn">{rich(tr("components.settings.DeleteAccountSection.je-abonnement-via-de-app-store"), { link: <Link href="/account-verwijderen" className="font-semibold underline">{tr("components.settings.DeleteAccountSection.zo-zeg-je-het-op")}</Link> })}
          </p>
        )}

        <div className="mt-[14px] flex justify-end">
          <button
            type="button"
            onClick={() => setOpen(true)}
            disabled={blocked}
            className={blocked ? "bs-btn bs-btn-off" : "bs-btn bs-btn-d"}
          >{tr("components.settings.DeleteAccountSection.account-verwijderen")}</button>
        </div>
      </div>

      <ConfirmDialog
        open={open}
        onCancel={close}
        onConfirm={confirmDelete}
        title={tr("components.settings.DeleteAccountSection.account-definitief-verwijderen")}
        description={tr("components.settings.DeleteAccountSection.dit-kun-je-niet-ongedaan-maken")}
        confirmLabel={tr("components.settings.DeleteAccountSection.account-verwijderen")}
        pendingLabel={tr("components.settings.DeleteAccountSection.verwijderen-bezig")}
        pending={pending}
        destructive
        confirmDisabled={!ready}
      >
        <ul className="list-disc space-y-0.5 pl-5 text-[13px] leading-relaxed text-ink-body">
          {DELETED.map(item => <li key={item}>{item}</li>)}
        </ul>

        <label htmlFor="verwijder-email" className="mt-4 block text-[13px] font-medium text-ink">{tr("components.settings.DeleteAccountSection.typ-je-e-mailadres-ter-bevestiging")}</label>
        <input
          id="verwijder-email"
          type="email"
          autoComplete="off"
          value={typedEmail}
          disabled={pending}
          onChange={e => { setTypedEmail(e.target.value); setError("") }}
          className={`mt-1.5 ${FIELD}`}
        />

        {status?.hasPassword && (
          <>
            <label htmlFor="verwijder-wachtwoord" className="mt-3 block text-[13px] font-medium text-ink">{tr("components.settings.DeleteAccountSection.je-wachtwoord")}</label>
            <input
              id="verwijder-wachtwoord"
              type="password"
              autoComplete="current-password"
              value={password}
              disabled={pending}
              onChange={e => { setPassword(e.target.value); setError("") }}
              className={`mt-1.5 ${FIELD}`}
            />
          </>
        )}

        {error && (
          <p role="alert" className="mt-3 text-[12.5px] font-medium text-red-700 dark:text-red-400">
            {error}
          </p>
        )}
      </ConfirmDialog>
    </section>
  )
}

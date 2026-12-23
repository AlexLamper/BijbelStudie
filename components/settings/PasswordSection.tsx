"use client"

import { useEffect, useState } from "react"
import { Eye, EyeOff, Loader2 } from "lucide-react"
import { Skeleton } from "../kit/primitives"
import { toast } from "../../hooks/use-toast"

/**
 * Wachtwoord wijzigen, on /instellingen -> Account.
 *
 * Talks to /api/user/password. An account without a password (Google or Apple
 * only) gets an explanation instead of a form: the reset-mail flow refuses those
 * accounts on purpose, so there is no password to add from here.
 */

const MIN_PASSWORD_LENGTH = 8

type Status = { hasPassword: boolean; google: boolean; apple: boolean }

export default function PasswordSection() {
  const [status, setStatus] = useState<Status | null>(null)
  const [loadFailed, setLoadFailed] = useState(false)
  const [current, setCurrent] = useState("")
  const [next, setNext] = useState("")
  const [repeat, setRepeat] = useState("")
  const [show, setShow] = useState(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    fetch("/api/user/password")
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then((data: Status) => setStatus(data))
      .catch(() => setLoadFailed(true))
  }, [])

  const tooShort = next.length > 0 && next.length < MIN_PASSWORD_LENGTH
  const mismatch = repeat.length > 0 && next !== repeat
  const canSubmit =
    !pending && current.length > 0 && next.length >= MIN_PASSWORD_LENGTH && next === repeat

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!canSubmit) return
    setPending(true)
    setError("")
    try {
      const res = await fetch("/api/user/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword: current, newPassword: next, confirmPassword: repeat }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(typeof data.error === "string" ? data.error : "Er ging iets mis. Probeer het opnieuw.")
        return
      }
      setCurrent("")
      setNext("")
      setRepeat("")
      setShow(false)
      toast({ title: "Wachtwoord gewijzigd", description: "Gebruik voortaan je nieuwe wachtwoord om in te loggen." })
    } catch {
      setError("Er ging iets mis. Probeer het opnieuw.")
    } finally {
      setPending(false)
    }
  }

  const provider = status?.google && status?.apple
    ? "Google of Apple"
    : status?.apple ? "Apple" : "Google"

  return (
    <section id="instelling-wachtwoord" className="flex-none scroll-mt-6">
    <div className="bs-card">
      <h2 className="bs-h2 text-ink">Wachtwoord</h2>

      {!status && !loadFailed && (
        <div className="mt-4 space-y-2" role="status" aria-label="Laden">
          <Skeleton className="h-3.5 w-2/3" />
          <Skeleton className="h-9 w-full" />
        </div>
      )}

      {loadFailed && (
        <p className="bs-meta mt-2">
          Je wachtwoordinstellingen konden niet worden geladen. Vernieuw de pagina om het opnieuw te proberen.
        </p>
      )}

      {status && !status.hasPassword && (
        <p className="bs-meta mt-2">
          Je logt in met {provider}. Je hebt geen apart wachtwoord.
        </p>
      )}

      {status?.hasPassword && (
        <form onSubmit={submit} className="bs-rows mt-0.5" noValidate>
          <p className="bs-meta pb-3">
            Kies een wachtwoord van minstens {MIN_PASSWORD_LENGTH} tekens.
          </p>

          <PasswordField
            id="wachtwoord-huidig"
            label="Huidig wachtwoord"
            value={current}
            onChange={v => { setCurrent(v); setError("") }}
            show={show}
            onToggle={() => setShow(s => !s)}
            autoComplete="current-password"
            disabled={pending}
          />
          <PasswordField
            id="wachtwoord-nieuw"
            label="Nieuw wachtwoord"
            value={next}
            onChange={v => { setNext(v); setError("") }}
            show={show}
            autoComplete="new-password"
            disabled={pending}
            hint={tooShort ? `Minstens ${MIN_PASSWORD_LENGTH} tekens.` : undefined}
          />
          <PasswordField
            id="wachtwoord-herhaal"
            label="Herhaal nieuw wachtwoord"
            value={repeat}
            onChange={v => { setRepeat(v); setError("") }}
            show={show}
            autoComplete="new-password"
            disabled={pending}
            hint={mismatch ? "De wachtwoorden komen niet overeen." : undefined}
          />

          {error && (
            <p role="alert" className="mt-1 text-[12.5px] font-medium text-red-700 dark:text-red-400">
              {error}
            </p>
          )}

          <div className="flex justify-end pt-[14px]">
            <button
              type="submit"
              disabled={!canSubmit}
              aria-busy={pending}
              className={`bs-btn ${canSubmit || pending ? "bs-btn-p" : "bs-btn-off"}`}
            >
              {pending && <Loader2 size={14} className="animate-spin" aria-hidden />}
              {pending ? "Opslaan..." : "Wachtwoord wijzigen"}
            </button>
          </div>
        </form>
      )}
    </div>
    </section>
  )
}

function PasswordField({
  id, label, value, onChange, show, onToggle, autoComplete, disabled, hint,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  show: boolean
  /** Only the first field carries the toggle; it reveals all three. */
  onToggle?: () => void
  autoComplete: string
  disabled?: boolean
  hint?: string
}) {
  return (
    <div className="flex flex-col gap-2.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <div className="min-w-0 flex-1">
        <label htmlFor={id} className="block font-semibold text-ink">{label}</label>
        {hint && <p className="bs-meta mt-0.5 !text-danger">{hint}</p>}
      </div>
      <div className="bs-field !pr-1.5 sm:!w-[300px]">
        <input
          id={id}
          type={show ? "text" : "password"}
          autoComplete={autoComplete}
          value={value}
          disabled={disabled}
          onChange={e => onChange(e.target.value)}
          className="text-ink disabled:opacity-60"
        />
        {onToggle && (
          <button
            type="button"
            onClick={onToggle}
            aria-label={show ? "Wachtwoorden verbergen" : "Wachtwoorden tonen"}
            aria-pressed={show}
            className="bs-icon-btn !h-8 !w-8 flex-none !rounded-[9px]"
          >
            {show ? <EyeOff size={18} aria-hidden /> : <Eye size={18} aria-hidden />}
          </button>
        )}
      </div>
    </div>
  )
}

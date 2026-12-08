"use client"

import { useState, Suspense } from "react"
import Link from "next/link"
import { signIn } from "next-auth/react"
import { Loader2, Eye, EyeOff } from "lucide-react"
import { useSearchParams } from "next/navigation"
import { safeRedirect } from "../../lib/safeRedirect"
import AuthShell, {
  ACCENT_LINK,
  ERROR_BOX,
  FIELD,
  LABEL,
  OAuthButtons,
  PRIMARY_BUTTON,
  REVEAL_BUTTON,
} from "../../components/auth/AuthShell"
import ContinueAsGuest from "../../components/auth/ContinueAsGuest"

function SignInPageInner() {
  const searchParams = useSearchParams()
  // Validated to a same-site path: an unchecked value here would be an
  // open redirect on the page where the user types their password.
  const nextTarget = safeRedirect(searchParams.get("next"))
  const [formData, setFormData] = useState({ email: "", password: "" })
  const [showPassword, setShowPassword] = useState(false)
  const [emailLoading, setEmailLoading] = useState(false)
  const [error, setError] = useState("")

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    if (!formData.email || !formData.password) {
      setError("Vul je e-mail en wachtwoord in.")
      return
    }
    setEmailLoading(true)
    try {
      const result = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      })
      if (result?.error) {
        setError("Onjuist e-mailadres of wachtwoord.")
      } else if (result?.ok) {
        window.location.href = nextTarget
      }
    } catch {
      setError("Er is iets misgegaan. Probeer het opnieuw.")
    } finally {
      setEmailLoading(false)
    }
  }

  return (
    <AuthShell agreeAction="in te loggen">
      <h1 className="text-[26px] font-bold tracking-[-0.5px] text-ink">Welkom terug</h1>
      <p className="mb-[26px] mt-1.5 text-sm text-ink-muted">
        Nog geen account?{" "}
        <Link href="/registreren" className={ACCENT_LINK}>
          Maak er gratis een aan
        </Link>
      </p>

      {error && (
        <div role="alert" className={`mb-4 ${ERROR_BOX}`}>
          {error}
        </div>
      )}

      {/* Email form */}
      <form onSubmit={handleEmailSignIn} className="space-y-4">
        <div>
          <label htmlFor="email" className={LABEL}>
            E-mailadres
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={formData.email}
            onChange={e => { setFormData(p => ({ ...p, email: e.target.value })); setError("") }}
            className={FIELD}
            placeholder="jouw@email.nl"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="password" className="block text-[13px] font-semibold text-ink-body">
              Wachtwoord
            </label>
            <Link href="/wachtwoord-vergeten" className={`text-[13px] ${ACCENT_LINK}`}>
              Vergeten?
            </Link>
          </div>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              value={formData.password}
              onChange={e => { setFormData(p => ({ ...p, password: e.target.value })); setError("") }}
              className={`${FIELD} pr-10`}
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Wachtwoord verbergen" : "Wachtwoord tonen"}
              className={REVEAL_BUTTON}
            >
              {showPassword ? <EyeOff size={16} aria-hidden /> : <Eye size={16} aria-hidden />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={emailLoading}
          className={`${PRIMARY_BUTTON} mt-1`}
        >
          {emailLoading ? (
            <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Inloggen...</>
          ) : "Inloggen"}
        </button>
      </form>

      <OAuthButtons callbackUrl={nextTarget} />

      {/* Guest mode: the app works without an account, so the auth page must
          not be a wall. The raw `next` goes in; guestTarget decides whether a
          guest can use that page or should land on the studies. */}
      <ContinueAsGuest next={searchParams.get("next")} />
    </AuthShell>
  )
}


export default function SignInPage() {
  // useSearchParams requires a Suspense boundary in the app router.
  return (
    <Suspense fallback={null}>
      <SignInPageInner />
    </Suspense>
  )
}

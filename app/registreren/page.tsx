"use client"

import { useState, Suspense } from "react"
import Link from "next/link"
import { signIn } from "next-auth/react"
import { Loader2, Eye, EyeOff } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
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

function RegisterPageInner() {
  const router = useRouter()
  const searchParams = useSearchParams()
  // Validated: an unchecked `next` here would be an open redirect on the page
  // where the user has just typed a password.
  const nextTarget = safeRedirect(searchParams.get("next"))
  const [formData, setFormData] = useState({ name: "", email: "", password: "", confirmPassword: "" })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(p => ({ ...p, [name]: value }))
    setError("")
  }

  const validate = () => {
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError("Vul alle velden in."); return false
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Voer een geldig e-mailadres in."); return false
    }
    if (formData.password.length < 8) {
      setError("Wachtwoord moet minimaal 8 tekens bevatten."); return false
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Wachtwoorden komen niet overeen."); return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setIsLoading(true)
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: formData.name, email: formData.email, password: formData.password }),
      })
      const data = await res.json()
      if (res.ok) {
        // Sign in straight away and continue to `next`, so a visitor who came
        // here to buy lands back on checkout instead of being bounced through
        // the login form and losing the thread.
        const signInResult = await signIn("credentials", {
          email: formData.email,
          password: formData.password,
          redirect: false,
        })

        if (signInResult?.ok) {
          window.location.href = nextTarget
        } else {
          router.push(`/inloggen?registered=true&next=${encodeURIComponent(nextTarget)}`)
        }
      } else {
        setError(data.error || "Registratie mislukt. Probeer het opnieuw.")
      }
    } catch {
      setError("Er is iets misgegaan. Probeer het opnieuw.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthShell agreeAction="te registreren">
      <h1 className="text-[26px] font-bold tracking-[-0.5px] text-ink">Account aanmaken</h1>
      <p className="mb-5 mt-1.5 text-sm text-ink-muted">
        Heb je al een account?{" "}
        <Link href="/inloggen" className={ACCENT_LINK}>
          Log in
        </Link>
      </p>

      {error && (
        <div role="alert" className={`mb-4 ${ERROR_BOX}`}>
          {error}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label htmlFor="name" className={LABEL}>Naam</label>
          <input
            id="name" name="name" type="text" required autoComplete="name"
            value={formData.name} onChange={handleChange}
            className={FIELD}
            placeholder="Jouw naam"
          />
        </div>

        <div>
          <label htmlFor="email" className={LABEL}>E-mailadres</label>
          <input
            id="email" name="email" type="email" required autoComplete="email"
            value={formData.email} onChange={handleChange}
            className={FIELD}
            placeholder="jouw@email.nl"
          />
        </div>

        <div>
          <label htmlFor="password" className={LABEL}>Wachtwoord</label>
          <div className="relative">
            <input
              id="password" name="password" type={showPassword ? "text" : "password"} required autoComplete="new-password"
              value={formData.password} onChange={handleChange}
              className={`${FIELD} pr-10`}
              placeholder="Minimaal 8 tekens"
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Wachtwoord verbergen" : "Wachtwoord tonen"}
              className={REVEAL_BUTTON}>
              {showPassword ? <EyeOff size={16} aria-hidden /> : <Eye size={16} aria-hidden />}
            </button>
          </div>
        </div>

        <div>
          <label htmlFor="confirmPassword" className={LABEL}>Bevestig wachtwoord</label>
          <div className="relative">
            <input
              id="confirmPassword" name="confirmPassword" type={showConfirm ? "text" : "password"} required autoComplete="new-password"
              value={formData.confirmPassword} onChange={handleChange}
              className={`${FIELD} pr-10`}
              placeholder="Herhaal wachtwoord"
            />
            <button type="button" onClick={() => setShowConfirm(!showConfirm)}
              aria-label={showConfirm ? "Wachtwoord verbergen" : "Wachtwoord tonen"}
              className={REVEAL_BUTTON}>
              {showConfirm ? <EyeOff size={16} aria-hidden /> : <Eye size={16} aria-hidden />}
            </button>
          </div>
        </div>

        <button
          type="submit" disabled={isLoading}
          className={`${PRIMARY_BUTTON} mt-1`}
        >
          {isLoading ? (
            <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Account aanmaken...</>
          ) : "Account aanmaken"}
        </button>
      </form>

      <OAuthButtons callbackUrl={nextTarget} />

      {/* Same guest way in as /inloggen - see components/auth/ContinueAsGuest. */}
      <ContinueAsGuest next={searchParams.get("next")} />
    </AuthShell>
  )
}

export default function RegisterPage() {
  // useSearchParams requires a Suspense boundary in the app router.
  return (
    <Suspense fallback={null}>
      <RegisterPageInner />
    </Suspense>
  )
}

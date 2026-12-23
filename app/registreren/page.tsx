"use client"

import { useState, Suspense } from "react"
import Link from "next/link"
import { signIn } from "next-auth/react"
import { useRouter, useSearchParams } from "next/navigation"
import { safeRedirect } from "../../lib/safeRedirect"
import AuthShell, { AuthField, ErrorBox, LINK, OAuthButtons, SubmitButton } from "../../components/auth/AuthShell"

function RegisterPageInner() {
  const router = useRouter()
  const searchParams = useSearchParams()
  /** Carried to the other form too, so a new account lands where the visitor was going. */
  const rawNext = searchParams.get("next")
  // Validated: an unchecked `next` here would be an open redirect on the page
  // where the user has just typed a password.
  const nextTarget = safeRedirect(searchParams.get("next"))
  const [formData, setFormData] = useState({ name: "", email: "", password: "", confirmPassword: "" })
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
      <h1 className="bs-h1">Account aanmaken</h1>
      <p className="bs-body mt-[5px] !text-ink-muted mb-5">
        Heb je al een account?{" "}
        <Link href={rawNext ? `/inloggen?next=${encodeURIComponent(rawNext)}` : "/inloggen"} className={LINK}>
          Log in
        </Link>
      </p>

      {error && (
        <ErrorBox>{error}</ErrorBox>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <div className="space-y-3.5">
          <AuthField id="name" label="Naam" required autoComplete="name" value={formData.name} onChange={handleChange} placeholder="Jouw naam" />
          <AuthField id="email" label="E-mailadres" type="email" required autoComplete="email" value={formData.email} onChange={handleChange} placeholder="jouw@email.nl" />
          <AuthField id="password" label="Wachtwoord" reveal required autoComplete="new-password" value={formData.password} onChange={handleChange} placeholder="Minimaal 8 tekens" />
          <AuthField id="confirmPassword" label="Bevestig wachtwoord" reveal required autoComplete="new-password" value={formData.confirmPassword} onChange={handleChange} placeholder="Herhaal wachtwoord" />
        </div>
        <SubmitButton busy={isLoading} busyLabel="Account aanmaken...">Account aanmaken</SubmitButton>
      </form>

      <OAuthButtons callbackUrl={nextTarget} />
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

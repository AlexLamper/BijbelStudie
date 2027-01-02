"use client"

import { tr, rich } from "../../lib/i18n";
import { useState, Suspense } from "react"
import Link from "next/link"
import { signIn } from "next-auth/react"
import { useSearchParams } from "next/navigation"
import { safeRedirect } from "../../lib/safeRedirect"
import AuthShell, { AuthField, ErrorBox, LINK, OAuthButtons, SubmitButton } from "../../components/auth/AuthShell"

function SignInPageInner() {
  const searchParams = useSearchParams()
  /** Carried to the other form too, so a new account lands where the visitor was going. */
  const rawNext = searchParams.get("next")
  // Validated to a same-site path: an unchecked value here would be an
  // open redirect on the page where the user types their password.
  const nextTarget = safeRedirect(searchParams.get("next"))
  const [formData, setFormData] = useState({ email: "", password: "" })
  const [emailLoading, setEmailLoading] = useState(false)
  const [error, setError] = useState("")

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    if (!formData.email || !formData.password) {
      setError(tr("app.inloggen.page.vul-je-e-mail-en-wachtwoord"))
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
        setError(tr("app.inloggen.page.onjuist-e-mailadres-of-wachtwoord"))
      } else if (result?.ok) {
        window.location.href = nextTarget
      }
    } catch {
      setError(tr("app.inloggen.page.er-is-iets-misgegaan-probeer-het"))
    } finally {
      setEmailLoading(false)
    }
  }

  return (
    <AuthShell agreeAction={tr("app.inloggen.page.in-te-loggen")}>
      <h1 className="bs-h1">{tr("app.inloggen.page.welkom-terug")}</h1>
      <p className="bs-body mt-[5px] !text-ink-muted mb-6">{rich(tr("app.inloggen.page.nog-geen-account"), { link: <Link href={rawNext ? `/registreren?next=${encodeURIComponent(rawNext)}` : "/registreren"} className={LINK}>{tr("app.inloggen.page.maak-er-gratis-een-aan")}</Link> })}
      </p>

      {error && (
        <ErrorBox>{error}</ErrorBox>
      )}

      {/* Email form */}
      <form onSubmit={handleEmailSignIn}>
        <AuthField
          id="email"
          label={tr("app.inloggen.page.e-mailadres")}
          type="email"
          autoComplete="email"
          required
          value={formData.email}
          onChange={e => { setFormData(p => ({ ...p, email: e.target.value })); setError("") }}
          placeholder={tr("app.inloggen.page.jouw-email-nl")}
        />
        <AuthField
          id="password"
          label={tr("app.inloggen.page.wachtwoord")}
          className="mt-4"
          reveal
          autoComplete="current-password"
          required
          value={formData.password}
          onChange={e => { setFormData(p => ({ ...p, password: e.target.value })); setError("") }}
          placeholder="••••••••"
          labelAction={
            <Link href="/wachtwoord-vergeten" className="bs-link !text-[13px] no-underline hover:underline">{tr("app.inloggen.page.vergeten")}</Link>
          }
        />
        <SubmitButton busy={emailLoading} busyLabel={tr("app.inloggen.page.inloggen-bezig")}>{tr("app.inloggen.page.inloggen")}</SubmitButton>
      </form>

      <OAuthButtons callbackUrl={nextTarget} />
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

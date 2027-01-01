"use client";

import { tr } from "../../lib/i18n";
import { useState } from "react";
import Link from "next/link";
import { PathArt } from "../../components/learn/art/PathArt";
import AuthShell, { AuthField, ErrorBox, LINK, SubmitButton } from "../../components/auth/AuthShell"

/**
 * Dutch only.
 *
 * This page carried an en/nl/de table keyed on `params.lng`, but the route has
 * no `[lng]` segment - `useParams()` returns nothing for it - so `language`
 * resolved to "en" every single time and a Dutch-only site served an English
 * password screen. The strings are inline now, in the one language the app
 * ships (CLAUDE.md: "UI is Dutch-only").
 */
const COPY = {
  title: tr("app.wachtwoord-vergeten.page.wachtwoord-resetten"),
  subtitle: tr("app.wachtwoord-vergeten.page.voer-je-e-mailadres-in-en"),
  backButton: tr("app.wachtwoord-vergeten.page.terug-naar-inloggen"),
  email: tr("app.wachtwoord-vergeten.page.e-mailadres"),
  sendResetLink: tr("app.wachtwoord-vergeten.page.reset-link-versturen"),
  sending: tr("app.wachtwoord-vergeten.page.versturen"),
  rememberPassword: tr("app.wachtwoord-vergeten.page.weet-je-je-wachtwoord-weer"),
  signIn: tr("app.wachtwoord-vergeten.page.inloggen"),
  errors: {
    emailRequired: tr("app.wachtwoord-vergeten.page.voer-je-e-mailadres-in"),
    invalidEmail: tr("app.wachtwoord-vergeten.page.voer-een-geldig-e-mailadres-in"),
    somethingWrong: tr("app.wachtwoord-vergeten.page.er-ging-iets-mis-probeer-opnieuw"),
  },
};

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      setError(COPY.errors.emailRequired);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError(COPY.errors.invalidEmail);
      return;
    }

    setIsLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message);
      } else {
        setError(data.error || COPY.errors.somethingWrong);
      }
    } catch (error) {
      console.error("Forgot password error:", error);
      setError(COPY.errors.somethingWrong);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthShell back={{ href: "/inloggen", label: COPY.backButton }}>
      <h1 className="bs-h1">{COPY.title}</h1>
      <p className="bs-body mt-[5px] !text-ink-muted mb-6">{COPY.subtitle}</p>

      {/* Success Message */}
      {message && (
        <div role="status" className="bs-a-rise mb-4 flex items-center gap-3 rounded-[12px] border border-line bg-[var(--teal-tint)] px-3.5 py-3">
          <PathArt name="letter" size={56} ground={false} />
          <p className="bs-meta !text-ink">{message}</p>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <ErrorBox>{error}</ErrorBox>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <AuthField
          id="email"
          label={COPY.email}
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={tr("app.wachtwoord-vergeten.page.jouw-email-nl")}
        />
        <SubmitButton busy={isLoading} busyLabel={COPY.sending}>{COPY.sendResetLink}</SubmitButton>
      </form>

      {/* Back to Sign In */}
      <p className="bs-body mt-[18px] text-center !text-ink-muted">
        {COPY.rememberPassword}{" "}
        <Link href="/inloggen" className={LINK}>
          {COPY.signIn}
        </Link>
      </p>
    </AuthShell>
  );
}

"use client";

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
  title: "Wachtwoord resetten",
  subtitle: "Voer je e-mailadres in en we sturen je een link om je wachtwoord te resetten.",
  backButton: "Terug naar inloggen",
  email: "E-mailadres",
  sendResetLink: "Reset link versturen",
  sending: "Versturen...",
  rememberPassword: "Weet je je wachtwoord weer?",
  signIn: "Inloggen",
  errors: {
    emailRequired: "Voer je e-mailadres in",
    invalidEmail: "Voer een geldig e-mailadres in",
    somethingWrong: "Er ging iets mis. Probeer opnieuw.",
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
          placeholder="jouw@email.nl"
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

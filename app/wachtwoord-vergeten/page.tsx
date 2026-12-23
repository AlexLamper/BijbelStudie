"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import AuthShell, {
  ACCENT_LINK,
  ERROR_BOX,
  FIELD,
  LABEL,
  PRIMARY_BUTTON,
} from "../../components/auth/AuthShell";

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
      <h1 className="text-[26px] font-bold tracking-[-0.5px] text-ink">{COPY.title}</h1>
      <p className="mb-[26px] mt-1.5 text-sm text-ink-muted">{COPY.subtitle}</p>

      {/* Success Message */}
      {message && (
        <div role="status" className="mb-4 rounded-btn border border-line bg-teal-faint px-4 py-3 text-sm text-ink">
          {message}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div role="alert" className={`mb-4 ${ERROR_BOX}`}>
          {error}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className={LABEL}>
            {COPY.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={FIELD}
            placeholder="jouw@email.nl"
          />
        </div>

        <button type="submit" disabled={isLoading} className={`${PRIMARY_BUTTON} mt-1`}>
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              {COPY.sending}
            </>
          ) : (
            COPY.sendResetLink
          )}
        </button>
      </form>

      {/* Back to Sign In */}
      <p className="mt-6 text-center text-sm text-ink-muted">
        {COPY.rememberPassword}{" "}
        <Link href="/inloggen" className={ACCENT_LINK}>
          {COPY.signIn}
        </Link>
      </p>
    </AuthShell>
  );
}

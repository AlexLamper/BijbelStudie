"use client";

import { tr } from "../../lib/i18n";
import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CircleCheck } from "lucide-react";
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
  title: tr("app.wachtwoord-herstellen.page.nieuw-wachtwoord-instellen"),
  subtitle: tr("app.wachtwoord-herstellen.page.voer-hieronder-je-nieuwe-wachtwoord-in"),
  backButton: tr("app.wachtwoord-herstellen.page.terug-naar-inloggen"),
  newPassword: tr("app.wachtwoord-herstellen.page.nieuw-wachtwoord"),
  confirmNewPassword: tr("app.wachtwoord-herstellen.page.bevestig-nieuw-wachtwoord"),
  resetPassword: tr("app.wachtwoord-herstellen.page.wachtwoord-resetten"),
  resettingPassword: tr("app.wachtwoord-herstellen.page.wachtwoord-resetten-2"),
  rememberPassword: tr("app.wachtwoord-herstellen.page.weet-je-je-wachtwoord-weer"),
  signIn: tr("app.wachtwoord-herstellen.page.inloggen"),
  passwordRequirements: tr("app.wachtwoord-herstellen.page.wachtwoord-moet-minimaal-8-tekens-lang"),
  resetSuccessful: tr("app.wachtwoord-herstellen.page.wachtwoord-succesvol-gereset-je-wordt-doorgestuu"),
  errors: {
    allFieldsRequired: tr("app.wachtwoord-herstellen.page.alle-velden-zijn-verplicht"),
    passwordTooShort: tr("app.wachtwoord-herstellen.page.wachtwoord-moet-minimaal-8-tekens-lang"),
    passwordMismatch: tr("app.wachtwoord-herstellen.page.wachtwoorden-komen-niet-overeen"),
    invalidResetLink: tr("app.wachtwoord-herstellen.page.ongeldige-reset-link-vraag-een-nieuwe"),
    resetFailed: tr("app.wachtwoord-herstellen.page.wachtwoord-reset-mislukt-probeer-opnieuw"),
  },
};

/** The frame every state of this page sits in. */
function AuthFrame({ children }: { children: React.ReactNode }) {
  return (
    <AuthShell back={{ href: "/inloggen", label: COPY.backButton }}>
      <h1 className="bs-h1">{COPY.title}</h1>
      {children}
    </AuthShell>
  );
}

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!token) {
      setError(COPY.errors.invalidResetLink);
    }
  }, [token]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError("");
  };

  const validateForm = () => {
    if (!formData.password || !formData.confirmPassword) {
      setError(COPY.errors.allFieldsRequired);
      return false;
    }

    if (formData.password.length < 8) {
      setError(COPY.errors.passwordTooShort);
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      setError(COPY.errors.passwordMismatch);
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!token) {
      setError(COPY.errors.invalidResetLink);
      return;
    }

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess(true);
        setTimeout(() => {
          // `/inloggen`, not `/api/auth/signin`: NextAuth's own page is not used
          // here (`authOptions.pages.signIn`), and this is a Dutch-only UI.
          router.push("/inloggen");
        }, 2000);
      } else {
        setError(data.error || COPY.errors.resetFailed);
      }
    } catch (error) {
      console.error("Password reset error:", error);
      setError(COPY.errors.resetFailed);
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <AuthFrame>
        <div role="status" className="bs-a-rise mt-[18px] flex items-center gap-2.5 rounded-[12px] border border-line bg-[var(--teal-tint)] px-3.5 py-3">
          <CircleCheck size={20} strokeWidth={2.2} className="flex-none text-[color:var(--accent-ink)]" aria-hidden />
          <p className="bs-meta !text-ink">{COPY.resetSuccessful}</p>
        </div>
      </AuthFrame>
    );
  }

  return (
    <AuthFrame>
      <p className="bs-body mt-[5px] !text-ink-muted mb-6">{COPY.subtitle}</p>

      {/* Error Message */}
      {error && (
        <ErrorBox>{error}</ErrorBox>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <AuthField
          id="password"
          label={COPY.newPassword}
          reveal
          autoComplete="new-password"
          required
          value={formData.password}
          onChange={handleInputChange}
          placeholder={tr("app.wachtwoord-herstellen.page.minimaal-8-tekens")}
        />
        <p className="bs-small mt-1.5">{COPY.passwordRequirements}</p>
        <AuthField
          id="confirmPassword"
          label={COPY.confirmNewPassword}
          className="mt-4"
          reveal
          autoComplete="new-password"
          required
          value={formData.confirmPassword}
          onChange={handleInputChange}
          placeholder={tr("app.wachtwoord-herstellen.page.herhaal-wachtwoord")}
        />
        <SubmitButton busy={isLoading} busyLabel={COPY.resettingPassword} disabled={!token}>
          {COPY.resetPassword}
        </SubmitButton>
      </form>

      {/* Back to Sign In */}
      <p className="bs-body mt-[18px] text-center !text-ink-muted">
        {COPY.rememberPassword}{" "}
        <Link href="/inloggen" className={LINK}>
          {COPY.signIn}
        </Link>
      </p>
    </AuthFrame>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-surface" role="status" aria-label={tr("app.wachtwoord-herstellen.page.laden")} />
      }
    >
      <ResetPasswordForm />
    </Suspense>
  );
}

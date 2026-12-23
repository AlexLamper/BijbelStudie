"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, Eye, EyeOff } from "lucide-react";
import AuthShell, {
  ACCENT_LINK,
  ERROR_BOX,
  FIELD,
  LABEL,
  PRIMARY_BUTTON,
  REVEAL_BUTTON,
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
  title: "Nieuw wachtwoord instellen",
  subtitle: "Voer hieronder je nieuwe wachtwoord in.",
  backButton: "Terug naar inloggen",
  newPassword: "Nieuw wachtwoord",
  confirmNewPassword: "Bevestig nieuw wachtwoord",
  resetPassword: "Wachtwoord resetten",
  resettingPassword: "Wachtwoord resetten...",
  rememberPassword: "Weet je je wachtwoord weer?",
  signIn: "Inloggen",
  passwordRequirements: "Wachtwoord moet minimaal 8 tekens lang zijn",
  resetSuccessful: "Wachtwoord succesvol gereset! Je wordt doorgestuurd naar inloggen...",
  errors: {
    allFieldsRequired: "Alle velden zijn verplicht",
    passwordTooShort: "Wachtwoord moet minimaal 8 tekens lang zijn",
    passwordMismatch: "Wachtwoorden komen niet overeen",
    invalidResetLink: "Ongeldige reset link. Vraag een nieuwe wachtwoord reset aan.",
    resetFailed: "Wachtwoord reset mislukt. Probeer opnieuw.",
  },
};

/** The frame every state of this page sits in. */
function AuthFrame({ children }: { children: React.ReactNode }) {
  return (
    <AuthShell back={{ href: "/inloggen", label: COPY.backButton }}>
      <h1 className="text-[26px] font-bold tracking-[-0.5px] text-ink">{COPY.title}</h1>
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
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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
        <div role="status" className="mt-5 rounded-btn border border-line bg-teal-faint px-4 py-3 text-sm text-ink">
          {COPY.resetSuccessful}
        </div>
      </AuthFrame>
    );
  }

  return (
    <AuthFrame>
      <p className="mb-[26px] mt-1.5 text-sm text-ink-muted">{COPY.subtitle}</p>

      {/* Error Message */}
      {error && (
        <div role="alert" className={`mb-4 ${ERROR_BOX}`}>
          {error}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Password Field */}
        <div>
          <label htmlFor="password" className={LABEL}>
            {COPY.newPassword}
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              required
              value={formData.password}
              onChange={handleInputChange}
              className={`${FIELD} pr-10`}
              placeholder="Minimaal 8 tekens"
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
          <p className="mt-1.5 text-xs text-ink-muted">{COPY.passwordRequirements}</p>
        </div>

        {/* Confirm Password Field */}
        <div>
          <label htmlFor="confirmPassword" className={LABEL}>
            {COPY.confirmNewPassword}
          </label>
          <div className="relative">
            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              required
              value={formData.confirmPassword}
              onChange={handleInputChange}
              className={`${FIELD} pr-10`}
              placeholder="Herhaal wachtwoord"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              aria-label={showConfirmPassword ? "Wachtwoord verbergen" : "Wachtwoord tonen"}
              className={REVEAL_BUTTON}
            >
              {showConfirmPassword ? <EyeOff size={16} aria-hidden /> : <Eye size={16} aria-hidden />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading || !token}
          className={`${PRIMARY_BUTTON} mt-1`}
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              {COPY.resettingPassword}
            </>
          ) : (
            COPY.resetPassword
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
    </AuthFrame>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-surface" role="status" aria-label="Laden" />
      }
    >
      <ResetPasswordForm />
    </Suspense>
  );
}

"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { getProviders, signIn, ClientSafeProvider } from "next-auth/react"
import { ArrowLeft, Loader2 } from "lucide-react"
import { BrandIcon } from "../ui/BrandIcon"

/**
 * The frame the sign-in, sign-up and password screens share: the form on the app's own surface
 * (so it follows light/dark like every other screen) and, from `lg` up, a day
 * text photo filling the other half.
 */

const FOCUS = "outline-none focus-visible:ring-2 focus-visible:ring-teal"

export const FIELD = `h-[42px] w-full rounded-btn border border-line bg-surface px-3.5 text-sm text-ink transition-colors placeholder:text-ink-muted hover:border-line-strong dark:bg-[#1B1B1B] ${FOCUS}`
export const LABEL = "mb-1.5 block text-[13px] font-semibold text-ink-body"
export const ACCENT_LINK = `rounded font-semibold text-teal-dark no-underline underline-offset-4 hover:underline dark:text-teal-400 ${FOCUS}`
export const PRIMARY_BUTTON = `press flex h-[42px] w-full items-center justify-center gap-2 rounded-btn bg-teal text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS}`
export const ERROR_BOX =
  "rounded-btn border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-400/40 dark:bg-red-950/40 dark:text-red-200"
export const REVEAL_BUTTON = `absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-ink-muted transition-colors hover:text-ink ${FOCUS}`

const FEATURES = ["5 commentaren", "Grondtekst", "Begeleide studies"]

const GOOGLE_SVG = (
  <svg width="18" height="18" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M47.532 24.553C47.532 22.921 47.4 21.281 47.117 19.676H24.48V28.918H37.443C36.906 31.899 35.177 34.536 32.646 36.211V42.208H40.38C44.922 38.028 47.532 31.855 47.532 24.553Z" fill="#4285F4"/>
    <path d="M24.48 48.002C30.953 48.002 36.412 45.876 40.389 42.208L32.655 36.211C30.503 37.675 27.725 38.504 24.489 38.504C18.228 38.504 12.919 34.28 11.014 28.601H3.033V34.782C7.107 42.887 15.406 48.002 24.48 48.002Z" fill="#34A853"/>
    <path d="M11.005 28.601C9.999 25.62 9.999 22.392 11.005 19.412V13.23H3.033C-0.371 20.011 -0.371 28.001 3.033 34.782L11.005 28.601Z" fill="#FBBC04"/>
    <path d="M24.48 9.499C27.902 9.446 31.209 10.734 33.687 13.097L40.539 6.245C36.2 2.171 30.441-0.069 24.48 0.002C15.406 0.002 7.107 5.116 3.033 13.23L11.005 19.412C12.901 13.723 18.219 9.499 24.48 9.499Z" fill="#EA4335"/>
  </svg>
)

/** "of", followed by every configured provider except e-mail and password. */
export function OAuthButtons({ callbackUrl }: { callbackUrl: string }) {
  const [providers, setProviders] = useState<Record<string, ClientSafeProvider> | null>(null)
  const [loadingProvider, setLoadingProvider] = useState<string | null>(null)

  useEffect(() => {
    getProviders().then(setProviders)
  }, [])

  const handleOAuth = async (providerId: string) => {
    setLoadingProvider(providerId)
    await signIn(providerId, { callbackUrl })
    setTimeout(() => setLoadingProvider(null), 5000)
  }

  return (
    <>
      <div className="my-[18px] flex items-center gap-3">
        <div className="h-px flex-1 bg-line" />
        <span className="text-xs text-ink-muted">of</span>
        <div className="h-px flex-1 bg-line" />
      </div>
      {providers ? (
        <div className="space-y-3">
          {Object.values(providers)
            .filter((provider) => provider.id !== "credentials")
            .map((provider) => (
              <button
                key={provider.id}
                type="button"
                onClick={() => handleOAuth(provider.id)}
                disabled={loadingProvider !== null}
                className={`flex h-[42px] w-full items-center justify-center gap-2.5 rounded-btn border border-line text-sm font-semibold text-ink transition-colors hover:bg-line-soft disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS}`}
              >
                {loadingProvider === provider.id ? (
                  <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Verbinden...</>
                ) : (
                  <>
                    {provider.name === "Google" && GOOGLE_SVG}
                    Verdergaan met {provider.name}
                  </>
                )}
              </button>
            ))}
        </div>
      ) : (
        <div role="status" aria-label="Inlogopties laden">
          <div className="skeleton-pulse h-[42px] w-full rounded-btn bg-line-soft" />
        </div>
      )}
    </>
  )
}

function PhotoPanel() {
  return (
    <div className="relative hidden overflow-hidden bg-[#0F172A] text-white lg:block lg:w-1/2">
      {/* Lazy on purpose: below `lg` the panel is display:none, so a phone
          never downloads the photo. */}
      <Image src="/images/daytext/005.jpg" alt="" fill sizes="50vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/15 to-black/75" />
      <div className="relative flex h-full flex-col px-12 py-11">
        <p className="text-[11px] font-semibold uppercase tracking-[1.2px] text-white/85">
          Onderzoek de Schriften
        </p>
        <figure className="mx-auto my-auto max-w-[680px] text-center [text-shadow:0_1px_12px_rgba(0,0,0,.35)]">
          <blockquote className="font-lora text-[27px] leading-[1.55] xl:text-4xl xl:leading-[1.55]">
            &ldquo;Onderzoekt de Schriften; want gij meent in dezelve het eeuwige leven te hebben.&rdquo;
          </blockquote>
          <figcaption className="mt-4 text-[15px] font-semibold text-white/90">
            Johannes 5:39 <span aria-hidden>·</span> Statenvertaling
          </figcaption>
        </figure>
        <ul className="flex flex-wrap justify-center gap-2">
          {FEATURES.map((feature) => (
            <li key={feature} className="rounded-full border border-white/25 bg-black/35 px-[13px] py-[7px] text-xs font-semibold">
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function AuthShell({
  children,
  agreeAction,
  back = { href: "/", label: "Terug" },
}: {
  children: React.ReactNode
  /** Completes "Door ... ga je akkoord", e.g. "in te loggen". No terms line without it. */
  agreeAction?: string
  back?: { href: string; label: string }
}) {
  const termsLink = `rounded font-semibold text-ink-body no-underline underline-offset-4 hover:underline ${FOCUS}`
  return (
    // A single window, not a scrolling document. The form column scrolls inside
    // itself on a very short viewport.
    <div className="flex h-screen overflow-hidden bg-surface text-ink">
      <div className="relative flex-1 overflow-y-auto lg:w-1/2">
        <Link
          href={back.href}
          className={`absolute left-6 top-6 inline-flex items-center gap-1.5 rounded text-sm text-ink-muted no-underline transition-colors hover:text-ink ${FOCUS}`}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {back.label}
        </Link>

        <div className="flex min-h-full flex-col items-center px-6 pb-6 pt-16">
          <div className="my-auto w-full max-w-[380px] py-2">
            <div className="mb-[30px] flex items-center gap-2.5">
              <BrandIcon alt="" size={32} priority />
              <span className="text-lg font-bold leading-none text-ink">
                Bijbel<span style={{ color: "var(--logo-green)" }}>Studie</span>
              </span>
            </div>
            {children}
          </div>
          {agreeAction && (
            <p className="mt-6 text-center text-xs text-ink-muted">
              Door {agreeAction} ga je akkoord met onze{" "}
              <Link href="/algemene-voorwaarden" className={termsLink}>servicevoorwaarden</Link>
              {" "}en{" "}
              <Link href="/privacybeleid" className={termsLink}>privacybeleid</Link>.
            </p>
          )}
        </div>
      </div>

      <PhotoPanel />
    </div>
  )
}

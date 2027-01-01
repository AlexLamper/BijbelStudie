"use client"

import { tr, rich } from "../../lib/i18n";
import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { getProviders, signIn, ClientSafeProvider } from "next-auth/react"
import { ArrowLeft, CircleAlert, Eye, EyeOff, Loader2 } from "lucide-react"
import { BrandIcon } from "../ui/BrandIcon"
import { BRAND } from "../../lib/i18n/brand";
import { HAS_COMMENTARIES } from "../../lib/i18n/content";

/**
 * The frame the sign-in, sign-up and password screens share: the form on the app's own surface
 * (so it follows light/dark like every other screen) and, from `lg` up, a
 * photo filling the other half.
 */

export const LINK = "bs-link !text-[14.5px] no-underline hover:underline"

function Spinner() {
  return <Loader2 size={18} strokeWidth={2.4} className="animate-spin motion-reduce:animate-none" aria-hidden />
}

/** A label over a `.bs-field`; `reveal` adds the eye button of a password. */
export function AuthField({
  id,
  label,
  labelAction,
  reveal,
  className = "",
  type = "text",
  ...input
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string
  label: string
  labelAction?: React.ReactNode
  reveal?: boolean
}) {
  const [shown, setShown] = useState(false)
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-center justify-between">
        <label htmlFor={id} className="bs-meta block font-semibold !text-ink-body">
          {label}
        </label>
        {labelAction}
      </div>
      <div className={reveal ? "bs-field !pr-1.5" : "bs-field"}>
        <input id={id} name={id} type={reveal ? (shown ? "text" : "password") : type} {...input} />
        {reveal && (
          <button
            type="button"
            onClick={() => setShown(v => !v)}
            aria-label={shown ? tr("components.auth.AuthShell.wachtwoord-verbergen") : tr("components.auth.AuthShell.wachtwoord-tonen")}
            className="bs-icon-btn flex-none !h-[34px] !w-[34px] !rounded-[9px]"
          >
            {shown ? <EyeOff size={18} aria-hidden /> : <Eye size={18} aria-hidden />}
          </button>
        )}
      </div>
    </div>
  )
}

export function ErrorBox({ children }: { children: React.ReactNode }) {
  return (
    <div
      key={String(children)}
      role="alert"
      className="bs-a-shake mb-4 flex items-center gap-2.5 rounded-[12px] border border-[var(--danger)] bg-[var(--danger-wash)] px-3.5 py-[11px] text-[13.5px] font-semibold text-[color:var(--danger)]"
    >
      <CircleAlert size={18} strokeWidth={2.2} className="flex-none" aria-hidden />
      {children}
    </div>
  )
}

export function SubmitButton({
  busy,
  busyLabel,
  children,
  disabled,
}: {
  busy: boolean
  busyLabel: string
  children: React.ReactNode
  disabled?: boolean
}) {
  return (
    <button type="submit" disabled={busy || disabled} className="bs-btn bs-btn-p bs-btn-full mt-5 disabled:cursor-not-allowed disabled:opacity-60">
      {busy ? (
        <>
          <Spinner />
          {busyLabel}
        </>
      ) : (
        children
      )}
    </button>
  )
}

const FEATURES = [...(HAS_COMMENTARIES ? [tr("components.auth.AuthShell.5-commentaren")] : []), tr("components.auth.AuthShell.grondtekst"), tr("components.auth.AuthShell.begeleide-studies")]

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
      <div className="mb-[18px] mt-3 flex items-center gap-3">
        <div className="h-px flex-1 bg-line" />
        <span className="bs-small">{tr("components.auth.AuthShell.of")}</span>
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
                className="bs-btn bs-btn-s bs-btn-full disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loadingProvider === provider.id ? (
                  <><Spinner />{tr("components.auth.AuthShell.verbinden")}</>
                ) : (
                  <>
                    {rich(tr("components.auth.AuthShell.verdergaan-met"), { gOOGLE_SVG: provider.name === "Google" && GOOGLE_SVG, name: provider.name })}
                  </>
                )}
              </button>
            ))}
        </div>
      ) : (
        <div role="status" aria-label={tr("components.auth.AuthShell.inlogopties-laden")}>
          <div className="skeleton-pulse h-11 w-full rounded-[12px] bg-line-soft" />
        </div>
      )}
    </>
  )
}

function PhotoPanel() {
  return (
    <aside className="hidden min-w-0 shrink grow basis-[calc(50%+14px)] pb-[19px] pr-3.5 pt-3.5 lg:flex">
      <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-[24px] bg-[#0F172A] px-10 py-[34px] text-white shadow-[0_5px_0_var(--teal-deep)]">
        {/* Lazy on purpose: below `lg` the panel is display:none, so a phone
            never downloads the photo. */}
        <Image src="/images/study-photos/p-35462851.webp" alt="" fill sizes="50vw" className="object-cover" />
        <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.38),rgba(0,0,0,.28)_45%,rgba(0,0,0,.72))]" />
        <p className="relative text-[11px] font-bold uppercase tracking-[.08em]">{tr("components.auth.AuthShell.onderzoek-de-schriften")}</p>
        <figure className="relative m-auto max-w-[620px] text-center [text-shadow:0_1px_12px_rgba(0,0,0,.35)]">
          <blockquote className="font-lora text-[27px] leading-[1.55] xl:text-[32px]">{tr("components.auth.AuthShell.onderzoekt-de-schriften-want-gij-meent")}</blockquote>
          <figcaption className="mt-4 text-[14.5px] font-bold">{rich(tr("components.auth.AuthShell.johannes-5-39-statenvertaling"), { span: <span aria-hidden>·</span> })}</figcaption>
        </figure>
        <ul className="relative flex flex-wrap justify-center gap-2">
          {FEATURES.map((feature) => (
            <li key={feature} className="flex h-[34px] items-center rounded-full border border-white/30 bg-black/40 px-[13px] text-[13.5px] font-semibold">
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}

export default function AuthShell({
  children,
  agreeAction,
  back = { href: "/", label: tr("components.auth.AuthShell.terug") },
}: {
  children: React.ReactNode
  /** Completes "Door ... ga je akkoord", e.g. "in te loggen". No terms line without it. */
  agreeAction?: string
  back?: { href: string; label: string }
}) {
  const termsLink = "font-semibold text-ink-body no-underline hover:underline"
  return (
    // A single window, not a scrolling document. The form column scrolls inside
    // itself on a very short viewport.
    <div className="bs flex h-screen overflow-hidden bg-surface max-lg:h-[100dvh]">
      <section className="relative flex min-w-0 shrink grow basis-1/2 flex-col items-center overflow-y-auto px-6 pb-[26px] pt-[76px]">
        <Link href={back.href} className="bs-btn bs-btn-t bs-btn-sm absolute left-4 top-[18px] no-underline">
          <ArrowLeft size={17} strokeWidth={2.4} aria-hidden />
          {back.label}
        </Link>

        <div className="my-auto w-full max-w-[380px]">
          <div className="mb-7 flex items-center gap-2.5">
            <BrandIcon alt="" size={32} priority />
            <span className="text-[18px] font-bold leading-none tracking-[-.2px]">{BRAND.mark[0]}<span style={{ color: "var(--logo-green)" }}>{BRAND.mark[1]}</span>
            </span>
          </div>
          {children}
        </div>
        {agreeAction && (
          <p className="bs-small mt-6 text-center">{rich(tr("components.auth.AuthShell.door-ga-je-akkoord-met-onze"), { agreeAction: agreeAction, link: <Link href="/algemene-voorwaarden" className={termsLink}>{tr("components.auth.AuthShell.servicevoorwaarden")}</Link>, link2: <Link href="/privacybeleid" className={termsLink}>{tr("components.auth.AuthShell.privacybeleid")}</Link> })}</p>
        )}
      </section>

      <PhotoPanel />
    </div>
  )
}

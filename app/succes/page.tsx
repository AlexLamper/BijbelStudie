"use client"

import { tr } from "../../lib/i18n";
import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { ArrowRight, Bot, Check, Languages, MessageSquareText, NotebookPen } from "lucide-react"
import { useSession } from "next-auth/react"
import { useTranslation } from "../i18n/client"
import { trackNow } from "../../lib/analytics"
import { useProgressTree } from "../../hooks/useProgressTree"
import AppShell from "../../components/shell/AppShell"
import { Skeleton } from "../../components/kit/primitives"
import { Btn } from "../../components/kit/Btn"
import WelcomeBurst from "../../components/pricing/WelcomeBurst"
import { HAS_COMMENTARIES } from "../../lib/i18n/content"
import { FREE_AI_DAILY_CAP, FREE_NOTE_LIMIT, PRO_AI_DAILY_CAP } from "../../lib/entitlements"

/** What the purchase opens on the website. */
const UNLOCKED = [
  ...(HAS_COMMENTARIES ? [{ icon: MessageSquareText, title: tr("app.succes.page.alle-commentaren"), text: tr("app.succes.page.matthew-henry-calvijn-dachsel-en-de") }] : []),
  { icon: Languages, title: tr("app.succes.page.grondtekst"), text: tr("app.succes.page.de-originele-tekst-in-het-hebreeuws") },
  { icon: Bot, title: tr("app.succes.page.meer-ai-vragen"), text: tr("app.succes.page.tot-vragen-per-dag-in-plaats", { pRO_AI_DAILY_CAP: PRO_AI_DAILY_CAP, fREE_AI_DAILY_CAP: FREE_AI_DAILY_CAP }) },
  { icon: NotebookPen, title: tr("app.succes.page.onbeperkt-notities"), text: tr("app.succes.page.schrijf-er-zoveel-als-je-wilt", { fREE_NOTE_LIMIT: FREE_NOTE_LIMIT }) },
]

/**
 * The checkout return, in the app shell.
 *
 * The same single POST to /api/verify-subscription per
 * session id, the same `update()` of the session, the same progress refresh
 * for the new Pro badge, the same `checkout_completed` event, the same
 * redirect back to /abonnement when there is no session id or the verification
 * fails, and the same two destinations afterwards.
 *
 * The welcome carries the page's only <h1>.
 */
export default function SuccessPage() {
  const { t } = useTranslation("success")
  const searchParams = useSearchParams()
  const router = useRouter()
  const sessionId = searchParams.get("session_id")
  const [status, setStatus] = useState("loading")
  // Drives the billing line. Assuming monthly here would tell an annual
  // subscriber they are charged EUR 9,99 a month, which is simply untrue.
  const [billingInterval, setBillingInterval] = useState<"weekly" | "monthly" | "annual" | null>(null)
  const { update } = useSession()
  const { refresh: refreshProgressTree } = useProgressTree()

  useEffect(() => {
    if (status !== "success") return
    // /api/verify-subscription has just written the account's first Pro grant
    // and, with it, a badge. The shared progress state was fetched before the
    // payment and sits in a one-minute session cache, so refetch it: the
    // profile then counts the badge now, not after a reload. Its own effect, deliberately not a dependency of the
    // verification below - that one must run exactly once per session id.
    void refreshProgressTree()
  }, [status, refreshProgressTree])

  useEffect(() => {
    // Redirect if no sessionId is found
    if (!sessionId) {
      router.replace("/abonnement")
      return
    }

    const verifySession = async () => {
      try {

        const response = await fetch("/api/verify-subscription", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ sessionId }),
        })

        if (response.ok) {
          const data = await response.json().catch(() => null)
          const confirmed: "weekly" | "monthly" | "annual" =
            data?.interval === "annual" || data?.interval === "monthly" || data?.interval === "weekly" ? data.interval : "weekly"
          setBillingInterval(confirmed)
          await update()
          setStatus("success")
          // The web conversion event. It was only ever fired by the iOS app, so
          // until now the website half of the funnel had a start
          // (checkout_started) and no end, making web conversion unmeasurable.
          trackNow("checkout_completed", { interval: confirmed })
        } else {
          router.replace("/abonnement")
        }
      } catch {
        router.replace("/abonnement")
      }
    }

    verifySession()
  }, [sessionId, router, update])

  return (
    <AppShell title={tr("app.succes.page.abonnement")} ownHeading>
      {/* Clipped, so the falling confetti never adds a scrollbar. */}
      <div
        className="relative flex min-h-full flex-col items-center justify-center overflow-hidden"
        style={{ background: "linear-gradient(180deg, var(--teal-tint) 0%, transparent 60%)" }}
      >
        <div className="w-full max-w-[440px] px-1 pb-4 pt-2">
          {status === "loading" ? (
            // The waiting state, in the shape of what is coming.
            <div role="status" aria-label={t("verifying")}>
              <Skeleton className="h-[30rem] w-full !rounded-[16px]" />
            </div>
          ) : (
            <section aria-labelledby="succes-titel">
              <WelcomeBurst />
              <div className="pw-in text-center" style={{ animationDelay: ".374s" }}>
                <span className="bs-tag bs-pro">{tr("app.succes.page.bijbelstudie-pro")}</span>
                <h1 id="succes-titel" className="bs-h1 mt-2 text-ink">{tr("app.succes.page.welkom-bij-pro")}</h1>
              </div>
              <p className="bs-body pw-in mt-1.5 text-center" style={{ animationDelay: ".51s" }}>{tr("app.succes.page.dank-je-wel-je-abonnement-is")}</p>
              <ul className="bs-card bs-rows mt-[18px] !px-4 !py-1">
                {UNLOCKED.map(({ icon: Icon, title, text }, i) => (
                  <li
                    key={title}
                    className="pw-in flex items-start gap-3 py-2.5"
                    style={{ animationDelay: `${714 + i * 153}ms`, animationDuration: `${510 - i * 34}ms` }}
                  >
                    <span className="flex h-[34px] w-[34px] flex-none items-center justify-center rounded-[10px] bg-line-soft text-ink-muted">
                      <Icon size={18} aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <b className="block font-bold text-ink">{title}</b>
                      <span className="bs-small mt-px block">{text}</span>
                    </span>
                    <Check size={18} strokeWidth={2.8} aria-hidden className="mt-2 flex-none text-success" />
                  </li>
                ))}
              </ul>

              {/* The billing terms of what was just bought. */}
              <p className="bs-meta mt-3 text-center">
                {t(
                  billingInterval === "annual"
                    ? "features.billing_annual_desc"
                    : billingInterval === "monthly"
                      ? "features.billing_monthly_desc"
                      : "features.billing_weekly_desc"
                )}
              </p>

              {/* Dutch routes: /study only resolved via a 308 and /courses
                  resolved to nothing at all. */}
              <div className="pw-in mt-4" style={{ animationDelay: "1.19s", animationDuration: ".51s" }}>
                <Btn href="/studie" size="lg" full>{tr("app.succes.page.aan-de-slag")}<ArrowRight size={18} aria-hidden />
                </Btn>
                <Btn href="/studies" kind="t" full className="mt-1">
                  {t("cta_courses")}
                </Btn>
              </div>

              {sessionId && (
                <p className="bs-small mt-2 text-center tabular-nums">
                  {t("reference")} {sessionId.substring(0, 16)}...
                </p>
              )}
            </section>
          )}
        </div>
      </div>
    </AppShell>
  )
}

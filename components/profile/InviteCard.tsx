"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { Check, Copy, Share } from "lucide-react"
import { Skeleton } from "../kit/primitives"
import { CARD, PRIMARY_BUTTON, SectionTitle, TEAL_TEXT } from "./ui"
import { useIsPro } from "../../hooks/useIsPro"
import type { ReferralOverview } from "../../lib/referral"

function formatDay(iso: string): string {
  return new Date(iso).toLocaleDateString("nl-NL", { day: "numeric", month: "long" })
}

/** The invite text with "een week Pro" in teal, as the app sets it. */
function HighlightWeek({ text }: { text: string }) {
  const phrase = "een week Pro"
  const at = text.indexOf(phrase)
  if (at < 0) return text
  return (
    <>
      {text.slice(0, at)}
      <b className={`whitespace-nowrap font-bold ${TEAL_TEXT}`}>{phrase}</b>
      {text.slice(at + phrase.length)}
    </>
  )
}

/**
 * "Nodig een vriend uit" on /profiel: the reader's link, one tap to share or
 * copy it, how many friends came in through it, and - in the account's first
 * week - a field to enter someone else's code.
 *
 * Same data as the app's card (GET /api/v1/referral), so the two never
 * disagree about the counts.
 */
export default function InviteCard() {
  const router = useRouter()
  const { update } = useSession()
  const isPro = useIsPro()
  const [overview, setOverview] = useState<ReferralOverview | null>(null)
  const [failed, setFailed] = useState(false)
  const [copied, setCopied] = useState(false)
  const [canShare, setCanShare] = useState(false)
  const [codeInput, setCodeInput] = useState("")
  const [claiming, setClaiming] = useState(false)
  const [claimMessage, setClaimMessage] = useState<{ ok: boolean; text: string } | null>(null)

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/v1/referral", { cache: "no-store" })
      if (!res.ok) throw new Error(String(res.status))
      setOverview((await res.json()) as ReferralOverview)
    } catch {
      setFailed(true)
    }
  }, [])

  useEffect(() => {
    void load()
    setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function")
  }, [load])

  async function copyLink() {
    if (!overview) return
    try {
      await navigator.clipboard.writeText(overview.url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard blocked: the link is visible to select by hand.
    }
  }

  async function share() {
    if (!overview) return
    try {
      await navigator.share({ title: "BijbelStudie", text: overview.shareText })
    } catch {
      // Dismissed, or the share sheet failed: nothing to report.
    }
  }

  async function claim() {
    setClaiming(true)
    setClaimMessage(null)
    try {
      const res = await fetch("/api/v1/referral/claim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: codeInput }),
      })
      const data = (await res.json().catch(() => null)) as
        | { proUntil?: string | null; granted?: boolean; message?: string }
        | null
      if (res.ok) {
        setClaimMessage({
          ok: true,
          text: data?.proUntil
            ? `Je week Pro is gestart, tot ${formatDay(data.proUntil)}.`
            : data?.granted === false && data.message
              ? data.message
              : "Je week Pro is gestart.",
        })
        await update()
        router.refresh()
        void load()
      } else {
        setClaimMessage({ ok: false, text: data?.message ?? "Dat lukte niet. Probeer het later opnieuw." })
      }
    } catch {
      setClaimMessage({ ok: false, text: "Dat lukte niet. Probeer het later opnieuw." })
    } finally {
      setClaiming(false)
    }
  }

  if (failed) return null

  // Pro members (paying, trial, comp) give the week; it is no sales pitch to them.
  // The server decides (`copyVariant`); the client's own Pro check is only the
  // fallback for a response from before that field existed.
  const pitch = !overview
    ? ""
    : overview.youEarn
      ? "Maakt een vriend via jouw link een account, dan krijgen jullie allebei een week Pro."
      : (overview.copyVariant ?? (isPro ? "gift" : "offer")) === "gift"
        ? "Geef een vriend een week Pro cadeau. Maakt die via jouw link een account, dan gaat de week meteen in."
        : "Maakt een vriend via jouw link een account, dan krijgt die meteen een week Pro."

  return (
    <section aria-label="Nodig een vriend uit">
      <SectionTitle>Nodig een vriend uit</SectionTitle>
      <div className={`${CARD} !rounded-[18px] p-4 lg:p-6`}>
        {!overview ? (
          <Skeleton className="h-[172px] w-full rounded-[12px]" />
        ) : (
          <>
            <p className="text-[14.5px] leading-[1.5] text-ink-body lg:text-[16px]">
              <HighlightWeek text={pitch} />
            </p>

            {/* Without a share sheet (most desktop browsers) the button copies. */}
            <button
              type="button"
              onClick={canShare ? share : copyLink}
              data-track={canShare ? "referral_share" : "referral_copy"}
              className={`${PRIMARY_BUTTON} mt-3 lg:mt-4`}
            >
              <Share size={17} aria-hidden /> Deel je link
            </button>

            <div className="mt-3 flex items-center rounded-[8px] border border-line bg-line-soft pl-3">
              <span className="min-w-0 flex-1 truncate text-[12px] text-ink-muted lg:text-[13px]" title={overview.url}>
                {overview.url.replace(/^https:\/\//, "")}
              </span>
              <span role="status" className={`flex-none pl-2 text-[12px] font-semibold ${TEAL_TEXT}`}>
                {copied ? "Gekopieerd" : ""}
              </span>
              <button
                type="button"
                onClick={copyLink}
                data-track="referral_copy"
                aria-label="Kopieer link"
                title="Kopieer link"
                className={`flex h-11 w-11 flex-none items-center justify-center rounded-[8px] ${TEAL_TEXT}`}
              >
                {copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
              </button>
            </div>

            {(overview.joined > 0 || (overview.youEarn && overview.proUntil)) && (
              <div className="mt-3 space-y-1 text-[12px] text-ink-muted lg:text-[13px]">
                {overview.joined > 0 && (
                  <p>
                    {overview.joined} {overview.joined === 1 ? "vriend" : "vrienden"} via jouw link
                  </p>
                )}
                {overview.youEarn && overview.proUntil && <p>Je hebt Pro tot {formatDay(overview.proUntil)}.</p>}
              </div>
            )}

            {overview.claim.eligible && (
              <div className="mt-[14px] border-t border-line pt-3">
                <label htmlFor="uitnodigingscode" className="text-[14px] font-semibold text-ink">
                  Heb je zelf een uitnodigingscode?
                </label>
                <div className="mt-2 flex gap-[10px]">
                  <input
                    id="uitnodigingscode"
                    value={codeInput}
                    onChange={(event) => setCodeInput(event.target.value)}
                    placeholder="ABCD 2345"
                    autoCapitalize="characters"
                    autoComplete="off"
                    className="h-11 min-w-0 flex-1 rounded-[12px] border border-line bg-surface px-3 text-[14px] uppercase tracking-wider text-ink"
                  />
                  <button
                    type="button"
                    onClick={claim}
                    disabled={claiming || codeInput.trim().length === 0}
                    data-track="referral_claim_profile"
                    className="press h-11 flex-none rounded-[12px] bg-teal px-4 text-[14px] font-semibold text-white transition-colors hover:bg-teal-dark disabled:opacity-60"
                  >
                    {claiming ? "Bezig..." : "Gebruiken"}
                  </button>
                </div>
              </div>
            )}
            {claimMessage && (
              <p className={`mt-2 text-[12.5px] ${claimMessage.ok ? TEAL_TEXT : "text-ink-muted"}`} role="status">
                {claimMessage.text}
              </p>
            )}
          </>
        )}
      </div>
    </section>
  )
}

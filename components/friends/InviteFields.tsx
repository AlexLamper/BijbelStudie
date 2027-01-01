"use client"

import { tr } from "../../lib/i18n";
import { useEffect, useState } from "react"
import { friendsClient } from "../../lib/friends/client"

/**
 * The two ways into a kring that need no address book: hand out the link, or
 * type a friend's code. The link is the referral link (`/api/v1/referral`), so
 * one code does both jobs.
 */
export function InviteFields({ onJoined }: { onJoined?: () => void }) {
  const [link, setLink] = useState("")
  const [shareText, setShareText] = useState("")
  const [copied, setCopied] = useState(false)
  const [code, setCode] = useState("")
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    let alive = true
    fetch("/api/v1/referral", { credentials: "same-origin" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!alive || !data) return
        setLink(typeof data.url === "string" ? data.url : "")
        setShareText(typeof data.shareText === "string" ? data.shareText : "")
      })
      .catch(() => {
        // No link is not an error here: the code field below still works.
      })
    return () => {
      alive = false
    }
  }, [])

  async function copy() {
    if (!link) return
    try {
      await navigator.clipboard.writeText(shareText || link)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard refused (no permission, no secure context). The field holds
      // the link and is selectable, so there is still a way to share it.
    }
  }

  async function join() {
    const value = code.trim()
    if (!value || busy) return
    setBusy(true)
    const result = await friendsClient.invite({ code: value, source: "code" })
    setBusy(false)
    setMessage(result.ok ? (result.data.message ?? tr("components.friends.InviteFields.verzoek-verstuurd")) : result.message)
    if (result.ok) {
      setCode("")
      onJoined?.()
    }
  }

  const button = "h-8 min-w-[84px] flex-none whitespace-nowrap px-1 text-right text-[13.5px] font-bold text-[var(--accent-ink)] outline-none enabled:hover:underline focus-visible:underline disabled:cursor-default disabled:text-ink-faint"
  return (
    <div>
      <div className="bs-field bg-sunken">
        <input
          readOnly
          value={link}
          aria-label={tr("components.friends.InviteFields.je-uitnodigingslink")}
          placeholder={tr("components.friends.InviteFields.je-uitnodigingslink")}
          onFocus={(event) => event.currentTarget.select()}
          className="text-ink max-md:!text-[16px]"
        />
        <button type="button" onClick={() => void copy()} disabled={!link} aria-label={tr("components.friends.InviteFields.kopieer-link")} className={button}>
          {copied ? tr("components.friends.InviteFields.gekopieerd") : tr("components.friends.InviteFields.kopieer")}
        </button>
      </div>
      <div className="bs-field mt-2">
        <input
          value={code}
          onChange={(event) => setCode(event.target.value.toUpperCase())}
          onKeyDown={(event) => {
            if (event.key === "Enter") void join()
          }}
          aria-label={tr("components.friends.InviteFields.code-van-een-vriend")}
          placeholder={tr("components.friends.InviteFields.code-van-een-vriend")}
          className="uppercase tracking-[.5px] text-ink placeholder:normal-case placeholder:tracking-normal placeholder:text-ink-muted max-md:!text-[16px]"
        />
        <button type="button" onClick={() => void join()} disabled={busy || !code.trim()} className={button}>{tr("components.friends.InviteFields.toevoegen")}</button>
      </div>
      {message ? (
        <p role="status" className="bs-meta bs-a-rise mt-2">
          {message}
        </p>
      ) : null}
    </div>
  )
}

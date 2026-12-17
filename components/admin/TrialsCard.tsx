"use client"

import { useCallback, useEffect, useState } from "react"
import { Gift, RefreshCw } from "lucide-react"
import { Card } from "../kit/primitives"
import { relativeTime } from "./adminSurface"

type TrialRow = {
  id: string
  name: string
  email: string
  startedAt: string
  platform: "apple" | "google" | "web"
  kind: "reverse" | "stripe" | "store"
  status: "trial" | "paying" | "stopped"
  endsAt: string | null
}

type InviteRow = {
  id: string
  name: string
  email: string
  since: string | null
  endsAt: string | null
  invitedBy?: string | null
}

const PLATFORM: Record<TrialRow["platform"], string> = { apple: "iPhone", google: "Android", web: "Website" }
const KIND: Record<TrialRow["kind"], string> = {
  reverse: "gratis Pro-dagen",
  stripe: "proef met kaart",
  store: "proef via de store",
}

/** What happens when the trial ends: the store and Stripe bill by themselves, the free days just stop. */
const AFTER: Record<TrialRow["kind"], string> = {
  reverse: "daarna gratis",
  stripe: "daarna betaald, tenzij opgezegd",
  store: "daarna betaald via de store, tenzij opgezegd",
}

const day = (iso: string) => new Date(iso).toLocaleDateString("nl-NL", { day: "numeric", month: "short" })

/**
 * "Pro via uitnodiging" on /beheer (Alex, Dec 2026). The list above the
 * invites shows the trials that are running right now, whatever their kind
 * (the App Store and Play Store trials added in Dec 2026 are among them, and
 * are the only ones that turn into a charge - each row says what follows).
 * It empties itself as they end. Below it: everyone who has Pro right now
 * through a friend's invite link, with whose code they entered. The RevenueCat button re-reads
 * every store-Pro account, for when a store webhook went missing.
 */
export default function TrialsCard({ onSelectUser }: { onSelectUser: (id: string) => void }) {
  const [rows, setRows] = useState<TrialRow[] | null>(null)
  const [invites, setInvites] = useState<InviteRow[] | null>(null)
  const [all, setAll] = useState(false)
  const [syncing, setSyncing] = useState(false)
  const [syncMsg, setSyncMsg] = useState<string | null>(null)

  const load = useCallback(() => {
    let cancelled = false
    fetch("/api/admin/trials", { cache: "no-store", credentials: "include" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return
        setRows(data.rows ?? [])
        setInvites(data.invites ?? [])
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => load(), [load])

  async function syncStores() {
    setSyncing(true)
    setSyncMsg(null)
    try {
      const res = await fetch("/api/admin/store-sync", { method: "POST", credentials: "include" })
      const data = await res.json().catch(() => null)
      if (!res.ok || !data) {
        setSyncMsg(data?.error ?? "Synchroniseren mislukt")
      } else {
        setSyncMsg(
          `${data.scanned} store-accounts gecontroleerd · ${data.repaired} bijgewerkt` +
            (data.failed ? ` · ${data.failed} mislukt` : "") +
            (data.gifts?.revoked ? ` · ${data.gifts.revoked} verlopen cadeaus beëindigd` : "") +
            (data.rules
              ? ` · ${data.rules.forever} op altijd gratis gezet · ${data.rules.referralsLabelled} uitnodigingen herkend` +
                (data.rules.notFound?.length ? ` · niet gevonden: ${data.rules.notFound.join(", ")}` : "")
              : ""),
        )
        load()
      }
    } catch {
      setSyncMsg("Synchroniseren mislukt")
    } finally {
      setSyncing(false)
    }
  }

  const shownInvites = invites ? (all ? invites : invites.slice(0, 8)) : []

  return (
    <Card className="p-4 sm:p-[17px]">
      <div className="flex items-center gap-3">
        <Gift size={18} className="flex-none text-teal" aria-hidden />
        <div className="min-w-0 flex-1">
          <p className="text-[14.5px] font-bold text-ink">Pro via uitnodiging</p>
          <p className="mt-0.5 text-[12.5px] text-ink-muted">
            {invites === null
              ? "Laden..."
              : `${invites.length} ${invites.length === 1 ? "lezer heeft" : "lezers hebben"} nu een week Pro via een link`}
          </p>
        </div>
        <button
          type="button"
          onClick={syncStores}
          disabled={syncing}
          title="Leest elk store-Pro-account opnieuw uit RevenueCat en zet vrienden/familie op altijd gratis Pro"
          className="flex flex-none cursor-pointer items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[12px] font-semibold text-ink-muted hover:text-ink disabled:opacity-60"
        >
          <RefreshCw size={13} className={syncing ? "animate-spin" : ""} aria-hidden />
          Synchroniseren
        </button>
      </div>

      {syncMsg && <p className="mt-2 text-[12.5px] text-ink-muted">{syncMsg}</p>}

      {rows !== null && rows.length > 0 && (
        <>
          <p className="mt-3 text-[12px] font-semibold uppercase tracking-wide text-ink-muted">
            Lopende proefperiodes ({rows.length})
          </p>
          <ul className="mt-1 divide-y divide-line">
            {rows.map((r) => (
              <li key={`${r.id}-${r.kind}`}>
              <button type="button" onClick={() => onSelectUser(r.id)} className="block w-full cursor-pointer py-2 text-left hover:bg-line-soft">
                <span className="block truncate text-[13.5px] font-semibold text-ink">{r.name || r.email}</span>
                <span className="block truncate text-[12px] text-ink-muted">
                  {r.email} · {PLATFORM[r.platform]} · {KIND[r.kind]} · gestart {day(r.startedAt)}
                  {r.endsAt ? ` · eindigt ${day(r.endsAt)}` : ""} · {AFTER[r.kind]}
                </span>
              </button>
            </li>
            ))}
          </ul>
        </>
      )}

      {invites !== null && invites.length === 0 && (
        <p className="mt-3 text-[13px] text-ink-muted">Nu heeft niemand Pro via een uitnodigingslink.</p>
      )}

      {shownInvites.length > 0 && (
        <ul className="mt-3 divide-y divide-line">
          {shownInvites.map((r) => (
            <li key={r.id}>
              <button type="button" onClick={() => onSelectUser(r.id)} className="block w-full cursor-pointer py-2.5 text-left hover:bg-line-soft">
              <span className="block truncate text-[13.5px] font-semibold text-ink">{r.name || r.email}</span>
              <span className="block truncate text-[12px] text-ink-muted">
                {r.email}
                {r.invitedBy ? ` · uitgenodigd door ${r.invitedBy}` : ""}
                {r.since ? ` · laatste week gestart ${day(r.since)} (${relativeTime(r.since)})` : ""}
                {r.endsAt ? ` · tot ${day(r.endsAt)}` : ""}
              </span>
            </button>
            </li>
          ))}
        </ul>
      )}

      {invites !== null && invites.length > 8 && (
        <button
          type="button"
          onClick={() => setAll((v) => !v)}
          className="mt-2 cursor-pointer text-[13px] font-semibold text-teal hover:underline focus-visible:underline dark:text-teal-400"
        >
          {all ? "Minder tonen" : `Alle ${invites.length} tonen`}
        </button>
      )}
    </Card>
  )
}

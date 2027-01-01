"use client"

import { tr, rich } from "../../lib/i18n";
import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { Lock, X } from "lucide-react"
import { PathArt } from "../learn/art/PathArt"
import { BADGE_META } from "../../lib/badgeCatalog"

/**
 * The rewards of /profiel: the tile with the newest medals and the dialog with
 * every badge. Order and drawing live here; the name and the "what earns it"
 * line live in lib/badgeCatalog.ts. Which badges are earned is decided by the
 * server (lib/gamification.ts).
 */

interface BadgeInfo {
  id: string
  /** Drawing name, see components/learn/art. */
  art: string
}

export const BADGES: BadgeInfo[] = [
  { id: "streak30", art: "runner" },
  { id: "streak60", art: "lamp" },
  { id: "streak90", art: "ship" },
  { id: "streak120", art: "city" },
  { id: "verified", art: "armour" },
  { id: "contributor", art: "wisdom" },
  { id: "completed1", art: "bookOpen" },
  { id: "completed5", art: "prophet" },
  { id: "completed10", art: "temple" },
  { id: "bibleyear", art: "readingSill" },
  { id: "points100", art: "bolt" },
  { id: "points500", art: "chestClosed" },
  { id: "points1000", art: "chestOpen" },
  { id: "premium", art: "lion" },
  { id: "invite", art: "house" },
  { id: "commenter", art: "letter" },
  { id: "profilepic", art: "coat" },
  { id: "firstlesson", art: "creation" },
  { id: "tester", art: "boat" },
  { id: "anniversary", art: "vine" },
]

export const BADGE_TOTAL = BADGES.length

/** The known badges among `earned`, oldest first (the order the server granted them). */
export function knownBadges(earned: string[]): BadgeInfo[] {
  return earned.map(id => BADGES.find(b => b.id === id)).filter((b): b is BadgeInfo => b !== undefined)
}

export function RewardsCard({ earned, loading, onOpen }: { earned: string[]; loading: boolean; onOpen: () => void }) {
  const mine = knownBadges(earned)
  const newest = mine.slice().reverse().slice(0, 4)
  const overflow = mine.length - newest.length
  const left = BADGE_TOTAL - mine.length

  return (
    <button type="button" onClick={onOpen} aria-haspopup="dialog" className="bs-tile pr-tile">
      <span className="flex items-baseline gap-2">
        <span className="bs-h3 flex-1 text-ink">{tr("components.profile.badges.beloningen")}</span>
        {!loading && <span className="bs-meta bs-num">{rich(tr("components.profile.badges.van"), { mine: mine.length, bADGE_TOTAL: BADGE_TOTAL })}</span>}
      </span>
      {loading ? (
        <span className="skeleton-pulse my-3 block h-14 rounded-full bg-line" />
      ) : newest.length === 0 ? (
        <span className="bs-row my-3">
          <PathArt name="chestClosed" size={56} ground={false} />
          <span className="bs-body">{tr("components.profile.badges.je-eerste-beloning-komt-zodra-je")}</span>
        </span>
      ) : (
        <span className="mb-3 mt-3.5 flex justify-between">
          {newest.map(b => (
            <span key={b.id} className="pr-medal h-14 w-14" title={BADGE_META[b.id]?.label}>
              <PathArt name={b.art} size={40} ground={false} />
            </span>
          ))}
          {overflow > 0 && <span className="pr-medal pr-more bs-num h-14 w-14 font-bold text-ink-muted">+{overflow}</span>}
        </span>
      )}
      <span className="flex items-center">
        <span className="bs-meta flex-1">
          {loading ? "" : mine.length === 0 ? tr("components.profile.badges.nog-geen-beloning-verdiend") : tr("components.profile.badges.nog-te-verdienen", { left: left })}
        </span>
        <span className="bs-link">{tr("components.profile.badges.alle-beloningen")}</span>
      </span>
    </button>
  )
}

function Medal({ badge, earned }: { badge: BadgeInfo; earned: boolean }) {
  return (
    <li className="flex flex-col items-center text-center">
      <span className={`pr-medal h-[84px] w-[84px] ${earned ? "" : "pr-off"}`}>
        <PathArt name={badge.art} size={60} ground={false} awake={earned} />
        {!earned && (
          <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border border-line-strong bg-surface text-ink-muted">
            <Lock size={14} aria-label={tr("components.profile.badges.nog-niet-verdiend")} />
          </span>
        )}
      </span>
      <b className={`bs-meta mt-2 ${earned ? "!text-ink" : ""}`}>{BADGE_META[badge.id]?.label ?? badge.id}</b>
      <span className="bs-small">{BADGE_META[badge.id]?.description}</span>
    </li>
  )
}

const word = (n: number) => (n === 1 ? tr("components.profile.badges.1-beloning") : tr("components.profile.badges.beloningen-2", { n: n }))

/** The whole cabinet, over the page. Closes on the backdrop, the button and Escape. */
export function BadgesDialog({ open, onClose, earned }: { open: boolean; onClose: () => void; earned: string[] }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  // document.body does not exist during the server render.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onClose])

  useEffect(() => {
    if (open && mounted) closeRef.current?.focus()
  }, [open, mounted])

  if (!open || !mounted) return null

  const mine = BADGES.filter(b => earned.includes(b.id))
  const rest = BADGES.filter(b => !earned.includes(b.id))

  return createPortal(
    <div className="bs bs-scrim !fixed !z-[80] p-6 max-sm:p-3" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={tr("components.profile.badges.beloningen")}
        onClick={event => event.stopPropagation()}
        className="bs-modal flex max-h-[85vh] w-[660px] max-w-full flex-col overflow-hidden !p-0"
      >
        <header className="flex items-center gap-3 border-b border-line py-3.5 pl-6 pr-3.5">
          <h2 className="bs-h2 flex-1 text-ink">{tr("components.profile.badges.beloningen")}</h2>
          <span className="bs-meta bs-num">{rich(tr("components.profile.badges.van-verdiend"), { mine: mine.length, bADGE_TOTAL: BADGE_TOTAL })}</span>
          <button ref={closeRef} type="button" onClick={onClose} aria-label={tr("components.profile.badges.sluiten")} className="bs-icon-btn">
            <X size={22} aria-hidden />
          </button>
        </header>
        <div tabIndex={0} role="group" aria-label={tr("components.profile.badges.alle-beloningen")} className="min-h-0 flex-1 overflow-y-auto px-6 pb-7 pt-5 max-sm:px-4">
          <div className="bs-bar mb-5">
            <i style={{ width: `${(mine.length / BADGE_TOTAL) * 100}%` }} />
          </div>
          <div className="mb-3.5 flex items-baseline gap-2">
            <h3 className="bs-h3 text-ink">{tr("components.profile.badges.verdiend")}</h3>
            <span className="bs-meta bs-num">{word(mine.length)}</span>
          </div>
          {mine.length === 0 ? (
            <p className="bs-body mb-[22px]">{tr("components.profile.badges.nog-geen-beloning-verdiend-elke-dag")}</p>
          ) : (
            <ul className="pr-medals">{mine.map(b => <Medal key={b.id} badge={b} earned />)}</ul>
          )}
          <div className="bs-divider mb-[18px] mt-[22px]" />
          <div className="mb-3.5 flex items-baseline gap-2">
            <h3 className="bs-h3 text-ink">{tr("components.profile.badges.nog-te-verdienen-2")}</h3>
            <span className="bs-meta bs-num">{word(rest.length)}</span>
          </div>
          {rest.length === 0 ? (
            <p className="bs-body">{tr("components.profile.badges.alles-verdiend-nieuwe-beloningen-volgen")}</p>
          ) : (
            <ul className="pr-medals">{rest.map(b => <Medal key={b.id} badge={b} earned={false} />)}</ul>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}

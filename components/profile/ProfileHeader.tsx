"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { Check, Loader2, Pencil, X } from "lucide-react"
import { Skeleton } from "../kit/primitives"
import { StreakFlame, StreakFrost } from "../kit/StreakIcons"
import AvatarEditor from "./AvatarEditor"
import { TEAL_TEXT } from "./ui"

export type SaveStatus = "idle" | "saving" | "success" | "error"

const FIELD =
  "min-w-0 rounded-[12px] border border-line-strong bg-surface text-ink outline-none focus-visible:border-teal"

const CHIP =
  "relative inline-flex h-[26px] items-center gap-1 whitespace-nowrap rounded-full border border-line-strong bg-surface px-[9px] text-[12px] leading-none text-ink-muted no-underline lg:h-8 lg:gap-[6px] lg:px-3 lg:text-[14px]"

/** Name, status pills and photo - the app's `_ProfileHeader`, a size up from lg. */
export default function ProfileHeader({
  loading,
  name,
  isPro,
  proWord,
  streak,
  freezes,
  freezeHolding,
  editing,
  draft,
  status,
  onDraft,
  onEdit,
  onSave,
  onCancel,
  children,
}: {
  loading: boolean
  name: string
  isPro: boolean
  /** What stands behind PRO: "via web", "via App Store", "beheerder". */
  proWord: string
  streak: number
  freezes: number
  freezeHolding: boolean
  editing: boolean
  draft: string
  status: SaveStatus
  onDraft: (value: string) => void
  onEdit: () => void
  onSave: () => void
  onCancel: () => void
  /** The short description under the pills. */
  children?: ReactNode
}) {
  return (
    <div className="flex items-start gap-3 pl-1 lg:items-center lg:gap-10">
      <div className="min-w-0 flex-1">
        {loading ? (
          <>
            <Skeleton className="h-9 w-[70%] max-w-[320px] lg:h-14" />
            <Skeleton className="mt-3 h-[26px] w-[190px] max-w-full rounded-full" />
          </>
        ) : (
          <>
            {editing ? (
              <div className="flex flex-wrap items-center gap-2">
                <input
                  value={draft}
                  onChange={e => onDraft(e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter") onSave(); if (e.key === "Escape") onCancel() }}
                  autoFocus
                  aria-label="Je naam"
                  className={`h-11 w-full max-w-[420px] px-3 text-[20px] font-bold tracking-[-0.4px] sm:w-auto sm:flex-1 lg:h-14 lg:text-[30px] ${FIELD}`}
                />
                <EditButtons label="Naam opslaan" saving={status === "saving"} onSave={onSave} onCancel={onCancel} />
              </div>
            ) : (
              <div className="flex items-center gap-1 lg:gap-3">
                <h2 className="line-clamp-3 min-w-0 text-[29px] font-bold leading-[1.2] tracking-[-0.6px] text-ink [overflow-wrap:anywhere] lg:text-[46px] lg:tracking-[-1.4px]">
                  {name || "Gebruiker"}
                </h2>
                <button
                  type="button"
                  onClick={onEdit}
                  aria-label="Naam wijzigen"
                  title="Naam wijzigen"
                  className="flex h-10 w-10 flex-none items-center justify-center rounded-full text-ink-body transition-colors hover:bg-line"
                >
                  <Pencil className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden />
                </button>
              </div>
            )}
            {status === "error" && (
              <p role="alert" className="mt-1 text-[13px] font-semibold text-danger dark:text-red-400">Opslaan mislukt</p>
            )}

            <div className="mt-[6px] flex flex-wrap gap-[6px] lg:mt-3 lg:gap-2">
              {/* The tap area reaches past the small pill. */}
              <Link href="/abonnement" className={`${CHIP} transition-colors after:absolute after:-inset-y-2 after:inset-x-0 hover:border-ink-faint`}>
                <b className={`font-bold tracking-[0.4px] ${TEAL_TEXT}`}>PRO</b> {isPro ? proWord : "bekijk"}
              </Link>
              <span className={CHIP}>
                <StreakFlame className="-ml-[3px] h-[14px] w-[14px] text-warn dark:text-orange-400 lg:h-[17px] lg:w-[17px]" />
                <b className="font-bold text-ink">{streak} {streak === 1 ? "dag" : "dagen"}</b> reeks
              </span>
              {freezes > 0 && (
                <span className={CHIP}>
                  <StreakFrost className="-ml-[3px] h-[14px] w-[14px] lg:h-[17px] lg:w-[17px]" style={{ color: "var(--frost)" }} />
                  <b className="font-bold text-ink">{freezes}</b> {freezes === 1 ? "vriesdag" : "vriesdagen"}
                </span>
              )}
              {/* The run stands on a freeze rather than on today's reading. */}
              {freezeHolding && (
                <span className={CHIP}>
                  <StreakFrost className="-ml-[3px] h-[14px] w-[14px] lg:h-[17px] lg:w-[17px]" style={{ color: "var(--frost)" }} />
                  Reeks bevroren
                </span>
              )}
            </div>
            {children}
          </>
        )}
      </div>
      <AvatarEditor />
    </div>
  )
}

/** Save and cancel beside an open field. */
export function EditButtons({
  label,
  saving,
  onSave,
  onCancel,
}: {
  label: string
  saving: boolean
  onSave: () => void
  onCancel: () => void
}) {
  return (
    <span className="flex flex-none gap-2">
      <button
        type="button"
        onClick={onSave}
        disabled={saving}
        aria-label={label}
        className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-teal text-white transition-colors hover:bg-teal-dark"
      >
        {saving ? <Loader2 size={18} className="animate-spin" aria-hidden /> : <Check size={18} aria-hidden />}
      </button>
      <button
        type="button"
        onClick={onCancel}
        aria-label="Annuleren"
        className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-line bg-surface text-ink-muted transition-colors hover:border-line-strong"
      >
        <X size={18} aria-hidden />
      </button>
    </span>
  )
}

/** The short description, with its own editor. */
export function ProfileBio({
  bio,
  editing,
  draft,
  status,
  onDraft,
  onEdit,
  onSave,
  onCancel,
}: {
  bio: string
  editing: boolean
  draft: string
  status: SaveStatus
  onDraft: (value: string) => void
  onEdit: () => void
  onSave: () => void
  onCancel: () => void
}) {
  return (
    <div className="mt-2 max-w-[640px] lg:mt-3">
      {editing ? (
        <div className="flex flex-wrap items-start gap-2">
          <textarea
            value={draft}
            onChange={e => onDraft(e.target.value)}
            rows={3}
            autoFocus
            aria-label="Over jou"
            className={`w-full resize-none px-3 py-2 text-[14px] leading-[1.5] sm:w-auto sm:flex-1 lg:text-[15px] ${FIELD}`}
          />
          <EditButtons label="Beschrijving opslaan" saving={status === "saving"} onSave={onSave} onCancel={onCancel} />
        </div>
      ) : (
        <p className="text-[13px] leading-[1.5] text-ink-muted [overflow-wrap:anywhere] lg:text-[15px]">
          {bio}{bio ? " " : ""}
          <button
            type="button"
            onClick={onEdit}
            className={`relative font-semibold after:absolute after:-inset-3 hover:underline ${TEAL_TEXT}`}
          >
            {bio ? "Bewerken" : "Beschrijving toevoegen"}
          </button>
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="mt-1 text-[13px] font-semibold text-danger dark:text-red-400">Opslaan mislukt</p>
      )}
    </div>
  )
}

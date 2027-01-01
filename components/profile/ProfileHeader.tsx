"use client"

import { tr, rich } from "../../lib/i18n";
import Link from "next/link"
import { Loader2, Pencil } from "lucide-react"
import { Btn } from "../kit/Btn"
import { Skeleton } from "../kit/primitives"
import { StreakFlame, StreakFrost } from "../kit/StreakIcons"
import AvatarEditor from "./AvatarEditor"
import ProfileMenu from "./ProfileMenu"

export type SaveStatus = "idle" | "saving" | "success" | "error"

/** "Over jou": photo, name, e-mail, description and the status chips. */
export default function ProfileHeader({
  loading,
  name,
  email,
  memberSince,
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
  email: string
  memberSince: string | null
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
  /** The description under the e-mail address. */
  children?: React.ReactNode
}) {
  return (
    <section aria-label={tr("components.profile.ProfileHeader.over-jou")} className="bs-card relative flex items-start gap-5 !p-5 max-sm:gap-3 max-sm:!pt-14">
      <AvatarEditor />
      <div className="min-w-0 flex-1">
        {loading ? (
          <>
            <Skeleton className="h-8 w-[60%]" />
            <Skeleton className="mt-3 h-4 w-[40%]" />
            <Skeleton className="mt-4 h-[34px] w-[70%] !rounded-full" />
          </>
        ) : (
          <>
            {editing ? (
              <div className={`flex min-h-11 flex-wrap items-center gap-2 sm:pr-[136px] ${status === "error" ? "bs-a-shake" : ""}`}>
                <div className="bs-field max-w-[420px] flex-1 basis-[200px]">
                  <input
                    value={draft}
                    onChange={e => onDraft(e.target.value)}
                    onKeyDown={e => { if (e.key === "Enter") onSave(); if (e.key === "Escape") onCancel() }}
                    autoFocus
                    aria-label={tr("components.profile.ProfileHeader.je-naam")}
                    className="font-bold"
                  />
                </div>
                <EditButtons saving={status === "saving"} onSave={onSave} onCancel={onCancel} />
              </div>
            ) : (
              <div className="flex min-h-11 items-center gap-1 sm:pr-[136px]">
                <h2 className="bs-h1 bs-trunc min-w-0 text-ink">{name || tr("components.profile.ProfileHeader.gebruiker")}</h2>
                <button type="button" onClick={onEdit} aria-label={tr("components.profile.ProfileHeader.naam-wijzigen")} title={tr("components.profile.ProfileHeader.naam-wijzigen")} className="bs-icon-btn flex-none">
                  <Pencil size={17} aria-hidden />
                </button>
              </div>
            )}
            {status === "error" && <p role="alert" className="bs-meta font-semibold !text-danger">{tr("components.profile.ProfileHeader.opslaan-mislukt")}</p>}
            <p className="bs-meta bs-trunc">{email}</p>
            {children}
            <div className="mt-3.5 flex flex-wrap gap-2">
              <Link href="/abonnement" className="bs-chip no-underline">
                <b className="tracking-[0.04em] text-link">{tr("components.profile.ProfileHeader.pro")}</b>{isPro ? proWord : tr("components.profile.ProfileHeader.bekijk")}
              </Link>
              <span className="bs-chip">
                <StreakFlame size={17} />
                {streak} {streak === 1 ? tr("components.profile.ProfileHeader.dag") : tr("components.profile.ProfileHeader.dagen")}{tr("components.profile.ProfileHeader.op-rij")}</span>
              {freezes > 0 && (
                <span className="bs-chip">
                  <StreakFrost size={15} style={{ color: "var(--frost)" }} />
                  {freezes} {freezes === 1 ? tr("components.profile.ProfileHeader.vriesdag") : tr("components.profile.ProfileHeader.vriesdagen")}
                </span>
              )}
              {/* The run stands on a freeze rather than on today's reading. */}
              {freezeHolding && (
                <span className="bs-chip">
                  <StreakFrost size={15} style={{ color: "var(--frost)" }} />{tr("components.profile.ProfileHeader.reeks-bevroren")}</span>
              )}
              {memberSince && <span className="bs-chip">{rich(tr("components.profile.ProfileHeader.lid-sinds"), { memberSince: memberSince })}</span>}
            </div>
          </>
        )}
      </div>
      <div className="absolute right-3.5 top-3.5">
        <ProfileMenu />
      </div>
    </section>
  )
}

/** Save and cancel beside an open field. */
function EditButtons({ saving, onSave, onCancel }: { saving: boolean; onSave: () => void; onCancel: () => void }) {
  return (
    <span className="flex flex-none gap-2">
      <Btn size="sm" onClick={onSave} disabled={saving}>
        {rich(tr("components.profile.ProfileHeader.opslaan"), { hidden: saving && <Loader2 size={16} className="animate-spin" aria-hidden /> })}</Btn>
      <Btn kind="t" size="sm" onClick={onCancel}>{tr("components.profile.ProfileHeader.annuleren")}</Btn>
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
    <div className={`max-w-[640px] ${editing ? "mt-2.5" : "mt-2"}`}>
      {editing ? (
        <>
          <textarea
            value={draft}
            onChange={e => onDraft(e.target.value)}
            onKeyDown={e => { if (e.key === "Escape") onCancel() }}
            rows={3}
            autoFocus
            aria-label={tr("components.profile.ProfileHeader.over-jou")}
            className="bs-field block"
          />
          <div className="mt-2.5">
            <EditButtons saving={status === "saving"} onSave={onSave} onCancel={onCancel} />
          </div>
        </>
      ) : (
        <p className="bs-body [overflow-wrap:anywhere]">
          {bio}{bio ? " " : ""}
          <button type="button" onClick={onEdit} className="bs-link">
            {bio ? tr("components.profile.ProfileHeader.bewerken") : tr("components.profile.ProfileHeader.beschrijving-toevoegen")}
          </button>
        </p>
      )}
      {status === "error" && <p role="alert" className="bs-meta font-semibold !text-danger">{tr("components.profile.ProfileHeader.opslaan-mislukt")}</p>}
    </div>
  )
}

"use client"

import { INTL_LOCALE } from "../../../lib/i18n/locale";
import { tr, rich } from "../../../lib/i18n";
import { useState } from "react"
import { Check, Copy, Shield, UserMinus } from "lucide-react"
import { FriendAvatar } from "../../../components/friends/FriendAvatar"

interface Member {
  _id: string; name: string; image?: string
}
interface GroupMember {
  userId: Member; role: string; joinedAt: string
}
interface Group {
  _id: string; name: string; description: string; isPublic: boolean
  inviteCode?: string; members: GroupMember[]
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(INTL_LOCALE, { day: "numeric", month: "short", year: "numeric" })
}

export default function LedenTab({
  group,
  currentUserId,
  currentUserRole,
  onGroupUpdate,
}: {
  group: Group
  currentUserId: string
  currentUserRole: "leader" | "member" | null
  onGroupUpdate: () => void
}) {
  const [copied, setCopied] = useState(false)
  const [actionLoading, setActionLoading] = useState<string | null>(null)

  // Group settings form (leader only)
  const [settingsName, setSettingsName] = useState(group.name)
  const [settingsDesc, setSettingsDesc] = useState(group.description)
  const [settingsPublic, setSettingsPublic] = useState(group.isPublic)
  const [settingsSaving, setSettingsSaving] = useState(false)
  const [settingsError, setSettingsError] = useState<string | null>(null)
  const [settingsSuccess, setSettingsSuccess] = useState(false)

  const copyCode = () => {
    if (!group.inviteCode) return
    navigator.clipboard.writeText(group.inviteCode).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const handleRoleChange = async (memberId: string, newRole: "leader" | "member") => {
    setActionLoading(memberId + newRole)
    try {
      const res = await fetch(`/api/groepen/${group._id}/members/${memberId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: newRole }),
      })
      if (res.ok) onGroupUpdate()
    } finally {
      setActionLoading(null)
    }
  }

  const handleRemove = async (memberId: string, memberName: string) => {
    if (!confirm(tr("app.groepen.id._LedenTab.weet-u-zeker-dat-u-wilt", { memberName: memberName }))) return
    setActionLoading(memberId + "remove")
    try {
      const res = await fetch(`/api/groepen/${group._id}/members/${memberId}`, { method: "DELETE" })
      if (res.ok) onGroupUpdate()
    } finally {
      setActionLoading(null)
    }
  }

  const handleSaveSettings = async () => {
    setSettingsSaving(true)
    setSettingsError(null)
    setSettingsSuccess(false)
    try {
      const res = await fetch(`/api/groepen/${group._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: settingsName, description: settingsDesc, isPublic: settingsPublic }),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || tr("app.groepen.id._LedenTab.opslaan-mislukt"))
      }
      setSettingsSuccess(true)
      setTimeout(() => setSettingsSuccess(false), 2500)
      onGroupUpdate()
    } catch (e) {
      setSettingsError(e instanceof Error ? e.message : tr("app.groepen.id._LedenTab.opslaan-mislukt"))
    } finally {
      setSettingsSaving(false)
    }
  }

  return (
    <div className="space-y-5">
      {/* Member list */}
      <div className="bs-card overflow-hidden p-0">
        <div className="px-4 py-3 border-b border-line">
          <p className="bs-h3 text-ink">{rich(tr("app.groepen.id._LedenTab.leden"), { members: group.members.length })}</p>
        </div>
        <div className="divide-y divide-line-soft">
          {group.members.map(m => {
            const isLeader = m.role === "leader"
            const isCurrentUser = m.userId._id === currentUserId
            const loadKey = m.userId._id
            return (
              <div key={m.userId._id} className="flex items-center gap-3 px-4 py-3 max-md:flex-wrap">
                <FriendAvatar name={m.userId.name} image={m.userId.image} size={36} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-ink truncate">
                      {m.userId.name} {isCurrentUser && <span className="text-ink-faint">(u)</span>}
                    </span>
                    {isLeader && (
                      <span className="bs-tag bs-teal flex-shrink-0">
                        <Shield size={8} aria-hidden />{tr("app.groepen.id._LedenTab.leider")}</span>
                    )}
                  </div>
                  <p className="text-xs text-ink-faint">{rich(tr("app.groepen.id._LedenTab.lid-sinds"), { joinedAt: formatDate(m.joinedAt) })}
                  </p>
                </div>

                {/* Leader actions */}
                {currentUserRole === "leader" && !isCurrentUser && (
                  <div className="flex items-center gap-1.5 flex-shrink-0 max-md:ml-auto">
                    <button
                      onClick={() => handleRoleChange(m.userId._id, isLeader ? "member" : "leader")}
                      disabled={actionLoading === loadKey + (isLeader ? "member" : "leader")}
                      className="bs-btn bs-btn-s bs-btn-sm mb-0"
                    >
                      {isLeader ? tr("app.groepen.id._LedenTab.degraderen") : tr("app.groepen.id._LedenTab.promoveren")}
                    </button>
                    <button
                      onClick={() => handleRemove(m.userId._id, m.userId.name)}
                      disabled={actionLoading === loadKey + "remove"}
                      aria-label={tr("app.groepen.id._LedenTab.verwijder-lid")}
                      className="p-1.5 max-md:flex max-md:h-10 max-md:w-10 max-md:items-center max-md:justify-center rounded-md text-ink-faint hover:text-danger hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors disabled:opacity-50"
                      title={tr("app.groepen.id._LedenTab.verwijder-lid")}
                    >
                      <UserMinus size={14} />
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Invite code */}
      <div className="bs-card">
        <p className="bs-h3 text-ink mb-3">{tr("app.groepen.id._LedenTab.uitnodigingscode")}</p>
        {group.inviteCode ? (
          <>
            <div className="flex max-md:flex-wrap items-center gap-3 mb-2">
              <code className="font-mono text-xl font-bold tracking-widest text-ink">
                {group.inviteCode}
              </code>
              <button onClick={copyCode}
                className="bs-btn bs-btn-s bs-btn-sm">
                {copied ? <Check size={13} style={{ color: "#0D9488" }} /> : <Copy size={13} />}
                {copied ? tr("app.groepen.id._LedenTab.gekopieerd") : tr("app.groepen.id._LedenTab.kopieer")}
              </button>
            </div>
            <p className="text-xs text-ink-muted">{tr("app.groepen.id._LedenTab.deel-deze-code-om-anderen-uit")}</p>
          </>
        ) : (
          <p className="text-sm text-ink-muted">{tr("app.groepen.id._LedenTab.geen-uitnodigingscode-beschikbaar")}</p>
        )}
      </div>

      {/* Group settings - leaders only */}
      {currentUserRole === "leader" && (
        <div className="bs-card">
          <p className="bs-h3 text-ink mb-4">{tr("app.groepen.id._LedenTab.groepsinstellingen")}</p>

          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-ink-body block mb-1">{tr("app.groepen.id._LedenTab.naam")}</label>
              <input
                type="text"
                value={settingsName}
                onChange={e => setSettingsName(e.target.value)}
                className="bs-field text-[14.5px] text-ink outline-none max-md:!text-[16px]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-ink-body block mb-1">{tr("app.groepen.id._LedenTab.beschrijving")}</label>
              <textarea
                value={settingsDesc}
                onChange={e => setSettingsDesc(e.target.value)}
                rows={3}
                className="bs-field !h-auto resize-none py-3 text-[14.5px] text-ink outline-none max-md:!text-[16px]"
              />
            </div>

            <div className="flex items-center justify-between max-md:gap-3">
              <div>
                <p className="text-sm font-medium text-ink">{tr("app.groepen.id._LedenTab.openbare-groep")}</p>
                <p className="text-xs text-ink-muted">{tr("app.groepen.id._LedenTab.iedereen-kan-de-groep-zien-en")}</p>
              </div>
              <button
                onClick={() => setSettingsPublic(!settingsPublic)}
                aria-label={tr("app.groepen.id._LedenTab.openbare-groep")}
                aria-pressed={settingsPublic}
                className={`relative w-10 h-6 rounded-full transition-colors flex-shrink-0 ${settingsPublic ? "bg-[#0D9488]" : "bg-line-strong"}`}
              >
                <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${settingsPublic ? "left-5" : "left-1"}`} />
              </button>
            </div>

            {settingsError && (
              <p className="text-xs text-red-600 dark:text-red-400">{settingsError}</p>
            )}
            {settingsSuccess && (
              <p className="text-xs text-teal-dark dark:text-teal-400">{tr("app.groepen.id._LedenTab.instellingen-opgeslagen")}</p>
            )}

            <button
              onClick={handleSaveSettings}
              disabled={settingsSaving}
              className="bs-btn bs-btn-p">
              {rich(tr("app.groepen.id._LedenTab.opslaan"), { size: settingsSaving ? (
                <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              ) : (
                <Check size={14} />
              ) })}</button>
          </div>
        </div>
      )}
    </div>
  )
}

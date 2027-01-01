"use client"

import { refLabel } from "../../../lib/i18n/books";
import { INTL_LOCALE } from "../../../lib/i18n/locale";
import { tr } from "../../../lib/i18n";
import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { FriendAvatar } from "../../../components/friends/FriendAvatar"

interface SharedNote {
  _id: string
  userId: { _id: string; name: string; image?: string }
  verseReference: string
  noteText: string
  book?: string
  chapter?: number
  createdAt: string
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(INTL_LOCALE, { day: "numeric", month: "short", year: "numeric" })
}

export default function NotitiesTab({ groupId }: { groupId: string }) {
  const [notes, setNotes] = useState<SharedNote[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/groepen/${groupId}/notes`)
      .then(r => r.ok ? r.json() : { notes: [] })
      .then(d => setNotes(d.notes || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [groupId])

  return (
    <div className="space-y-4">
      {/* CTA */}
      <div className="flex items-center justify-between bs-card bg-teal-faint p-3.5 max-md:flex-col max-md:items-start max-md:gap-2">
        <div className="flex items-center gap-2.5">
          <p className="text-sm text-ink-body">{tr("app.groepen.id._NotitiesTab.deel-een-notitie-via-de-bijbelstudie")}</p>
        </div>
        <Link href="/studie"
          className="flex items-center gap-1 text-xs font-semibold whitespace-nowrap ml-3 flex-shrink-0 text-[var(--accent-ink)] max-md:ml-0 max-md:min-h-10 max-md:text-sm">{tr("app.groepen.id._NotitiesTab.open-studie")}<ArrowRight size={12} aria-hidden />
        </Link>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1,2,3].map(i => (
            <div key={i} className="bs-card space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-line skeleton-pulse" />
                <div className="h-3 rounded bg-line skeleton-pulse w-32" />
              </div>
              <div className="h-3 rounded bg-line skeleton-pulse w-3/4" />
              <div className="h-3 rounded bg-line skeleton-pulse w-1/2" />
            </div>
          ))}
        </div>
      ) : notes.length === 0 ? (
        <div className="content-in bs-card flex flex-col items-center text-center py-16 px-4">
          <p className="bs-h3 text-ink mb-1">{tr("app.groepen.id._NotitiesTab.nog-geen-gedeelde-notities")}</p>
          <p className="text-sm text-ink-muted max-w-xs">{tr("app.groepen.id._NotitiesTab.groepsleden-kunnen-notities-delen-vanuit-de")}</p>
        </div>
      ) : (
        <div className="stagger-in space-y-3">
          {notes.map(note => (
            <div key={note._id}
              className="bs-card">
              <div className="flex items-start gap-3">
                <FriendAvatar name={note.userId.name} image={note.userId.image} size={32} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-sm font-semibold text-ink max-md:min-w-0 max-md:truncate">
                      {note.userId.name}
                    </span>
                    <span className="text-xs text-ink-faint flex-shrink-0">
                      {formatDate(note.createdAt)}
                    </span>
                  </div>
                  {note.verseReference && (
                    <p className="text-[13px] font-bold mb-1.5 text-[var(--accent-ink)]">
                      {refLabel(note.verseReference)}
                    </p>
                  )}
                  <p className="bs-body line-clamp-4 break-words">
                    {note.noteText}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

"use client"

import { refLabel } from "../../../lib/i18n/books";
import { INTL_LOCALE } from "../../../lib/i18n/locale";
import { tr, rich } from "../../../lib/i18n";
import { useEffect, useState, useRef } from "react"
import { Send, Reply, Trash2, ChevronDown, BookOpen, X } from "lucide-react"
import { FriendAvatar } from "../../../components/friends/FriendAvatar"

type MsgType = "bericht" | "gebedsverzoek" | "aankondiging"

interface VerseRef { book: string; chapter: number; verse?: number }
interface Reaction  { userId: string; emoji: string }

interface Message {
  _id: string
  type: MsgType
  content: string | null
  verseRef?: VerseRef | null
  reactions: Reaction[]
  replyCount: number
  parentId: string | null
  deletedAt: string | null
  userId: { _id: string; name: string; image?: string } | null
  createdAt: string
}

const EMOJI_PICKER = ["🙏", "❤️", "🔥", "👍", "😢", "🤔", "✨", "🙌"]

function relativeTime(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const m = Math.floor(diff / 60000)
  if (m < 1)  return tr("app.groepen.id._DiscussieTab.zojuist")
  if (m < 60) return tr("app.groepen.id._DiscussieTab.m-geleden", { m: m })
  const h = Math.floor(m / 60)
  if (h < 24) return tr("app.groepen.id._DiscussieTab.u-geleden", { h: h })
  return new Date(iso).toLocaleDateString(INTL_LOCALE, { day: "numeric", month: "short" })
}

function TypeBadge({ type }: { type: MsgType }) {
  if (type === "bericht") return null
  const label = type === "gebedsverzoek" ? tr("app.groepen.id._DiscussieTab.gebedsverzoek") : tr("app.groepen.id._DiscussieTab.aankondiging")
  return <span className={type === "gebedsverzoek" ? "bs-tag bs-teal" : "bs-tag bs-warn"}>{label}</span>
}

function ReactionBar({
  reactions, msgId, currentUserId, groupId, onUpdate,
}: {
  reactions: Reaction[]
  msgId: string
  currentUserId: string
  groupId: string
  onUpdate: (msgId: string, reactions: Reaction[]) => void
}) {
  const [showPicker, setShowPicker] = useState(false)

  // Group reactions by emoji
  const grouped: Record<string, { count: number; mine: boolean }> = {}
  for (const r of reactions) {
    if (!grouped[r.emoji]) grouped[r.emoji] = { count: 0, mine: false }
    grouped[r.emoji].count++
    if (r.userId === currentUserId || r.userId?.toString?.() === currentUserId) {
      grouped[r.emoji].mine = true
    }
  }

  const toggle = async (emoji: string) => {
    setShowPicker(false)
    const res = await fetch(`/api/groepen/${groupId}/messages/${msgId}/react`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ emoji }),
    })
    if (res.ok) {
      const d = await res.json()
      onUpdate(msgId, d.reactions)
    }
  }

  return (
    <div className="flex items-center gap-1 flex-wrap relative">
      {Object.entries(grouped).map(([emoji, { count, mine }]) => (
        <button key={emoji} onClick={() => toggle(emoji)}
          className={`flex items-center gap-0.5 px-1.5 py-0.5 max-md:min-h-8 max-md:px-2.5 rounded-full text-xs border transition-colors ${
            mine ? "bg-teal-tint border-transparent text-[var(--accent-ink)]" : "bg-surface border-line text-ink-muted"
          }`}>
          {emoji} {count}
        </button>
      ))}
      <div className="relative">
        <button onClick={() => setShowPicker(v => !v)}
          className="text-xs px-1.5 py-0.5 max-md:min-h-8 max-md:min-w-8 max-md:text-sm rounded-full border border-line text-ink-faint hover:text-ink-body transition-colors">
          +
        </button>
        {showPicker && (
          <div className="absolute bottom-7 left-0 flex gap-1 max-md:bottom-10 max-md:grid max-md:grid-cols-4 bg-surface border border-line rounded-[14px] p-2 shadow-[var(--pop)] z-10">
            {EMOJI_PICKER.map(e => (
              <button key={e} onClick={() => toggle(e)} className="hover:scale-125 transition-transform text-base max-md:h-10 max-md:w-10 max-md:text-xl">
                {e}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function ReplyThread({
  parentId, groupId, currentUserId, currentUserRole,
  onDeleteReply,
}: {
  parentId: string
  groupId: string
  currentUserId: string
  currentUserRole: "leader" | "member"
  onDeleteReply: () => void
}) {
  const [replies, setReplies] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/groepen/${groupId}/messages?parentId=${parentId}&limit=20`)
      .then(r => r.ok ? r.json() : { messages: [] })
      .then(d => setReplies((d.messages || []).slice().reverse()))
      .finally(() => setLoading(false))
  }, [parentId, groupId])

  const handleDelete = async (msgId: string) => {
    await fetch(`/api/groepen/${groupId}/messages/${msgId}`, { method: "DELETE" })
    setReplies(prev => prev.map(r => r._id === msgId ? { ...r, deletedAt: new Date().toISOString(), content: null, userId: null } : r))
    onDeleteReply()
  }

  if (loading) return <div className="ml-10 mt-2 h-4 bg-line rounded skeleton-pulse w-2/3" />

  return (
    <div className="ml-10 max-md:ml-4 mt-2 space-y-2 border-l-2 border-line pl-3">
      {replies.map(r => (
        <div key={r._id} className="flex items-start gap-2">
          {r.userId ? <FriendAvatar name={r.userId.name} image={r.userId.image} size={24} /> : <div className="w-6 h-6 rounded-full bg-line" />}
          <div className="flex-1 min-w-0">
            {r.deletedAt ? (
              <p className="text-xs text-ink-faint italic">{tr("app.groepen.id._DiscussieTab.dit-bericht-is-verwijderd")}</p>
            ) : (
              <>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-xs font-semibold text-ink-body">{r.userId?.name}</span>
                  <span className="text-[10px] text-ink-faint">{relativeTime(r.createdAt)}</span>
                </div>
                <p className="text-sm text-ink-body leading-relaxed break-words">{r.content}</p>
                {(r.userId?._id === currentUserId || currentUserRole === "leader") && (
                  <button onClick={() => handleDelete(r._id)}
                    className="mt-0.5 text-[10px] max-md:min-h-8 max-md:text-xs text-ink-faint hover:text-danger transition-colors">{tr("app.groepen.id._DiscussieTab.verwijderen")}</button>
                )}
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

function MessageCard({
  msg, groupId, currentUserId, currentUserRole, onReactionUpdate, onDelete, onReply,
}: {
  msg: Message
  groupId: string
  currentUserId: string
  currentUserRole: "leader" | "member"
  onReactionUpdate: (msgId: string, reactions: Reaction[]) => void
  onDelete: (msgId: string) => void
  onReply: (msg: Message) => void
}) {
  const [showReplies, setShowReplies] = useState(false)
  const [localReplyCount, setLocalReplyCount] = useState(msg.replyCount)

  return (
    <div className="bs-card max-md:p-3">
      {msg.deletedAt ? (
        <p className="text-sm text-ink-faint italic">{tr("app.groepen.id._DiscussieTab.dit-bericht-is-verwijderd")}</p>
      ) : (
        <>
          <div className="flex items-start gap-3">
            {msg.userId ? <FriendAvatar name={msg.userId.name} image={msg.userId.image} size={32} /> : <div className="w-8 h-8 rounded-full bg-line" />}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className="text-[14.5px] font-bold text-ink">{msg.userId?.name}</span>
                <TypeBadge type={msg.type} />
                <span className="text-xs text-ink-faint ml-auto">{relativeTime(msg.createdAt)}</span>
              </div>
              {msg.verseRef && (
                <p className="text-[13px] font-bold mb-1 text-[var(--accent-ink)]">
                  {refLabel(`${msg.verseRef.book} ${msg.verseRef.chapter}${msg.verseRef.verse ? `:${msg.verseRef.verse}` : ""}`)}
                </p>
              )}
              <p className="bs-body text-ink whitespace-pre-wrap break-words">
                {msg.content}
              </p>

              <div className="flex items-center gap-3 mt-2.5 flex-wrap">
                <ReactionBar
                  reactions={msg.reactions}
                  msgId={msg._id}
                  currentUserId={currentUserId}
                  groupId={groupId}
                  onUpdate={onReactionUpdate}
                />
                <button onClick={() => { onReply(msg) }}
                  className="flex items-center gap-1 max-md:min-h-8 text-xs text-ink-faint hover:text-ink-body transition-colors">
                  <Reply size={11} />{tr("app.groepen.id._DiscussieTab.antwoord")}</button>
                {localReplyCount > 0 && (
                  <button onClick={() => setShowReplies(v => !v)}
                    className="flex items-center gap-1 max-md:min-h-8 text-xs text-ink-faint hover:text-ink-body transition-colors">
                    <ChevronDown size={11} className={showReplies ? "rotate-180" : ""} />
                    {localReplyCount} {localReplyCount === 1 ? tr("app.groepen.id._DiscussieTab.antwoord-2") : tr("app.groepen.id._DiscussieTab.antwoorden")}
                  </button>
                )}
                {(msg.userId?._id === currentUserId || currentUserRole === "leader") && (
                  <button onClick={() => onDelete(msg._id)}
                    aria-label={tr("app.groepen.id._DiscussieTab.bericht-verwijderen")}
                    className="ml-auto flex items-center gap-1 max-md:h-9 max-md:w-9 max-md:justify-center text-xs text-ink-faint hover:text-danger transition-colors">
                    <Trash2 size={10} className="max-md:h-4 max-md:w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {showReplies && (
            <ReplyThread
              parentId={msg._id}
              groupId={groupId}
              currentUserId={currentUserId}
              currentUserRole={currentUserRole}
              onDeleteReply={() => setLocalReplyCount(c => Math.max(0, c - 1))}
            />
          )}
        </>
      )}
    </div>
  )
}

export default function DiscussieTab({
  groupId,
  currentUserId,
  currentUserRole,
}: {
  groupId: string
  currentUserId: string
  currentUserRole: "leader" | "member"
  currentUserName: string
}) {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading]   = useState(true)
  const [page, setPage]         = useState(1)
  const [hasMore, setHasMore]   = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)

  const [composerText, setText] = useState("")
  const [composerType, setType] = useState<MsgType>("bericht")
  const [showVerseInput, setShowVI] = useState(false)
  const [verseBook, setVerseBook]   = useState("")
  const [verseChapter, setVerseChapter] = useState("")
  const [verseVerse, setVerseVerse]     = useState("")
  const [replyTo, setReplyTo]   = useState<Message | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const bottomRef = useRef<HTMLDivElement>(null)

  const fetchMessages = async (p: number, append = false) => {
    const res = await fetch(`/api/groepen/${groupId}/messages?page=${p}&limit=20`)
    if (!res.ok) return
    const d = await res.json()
    const reversed = (d.messages || []).slice().reverse() as Message[]
    setMessages(prev => append ? [...reversed, ...prev] : reversed)
    setHasMore(d.pagination ? p < d.pagination.totalPages : false)
  }

  useEffect(() => {
    setLoading(true)
    fetchMessages(1).finally(() => setLoading(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groupId])

  const handleLoadMore = async () => {
    setLoadingMore(true)
    const nextPage = page + 1
    setPage(nextPage)
    await fetchMessages(nextPage, true)
    setLoadingMore(false)
  }

  const handleSubmit = async () => {
    if (!composerText.trim() || submitting) return
    setSubmitting(true)
    try {
      const verseRef = (showVerseInput && verseBook.trim() && verseChapter.trim())
        ? { book: verseBook.trim(), chapter: parseInt(verseChapter), verse: verseVerse ? parseInt(verseVerse) : undefined }
        : null

      const res = await fetch(`/api/groepen/${groupId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: composerType,
          content: composerText.trim(),
          verseRef,
          parentId: replyTo?._id ?? null,
        }),
      })
      if (!res.ok) return
      const d = await res.json()

      if (replyTo) {
        // Increment reply count on parent
        setMessages(prev => prev.map(m =>
          m._id === replyTo._id ? { ...m, replyCount: m.replyCount + 1 } : m
        ))
      } else {
        setMessages(prev => [...prev, d.message])
        setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 100)
      }

      setText("")
      setType("bericht")
      setShowVI(false)
      setVerseBook("")
      setVerseChapter("")
      setVerseVerse("")
      setReplyTo(null)
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (msgId: string) => {
    await fetch(`/api/groepen/${groupId}/messages/${msgId}`, { method: "DELETE" })
    setMessages(prev => prev.map(m =>
      m._id === msgId ? { ...m, deletedAt: new Date().toISOString(), content: null, userId: null } : m
    ))
  }

  const handleReactionUpdate = (msgId: string, reactions: Reaction[]) => {
    setMessages(prev => prev.map(m => m._id === msgId ? { ...m, reactions } : m))
  }

  const MSG_TYPES: { type: MsgType; label: string }[] = [
    { type: "bericht",        label: tr("app.groepen.id._DiscussieTab.bericht") },
    { type: "gebedsverzoek",  label: tr("app.groepen.id._DiscussieTab.gebedsverzoek") },
    ...(currentUserRole === "leader" ? [{ type: "aankondiging" as MsgType, label: tr("app.groepen.id._DiscussieTab.aankondiging") }] : []),
  ]

  return (
    <div className="flex flex-col gap-4">
      {/* "Load older" */}
      {hasMore && (
        <button onClick={handleLoadMore} disabled={loadingMore}
          className="bs-btn bs-btn-t bs-btn-full">
          {loadingMore ? tr("app.groepen.id._DiscussieTab.laden") : tr("app.groepen.id._DiscussieTab.oudere-berichten-laden")}
        </button>
      )}

      {/* Message feed */}
      {loading ? (
        <div className="space-y-3">
          {[1,2,3].map(i => (
            <div key={i} className="bs-card space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-line skeleton-pulse" />
                <div className="h-3 rounded bg-line skeleton-pulse w-24" />
              </div>
              <div className="h-3 rounded bg-line skeleton-pulse w-4/5" />
              <div className="h-3 rounded bg-line skeleton-pulse w-2/3" />
            </div>
          ))}
        </div>
      ) : messages.length === 0 ? (
        <div className="content-in bs-card flex flex-col items-center text-center py-12 px-4">
          <p className="bs-h3 text-ink mb-1">{tr("app.groepen.id._DiscussieTab.nog-geen-berichten")}</p>
          <p className="text-sm text-ink-muted">{tr("app.groepen.id._DiscussieTab.start-de-discussie-deel-je-gedachten")}</p>
        </div>
      ) : (
        <div className="stagger-in space-y-3">
          {messages.map(msg => (
            <MessageCard
              key={msg._id}
              msg={msg}
              groupId={groupId}
              currentUserId={currentUserId}
              currentUserRole={currentUserRole}
              onReactionUpdate={handleReactionUpdate}
              onDelete={handleDelete}
              onReply={setReplyTo}
            />
          ))}
        </div>
      )}

      <div ref={bottomRef} />

      {/* Composer */}
      <div className="bs-card max-md:p-3 space-y-3 sticky bottom-4">
        {/* Reply-to banner */}
        {replyTo && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-teal-faint text-xs">
            <Reply size={11} aria-hidden className="text-teal-dark dark:text-teal-400" />
            <span className="text-ink-muted">{rich(tr("app.groepen.id._DiscussieTab.antwoord-op"), { span: <span className="font-semibold text-ink">{replyTo.userId?.name}</span> })}
            </span>
            <button onClick={() => setReplyTo(null)} aria-label={tr("app.groepen.id._DiscussieTab.antwoord-annuleren")} className="ml-auto max-md:-my-1 max-md:flex max-md:h-8 max-md:w-8 max-md:items-center max-md:justify-center text-ink-faint hover:text-ink-body">
              <X size={12} />
            </button>
          </div>
        )}

        <textarea
          value={composerText}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) handleSubmit() }}
          placeholder={replyTo ? tr("app.groepen.id._DiscussieTab.antwoord-op-2", { name: replyTo.userId?.name }) : tr("app.groepen.id._DiscussieTab.schrijf-een-bericht")}
          rows={3}
          className="w-full text-sm max-md:text-base bg-transparent border-0 resize-none focus:outline-none text-ink placeholder:text-ink-faint"
          maxLength={2000}
        />

        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 flex-wrap">
            {/* Type pills */}
            {!replyTo && MSG_TYPES.map(({ type, label }) => (
              <button key={type} onClick={() => setType(type)}
                aria-pressed={composerType === type}
                className={`bs-chip ${composerType === type ? "bs-on" : ""}`}>
                {label}
              </button>
            ))}

            {/* Verse ref toggle */}
            <button onClick={() => setShowVI(v => !v)}
              className="bs-chip">
              <BookOpen size={10} />
              {showVerseInput ? tr("app.groepen.id._DiscussieTab.verwijzing-verbergen") : tr("app.groepen.id._DiscussieTab.bijbelverwijzing")}
            </button>
          </div>

          <button
            onClick={handleSubmit}
            disabled={!composerText.trim() || submitting}
            className="bs-btn bs-btn-p bs-btn-sm max-md:ml-auto">
            <Send size={13} />
            {submitting ? "..." : tr("app.groepen.id._DiscussieTab.versturen")}
          </button>
        </div>

        {/* Verse reference inputs */}
        {showVerseInput && (
          <div className="flex items-end gap-2 pt-1 border-t border-line">
            <div className="flex-1 min-w-0">
              <label className="text-[10px] text-ink-faint block mb-1">{tr("app.groepen.id._DiscussieTab.boek")}</label>
              <input value={verseBook} onChange={e => setVerseBook(e.target.value)}
                placeholder={tr("app.groepen.id._DiscussieTab.bijv-johannes")}
                className="bs-field !px-3 text-[14.5px] text-ink outline-none max-md:!text-[16px]" />
            </div>
            <div className="w-16 max-md:w-[4.5rem]">
              <label className="text-[10px] text-ink-faint block mb-1">{tr("app.groepen.id._DiscussieTab.hfdst")}</label>
              <input type="number" value={verseChapter} onChange={e => setVerseChapter(e.target.value)}
                placeholder="3"
                className="bs-field !px-3 text-[14.5px] text-ink outline-none max-md:!text-[16px]" />
            </div>
            <div className="w-16 max-md:w-[4.5rem]">
              <label className="text-[10px] text-ink-faint block mb-1">{tr("app.groepen.id._DiscussieTab.vers")}</label>
              <input type="number" value={verseVerse} onChange={e => setVerseVerse(e.target.value)}
                placeholder="16"
                className="bs-field !px-3 text-[14.5px] text-ink outline-none max-md:!text-[16px]" />
            </div>
          </div>
        )}

        <p className="text-[10px] text-ink-faint text-right">{composerText.length}/2000<span className="max-md:hidden">{tr("app.groepen.id._DiscussieTab.ctrl-enter-om-te-versturen")}</span></p>
      </div>
    </div>
  )
}

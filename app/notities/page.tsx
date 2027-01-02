"use client"

import { bookLabel, refLabel } from "../../lib/i18n/books";
import { INTL_LOCALE } from "../../lib/i18n/locale";
import { tr, rich } from "../../lib/i18n";
import React, { useState, useEffect, useCallback, useMemo } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  Search, Plus, Pencil, Trash2, MoreHorizontal, Lock, Share2, Download,
} from "lucide-react"
import {
  SHARE_TO_KRING_LABEL, ShareToKringStatus, notePostBody, useShareToKring,
} from "../../components/friends/ShareToKring"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu"
import { EditNoteModal } from "../../components/study/EditNoteModal"
import { ConfirmDialog } from "../../components/ui/ConfirmDialog"
import AppShell from "../../components/shell/AppShell"
import { Chip, Skeleton } from "../../components/kit/primitives"
import Tabs from "../../components/kit/Tabs"
import { Btn } from "../../components/kit/Btn"
import { PathArt } from "../../components/learn/art/PathArt"
import NoteText from "./NoteText"
import SavedStudies from "./SavedStudies"
import { INTENT_EVENT } from "../../lib/commands/deepLink"
import { DEFAULT_BIBLE } from '../../lib/i18n/content';

interface Note {
  _id: string
  verseReference: string
  book: string
  chapter: number
  verse?: number
  verseText: string
  translation: string
  noteText: string
  highlightColor: string
  tags: string[]
  isPrivate: boolean
  type: "note" | "highlight" | "both"
  language: string
  createdAt: string
  updatedAt: string
}

const TYPE_LABELS: Record<string, string> = {
  note: tr("app.notities.page.notitie"), highlight: tr("app.notities.page.markering"), both: tr("app.notities.page.notitie-markering"),
}

/** The reader's stored highlight colour, as the design's dot. Data, not styling. */
const HIGHLIGHT_DOT: Record<string, string> = {
  yellow: "bs-geel", blue: "bs-blauw", green: "bs-groen",
  pink: "bs-roze", purple: "bs-paars", orange: "bs-oranje",
}

const GRID = "grid items-start gap-[22px] max-md:grid-cols-1 md:grid-cols-[minmax(0,1fr)_320px]"

/** The note tabs map onto the `type` filter /api/notes already takes;
 *  "saved" is not a note filter but the studies saved on /studies/[id]. */
const SAVED_TAB = "saved"
const TABS: { value: string; label: string }[] = [
  { value: "all", label: tr("app.notities.page.alles") },
  { value: "note", label: tr("app.notities.page.notities") },
  { value: "highlight", label: tr("app.notities.page.markeringen") },
  { value: SAVED_TAB, label: tr("app.notities.page.bewaard") },
]

/**
 * Notities (design_handoff_web/PAGES.md §4).
 *
 * One card holds the whole list and each note is a row inside it; the rail
 * beside it creates, searches, filters, sorts and exports. The page scrolls as
 * a whole.
 *
 * The data layer is untouched: the same /api/notes query with the same
 * server-side book/tag/type filters, the same twenty per page, the same edit
 * modal and the same delete (same DELETE, same local removal, confirmed in an
 * in-app ConfirmDialog rather than window.confirm). What changed is what those values render as, plus two things worth
 * naming:
 *
 * - "Bladwijzers" is the design's third tab and the web has no verse-bookmark
 *   source (only the mobile API has one). The fourth tab, "Bewaard", lists the
 *   studies saved with Bewaren on /studies/[id] (SavedStudies.tsx) and is
 *   reachable directly as /notities?tab=bewaard.
 * - "Exporteren" writes a text file in the browser from the notes already on
 *   screen. There is no export endpoint and this adds none; the card says so in
 *   as many words.
 */
export default function NotesPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  const [notes, setNotes]               = useState<Note[]>([])
  const [loading, setLoading]           = useState(true)
  const [error, setError]               = useState<string | null>(null)
  const [searchTerm, setSearchTerm]     = useState("")
  const [selectedType, setSelectedType] = useState("all")
  const [selectedBook, setSelectedBook] = useState("all")
  const [selectedTag, setSelectedTag]   = useState("all")
  const [sortOrder, setSortOrder]       = useState<"new" | "old">("new")
  const [currentPage, setCurrentPage]   = useState(1)
  const [totalPages, setTotalPages]     = useState(1)
  const [editingNote, setEditingNote]   = useState<Note | null>(null)
  const [showEditModal, setShowEditModal] = useState(false)
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting]         = useState(false)
  // Sharing a note with the vriendenkring. One hook for the page, plus which
  // note it was about, so the answer appears under that note instead of as a
  // line at the top that could be about any of them.
  const kringShare = useShareToKring()
  const [sharedNoteId, setSharedNoteId] = useState<string | null>(null)

  function shareWithKring(note: Note) {
    setSharedNoteId(note._id)
    void kringShare.share(notePostBody(note))
  }

  const uniqueBooks = Array.from(new Set(notes.map(n => n.book))).sort()
  const uniqueTags  = Array.from(new Set(notes.flatMap(n => n.tags))).sort()

  const showSaved = selectedType === SAVED_TAB

  // Deep link from the study page: /notities?tab=bewaard. Read after mount
  // rather than through useSearchParams, which would need a Suspense boundary.
  // Also on INTENT_EVENT: the command palette pushing ?tab=bewaard while the
  // reader is already on /notities does not remount the page.
  useEffect(() => {
    function applyTab() {
      if (new URLSearchParams(window.location.search).get("tab") === "bewaard") {
        setSelectedType(SAVED_TAB)
      }
    }
    applyTab()
    window.addEventListener(INTENT_EVENT, applyTab)
    return () => window.removeEventListener(INTENT_EVENT, applyTab)
  }, [])

  useEffect(() => {
    if (status === "loading") return
    if (!session) router.push("/inloggen")
  }, [session, status, router])

  const fetchNotes = useCallback(async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (selectedBook !== "all") params.append("book", selectedBook)
      if (selectedTag  !== "all") params.append("tag",  selectedTag)
      if (selectedType !== "all") params.append("type", selectedType)
      params.append("page",  currentPage.toString())
      params.append("limit", "20")
      const res  = await fetch(`/api/notes?${params}`)
      const data = await res.json().catch(() => null)
      if (!res.ok || !data || !Array.isArray(data.notes)) {
        throw new Error(typeof data?.error === "string" ? data.error : tr("app.notities.page.notities-konden-niet-worden-geladen"))
      }
      setNotes(data.notes)
      setTotalPages(typeof data.pagination?.totalPages === "number" ? data.pagination.totalPages : 1)
      setError(null)
    } catch {
      setError(tr("app.notities.page.notities-konden-niet-worden-geladen"))
    } finally {
      setLoading(false)
    }
  }, [selectedBook, selectedTag, selectedType, currentPage])

  useEffect(() => {
    if (session && selectedType !== SAVED_TAB) fetchNotes()
  }, [session, selectedType, fetchNotes])

  const filtered = useMemo(() => {
    const needle = searchTerm.toLowerCase()
    const rows = notes.filter(n =>
      n.verseReference.toLowerCase().includes(needle) ||
      n.verseText.toLowerCase().includes(needle) ||
      n.noteText.toLowerCase().includes(needle) ||
      n.tags.some(t => t.toLowerCase().includes(needle))
    )
    // Ordering only - the server already returns newest first, so this is the
    // same page of records read from the other end.
    return sortOrder === "new"
      ? rows
      : [...rows].sort((a, b) => +new Date(a.createdAt) - +new Date(b.createdAt))
  }, [notes, searchTerm, sortOrder])

  /** Counts for the rail and the header. They describe the loaded page, which
   *  is what the endpoint returns - never a total the client cannot know. */
  const counts = useMemo(() => {
    const byBook: Record<string, number> = {}
    let noteCount = 0
    let highlightCount = 0
    for (const note of notes) {
      byBook[note.book] = (byBook[note.book] ?? 0) + 1
      if (note.type === "note" || note.type === "both") noteCount += 1
      if (note.type === "highlight" || note.type === "both") highlightCount += 1
    }
    return { byBook, noteCount, highlightCount }
  }, [notes])

  const confirmDelete = async () => {
    const id = pendingDeleteId
    if (!id) return
    setDeleting(true)
    try {
      const res = await fetch(`/api/notes/${id}`, { method: "DELETE" })
      if (!res.ok) throw new Error("delete failed")
      setNotes(prev => prev.filter(n => n._id !== id))
      setError(null)
    } catch {
      setError(tr("app.notities.page.verwijderen-mislukt"))
    } finally {
      setDeleting(false)
      setPendingDeleteId(null)
    }
  }

  const editNote = (note: Note) => { setEditingNote(note); setShowEditModal(true) }
  const handleSaved = (updated: Note) => {
    setNotes(notes.map(n => n._id === updated._id ? updated : n))
    setShowEditModal(false); setEditingNote(null)
  }

  /** The export the design asks for: the rows on screen, as plain text, written
   *  in the browser. No endpoint is called and nothing leaves the page. */
  const exportNotes = () => {
    const body = filtered
      .map(note =>
        [
          refLabel(note.verseReference),
          new Date(note.createdAt).toLocaleDateString(INTL_LOCALE, { day: "numeric", month: "long", year: "numeric" }),
          note.verseText ? `"${note.verseText}" (${note.translation})` : "",
          note.noteText,
        ].filter(Boolean).join("\n"),
      )
      .join("\n\n---\n\n")
    const blob = new Blob([body], { type: "text/plain;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "bijbelstudie-notities.txt"
    link.click()
    URL.revokeObjectURL(url)
  }

  if (status === "loading" || !session) {
    return (
      <AppShell title={tr("app.notities.page.notities")}>
        <div role="status" aria-label={tr("app.notities.page.notities-laden")} className={GRID}>
          <Skeleton className="min-h-[640px] rounded-card max-md:min-h-[320px]" />
          <div className="flex flex-col gap-3.5 max-md:order-first">
            <Skeleton className="h-11 rounded-[12px]" />
            <Skeleton className="h-[280px] rounded-card" />
            <Skeleton className="h-[140px] rounded-card" />
          </div>
        </div>
      </AppShell>
    )
  }

  const rowLabel = `${counts.noteCount === 1 ? tr("app.notities.page.notitie-2", { count: counts.noteCount }) : tr("app.notities.page.notities-2", { count: counts.noteCount })} · ${counts.highlightCount === 1 ? tr("app.notities.page.markering-2", { count: counts.highlightCount }) : tr("app.notities.page.markeringen-2", { count: counts.highlightCount })}`
  const narrowed = Boolean(searchTerm) || selectedBook !== "all" || selectedTag !== "all" || selectedType !== "all"

  const pickTab = (value: string) => {
    setSelectedType(value)
    setCurrentPage(1)
    const url = new URL(window.location.href)
    if (value === SAVED_TAB) url.searchParams.set("tab", "bewaard")
    else url.searchParams.delete("tab")
    window.history.replaceState(null, "", url)
  }
  const showAll = () => {
    setSearchTerm("")
    setSelectedBook("all")
    setSelectedTag("all")
    pickTab("all")
  }

  return (
    <AppShell title={tr("app.notities.page.notities")}>
      <div className={GRID}>
        {/* ── The list ─────────────────────────────────────────────── */}
        <section aria-label={tr("app.notities.page.je-notities")} className="bs-card min-h-[640px] min-w-0 p-0 max-md:min-h-0">
          <div className="flex items-center border-b border-line pl-2 pr-5 max-md:flex-wrap max-md:pr-2">
            <Tabs items={TABS} value={selectedType} onChange={pickTab} className="flex-1 border-b-0 max-md:gap-0" />
            {!loading && !showSaved && <span className="bs-small bs-num max-md:basis-full max-md:px-3 max-md:pb-2">{rowLabel}</span>}
          </div>

          {showSaved ? (
            <SavedStudies />
          ) : (
          <>
          {error && (
            <div role="alert" className="border-b border-line px-5 py-4 text-[13.5px] text-danger">
              {error}
            </div>
          )}

          {loading ? (
            <div role="status" aria-label={tr("app.notities.page.notities-laden")} className="bs-rows">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="space-y-3 px-5 py-[18px]">
                  <Skeleton className="h-3 w-32" />
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-2 px-5 py-16 text-center">
              <PathArt name="letter" size={110} />
              <h2 className="bs-h3">{tr("app.notities.page.geen-notities-gevonden")}</h2>
              <p className="bs-meta">
                {narrowed
                  ? tr("app.notities.page.geen-notitie-past-bij-deze-zoekopdracht")
                  : tr("app.notities.page.begin-met-bestuderen-om-hier-je")}
              </p>
              {narrowed ? (
                <Btn kind="s" onClick={showAll} className="mt-2">{tr("app.notities.page.alles-tonen")}</Btn>
              ) : (
                <Btn kind="s" href="/studie" className="mt-2 no-underline">{tr("app.notities.page.begin-met-bestuderen")}</Btn>
              )}
            </div>
          ) : (
            <>
              <div className="bs-rows">
              {filtered.map(note => {
                const dot = note.type === "note" ? null : HIGHLIGHT_DOT[note.highlightColor] || null
                return (
                  <article key={note._id} className="bs-a-rise px-5 pb-[18px] pt-3.5">
                    {/* Meta: where it is, when it was written, and the menu. */}
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/lezen?book=${encodeURIComponent(note.book)}&chapter=${note.chapter}&version=${encodeURIComponent(note.translation || DEFAULT_BIBLE)}`}
                        className="bs-link min-w-0 truncate"
                      >
                        {refLabel(note.verseReference)}
                      </Link>
                      <time dateTime={note.createdAt} className="bs-small shrink-0">
                        {new Date(note.createdAt).toLocaleDateString(INTL_LOCALE, { day: "numeric", month: "long" })}
                      </time>
                      {dot && (
                        <span role="img" aria-label={tr("app.notities.page.gemarkeerd")} title={TYPE_LABELS[note.type]} className={`bs-hl-stip shrink-0 ${dot}`} />
                      )}
                      {note.isPrivate && (
                        <>
                          <Lock size={13} className="shrink-0 text-ink-faint" aria-hidden />
                          <span className="sr-only">{tr("app.notities.page.alleen-voor-jou-zichtbaar")}</span>
                        </>
                      )}
                      <span className="flex-1" />
                      {/* Not modal: both items open a Radix Dialog
                          (EditNoteModal, ConfirmDialog). A modal menu and the
                          Dialog each set `pointer-events: none` on <body> from
                          separate copies of Radix's DismissableLayer, and the
                          page stays unclickable. Full account in
                          components/dashboard/DailyVerseCard.tsx. */}
                      <DropdownMenu modal={false}>
                        <DropdownMenuTrigger asChild>
                          <button
                            type="button"
                            aria-label={tr("app.notities.page.opties-voor", { verseReference: refLabel(note.verseReference) })}
                            className="bs-icon-btn h-8 w-8 shrink-0 max-md:-my-1 max-md:h-10 max-md:w-10"
                          >
                            <MoreHorizontal size={18} aria-hidden />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-[230px] rounded-[14px] p-1.5 shadow-pop">
                          <DropdownMenuItem onClick={() => editNote(note)} className="bs-nav-row cursor-pointer">
                            <Pencil size={17} aria-hidden />{tr("app.notities.page.bewerken")}</DropdownMenuItem>
                          {/* A COPY of these words goes to the kring
                              (VRIENDENKRING_PLAN.md §8), never a default. */}
                          <DropdownMenuItem
                            disabled={kringShare.busy || !(note.noteText || note.verseText)}
                            onClick={() => shareWithKring(note)}
                            className="bs-nav-row cursor-pointer"
                          >
                            <Share2 size={17} aria-hidden /> {SHARE_TO_KRING_LABEL}
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => setPendingDeleteId(note._id)} className="bs-nav-row cursor-pointer text-danger focus:text-danger">
                            <Trash2 size={17} aria-hidden />{tr("app.notities.page.verwijderen")}</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <NoteText
                      noteText={note.noteText}
                      verseText={note.verseText}
                      fromStudy={note.tags.includes("studie")}
                      isHighlight={note.type === "highlight"}
                    />

                    {sharedNoteId === note._id && (
                      <ShareToKringStatus state={kringShare.state} message={kringShare.message} />
                    )}

                    {note.tags.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {note.tags.map((tag, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => { setSelectedTag(tag); setCurrentPage(1) }}
                            className="bs-tag max-w-full truncate"
                          >
                            #{tag}
                          </button>
                        ))}
                      </div>
                    )}
                  </article>
                )
              })}
              </div>

              {totalPages > 1 && (
                <nav aria-label={tr("app.notities.page.paginering")} className="flex items-center justify-center gap-4 border-t border-line py-5 max-md:gap-2 max-md:px-4">
                  <Btn kind="s" size="sm" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>{tr("app.notities.page.vorige")}</Btn>
                  <span className="bs-small bs-num">{rich(tr("app.notities.page.pagina-van"), { currentPage: currentPage, totalPages: totalPages })}
                  </span>
                  <Btn kind="s" size="sm" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>{tr("app.notities.page.volgende")}</Btn>
                </nav>
              )}
            </>
          )}
          </>
          )}
        </section>

        {/* ── The rail ─────────────────────────────────────────────── */}
        <aside className="flex min-w-0 flex-col gap-3.5 max-md:order-first">
          <Btn full onClick={() => router.push("/studie")}>
            <Plus size={18} strokeWidth={2.6} aria-hidden />{tr("app.notities.page.nieuwe-notitie")}</Btn>

          {showSaved ? (
          <div className="bs-card">
            <h2 className="bs-h3">{tr("app.notities.page.bewaarde-studies")}</h2>
            <p className="bs-meta mb-3 mt-1">{tr("app.notities.page.studies-die-je-op-een-studiepagina")}</p>
            <Btn kind="s" full href="/studies" className="no-underline">{tr("app.notities.page.alle-studies")}</Btn>
          </div>
          ) : (
          <>
          <div className="bs-card flex flex-col gap-3.5">
            <label className="bs-field">
              <Search size={17} className="flex-none text-ink-muted" aria-hidden />
              <input
                type="search"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder={tr("app.notities.page.zoek-in-je-notities")}
                aria-label={tr("app.notities.page.zoek-in-je-notities")}
                className="text-ink max-md:text-base"
              />
            </label>

            <div>
              <h2 className="bs-h3 mb-1.5">{tr("app.notities.page.filteren")}</h2>
              <FilterRow
                label={tr("app.notities.page.alle-notities")}
                count={notes.length}
                active={selectedBook === "all"}
                onClick={() => { setSelectedBook("all"); setCurrentPage(1) }}
              />
              {uniqueBooks.map(book => (
                <FilterRow
                  key={book}
                  label={bookLabel(book)}
                  count={counts.byBook[book] ?? 0}
                  active={selectedBook === book}
                  onClick={() => { setSelectedBook(book); setCurrentPage(1) }}
                />
              ))}
            </div>

            {uniqueTags.length > 0 && (
              <>
                <div className="bs-divider" />
                <div>
                  <h2 className="bs-h3 mb-2">{tr("app.notities.page.tags")}</h2>
                  <div className="flex flex-wrap gap-[7px]">
                    <Chip label={tr("app.notities.page.alle-tags")} active={selectedTag === "all"} onClick={() => { setSelectedTag("all"); setCurrentPage(1) }} />
                    {uniqueTags.map(tag => (
                      <Chip key={tag} label={`#${tag}`} active={selectedTag === tag} onClick={() => { setSelectedTag(tag); setCurrentPage(1) }} />
                    ))}
                  </div>
                </div>
              </>
            )}

            <div className="bs-divider" />
            <div>
              <h2 className="bs-h3 mb-2">{tr("app.notities.page.sorteren")}</h2>
              <Tabs
                variant="segmented"
                items={[{ value: "new", label: tr("app.notities.page.nieuwste-eerst") }, { value: "old", label: tr("app.notities.page.oudste-eerst") }]}
                value={sortOrder}
                onChange={v => setSortOrder(v as "new" | "old")}
                className="flex [&>*]:flex-1 [&>*]:px-1.5"
              />
            </div>
          </div>

          <div className="bs-card">
            <h2 className="bs-h3">{tr("app.notities.page.exporteren")}</h2>
            <p className="bs-meta mb-3 mt-1">{tr("app.notities.page.download-de-notities-die-je-nu")}</p>
            <Btn kind="s" full onClick={exportNotes} disabled={filtered.length === 0}>
              <Download size={17} aria-hidden />{tr("app.notities.page.downloaden")}</Btn>
          </div>
          </>
          )}
        </aside>
      </div>

      <EditNoteModal
        isOpen={showEditModal}
        onClose={() => { setShowEditModal(false); setEditingNote(null) }}
        note={editingNote}
        onSave={handleSaved}
      />

      <ConfirmDialog
        open={pendingDeleteId !== null}
        onCancel={() => setPendingDeleteId(null)}
        onConfirm={confirmDelete}
        title={tr("app.notities.page.notitie-verwijderen")}
        description={tr("app.notities.page.deze-notitie-wordt-definitief-verwijderd-dit")}
        confirmLabel={tr("app.notities.page.verwijderen-2")}
        pendingLabel={tr("app.notities.page.verwijderen-bezig")}
        cancelLabel={tr("app.notities.page.annuleren")}
        pending={deleting}
        destructive
      />
    </AppShell>
  )
}

/** One row in the rail's filter list. */
function FilterRow({
  label,
  count,
  active,
  onClick,
}: {
  label: string
  count: number
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`bs-nav-row h-9 w-full text-left${active ? " bs-on" : ""}`}
    >
      <span className="min-w-0 flex-1 truncate">{label}</span>
      <span className="bs-small bs-num">{count}</span>
    </button>
  )
}

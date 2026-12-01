"use client"

import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import { ChevronLeft, RefreshCw } from "lucide-react"
import AppShell from "../../../components/shell/AppShell"
import FeedbackTriagePanel, { type TriageItem } from "../../../components/admin/FeedbackTriagePanel"
import { Card, Skeleton } from "../../../components/kit/primitives"
import { ADMIN_BUTTON, ADMIN_FIELD, BACK_LINK } from "../../../components/admin/adminSurface"


interface FeedbackRow {
  _id: string
  userId: string | null
  name: string
  email: string
  contactName: string
  contactEmail: string
  category: string
  rating: number | null
  message: string
  page: string
  status: string
  touchpoint: string
  answers: { key: string; value: string }[]
  aiReport?: { reason: string; comment: string; question: string; answer: string; surface: string; model: string | null } | null
  context: Record<string, unknown> | null
  createdAt: string
  subject?: string
  segment?: string | null
  adminNote: string
  themes: string[]
  sentiment: string | null
  replies: TriageItem["replies"]
  lastReplyAt: string | null
  /** The reader ticked "je mag dit tonen". Nothing is quotable without it. */
  mayPublish?: boolean
  /** What they chose to be credited as. Empty means: show no name. */
  displayName?: string
  /** Set by hand below. Null means it is not on the site. */
  publishedAt?: string | null
}

interface FeedbackResponse {
  feedback: FeedbackRow[]
  total: number
  nextCursor?: string | null
  counts: {
    status: Record<string, number>
    category: Record<string, number>
    touchpoint: Record<string, number>
    platform?: Record<string, number>
    unanswered?: number
  }
}

const STATUS_LABELS: Record<string, string> = {
  new: "Nieuw",
  reviewed: "Bekeken",
  planned: "Gepland",
  shipped: "Opgelost",
  resolved: "Afgehandeld",
  archived: "Gearchiveerd",
}

/** The bulk bar's buttons, most used first. "Nieuw" last, as the undo. */
const BULK_STATUSES = ["reviewed", "resolved", "planned", "shipped", "archived", "new"] as const

const CATEGORY_LABELS: Record<string, string> = {
  bug: "Er gaat iets mis",
  feature: "Ik mis iets",
  other: "Iets anders",
  praise: "Compliment",
}

const TOUCHPOINT_LABELS: Record<string, string> = {
  unprompted: "Feedbackpagina",
  study_lesson_complete: "Na een les",
  quiz_question_review: "Quizvraag",
  quiz_complete: "Na een quiz",
  study_abandoned: "Studie verlaten",
  onboarding_abandoned: "Onboarding afgebroken",
  subscription_cancel: "Opzegging",
  dormant_return: "Terugkeer",
  pmf_survey: "PMF-onderzoek",
  ai_report: "AI-antwoord gemeld",
  study_complete: "Studie afgerond",
  paywall_dismiss: "Upgrade weggeklikt",
  ai_answer: "Duim AI-antwoord",
  lesson_quality: "Duim les",
}

const PLATFORM_LABELS: Record<string, string> = {
  web: "Web",
  ios: "iOS",
  android: "Android",
  onbekend: "Onbekend",
}

/**
 * "web · 1.4.2 · actief · lezen · Pro": everything known about where an item
 * came from, on one line, skipping what is unknown.
 */
function contextLine(row: FeedbackRow): string {
  const ctx = (row.context ?? {}) as Record<string, unknown>
  const parts = [
    typeof ctx.platform === "string" ? PLATFORM_LABELS[ctx.platform] ?? ctx.platform : null,
    typeof ctx.appVersion === "string" ? ctx.appVersion : null,
    row.segment ?? null,
    typeof ctx.routeKey === "string" && ctx.routeKey !== "other" ? ctx.routeKey : null,
    ctx.isPro === true ? "Pro" : ctx.isPro === false ? "Gratis" : null,
  ]
  return parts.filter(Boolean).join(" · ")
}

function formatDate(iso: string): string {
  if (!iso) return "-"
  return new Date(iso).toLocaleString("nl-NL", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
}

/**
 * Feedback, in the AppShell.
 *
 * Restyle only: the list request and its three filters, the once-loaded
 * per-lesson rollup and the status PATCH are exactly as they were. The filters
 * sit in one bar above the content; the per-lesson table scrolls sideways
 * inside its card below `md`, never the page.
 */
export default function AdminFeedbackPage() {
  const [rows, setRows] = useState<FeedbackRow[]>([])
  const [counts, setCounts] = useState<FeedbackResponse["counts"] | null>(null)
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [statusFilter, setStatusFilter] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("")
  const [touchpointFilter, setTouchpointFilter] = useState("")
  const [platformFilter, setPlatformFilter] = useState("")
  const [ratingFilter, setRatingFilter] = useState("")
  const [unansweredOnly, setUnansweredOnly] = useState(false)
  const [searchInput, setSearchInput] = useState("")
  const [search, setSearch] = useState("")
  const [nextCursor, setNextCursor] = useState<string | null>(null)
  const [loadingMore, setLoadingMore] = useState(false)
  /** `?id=` deep link: that one item, highlighted and opened. */
  const [focusId, setFocusId] = useState<string | null>(null)
  const [openId, setOpenId] = useState<string | null>(null)
  /** URL params are read once on mount before the first load. */
  const [ready, setReady] = useState(false)
  const [pendingId, setPendingId] = useState<string | null>(null)
  const [publishPendingId, setPublishPendingId] = useState<string | null>(null)
  /** Bulk triage: the ticked rows, and which status is being written to them. */
  const [selected, setSelected] = useState<Set<string>>(() => new Set())
  const [bulkPending, setBulkPending] = useState<string | null>(null)
  const [bulkError, setBulkError] = useState<string | null>(null)
  /**
   * View 2: the same answers grouped per lesson. The list says what people
   * wrote; this says where. Loaded once, not per filter - it is a rollup of
   * everything, and re-running an aggregation on every dropdown change would
   * spend CPU to show the same numbers.
   */

  // Read from window rather than useSearchParams, which would need a Suspense
  // boundary around the whole page.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const status = params.get("status")
    if (status && STATUS_LABELS[status]) setStatusFilter(status)
    const id = params.get("id")
    if (id && /^[a-f0-9]{24}$/i.test(id)) {
      setFocusId(id)
      setOpenId(id)
    }
    setReady(true)
  }, [])

  // Search waits for a pause in typing.
  useEffect(() => {
    const t = setTimeout(() => setSearch(searchInput.trim()), 350)
    return () => clearTimeout(t)
  }, [searchInput])

  const buildParams = useCallback(
    (cursor?: string | null) => {
      const params = new URLSearchParams()
      if (focusId) {
        params.set("id", focusId)
        return params
      }
      if (statusFilter) params.set("status", statusFilter)
      if (categoryFilter) params.set("category", categoryFilter)
      if (touchpointFilter) params.set("touchpoint", touchpointFilter)
      if (platformFilter) params.set("platform", platformFilter)
      if (ratingFilter) params.set("rating", ratingFilter)
      if (unansweredOnly) params.set("unanswered", "1")
      if (search) params.set("q", search)
      if (cursor) params.set("cursor", cursor)
      return params
    },
    [focusId, statusFilter, categoryFilter, touchpointFilter, platformFilter, ratingFilter, unansweredOnly, search],
  )

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const params = buildParams()
      const res = await fetch(`/api/admin/feedback?${params.toString()}`, { cache: "no-store", credentials: "include" })
      const data = await res.json().catch(() => null)
      if (!res.ok) {
        setError(typeof data?.error === "string" ? data.error : `Kon feedback niet laden (${res.status})`)
        return
      }
      setRows(data.feedback ?? [])
      // A new list (other filters, refresh) starts without a selection, so a
      // bulk action never hits rows that are no longer on screen.
      setSelected(new Set())
      setBulkError(null)
      setTotal(data.total ?? 0)
      setCounts(data.counts ?? null)
      setNextCursor(data.nextCursor ?? null)
    } catch {
      setError("Kon feedback niet laden: server niet bereikbaar")
    } finally {
      setLoading(false)
    }
  }, [buildParams])

  const loadMore = useCallback(async () => {
    if (!nextCursor) return
    setLoadingMore(true)
    try {
      const params = buildParams(nextCursor)
      const res = await fetch(`/api/admin/feedback?${params.toString()}`, { cache: "no-store", credentials: "include" })
      const data = await res.json().catch(() => null)
      if (!res.ok) return
      setRows((prev) => [...prev, ...((data.feedback ?? []) as FeedbackRow[])])
      setNextCursor(data.nextCursor ?? null)
    } finally {
      setLoadingMore(false)
    }
  }, [buildParams, nextCursor])

  useEffect(() => {
    if (!ready) return
    void load()
  }, [load, ready])

  const patchRow = useCallback((id: string, patch: Partial<FeedbackRow>) => {
    setRows((prev) => prev.map((r) => (r._id === id ? { ...r, ...patch } : r)))
  }, [])

  const setStatus = useCallback(async (id: string, status: string) => {
    setPendingId(id)
    try {
      const res = await fetch(`/api/admin/feedback/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ status }),
      })
      if (res.ok) {
        setRows((prev) => prev.map((r) => (r._id === id ? { ...r, status } : r)))
      }
    } finally {
      setPendingId(null)
    }
  }, [])

  const toggleSelected = useCallback((id: string) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const allSelected = rows.length > 0 && rows.every((r) => selected.has(r._id))
  const someSelected = selected.size > 0 && !allSelected

  /** Every loaded row under the current filters, or none again. */
  const toggleSelectAll = useCallback(() => {
    setSelected(allSelected ? new Set() : new Set(rows.map((r) => r._id)))
  }, [allSelected, rows])

  /**
   * One status for every ticked row, in one request. Optimistic: the rows and
   * the status counts change at once and go back if the server says no.
   */
  const setBulkStatus = useCallback(
    async (status: string) => {
      const ids = rows.filter((r) => selected.has(r._id)).map((r) => r._id)
      if (ids.length === 0) return
      const previous = new Map(rows.filter((r) => selected.has(r._id)).map((r) => [r._id, r.status]))

      const shiftCounts = (from: Map<string, string>, to: (id: string) => string) =>
        setCounts((prev) => {
          if (!prev) return prev
          const status = { ...prev.status }
          for (const [id, old] of from) {
            const next = to(id)
            if (old === next) continue
            status[old] = Math.max((status[old] ?? 0) - 1, 0)
            status[next] = (status[next] ?? 0) + 1
          }
          return { ...prev, status }
        })

      setBulkPending(status)
      setBulkError(null)
      setRows((prev) => prev.map((r) => (previous.has(r._id) ? { ...r, status } : r)))
      shiftCounts(previous, () => status)
      try {
        const res = await fetch("/api/admin/feedback/bulk", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ ids, status }),
        })
        if (!res.ok) {
          const data = await res.json().catch(() => null)
          throw new Error(typeof data?.error === "string" ? data.error : `Kon status niet bijwerken (${res.status})`)
        }
        setSelected(new Set())
      } catch (err) {
        // Roll back to what each row had before.
        setRows((prev) => prev.map((r) => (previous.has(r._id) ? { ...r, status: previous.get(r._id)! } : r)))
        shiftCounts(
          new Map([...previous.keys()].map((id) => [id, status])),
          (id) => previous.get(id)!,
        )
        setBulkError(
          // fetch itself throws a TypeError when the server is unreachable.
          err instanceof Error && !(err instanceof TypeError)
            ? err.message
            : "Kon status niet bijwerken: server niet bereikbaar",
        )
      } finally {
        setBulkPending(null)
      }
    },
    [rows, selected],
  )

  /**
   * Put a consented note on the site, or take it back down. Nothing here is
   * automatic: `mayPublish` is the reader's permission, this click is the
   * decision. The server refuses to publish a document without the permission,
   * so this is the second lock, not the only one.
   */
  const setPublished = useCallback(async (id: string, published: boolean) => {
    setPublishPendingId(id)
    try {
      const res = await fetch(`/api/admin/feedback/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ published }),
      })
      if (res.ok) {
        const at = published ? new Date().toISOString() : null
        setRows((prev) => prev.map((r) => (r._id === id ? { ...r, publishedAt: at } : r)))
      }
    } finally {
      setPublishPendingId(null)
    }
  }, [])

  return (
    <AppShell title="Feedback" active="/beheer">
      <div className="flex flex-col gap-4">
        {/* -- The way back, what this is, and the refresh ----------------- */}
        <div className="flex flex-none flex-wrap items-center gap-x-4 gap-y-3">
          <div className="min-w-0 flex-1">
            <Link href="/beheer" className={BACK_LINK}>
              <ChevronLeft size={15} aria-hidden /> Beheer
            </Link>
            <p className="mt-1 text-[12.5px] text-ink-muted">
              Alles wat gebruikers hebben teruggestuurd, nieuwste eerst ·{" "}
              <span className="font-semibold text-ink tabular-nums">{total}</span> in totaal
            </p>
          </div>
          <button onClick={() => void load()} disabled={loading} className={ADMIN_BUTTON}>
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} aria-hidden /> Vernieuwen
          </button>
        </div>

        {/* -- Filters ------------------------------------------------------ */}
        <Card className="flex flex-none flex-col gap-2 p-3 sm:flex-row sm:flex-wrap sm:items-center">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter op status"
            className={`w-full cursor-pointer sm:w-auto ${ADMIN_FIELD}`}
          >
            <option value="">Alle statussen</option>
            {Object.entries(STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label} {counts?.status[value] ? `(${counts.status[value]})` : ""}
              </option>
            ))}
          </select>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter op categorie"
            className={`w-full cursor-pointer sm:w-auto ${ADMIN_FIELD}`}
          >
            <option value="">Alle categorieën</option>
            {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label} {counts?.category[value] ? `(${counts.category[value]})` : ""}
              </option>
            ))}
          </select>
          <select
            value={touchpointFilter}
            onChange={(e) => setTouchpointFilter(e.target.value)}
            aria-label="Filter op bron"
            className={`w-full cursor-pointer sm:w-auto ${ADMIN_FIELD}`}
          >
            <option value="">Alle bronnen</option>
            {Object.entries(TOUCHPOINT_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label} {counts?.touchpoint[value] ? `(${counts.touchpoint[value]})` : ""}
              </option>
            ))}
          </select>
          <select
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
            aria-label="Filter op platform"
            className={`w-full cursor-pointer sm:w-auto ${ADMIN_FIELD}`}
          >
            <option value="">Alle platforms</option>
            {Object.entries(PLATFORM_LABELS).map(([value, label]) => {
              const n = counts?.platform?.[value]
              return (
                <option key={value} value={value}>
                  {label} {n ? `(${n})` : ""}
                </option>
              )
            })}
          </select>
          <select
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
            aria-label="Filter op beoordeling"
            className={`w-full cursor-pointer sm:w-auto ${ADMIN_FIELD}`}
          >
            <option value="">Elke beoordeling</option>
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={String(n)}>
                {n} / 5
              </option>
            ))}
          </select>
          <label className="flex cursor-pointer items-center gap-2 text-[12.5px] font-medium text-ink-body">
            <input
              type="checkbox"
              checked={unansweredOnly}
              onChange={(e) => setUnansweredOnly(e.target.checked)}
              className="h-4 w-4 accent-[#0D9488]"
            />
            Onbeantwoord {counts?.unanswered ? `(${counts.unanswered})` : ""}
          </label>
          <input
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            maxLength={80}
            placeholder="Zoek in tekst, naam of e-mail"
            aria-label="Zoeken in feedback"
            className={`w-full sm:w-64 ${ADMIN_FIELD}`}
          />
        </Card>

        {focusId && (
          <Card className="flex flex-none flex-wrap items-center gap-3 p-3">
            <p className="min-w-0 flex-1 text-[12.5px] text-ink-muted">Je bekijkt één melding via een directe link.</p>
            <button
              type="button"
              onClick={() => {
                setFocusId(null)
                window.history.replaceState(null, "", "/beheer/feedback")
              }}
              className={ADMIN_BUTTON}
            >
              Alle feedback tonen
            </button>
          </Card>
        )}

        {error && (
          <div role="alert" className="flex-none rounded-card border border-danger/40 bg-surface p-4">
            <p className="text-[13.5px] leading-relaxed text-danger dark:text-red-400">{error}</p>
          </div>
        )}

        {!loading && rows.length > 0 && (
          <Card className="flex flex-none flex-wrap items-center gap-x-3 gap-y-2 p-3">
            <label className="flex cursor-pointer items-center gap-2 text-[12.5px] font-medium text-ink-body">
              <input
                type="checkbox"
                checked={allSelected}
                ref={(el) => {
                  if (el) el.indeterminate = someSelected
                }}
                onChange={toggleSelectAll}
                disabled={bulkPending !== null}
                className="h-4 w-4 accent-[#0D9488]"
              />
              Alles selecteren <span className="text-ink-faint tabular-nums">({rows.length})</span>
            </label>
            {selected.size > 0 && (
              <>
                <span className="text-[12.5px] font-semibold text-ink tabular-nums">{selected.size} geselecteerd</span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {BULK_STATUSES.map((value) => (
                    <button
                      key={value}
                      type="button"
                      disabled={bulkPending !== null}
                      onClick={() => void setBulkStatus(value)}
                      className={ADMIN_BUTTON}
                    >
                      {bulkPending === value ? "Bezig..." : STATUS_LABELS[value]}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  disabled={bulkPending !== null}
                  onClick={() => setSelected(new Set())}
                  className="ml-auto text-[12.5px] font-semibold text-teal hover:underline disabled:opacity-50 dark:text-teal-400"
                >
                  Selectie wissen
                </button>
              </>
            )}
          </Card>
        )}

        {bulkError && (
          <div role="alert" className="flex-none rounded-card border border-danger/40 bg-surface p-4">
            <p className="text-[13.5px] leading-relaxed text-danger dark:text-red-400">{bulkError}</p>
          </div>
        )}

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-24 w-full" />
            ))}
          </div>
        ) : rows.length === 0 ? (
          <Card className="flex-none px-5 py-10 text-center">
            <p className="text-[13px] text-ink-muted">Geen feedback voor deze filters.</p>
          </Card>
        ) : (
          <div className="flex flex-col gap-3">
            {rows.map((row) => (
              <Card
                key={row._id}
                className={`flex-none p-4 sm:p-[17px] ${focusId === row._id || selected.has(row._id) ? "ring-2 ring-[#0D9488]" : ""}`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <input
                    type="checkbox"
                    checked={selected.has(row._id)}
                    onChange={() => toggleSelected(row._id)}
                    disabled={bulkPending !== null}
                    aria-label="Selecteer deze melding"
                    className="mt-0.5 h-4 w-4 flex-shrink-0 cursor-pointer accent-[#0D9488]"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="mb-[6px] flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.8px] text-teal-dark dark:text-teal-400">
                        {TOUCHPOINT_LABELS[row.touchpoint] ?? row.touchpoint}
                      </span>
                      <span className="rounded-full bg-line-soft px-[7px] py-[2px] text-[11px] font-semibold text-ink-muted">
                        {CATEGORY_LABELS[row.category] ?? row.category}
                      </span>
                      {row.rating != null && (
                        <span className="text-[11.5px] text-ink-faint tabular-nums">{row.rating} / 5</span>
                      )}
                      {row.replies?.length > 0 && (
                        <span className="rounded-full bg-teal-faint px-[7px] py-[2px] text-[11px] font-semibold text-teal dark:text-teal-400">
                          Beantwoord
                        </span>
                      )}
                      {row.mayPublish && (
                        <span
                          className="rounded-full px-[7px] py-[2px] text-[11px] font-semibold text-white"
                          style={{ backgroundColor: "#0D9488" }}
                        >
                          {row.publishedAt ? "Op de site" : "Mag getoond"}
                        </span>
                      )}
                    </div>
                    {row.subject && <p className="mb-1 break-words text-[14px] font-semibold text-ink">{row.subject}</p>}
                    <p className="whitespace-pre-wrap break-words text-[13.5px] leading-[1.6] text-ink">{row.message}</p>
                    {row.aiReport && (
                      <details className="mt-2 rounded-md border border-line bg-sunken px-3 py-2 text-[12.5px] leading-[1.55] text-ink-muted">
                        <summary className="cursor-pointer font-semibold text-ink">Vraag en gemeld antwoord</summary>
                        {row.aiReport.question && (
                          <p className="mt-2 whitespace-pre-wrap break-words">
                            <span className="font-semibold text-ink">Vraag: </span>
                            {row.aiReport.question}
                          </p>
                        )}
                        <p className="mt-2 whitespace-pre-wrap break-words">
                          <span className="font-semibold text-ink">Antwoord: </span>
                          {row.aiReport.answer}
                        </p>
                      </details>
                    )}
                    {row.answers.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {row.answers.map((a, i) => (
                          <span key={i} className="max-w-full break-words rounded-full border border-line bg-sunken px-[7px] py-[2px] text-[11px] text-ink-muted">
                            {a.key}: {a.value}
                          </span>
                        ))}
                      </div>
                    )}
                    <p className="mt-2 break-words text-[11.5px] text-ink-faint">
                      {formatDate(row.createdAt)}
                      {row.name || row.contactName ? ` · ${row.name || row.contactName}` : ""}
                      {row.email || row.contactEmail ? ` (${row.email || row.contactEmail})` : ""}
                      {row.page ? ` · ${row.page}` : ""}
                    </p>
                    {contextLine(row) && (
                      <p className="mt-0.5 break-words text-[11.5px] text-ink-faint">{contextLine(row)}</p>
                    )}
                    {row.mayPublish && (
                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-md border border-line bg-sunken px-2.5 py-2">
                        <span className="text-[11.5px] text-ink-muted">
                          Toestemming om te tonen als{" "}
                          <span className="font-semibold text-ink">
                            {row.displayName ? row.displayName : "zonder naam"}
                          </span>
                          {row.publishedAt ? ` · op de site sinds ${formatDate(row.publishedAt)}` : ""}
                        </span>
                        <button
                          type="button"
                          disabled={publishPendingId === row._id}
                          onClick={() => void setPublished(row._id, !row.publishedAt)}
                          className={`ml-auto ${ADMIN_BUTTON}`}
                        >
                          {row.publishedAt ? "Van de site halen" : "Op de site zetten"}
                        </button>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => setOpenId((prev) => (prev === row._id ? null : row._id))}
                      aria-expanded={openId === row._id}
                      className="mt-2 text-[12.5px] font-semibold text-teal hover:underline dark:text-teal-400"
                    >
                      {openId === row._id ? "Sluiten" : row.replies?.length ? "Antwoorden en notities" : "Beantwoorden en triëren"}
                    </button>
                    {openId === row._id && (
                      <FeedbackTriagePanel
                        item={{
                          _id: row._id,
                          status: row.status,
                          adminNote: row.adminNote ?? "",
                          themes: row.themes ?? [],
                          sentiment: row.sentiment ?? null,
                          replies: row.replies ?? [],
                          email: row.email,
                          contactEmail: row.contactEmail,
                        }}
                        onChange={(patch) => patchRow(row._id, patch)}
                      />
                    )}
                  </div>
                  <select
                    value={row.status}
                    disabled={pendingId === row._id}
                    onChange={(e) => void setStatus(row._id, e.target.value)}
                    aria-label="Status"
                    className={`w-full flex-shrink-0 cursor-pointer sm:w-auto ${ADMIN_FIELD}`}
                  >
                    {Object.entries(STATUS_LABELS).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
              </Card>
            ))}
            {nextCursor && !focusId && (
              <button
                type="button"
                onClick={() => void loadMore()}
                disabled={loadingMore}
                className={`self-center ${ADMIN_BUTTON}`}
              >
                {loadingMore ? "Laden..." : "Meer laden"}
              </button>
            )}
          </div>
        )}
      </div>
    </AppShell>
  )
}

"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { BookOpen, Brush, History, Lock, MoreHorizontal, NotebookPen, PencilLine, Share, type LucideIcon } from "lucide-react"
import { useSession } from "next-auth/react"
import UserPhoto from "../kit/UserPhoto"
import { Skeleton } from "../kit/primitives"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu"
import { BIBLE_CANON, chapterReaderHref } from "../../lib/bibleProgress"
import { toCanonicalDutchBook } from "../../lib/readChaptersCanon"
import { CARD, TEAL_TEXT } from "./ui"

/**
 * The Activiteit section, drawn as the app's `ProfileActivityFeed`: pill
 * filters over one card per entry.
 *
 * The web keeps no activity stream, so this reads the SAME GET /api/notes the
 * /notities page reads, newest first. Nothing here writes. The app's heart and
 * comment marks are left out: nobody can like or comment on a private note.
 *
 * One request for all filters: they narrow the rows that already arrived,
 * because `type` on /api/notes matches exactly and would drop every "both" note
 * from both of the narrowed tabs.
 */

/** Only the fields this feed draws; /api/notes returns the whole note. */
interface ActivityNote {
  _id: string
  verseReference: string
  book: string
  chapter: number
  noteText?: string
  verseText?: string
  type: "note" | "highlight" | "both"
  highlightColor?: string
  tags?: string[]
  createdAt: string
  isPrivate?: boolean
}

export type ActivityFilter = "all" | "highlights" | "notes"

const ROW_LIMIT = 12

const FILTERS: { value: ActivityFilter; label: string; icon: LucideIcon; emptyTitle: string; emptyLine: string }[] = [
  {
    value: "all", label: "Alle activiteit", icon: History, emptyTitle: "Nog geen activiteit",
    emptyLine: "Zodra je een vers markeert of een notitie schrijft, verschijnt het hier.",
  },
  {
    value: "highlights", label: "Markeringen", icon: Brush, emptyTitle: "Nog geen markeringen",
    emptyLine: "Je hebt nog geen vers gemarkeerd.",
  },
  {
    value: "notes", label: "Notities", icon: PencilLine, emptyTitle: "Nog geen notities",
    emptyLine: "Je hebt nog geen notitie geschreven.",
  },
]

/** The app's highlight swatches and their dark fills (`HighlightColorX`). */
const HIGHLIGHTS: Record<string, [swatch: string, dark: string]> = {
  yellow: ["#F2E3A8", "#4A3F17"],
  blue: ["#BFD2EE", "#1E3A5F"],
  green: ["#BCD8C3", "#1F4A33"],
  pink: ["#F0C7D2", "#5C2A3A"],
  purple: ["#D5C9E8", "#3C2A5C"],
  orange: ["#F3CDB0", "#5C3517"],
}

/**
 * "6 dagen geleden", as the app writes it (`formatActivityTimestamp`). Counted
 * in calendar days, so a note written last night reads "gisteren".
 */
function whenWritten(iso: string): string {
  const then = new Date(iso)
  if (Number.isNaN(then.getTime())) return ""
  const midnight = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
  const days = Math.round((midnight(new Date()) - midnight(then)) / 86_400_000)
  if (days <= 0) return "vandaag"
  if (days === 1) return "gisteren"
  if (days < 7) return `${days} dagen geleden`
  if (days < 14) return "vorige week"
  if (days < 60) return `${Math.floor(days / 7)} weken geleden`
  return then.toLocaleDateString("nl-NL", { day: "numeric", month: "short", year: "numeric" })
}

/** What the reader did, in the design's own words. */
function whatHappened(type: ActivityNote["type"]): string {
  if (type === "highlight") return "markeerde een vers"
  if (type === "both") return "markeerde een vers en schreef er een notitie bij"
  return "schreef een notitie"
}

/** The chapter in the reader, or null for a book the reader does not know. */
function readerHref(note: ActivityNote): string | null {
  const name = toCanonicalDutchBook(note.book)
  const book = BIBLE_CANON.find(b => b.name === name)
  return book && note.chapter ? chapterReaderHref(book, note.chapter) : null
}

export default function ActivityFeed({
  filter,
  onFilter,
  name,
}: {
  filter: ActivityFilter
  onFilter: (filter: ActivityFilter) => void
  /** The reader's own name - every row is theirs. */
  name?: string | null
}) {
  const { data: session } = useSession()
  const [notes, setNotes] = useState<ActivityNote[]>([])
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetch(`/api/notes?limit=${ROW_LIMIT}`)
      .then(res => (res.ok ? res.json() : Promise.reject(new Error())))
      .then(data => {
        if (cancelled) return
        setNotes(Array.isArray(data?.notes) ? data.notes : [])
        setLoading(false)
      })
      .catch(() => {
        if (cancelled) return
        setFailed(true)
        setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const active = FILTERS.find(f => f.value === filter) ?? FILTERS[0]
  const rows = notes.filter(note =>
    filter === "highlights"
      ? note.type === "highlight" || note.type === "both"
      : filter === "notes"
        ? note.type === "note" || note.type === "both"
        : true,
  )
  const who = name?.trim() || "Jij"

  return (
    <>
      {/* The padding keeps the focus outline inside the scrolling strip. */}
      <div
        role="group"
        aria-label="Filter je activiteit"
        className="-m-1 mb-[10px] flex gap-2 overflow-x-auto p-1 [scrollbar-width:none] lg:mb-3 lg:flex-wrap [&::-webkit-scrollbar]:hidden"
      >
        {FILTERS.map(({ value, label, icon: Icon }) => {
          const on = value === filter
          return (
            <button
              key={value}
              type="button"
              aria-pressed={on}
              onClick={() => onFilter(value)}
              className={`flex h-10 flex-none items-center gap-[6px] whitespace-nowrap rounded-full border px-[14px] text-[12px] font-semibold transition-colors lg:h-11 lg:gap-2 lg:px-5 lg:text-[14px] ${
                on ? "border-teal bg-teal text-white" : "border-line bg-surface text-ink-body hover:border-line-strong"
              }`}
            >
              <Icon className={`h-[14px] w-[14px] lg:h-4 lg:w-4 ${on ? "" : "text-ink-muted"}`} aria-hidden />
              {label}
            </button>
          )
        })}
      </div>

      {loading ? (
        <div role="status" aria-label="Activiteit laden" className="space-y-3 lg:space-y-4">
          {[0, 1].map(i => <FeedSkeletonCard key={i} />)}
        </div>
      ) : failed ? (
        <div className={`${CARD} p-5`}>
          <p className="text-[14px] text-danger dark:text-red-400">Je activiteit kon niet worden geladen.</p>
        </div>
      ) : rows.length === 0 ? (
        <div className={`${CARD} p-5 lg:p-6`}>
          <p className="flex items-center gap-[10px] text-[14px] font-semibold text-ink lg:text-[16px]">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-[10px] bg-line-soft text-ink-muted">
              <active.icon size={18} aria-hidden />
            </span>
            {active.emptyTitle}
          </p>
          <p className="mt-2 text-[14px] leading-[1.55] text-ink-muted">{active.emptyLine}</p>
          <Link href="/notities" className={`mt-1 inline-flex min-h-10 items-center text-[13px] font-semibold no-underline hover:underline ${TEAL_TEXT}`}>
            Bekijk je notities
          </Link>
        </div>
      ) : (
        <>
          <ul className="m-0 list-none space-y-3 p-0 lg:space-y-4">
            {rows.map(note => (
              <ActivityCard key={note._id} note={note} who={who} image={session?.user?.image} />
            ))}
          </ul>
          <Link
            href="/notities"
            className={`mt-2 flex min-h-11 items-center justify-center text-[13px] font-semibold no-underline hover:underline lg:text-[15px] ${TEAL_TEXT}`}
          >
            Bekijk al je notities en markeringen
          </Link>
        </>
      )}
    </>
  )
}

/** One entry: who, what and when, then the verse and the reader's own words. */
function ActivityCard({ note, who, image }: { note: ActivityNote; who: string; image?: string | null }) {
  const marked = note.type !== "note"
  const [swatch, darkFill] = HIGHLIGHTS[note.highlightColor ?? ""] ?? HIGHLIGHTS.yellow
  // A finished lesson's note ("studie") carries its whole passage as verse text.
  const verse = note.tags?.includes("studie") ? "" : note.verseText?.trim()

  return (
    <li className={`${CARD} pb-4 pl-4 pr-2 pt-[14px] lg:pb-6 lg:pl-6 lg:pr-4 lg:pt-5`}>
      <div className="flex items-start gap-[10px] lg:gap-[14px]">
        <UserPhoto name={who} image={image} size={48} className="!h-[34px] !w-[34px] !text-[14px] lg:!h-12 lg:!w-12 lg:!text-[20px]" />
        <div className="min-w-0 flex-1">
          <p className="text-[13px] leading-[1.45] text-ink-muted [overflow-wrap:anywhere] lg:text-[16px]">
            <span className="font-semibold text-ink">{who}</span> {whatHappened(note.type)}
          </p>
          <p className="mt-[3px] flex flex-wrap items-center gap-x-[7px] text-[12px] leading-[1.45] text-ink-faint lg:text-[14px]">
            <time dateTime={note.createdAt}>{whenWritten(note.createdAt)}</time>
            {note.isPrivate && (
              <>
                <span aria-hidden>·</span>
                <span className="inline-flex items-center gap-1">
                  <Lock className="h-[11px] w-[11px] lg:h-[13px] lg:w-[13px]" aria-hidden /> Alleen jij
                </span>
              </>
            )}
          </p>
        </div>
        <EntryMenu note={note} verse={verse ?? ""} />
      </div>

      <div className="mt-3 pr-2 lg:mt-4">
        {note.verseReference && (
          <p className="text-[12px] font-semibold leading-[1.45] text-teal dark:text-teal-400 lg:text-[15px]">{note.verseReference}</p>
        )}
        {verse && (
          <div
            className={`mt-2 rounded-[12px] border-l-[3px] px-3 py-[10px] lg:border-l-4 lg:px-5 lg:py-4 ${
              marked
                ? "border-[var(--hl)] bg-[color-mix(in_srgb,var(--hl)_35%,transparent)] dark:bg-[var(--hl-dark)]"
                : "border-line bg-line-soft"
            }`}
            style={{ "--hl": swatch, "--hl-dark": darkFill } as React.CSSProperties}
          >
            <p className="line-clamp-5 text-[14px] leading-[1.55] text-ink-muted [overflow-wrap:anywhere] dark:text-ink-body lg:text-[17px]">{verse}</p>
          </div>
        )}
        {note.noteText && (
          <p className="mt-[10px] whitespace-pre-line text-[14px] leading-[1.55] text-ink-body [overflow-wrap:anywhere] lg:text-[16px]">
            {note.noteText}
          </p>
        )}
      </div>
    </li>
  )
}

const ITEM = "min-h-10 cursor-pointer gap-3 rounded-[8px] px-3 text-[14px] font-medium text-ink no-underline"

/** Open the chapter, share the text, or go to the notes page to edit. */
function EntryMenu({ note, verse }: { note: ActivityNote; verse: string }) {
  const href = readerHref(note)
  // Client only: the menu is rendered after a fetch, never on the server.
  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function"

  async function share() {
    try {
      await navigator.share({
        title: note.verseReference,
        text: [verse, note.noteText?.trim(), note.verseReference].filter(Boolean).join("\n\n"),
      })
    } catch {
      // Dismissed: nothing to report.
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Meer bij ${note.verseReference}`}
        className="flex h-10 w-10 flex-none items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-line-soft"
      >
        <MoreHorizontal size={20} aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[220px] rounded-[12px] border-line bg-surface p-[6px]">
        {href && (
          <DropdownMenuItem asChild className={ITEM}>
            <Link href={href}><BookOpen className="text-ink-muted" aria-hidden /> Openen in de lezer</Link>
          </DropdownMenuItem>
        )}
        {canShare && (
          <DropdownMenuItem className={ITEM} onSelect={() => void share()}>
            <Share className="text-ink-muted" aria-hidden /> Delen
          </DropdownMenuItem>
        )}
        <DropdownMenuItem asChild className={ITEM}>
          <Link href="/notities"><NotebookPen className="text-ink-muted" aria-hidden /> Naar je notities</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** An entry that is still loading. */
export function FeedSkeletonCard() {
  return (
    <div className={`${CARD} p-4 lg:p-6`}>
      <div className="flex items-center gap-[10px] lg:gap-[14px]">
        <Skeleton className="h-[34px] w-[34px] flex-none !rounded-full lg:h-12 lg:w-12" />
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-3 w-[170px] max-w-full" />
          <Skeleton className="h-[9px] w-[110px]" />
        </div>
      </div>
      <Skeleton className="mt-[14px] h-[84px] w-full !rounded-[12px]" />
    </div>
  )
}

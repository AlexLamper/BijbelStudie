"use client"

import { refLabel } from "../../lib/i18n/books";
import { INTL_LOCALE } from "../../lib/i18n/locale";
import { tr } from "../../lib/i18n";
import { useEffect, useState } from "react"
import Link from "next/link"
import { BookOpen, Lock, MoreHorizontal, NotebookPen, Share } from "lucide-react"
import { useSession } from "next-auth/react"
import UserPhoto from "../kit/UserPhoto"
import { Skeleton } from "../kit/primitives"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu"
import { BIBLE_CANON, chapterReaderHref } from "../../lib/bibleProgress"
import { toCanonicalDutchBook } from "../../lib/readChaptersCanon"
import { btn } from "../kit/Btn"
import { PathArt } from "../learn/art/PathArt"

/**
 * The Activiteit card: tabs over one row per entry.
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

const FILTERS: { value: ActivityFilter; label: string; emptyTitle: string; emptyLine: string }[] = [
  {
    value: "all", label: tr("components.profile.ActivityFeed.alle-activiteit"), emptyTitle: tr("components.profile.ActivityFeed.nog-geen-activiteit"),
    emptyLine: tr("components.profile.ActivityFeed.zodra-je-een-vers-markeert-of"),
  },
  {
    value: "highlights", label: tr("components.profile.ActivityFeed.markeringen"), emptyTitle: tr("components.profile.ActivityFeed.nog-geen-markeringen"),
    emptyLine: tr("components.profile.ActivityFeed.je-hebt-nog-geen-vers-gemarkeerd"),
  },
  {
    value: "notes", label: tr("components.profile.ActivityFeed.notities"), emptyTitle: tr("components.profile.ActivityFeed.nog-geen-notities"),
    emptyLine: tr("components.profile.ActivityFeed.je-hebt-nog-geen-notitie-geschreven"),
  },
]

// Whole class names: Tailwind drops what it cannot read literally.
const HIGHLIGHTS: Record<string, string> = {
  yellow: "bs-hl bs-geel",
  blue: "bs-hl bs-blauw",
  green: "bs-hl bs-groen",
  pink: "bs-hl bs-roze",
  purple: "bs-hl bs-paars",
  orange: "bs-hl bs-oranje",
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
  if (days <= 0) return tr("components.profile.ActivityFeed.vandaag")
  if (days === 1) return tr("components.profile.ActivityFeed.gisteren")
  if (days < 7) return tr("components.profile.ActivityFeed.dagen-geleden", { days: days })
  if (days < 14) return tr("components.profile.ActivityFeed.vorige-week")
  if (days < 60) return tr("components.profile.ActivityFeed.weken-geleden", { weken: Math.floor(days / 7) })
  return then.toLocaleDateString(INTL_LOCALE, { day: "numeric", month: "short", year: "numeric" })
}

/** What the reader did, in the design's own words. */
function whatHappened(type: ActivityNote["type"]): string {
  if (type === "highlight") return tr("components.profile.ActivityFeed.markeerde-een-vers")
  if (type === "both") return tr("components.profile.ActivityFeed.markeerde-een-vers-en-schreef-er")
  return tr("components.profile.ActivityFeed.schreef-een-notitie")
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
  const who = name?.trim() || tr("components.profile.ActivityFeed.jij")

  return (
    <section aria-label={tr("components.profile.ActivityFeed.activiteit")} className="bs-card !p-0">
      <div role="group" aria-label={tr("components.profile.ActivityFeed.activiteit-filteren")} className="bs-tabs overflow-x-auto !px-2 [scrollbar-width:none]">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={value === filter}
            onClick={() => onFilter(value)}
            className={`whitespace-nowrap ${value === filter ? "bs-on" : ""}`}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <div role="status" aria-label={tr("components.profile.ActivityFeed.activiteit-laden")} className="bs-rows">
          {[0, 1].map(i => <FeedSkeletonRow key={i} />)}
        </div>
      ) : failed ? (
        <p className="bs-body p-[18px] !text-danger">{tr("components.profile.ActivityFeed.je-activiteit-kon-niet-worden-geladen")}</p>
      ) : rows.length === 0 ? (
        <div className="flex flex-col items-center px-[18px] py-14 text-center">
          <PathArt name="letter" size={128} />
          <h3 className="bs-h2 mt-2.5 text-ink">{active.emptyTitle}</h3>
          <p className="bs-body mb-4 mt-1">{active.emptyLine}</p>
          <Link href="/notities" className={btn("s")}>{tr("components.profile.ActivityFeed.bekijk-je-notities")}</Link>
        </div>
      ) : (
        <>
          <ul className="bs-rows">
            {rows.map(note => (
              <ActivityRow key={note._id} note={note} who={who} image={session?.user?.image} />
            ))}
          </ul>
          <Link href="/notities" className="bs-link flex min-h-12 items-center justify-center border-t border-line no-underline">{tr("components.profile.ActivityFeed.bekijk-al-je-notities-en-markeringen")}</Link>
        </>
      )}
    </section>
  )
}

/** One entry: who, what and when, then the verse and the reader's own words. */
function ActivityRow({ note, who, image }: { note: ActivityNote; who: string; image?: string | null }) {
  const highlight = note.type === "note" ? "" : HIGHLIGHTS[note.highlightColor ?? ""] ?? HIGHLIGHTS.yellow
  // A finished lesson's note ("studie") carries its whole passage as verse text.
  const verse = note.tags?.includes("studie") ? "" : note.verseText?.trim()
  const href = readerHref(note)

  return (
    <li className="relative flex gap-3 px-[18px] py-4">
      <UserPhoto name={who} image={image} size={38} fill="#0F766E" />
      <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
        <p className="bs-body pr-11">
          <b className="text-ink">{who}</b> {whatHappened(note.type)}
        </p>
        <p className="bs-small flex flex-wrap items-center gap-1.5">
          <time dateTime={note.createdAt}>{whenWritten(note.createdAt)}</time>
          {note.isPrivate && (
            <>
              <span aria-hidden>·</span>
              <Lock size={12} aria-hidden />{tr("components.profile.ActivityFeed.alleen-jij")}</>
          )}
        </p>
        {note.verseReference &&
          (href ? (
            <Link href={href} className="bs-link mt-2 inline-block">{refLabel(note.verseReference)}</Link>
          ) : (
            <p className="bs-link mt-2">{refLabel(note.verseReference)}</p>
          ))}
        {verse && (
          <p className="bs-body mt-1 line-clamp-5">
            <span className={highlight}>{verse}</span>
          </p>
        )}
        {note.noteText && <p className="bs-body mt-2 whitespace-pre-line !text-ink">{note.noteText}</p>}
      </div>
      <EntryMenu note={note} verse={verse ?? ""} />
    </li>
  )
}

const ITEM = "bs-nav-row cursor-pointer no-underline"

/** Open the chapter, share the text, or go to the notes page to edit. */
function EntryMenu({ note, verse }: { note: ActivityNote; verse: string }) {
  const href = readerHref(note)
  // Client only: the menu is rendered after a fetch, never on the server.
  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function"

  async function share() {
    try {
      await navigator.share({
        title: refLabel(note.verseReference),
        text: [verse, note.noteText?.trim(), refLabel(note.verseReference)].filter(Boolean).join("\n\n"),
      })
    } catch {
      // Dismissed: nothing to report.
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label={tr("components.profile.ActivityFeed.meer-bij", { verseReference: refLabel(note.verseReference) })} className="bs-icon-btn !absolute right-3 top-3">
        <MoreHorizontal size={20} aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[224px] rounded-[16px] border-line bg-surface p-2">
        {href && (
          <DropdownMenuItem asChild className={ITEM}>
            <Link href={href}><BookOpen size={18} aria-hidden />{tr("components.profile.ActivityFeed.openen-in-de-lezer")}</Link>
          </DropdownMenuItem>
        )}
        {canShare && (
          <DropdownMenuItem className={ITEM} onSelect={() => void share()}>
            <Share size={18} aria-hidden />{tr("components.profile.ActivityFeed.delen")}</DropdownMenuItem>
        )}
        <DropdownMenuItem asChild className={ITEM}>
          <Link href="/notities"><NotebookPen size={18} aria-hidden />{tr("components.profile.ActivityFeed.naar-je-notities")}</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** An entry that is still loading. */
export function FeedSkeletonRow() {
  return (
    <div className="flex gap-3 px-[18px] py-4">
      <Skeleton className="h-[38px] w-[38px] flex-none !rounded-full" />
      <div className="min-w-0 flex-1 space-y-2">
        <Skeleton className="h-3 w-[170px] max-w-full" />
        <Skeleton className="h-[9px] w-[110px]" />
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  )
}

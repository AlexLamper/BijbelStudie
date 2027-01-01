"use client"

import { bookLabel, refLabel } from "../../lib/i18n/books";
import { tr, rich } from "../../lib/i18n";
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { BookOpen, ChevronLeft, Search } from "lucide-react"
import AppShell from "../shell/AppShell"
import { Skeleton } from "../kit/primitives"
import { Btn } from "../kit/Btn"
import { PathArt } from "../learn/art/PathArt"
import { BOOK_GROUPS, BookLeadGrid, BookSection, bookArt, type BookLeadData } from "../learn/BookGrid"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "../ui/dialog"
import { BIBLE_CANON, chapterReaderHref, computeBibleProgress, type BookProgress } from "../../lib/bibleProgress"
import {
  firstUnreadChapter,
  formatBiblePercent,
  formatShelfCount,
  joinBookNames,
  newlyFinishedBooks,
  nextUnreadChapter,
} from "../../lib/bookcase"
import { BIBLE_BOOKS } from "../../lib/content/bibleBooks"

/**
 * "Je boekenkast" at /profiel/bijbel: how far along the Bible the reader is,
 * one button to carry on, the books under way and every book by group, drawn
 * like "Kies een bijbelboek". A book opens its chapters.
 *
 * Reads only what the server already returns. Nothing here writes, apart from
 * remembering on this device which books were finished last time, so a newly
 * finished one is named.
 */

type LoadState = "loading" | "ready" | "error"

/** Finished book names last shown on this device. */
const FINISHED_KEY = "bs.boekenkast.uit"

/** The drawing of a book, by its place in the canon. */
const artOf = (name: string) => bookArt(BIBLE_BOOKS[BIBLE_CANON.findIndex(b => b.name === name)]?.slug ?? "")

const TESTAMENTS = [
  { key: "all", label: tr("components.profile.BibleProgressView.alle-boeken") },
  { key: "oude-testament", label: tr("components.profile.BibleProgressView.oude-testament") },
  { key: "nieuwe-testament", label: tr("components.profile.BibleProgressView.nieuwe-testament") },
] as const

const word = (n: number) => n === 1 ? tr("components.profile.BibleProgressView.hoofdstuk", { n: n }) : tr("components.profile.BibleProgressView.hoofdstukken", { n: n })

/** Without accents and case, so "ezechiel" finds Ezechiël. */
const fold = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()

export default function BibleProgressView() {
  const [state, setState] = useState<LoadState>("loading")
  const [raw, setRaw] = useState<Record<string, unknown>>({})
  const [lastRead, setLastRead] = useState<{ book: string; chapter: number } | null>(null)
  const [fresh, setFresh] = useState<string[]>([])
  const [testament, setTestament] = useState<(typeof TESTAMENTS)[number]["key"]>("all")
  const [query, setQuery] = useState("")
  const router = useRouter()
  const [openBook, setOpenBook] = useState<string | null>(null)
  const checkedFinished = useRef(false)

  const load = useCallback(() => {
    let cancelled = false
    setState("loading")
    const json = (url: string) =>
      fetch(url, { cache: "no-store" }).then(res => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
    Promise.all([json("/api/user/reading-progress"), json("/api/user/last-read").catch(() => null)])
      .then(([progressData, lastData]) => {
        if (cancelled) return
        setRaw(progressData?.readChapters && typeof progressData.readChapters === "object" ? progressData.readChapters : {})
        const last = lastData?.lastReadChapter
        setLastRead(last?.book ? { book: String(last.book), chapter: Number(last.chapter) || 1 } : null)
        setState("ready")
      })
      .catch(() => {
        if (!cancelled) setState("error")
      })
    return () => {
      cancelled = true
    }
  }, [])
  useEffect(() => load(), [load])

  const progress = useMemo(() => computeBibleProgress(raw), [raw])
  const next = useMemo(() => nextUnreadChapter(progress, lastRead), [progress, lastRead])
  const { totals, books } = progress

  // Which books are newly finished since this device last showed the page.
  // Once per mount (a ref, so React's development double-run does not eat it).
  useEffect(() => {
    if (state !== "ready" || checkedFinished.current) return
    checkedFinished.current = true
    let before: string[] | null = null
    try {
      const parsed: unknown = JSON.parse(window.localStorage.getItem(FINISHED_KEY) ?? "null")
      before = Array.isArray(parsed) ? parsed.filter((n): n is string => typeof n === "string") : null
      window.localStorage.setItem(FINISHED_KEY, JSON.stringify(books.filter(b => b.completed).map(b => b.name)))
    } catch {
      // Private mode: the next visit treats the page as new.
    }
    setFresh(newlyFinishedBooks(before, progress))
  }, [state, books, progress])

  const dialogBook = openBook ? books.find(b => b.name === openBook) ?? null : null
  const booksOut = tr("components.profile.BibleProgressView.uit-3", { boeken: `${totals.booksCompleted} ${totals.booksCompleted === 1 ? tr("components.profile.BibleProgressView.boek") : tr("components.profile.BibleProgressView.boeken")}` })
  const out = (list: BookProgress[]) => tr("components.profile.BibleProgressView.van-uit", { completed: list.filter(b => b.completed).length, list: list.length })

  const tile = (book: BookProgress) => ({
    id: book.name,
    title: bookLabel(book.name),
    art: artOf(book.name),
    line: book.completed
      ? tr("components.profile.BibleProgressView.uit", { chapters: word(book.chapters) })
      : book.started
        ? tr("components.profile.BibleProgressView.van", { readCount: book.readCount, hoofdstukken: word(book.chapters) })
        : word(book.chapters),
    part: book.readCount / Math.max(1, book.chapters),
    label: tr("components.profile.BibleProgressView.van-hoofdstukken-gelezen", { name: bookLabel(book.name), uit: book.completed ? tr("components.profile.BibleProgressView.uit-2") : "", readCount: book.readCount, chapters: book.chapters }),
  })

  const busyBooks = books.filter(b => b.started && !b.completed)
  const busy: BookLeadData[] = busyBooks.map(book => {
    const chapter = next?.book.name === book.name ? next.chapter : firstUnreadChapter(book)
    return {
      ...tile(book),
      description: tr("components.profile.BibleProgressView.lees", { name: bookLabel(book.name), chapter: chapter }),
      label: tr("components.profile.BibleProgressView.van-hoofdstukken-gelezen-lees-verder-bij", { name: bookLabel(book.name), readCount: book.readCount, chapters: book.chapters, chapter: chapter }),
    }
  })
  const readNext = (name: string) => {
    const book = books.find(b => b.name === name)
    if (book) router.push(chapterReaderHref(book, next?.book.name === name ? next.chapter : firstUnreadChapter(book)))
  }

  const needle = fold(query.trim())
  const sections = (["oude-testament", "nieuwe-testament"] as const)
    .filter(key => testament === "all" || testament === key)
    .map(key => ({
      key,
      title: key === "oude-testament" ? tr("components.profile.BibleProgressView.oude-testament") : tr("components.profile.BibleProgressView.nieuwe-testament"),
      books: books.filter(b => b.testament === (key === "oude-testament" ? books[0].testament : books[65].testament)),
      groups: BOOK_GROUPS.filter(g => g.testament === key)
        .map(g => {
          const all = books.slice(g.from - 1, g.to)
          return {
            name: g.name,
            count: out(all),
            books: all.filter(b => !needle || fold(bookLabel(b.name)).includes(needle)).map(tile),
          }
        })
        .filter(g => g.books.length > 0),
    }))
    .filter(section => section.groups.length > 0)

  return (
    <AppShell title={tr("components.profile.BibleProgressView.je-boekenkast")}>
      <div className="w-full pb-6">
        <Link href="/dashboard" className="bs-meta mb-3 inline-flex items-center gap-1 font-semibold no-underline">
          <ChevronLeft size={16} aria-hidden />{tr("components.profile.BibleProgressView.dashboard")}</Link>

        {state === "error" ? (
          <section className="bs-card flex flex-col items-center !px-6 !py-9 text-center">
            <PathArt name="hourglass" size={110} />
            <h2 className="bs-h2 mt-3 text-ink">{tr("components.profile.BibleProgressView.leesvoortgang-niet-geladen")}</h2>
            <p className="bs-body mb-4 mt-1">{tr("components.profile.BibleProgressView.controleer-je-verbinding-en-probeer-het")}</p>
            <Btn kind="s" onClick={load}>{tr("components.profile.BibleProgressView.opnieuw-proberen")}</Btn>
          </section>
        ) : state === "loading" ? (
          <div role="status" aria-label={tr("components.profile.BibleProgressView.leesvoortgang-laden")} className="flex flex-col gap-3.5">
            <Skeleton className="h-[118px] !rounded-card" />
            <Skeleton className="h-[170px] !rounded-card" />
            <Skeleton className="h-[380px] !rounded-card" />
          </div>
        ) : (
          <>
            <section aria-label={tr("components.profile.BibleProgressView.je-voortgang")} className="bs-card flex flex-wrap items-center gap-x-8 gap-y-4 !px-6 !py-[18px]">
              <div className="min-w-0 flex-1 basis-[260px]">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <b className="bs-h1 bs-num text-ink">{formatBiblePercent(totals.percent)}</b>
                  <span className="bs-body bs-num">
                    {rich(tr("components.profile.BibleProgressView.van-hoofdstukken"), { chaptersRead: formatShelfCount(totals.chaptersRead), chaptersTotal: formatShelfCount(totals.chaptersTotal), booksOut: booksOut })}
                  </span>
                </div>
                <div
                  className="bs-bar mt-2.5"
                  role="progressbar"
                  aria-label={tr("components.profile.BibleProgressView.gelezen-van-de-hele-bijbel")}
                  aria-valuenow={totals.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <i style={{ width: `${(totals.chaptersRead / Math.max(1, totals.chaptersTotal)) * 100}%` }} />
                </div>
                {fresh.length > 0 ? (
                  <p role="status" className="bs-meta mt-[9px] font-bold !text-link">{rich(tr("components.profile.BibleProgressView.nieuw-uit"), { fresh: joinBookNames(fresh.map(bookLabel)) })}</p>
                ) : null}
              </div>
              <Btn href={next ? chapterReaderHref(next.book, next.chapter) : chapterReaderHref(books[0], 1)}>
                <BookOpen size={18} aria-hidden />
                {next ? tr("components.profile.BibleProgressView.lees", { name: bookLabel(next.book.name), chapter: next.chapter }) : tr("components.profile.BibleProgressView.begin-opnieuw-bij-1", { name: bookLabel(books[0].name) })}
              </Btn>
            </section>

            <div className="mt-[22px] flex flex-wrap items-center gap-4">
              <div className="bs-field w-full sm:!w-[380px]">
                <Search size={18} className="text-ink-muted" aria-hidden />
                <input
                  value={query}
                  onChange={event => setQuery(event.target.value)}
                  placeholder={tr("components.profile.BibleProgressView.zoek-een-bijbelboek")}
                  aria-label={tr("components.profile.BibleProgressView.zoek-een-bijbelboek")}
                />
              </div>
              <div className="bs-seg max-w-full overflow-x-auto" role="group" aria-label={tr("components.profile.BibleProgressView.testament")}>
                {TESTAMENTS.map(item => (
                  <button
                    key={item.key}
                    type="button"
                    aria-pressed={testament === item.key}
                    onClick={() => setTestament(item.key)}
                    className={testament === item.key ? "bs-on" : ""}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {busy.length > 0 && !needle && testament === "all" && (
              <section className="mt-[26px]">
                <h2 className="bs-h2 mb-2.5 text-ink">{tr("components.profile.BibleProgressView.mee-bezig")}</h2>
                <BookLeadGrid books={busy} onPick={readNext} />
              </section>
            )}

            {sections.map(section => (
              <BookSection
                key={section.key}
                title={section.title}
                count={out(section.books)}
                groups={section.groups}
                onPick={setOpenBook}
              />
            ))}
            {sections.length === 0 && <p className="bs-body mt-[26px]">{tr("components.profile.BibleProgressView.geen-bijbelboek-gevonden")}</p>}
          </>
        )}
      </div>

      <Dialog open={dialogBook != null} onOpenChange={open => { if (!open) setOpenBook(null) }}>
        {dialogBook ? <BookDialog book={dialogBook} leeslint={next?.book.name === dialogBook.name ? next.chapter : null} /> : null}
      </Dialog>
    </AppShell>
  )
}

/** One book: how far along, a read button and every chapter as a link. */
function BookDialog({ book, leeslint }: { book: BookProgress; leeslint: number | null }) {
  const next = leeslint ?? (book.completed ? 1 : firstUnreadChapter(book))
  const read = new Set(book.readChapters)
  return (
    <DialogContent className="bs max-h-[calc(100dvh-2rem)] max-w-[480px] gap-0 overflow-y-auto border-line bg-surface p-6 sm:rounded-[24px]">
      <div className="bs-row pr-10">
        <PathArt name={artOf(book.name)} size={84} ground={false} />
        <div className="min-w-0 flex-1">
          <DialogTitle className="bs-h1 text-ink">{bookLabel(book.name)}</DialogTitle>
          <DialogDescription className="bs-body bs-num">
            {book.completed ? tr("components.profile.BibleProgressView.uit", { chapters: word(book.chapters) }) : book.started ? tr("components.profile.BibleProgressView.van-gelezen", { readCount: book.readCount, chapters: word(book.chapters) }) : word(book.chapters)}
          </DialogDescription>
        </div>
      </div>
      {book.started && !book.completed && (
        <div className="bs-bar mt-3.5">
          <i style={{ width: `${(book.readCount / Math.max(1, book.chapters)) * 100}%` }} />
        </div>
      )}
      <Btn full className="mt-4" href={chapterReaderHref(book, next)}>
        {book.completed ? tr("components.profile.BibleProgressView.lees-opnieuw", { name: bookLabel(book.name) }) : tr("components.profile.BibleProgressView.lees-2", { name: bookLabel(book.name), next: next })}
      </Btn>
      <ul className="mt-3.5 grid grid-cols-[repeat(auto-fill,minmax(44px,1fr))] gap-[7px]">
        {Array.from({ length: book.chapters }, (_, i) => i + 1).map(n => {
          const done = read.has(n)
          const here = n === leeslint
          return (
            <li key={n}>
              <Link
                href={chapterReaderHref(book, n)}
                prefetch={false}
                aria-label={`${refLabel(`${book.name} ${n}`)}, ${done ? tr("components.profile.BibleProgressView.gelezen") : tr("components.profile.BibleProgressView.nog-niet-gelezen")}${here ? tr("components.profile.BibleProgressView.hier-ligt-je-leeslint") : ""}`}
                className={`flex h-11 items-center justify-center rounded-[11px] border font-semibold tabular-nums no-underline ${
                  here
                    ? "border-2 border-teal font-bold text-link"
                    : done
                      ? "border-transparent bg-teal-soft font-bold text-link dark:bg-teal/30"
                      : "border-line text-ink-body hover:bg-line-soft"
                } ${here && done ? "bg-teal-soft dark:bg-teal/30" : ""}`}
              >
                {n}
              </Link>
            </li>
          )
        })}
      </ul>
    </DialogContent>
  )
}

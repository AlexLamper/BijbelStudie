"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { Check, ChevronLeft } from "lucide-react"
import AppShell from "../shell/AppShell"
import { Card, Skeleton } from "../kit/primitives"
import { Btn } from "../learn/ui"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "../ui/dialog"
import { chapterReaderHref, computeBibleProgress, type BookProgress } from "../../lib/bibleProgress"
import {
  firstUnreadChapter,
  formatBiblePercent,
  formatShelfCount,
  joinBookNames,
  newlyFinishedBooks,
  nextUnreadChapter,
} from "../../lib/bookcase"

/**
 * "Je boekenkast" at /profiel/bijbel: how far along the Bible the reader is,
 * one button to carry on, and every book by group. A book opens its chapters.
 * The app's bible_progress_screen.dart.
 *
 * Reads only what the server already returns. Nothing here writes, apart from
 * remembering on this device which books were finished last time, so a newly
 * finished one is named.
 */

type LoadState = "loading" | "ready" | "error"

/** Finished book names last shown on this device. */
const FINISHED_KEY = "bs.boekenkast.uit"

/** The groups of the canon, by position. */
const GROUPS = [
  { label: "Wet", from: 0, to: 5 },
  { label: "Geschiedenis", from: 5, to: 17 },
  { label: "Poëzie", from: 17, to: 22 },
  { label: "Profeten", from: 22, to: 39 },
  { label: "Evangeliën en Handelingen", from: 39, to: 44 },
  { label: "Brieven en Openbaring", from: 44, to: 66 },
]

function Bar({ value, className = "" }: { value: number; className?: string }) {
  return (
    <span className={`block overflow-hidden rounded-full bg-line ${className}`} aria-hidden="true">
      <span className="block h-full rounded-full bg-teal" style={{ width: `${Math.min(100, value * 100)}%` }} />
    </span>
  )
}

export default function BibleProgressView() {
  const [state, setState] = useState<LoadState>("loading")
  const [raw, setRaw] = useState<Record<string, unknown>>({})
  const [lastRead, setLastRead] = useState<{ book: string; chapter: number } | null>(null)
  const [fresh, setFresh] = useState<string[]>([])
  const [picked, setPicked] = useState<"ot" | "nt" | null>(null)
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

  // Opens on the testament the leeslint lies in.
  const testament = picked ?? (next && books.indexOf(next.book) >= 39 ? "nt" : "ot")
  const groups = testament === "ot" ? GROUPS.slice(0, 4) : GROUPS.slice(4)
  const dialogBook = openBook ? books.find(b => b.name === openBook) ?? null : null
  const booksOut = `${totals.booksCompleted} ${totals.booksCompleted === 1 ? "boek" : "boeken"} uit`

  return (
    <AppShell title="Je boekenkast">
      <div className="mx-auto w-full max-w-[560px] pb-6 lg:max-w-[860px]">
        <Link href="/dashboard" className="inline-flex items-center gap-1 text-[13px] font-semibold text-ink-muted no-underline hover:text-ink">
          <ChevronLeft size={15} aria-hidden="true" />
          Dashboard
        </Link>

        {state === "error" ? (
          <Card className="mt-3 p-5">
            <p className="text-[15px] font-semibold text-ink">Leesvoortgang niet geladen</p>
            <p className="mt-1 text-[14px] text-ink-muted">Controleer je verbinding en probeer het opnieuw.</p>
            <button type="button" onClick={load} className="mt-3 h-10 rounded-btn border border-line bg-surface px-4 text-[14px] font-semibold text-ink hover:border-line-strong">
              Opnieuw proberen
            </button>
          </Card>
        ) : state === "loading" ? (
          <div role="status" aria-label="Leesvoortgang laden" className="mt-3 flex flex-col gap-4">
            <Skeleton className="h-[190px] rounded-card" />
            <Skeleton className="h-12 rounded-[12px]" />
            <Skeleton className="h-[250px] rounded-card" />
          </div>
        ) : (
          <>
            <Card className="mt-3 p-4 md:p-5">
              <p className="text-[48px] font-extrabold leading-[1.1] tracking-[-1.2px] tabular-nums text-ink">{formatBiblePercent(totals.percent)}</p>
              <p className="text-[15px] text-ink-muted">
                {formatShelfCount(totals.chaptersRead)} van {formatShelfCount(totals.chaptersTotal)} hoofdstukken, {booksOut}
              </p>
              <Bar value={totals.chaptersRead / Math.max(1, totals.chaptersTotal)} className="mt-3.5 h-1.5" />
              {fresh.length > 0 ? (
                <p role="status" className="mt-2.5 text-[15px] font-semibold text-teal-dark dark:text-teal-400">Nieuw uit: {joinBookNames(fresh)}</p>
              ) : null}
              <div className="mt-5">
                <Btn raised href={next ? chapterReaderHref(next.book, next.chapter) : chapterReaderHref(books[0], 1)}>
                  {next ? `Lees ${next.book.name} ${next.chapter}` : `Begin opnieuw bij ${books[0].name} 1`}
                </Btn>
              </div>
            </Card>

            <div className="mt-4 flex rounded-[12px] bg-line p-1 dark:bg-line-soft" role="group" aria-label="Testament">
              {(["ot", "nt"] as const).map(key => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={testament === key}
                  onClick={() => setPicked(key)}
                  className={`min-h-10 flex-1 rounded-[9px] px-1.5 text-[13px] font-semibold outline-none focus-visible:ring-2 focus-visible:ring-teal ${
                    testament === key ? "bg-surface text-ink dark:bg-line-strong" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {key === "ot" ? "Oude Testament" : "Nieuwe Testament"}
                </button>
              ))}
            </div>

            <div className="lg:columns-2 lg:gap-5">
              {groups.map(group => (
                <section key={group.label} className="pt-6 lg:break-inside-avoid">
                  <h2 className="px-1 pb-2 text-[13px] font-semibold text-ink-muted">{group.label}</h2>
                  <ul className="divide-y divide-line overflow-hidden rounded-card border border-line bg-surface">
                    {books.slice(group.from, group.to).map(book => (
                      <li key={book.name}>
                        <button
                          type="button"
                          onClick={() => setOpenBook(book.name)}
                          aria-label={`${book.name}, ${book.completed ? "uit, " : ""}${book.readCount} van ${book.chapters} hoofdstukken gelezen`}
                          className="flex min-h-12 w-full items-center gap-3 px-4 py-2 text-left outline-none hover:bg-line-soft focus-visible:bg-line-soft"
                        >
                          <span className="min-w-0 flex-1 truncate text-[16px] font-medium text-ink">{book.name}</span>
                          {book.completed ? (
                            <Check size={20} strokeWidth={2.4} className="flex-none text-teal" />
                          ) : book.started ? (
                            <>
                              <span className="flex-none text-[13px] tabular-nums text-ink-muted">{book.readCount}/{book.chapters}</span>
                              <Bar value={book.readCount / Math.max(1, book.chapters)} className="h-1 w-12 flex-none" />
                            </>
                          ) : null}
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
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
  const chapters = `${book.chapters} ${book.chapters === 1 ? "hoofdstuk" : "hoofdstukken"}`
  return (
    <DialogContent className="max-h-[calc(100dvh-2rem)] max-w-[460px] gap-0 overflow-y-auto border-line bg-surface p-6 sm:rounded-[20px]">
      <DialogTitle className="pr-8 text-[24px] font-bold leading-tight text-ink">{book.name}</DialogTitle>
      <DialogDescription className="mt-0.5 text-[15px] text-ink-muted">
        {book.completed ? `Uit, ${chapters}` : book.started ? `${book.readCount} van ${chapters} gelezen` : chapters}
      </DialogDescription>
      <div className="mt-5">
        <Btn raised href={chapterReaderHref(book, next)}>{book.completed ? `Lees ${book.name} opnieuw` : `Lees ${book.name} ${next}`}</Btn>
      </div>
      <ul className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(44px,1fr))] gap-1.5">
        {Array.from({ length: book.chapters }, (_, i) => i + 1).map(n => {
          const done = read.has(n)
          const here = n === leeslint
          return (
            <li key={n}>
              <Link
                href={chapterReaderHref(book, n)}
                prefetch={false}
                aria-label={`${book.name} ${n}, ${done ? "gelezen" : "nog niet gelezen"}${here ? ", hier ligt je leeslint" : ""}`}
                className={`flex h-11 items-center justify-center rounded-[10px] text-[15px] tabular-nums text-ink no-underline outline-none focus-visible:ring-2 focus-visible:ring-teal ${
                  done ? "bg-teal-soft font-semibold hover:brightness-95 dark:bg-teal/30" : "hover:bg-line-soft"
                } ${here ? "font-semibold shadow-[inset_0_0_0_1.5px_#0D9488]" : ""}`}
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

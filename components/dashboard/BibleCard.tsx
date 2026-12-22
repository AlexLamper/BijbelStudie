"use client"

import Link from "next/link"
import { useMemo } from "react"
import { Card } from "../kit/primitives"
import { computeBibleProgress, type BookProgress } from "../../lib/bibleProgress"
import { formatBiblePercent } from "../../lib/bookcase"

/**
 * "Je Bijbel": the share of all chapters read and one cell per book, deeper the
 * more of it is read. A click opens the boekenkast. The app's BibleProgressCard.
 */
/** Up to 25%, 50%, 75%, 99% and all of it; the app's own steps, reversed in dark. */
const STEPS = [
  "bg-[#A9DCCB] dark:bg-[#134E48]",
  "bg-[#2DB4A6] dark:bg-[#0F766E]",
  "bg-[#0D9488] dark:bg-[#14B8A6]",
  "bg-[#0F766E] dark:bg-[#2DD4BF]",
  "bg-[#0B3D36] dark:bg-[#A9DCCB]",
]
function colour(book: BookProgress): string {
  if (!book.started) return "bg-line"
  if (book.completed) return STEPS[4]
  return STEPS[Math.min(3, Math.ceil((book.readCount / book.chapters) * 4) - 1)]
}

export default function BibleCard({ readChapters }: { readChapters: Record<string, number[]> }) {
  const { books, totals } = useMemo(() => computeBibleProgress(readChapters), [readChapters])
  return (
    <Link
      href="/profiel/bijbel"
      aria-label={`Je Bijbel, ${formatBiblePercent(totals.percent)} van alle hoofdstukken gelezen. ${totals.booksCompleted} van 66 boeken gelezen.`}
      className="block flex-none rounded-card no-underline outline-none focus-visible:ring-2 focus-visible:ring-teal"
    >
      <Card className="px-4 py-3.5 transition-colors hover:border-line-strong">
        <div className="flex items-baseline">
          <span className="flex-1 text-[13px] font-semibold text-ink-muted">Je Bijbel</span>
          <span className="text-[11.5px] tabular-nums text-ink-faint">{totals.booksCompleted} van 66 boeken</span>
        </div>
        <div className="mt-0.5 text-[32px] font-extrabold leading-[1.1] tracking-[-0.5px] tabular-nums text-teal dark:text-teal-400">
          {formatBiblePercent(totals.percent)}
        </div>
        <div className="mt-2.5 grid grid-cols-[repeat(22,minmax(0,1fr))] gap-[2px]" aria-hidden="true">
          {books.map((book) => (
            <span
              key={book.name}
              title={`${book.name}: ${book.readCount} van ${book.chapters}`}
              className={`aspect-square rounded-[2px] ${colour(book)}`}
            />
          ))}
        </div>
        <div className="mt-2 flex items-center justify-end gap-[3px] text-[10.5px] text-ink-faint" aria-hidden="true">
          <span className="mr-0.5">Minder</span>
          {STEPS.map((c) => <span key={c} className={`h-2.5 w-2.5 rounded-[2px] ${c}`} />)}
          <span className="ml-0.5">Meer</span>
        </div>
      </Card>
    </Link>
  )
}

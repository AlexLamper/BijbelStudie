"use client"

import { bookLabel } from "../../lib/i18n/books";
import { tr, rich } from "../../lib/i18n";
import Link from "next/link"
import { useMemo } from "react"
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
      aria-label={tr("components.dashboard.BibleCard.je-bijbel-van-alle-hoofdstukken-gelezen", { percent: formatBiblePercent(totals.percent), booksCompleted: totals.booksCompleted })}
      className="bs-tile flex-none px-[18px] py-3.5 no-underline outline-none focus-visible:ring-2 focus-visible:ring-teal"
    >
      <span className="flex items-baseline">
        <span className="bs-h3 flex-1">{tr("components.dashboard.BibleCard.je-bijbel")}</span>
        <span className="bs-meta bs-num">{rich(tr("components.dashboard.BibleCard.van-66-boeken"), { booksCompleted: totals.booksCompleted })}</span>
      </span>
      <span className="bs-num mt-0.5 block text-[24px] font-bold leading-[1.25] tracking-[-0.4px] text-link">
        {formatBiblePercent(totals.percent)}
      </span>
      <span className="mt-2 grid grid-cols-[repeat(22,minmax(0,1fr))] gap-[2px]" aria-hidden="true">
        {books.map((book) => (
          <span
            key={book.name}
            title={tr("components.dashboard.BibleCard.van", { book: bookLabel(book.name), readCount: book.readCount, chapters: book.chapters })}
            className={`aspect-square rounded-[3px] ${colour(book)}`}
          />
        ))}
      </span>
      <span className="bs-small mt-2 flex items-center justify-end gap-[3px]" aria-hidden="true">
        <span className="mr-0.5">{tr("components.dashboard.BibleCard.minder")}</span>
        {STEPS.map((c) => <span key={c} className={`h-2.5 w-2.5 rounded-[3px] ${c}`} />)}
        <span className="ml-0.5">{tr("components.dashboard.BibleCard.meer")}</span>
      </span>
    </Link>
  )
}

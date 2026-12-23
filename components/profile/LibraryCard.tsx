import Link from "next/link"
import { ChevronRight } from "lucide-react"

/** The way into the Bibliotheek (/bronnen). */
export default function LibraryCard() {
  return (
    <Link href="/bronnen" className="bs-tile pr-tile no-underline">
      <span className="flex items-center gap-2">
        <span className="bs-h3 flex-1 text-ink">Bibliotheek</span>
        <ChevronRight size={20} className="text-ink-faint" aria-hidden />
      </span>
      <span className="bs-body mt-1 block">Belijdenis, catechismus, formulieren en de kerkorde.</span>
    </Link>
  )
}

/** The way into "Je boekenkast", with how far the reader is. */
export function BookcaseCard({
  books,
  chapters,
  total,
}: {
  /** Books finished; null while loading. */
  books: number | null
  chapters: number
  total: number
}) {
  return (
    <Link href="/profiel/bijbel" className="bs-tile pr-tile no-underline">
      <span className="flex items-center gap-2">
        <span className="bs-h3 flex-1 text-ink">Je boekenkast</span>
        {books !== null && <span className="bs-meta bs-num">{books} van 66 boeken uit</span>}
        <ChevronRight size={20} className="text-ink-faint" aria-hidden />
      </span>
      <span className="bs-bar bs-sm mb-2.5 mt-3 block">
        <i style={{ width: `${(chapters / Math.max(1, total)) * 100}%` }} />
      </span>
      <span className="bs-meta bs-num block">
        {books === null ? "-" : `${chapters.toLocaleString("nl-NL")} van ${total.toLocaleString("nl-NL")} hoofdstukken gelezen`}
      </span>
    </Link>
  )
}

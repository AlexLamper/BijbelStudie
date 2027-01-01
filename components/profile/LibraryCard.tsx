import { INTL_LOCALE } from "../../lib/i18n/locale";
import { tr, rich } from "../../lib/i18n";
import Link from "next/link"
import { ChevronRight } from "lucide-react"

/** The way into the Bibliotheek (/bronnen). */
export default function LibraryCard() {
  return (
    <Link href="/bronnen" className="bs-tile pr-tile no-underline">
      <span className="flex items-center gap-2">
        <span className="bs-h3 flex-1 text-ink">{tr("components.profile.LibraryCard.bibliotheek")}</span>
        <ChevronRight size={20} className="text-ink-faint" aria-hidden />
      </span>
      <span className="bs-body mt-1 block">{tr("components.profile.LibraryCard.belijdenis-catechismus-formulieren-en-de-kerkord")}</span>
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
        <span className="bs-h3 flex-1 text-ink">{tr("components.profile.LibraryCard.je-boekenkast")}</span>
        {books !== null && <span className="bs-meta bs-num">{rich(tr("components.profile.LibraryCard.van-66-boeken-uit"), { books: books })}</span>}
        <ChevronRight size={20} className="text-ink-faint" aria-hidden />
      </span>
      <span className="bs-bar bs-sm mb-2.5 mt-3 block">
        <i style={{ width: `${(chapters / Math.max(1, total)) * 100}%` }} />
      </span>
      <span className="bs-meta bs-num block">
        {books === null ? "-" : tr("components.profile.LibraryCard.van-hoofdstukken-gelezen", { chapters: chapters.toLocaleString(INTL_LOCALE), total: total.toLocaleString(INTL_LOCALE) })}
      </span>
    </Link>
  )
}

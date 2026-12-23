import Link from "next/link"
import { ChevronRight, LibraryBig } from "lucide-react"
import { CARD } from "./ui"

/** The way into the Bibliotheek (/bronnen) - the app's `LibraryCard`. */
export default function LibraryCard() {
  return (
    <Link
      href="/bronnen"
      className={`${CARD} press flex h-full items-center gap-3 py-[14px] pl-4 pr-3 no-underline transition-colors hover:border-line-strong lg:gap-4 lg:px-6 lg:py-5`}
    >
      <span className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-[12px] bg-line-soft text-ink-body lg:h-12 lg:w-12">
        <LibraryBig className="h-5 w-5 lg:h-6 lg:w-6" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[14px] font-semibold leading-[1.45] text-ink lg:text-[17px]">Bibliotheek</span>
        <span className="mt-[2px] block text-[12px] leading-[1.45] text-ink-muted lg:text-[14px]">
          Belijdenis, catechismus, formulieren en de kerkorde.
        </span>
      </span>
      <ChevronRight size={20} className="flex-none text-ink-faint" aria-hidden />
    </Link>
  )
}

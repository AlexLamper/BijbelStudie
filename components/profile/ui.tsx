import type { ReactNode } from "react"

/**
 * The shapes the profile page is built from, at the app's proportions
 * (`AppCard`, `ProfileSectionHeading`, `SiteButton` in the Flutter app) and a
 * step larger from lg.
 */

/** White card, hairline, 16 px radius. */
export const CARD = "rounded-card border border-line bg-surface"

/** The app's full-width primary button. */
export const PRIMARY_BUTTON =
  "press flex h-12 w-full items-center justify-center gap-2 rounded-[12px] bg-teal px-4 text-[14px] font-semibold text-white no-underline transition-colors hover:bg-teal-dark disabled:opacity-60 lg:text-[15px]"

/** Its outlined counterpart. */
export const OUTLINE_BUTTON =
  "press flex h-12 w-full items-center justify-center gap-2 rounded-[12px] border border-line bg-surface px-4 text-[14px] font-semibold text-ink no-underline transition-colors hover:border-line-strong lg:text-[15px]"

/** Teal as type: the darker step on light, the lighter one on dark. */
export const TEAL_TEXT = "text-teal-dark dark:text-teal-400"

/** The heading above a card, indented so it lines up with the card's text. */
export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-[10px] pl-1 text-[18px] font-bold leading-[1.35] tracking-[-0.2px] text-ink lg:mb-3 lg:text-[22px] lg:tracking-[-0.4px]">
      {children}
    </h2>
  )
}

/** One label and its value inside a card. */
export function InfoRow({ label, value, last = false }: { label: string; value: ReactNode; last?: boolean }) {
  return (
    <div className={`flex items-baseline gap-4 py-[11px] ${last ? "" : "border-b border-line"}`}>
      <dt className="flex-none text-[13px] text-ink-muted lg:text-[14px]">{label}</dt>
      <dd className="m-0 min-w-0 flex-1 break-words text-right text-[13px] font-semibold text-ink [overflow-wrap:anywhere] lg:text-[14px]">
        {value}
      </dd>
    </div>
  )
}

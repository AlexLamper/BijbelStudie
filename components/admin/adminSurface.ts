/**
 * The admin section's surfaces, controls and status colours, in one file.
 *
 * The four admin screens sit in the same AppShell as /profiel, /instellingen and
 * /dashboard, and they are drawn from the same token names (ink, line, surface,
 * sunken - see tailwind.config.ts and app/globals.css). Those tokens flip with
 * the reader's light/dark setting, so nothing here needs a `dark:` variant of
 * its own except the status and series hues, which are literals and therefore
 * carry an explicit dark step (HUE_VARS).
 *
 * No imports and no "use client": plain strings.
 */

/* -- Surfaces -------------------------------------------------- */

/** A card: a table, a chart, a block of figures. */
export const PANEL = "rounded-[16px] border border-line bg-surface"

/** A card that is itself a link or a button: raised, sinks when pressed. */
export const TILE =
  "rounded-[16px] border border-line bg-surface no-underline shadow-[0_3px_0_var(--line)] outline-none transition-[transform,box-shadow,background-color] duration-75 hover:bg-sunken focus-visible:ring-2 focus-visible:ring-teal active:translate-y-[2px] active:shadow-[0_1px_0_var(--line)] motion-reduce:transition-none"

/** An inset block INSIDE a panel - a mini stat, a webhook readout. */
export const INSET = "rounded-[12px] border border-line bg-sunken"

/** A table header cell's type. */
export const TABLE_HEAD =
  "text-left text-[11px] font-bold uppercase tracking-[0.06em] text-ink-muted"

/** The hairline between two rows of data. */
export const ROW_LINE = "border-line"

/** A card title inside a panel. */
export const CARD_TITLE = "text-[16px] font-bold leading-[1.35] text-ink"

/** The line of explanation under a card title. */
export const CARD_SUBTITLE = "mt-1 text-[13px] leading-[1.45] text-ink-muted"

/** The initial of an account, in a plain circle. */
export const INITIAL =
  "flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[var(--teal-tint)] text-[13px] font-bold text-[var(--accent-ink)]"

/* -- Controls -------------------------------------------------- */

/** A secondary control: refresh, export, a link to another admin screen. */
export const ADMIN_BUTTON = "bs-btn bs-btn-s bs-btn-sm flex-none"

/** The one filled control on a screen. */
export const ADMIN_PRIMARY = "bs-btn bs-btn-p bs-btn-sm flex-none"

/** A text field, 36 px like the buttons beside it. */
export const ADMIN_FIELD =
  "h-9 rounded-[10px] border border-line-strong bg-surface px-3 text-[13.5px] text-ink-body outline-none transition-colors focus-visible:border-teal focus-visible:shadow-[0_0_0_3px_var(--teal-tint)] disabled:opacity-60"

/** A segmented row of options (filters, the period switch). */
export const SEG_TRACK = "bs-seg max-w-full flex-wrap"
export const SEG_ITEM = "gap-1.5 whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-teal"
export const SEG_ON = "bs-on"
export const SEG_OFF = "hover:text-ink"

/** The small back link above a sub-screen. */
export const BACK_LINK = "bs-link -ml-[3px] inline-flex items-center gap-1"

/* -- Status and series colours ---------------------------------- */

/*
 * Literal hues cannot follow the token flip, so each is a custom property with
 * a light value (drawn for white) and a dark value (one step up the scale, so
 * it still clears 4.5:1 on the dark surface). Put HUE_VARS on the page's (or
 * card's) outer element; everything inside reads the variables.
 */
export const HUE_VARS =
  "[--ad-warn:#B45309] [--ad-danger:#DC2626] [--ad-good:#047857] [--ad-teal:#0D9488] [--ad-sky:#0284C7] [--ad-violet:#7C3AED] dark:[--ad-warn:#FBBF24] dark:[--ad-danger:#F87171] dark:[--ad-good:#34D399] dark:[--ad-teal:#2DD4BF] dark:[--ad-sky:#38BDF8] dark:[--ad-violet:#C4B5FD]"

/** Something needs attention but nothing is broken: "zegt op", a paused plan. */
export const WARN = "var(--ad-warn)"

/** Something is wrong and costs money or access: a missed webhook, a mismatch. */
export const DANGER = "var(--ad-danger)"

/** Confirmed good, money in: reconciled, entitled, revenue. */
export const GOOD = "var(--ad-good)"

/** The brand series in a chart. */
export const SERIES_TEAL = "var(--ad-teal)"

/** A neutral second series in a chart, never a status. */
export const SERIES_SKY = "var(--ad-sky)"

/** A neutral third series in a chart, never a status. */
export const SERIES_VIOLET = "var(--ad-violet)"

/** `color` at the given alpha, for a tinted ground behind that same hue. */
export const tint = (color: string, pct: number) => `color-mix(in srgb, ${color} ${pct}%, transparent)`

/**
 * "Laatst actief" wording, shared by the users card on /beheer and the table on
 * /beheer/gebruikers so both read the same: minutes, hours, days, then a date.
 */
export function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const m = Math.floor(diff / 60000)
  if (m < 1) return "nu"
  if (m < 60) return `${m} min geleden`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h} u geleden`
  const d = Math.floor(h / 24)
  if (d < 30) return `${d} dag${d === 1 ? "" : "en"} geleden`
  return new Date(iso).toLocaleDateString("nl-NL", { day: "numeric", month: "short", year: "numeric" })
}

/** Active "now" is anything inside the last day - the green dot next to "Laatst actief". */
export function isRecentlyActive(iso: string | null | undefined): boolean {
  if (!iso) return false
  return Date.now() - new Date(iso).getTime() < 24 * 60 * 60 * 1000
}

import { tr } from "../../lib/i18n";
import { ChevronRight } from "lucide-react"
import { FriendAvatar } from "./FriendAvatar"
import { FriendLink } from "./FriendLink"

/** The pieces every Vriendenkring card is made of (design WebVriendenkring / WebVriend). */

/** The wide content with a 360 px side column, on every tab. */
export const GRID = "grid items-start gap-[22px] min-[1101px]:grid-cols-[minmax(0,1fr)_360px]"
export const PANEL = "bs-card p-0"
/** A row in a panel: a hairline on top, 64 px high. */
export const ROW = "flex min-h-16 items-center gap-3 border-t border-line px-[18px] py-2.5"
/** A row that is a link as a whole. */
export const ROW_LINK = `${ROW} no-underline outline-none transition-colors hover:bg-sunken focus-visible:bg-sunken`
export const NAME = "block truncate font-bold text-ink no-underline outline-none hover:underline focus-visible:underline"
export const TEXT_BTN = "flex-none text-[13.5px] font-bold text-[var(--accent-ink)] outline-none hover:underline focus-visible:underline"

export function PanelHead({ title, aside, description }: { title: React.ReactNode; aside?: React.ReactNode; description?: string }) {
  return (
    <div className="px-[18px] py-3">
      <div className="flex items-baseline gap-3">
        <h2 className="bs-h3 min-w-0 flex-1 text-ink">{title}</h2>
        {aside}
      </div>
      {description ? <p className="bs-meta mt-0.5">{description}</p> : null}
    </div>
  )
}

/** A whole row to somebody's profile: face, name, maybe a line, a chevron. */
export function FriendRowLink({
  person,
  sub,
  aside,
}: {
  person: { userId: string; name: string; image?: string | null }
  sub?: string
  aside?: React.ReactNode
}) {
  return (
    <FriendLink person={person} className={ROW_LINK}>
      <FriendAvatar name={person.name} image={person.image} size={40} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[14.5px] font-bold text-ink">{person.name || tr("components.friends.ui.een-lezer")}</span>
        {sub ? <span className="bs-meta block truncate">{sub}</span> : null}
      </span>
      {aside}
      <ChevronRight size={20} className="flex-none text-ink-muted" />
    </FriendLink>
  )
}

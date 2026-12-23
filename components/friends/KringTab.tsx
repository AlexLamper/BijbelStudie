"use client"

import { useEffect, useState } from "react"
import { ChevronDown, ChevronRight, SearchX } from "lucide-react"
import StreakPill from "../kit/StreakPill"
import { friendsClient } from "../../lib/friends/client"
import type { BlockedUser, FriendRequestsResponse, FriendRequestView, FriendSummary, PersonResult } from "../../lib/friends/types"
import { FriendAvatar } from "./FriendAvatar"
import { FriendLink } from "./FriendLink"
import { FriendRequestRow } from "./FriendRequestRow"
import { InviteFriendsCard } from "./InviteFriendsCard"
import { PersonRow } from "./PersonRow"
import { SearchField } from "./SearchField"

/** "Je vrienden": who waits for an answer, the kring with a filter, and who to add. The app's friends_kring_tab.dart. */

const MONTHS = [
  "januari", "februari", "maart", "april", "mei", "juni",
  "juli", "augustus", "september", "oktober", "november", "december",
]
const fold = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
const first = (r: FriendRequestView) => r.user.name.trim().split(" ")[0] || "Iemand"
export const LIST = "divide-y divide-line overflow-hidden rounded-card border border-line bg-surface"

/** From 1101 px the same rows are loose cards in as many columns as fit; below that they are LIST. */
export const CARDS =
  "max-[1100px]:divide-y max-[1100px]:divide-line max-[1100px]:overflow-hidden max-[1100px]:rounded-card max-[1100px]:border max-[1100px]:border-line max-[1100px]:bg-surface min-[1101px]:grid min-[1101px]:grid-cols-[repeat(auto-fill,minmax(var(--card-min,340px),1fr))] min-[1101px]:gap-3 min-[1101px]:[&>*]:overflow-hidden min-[1101px]:[&>*]:rounded-card min-[1101px]:[&>*]:border min-[1101px]:[&>*]:border-line min-[1101px]:[&>*]:bg-surface"
/** The wide content with a side column, the same on every tab. */
export const WITH_ASIDE =
  "min-[1101px]:grid-cols-[minmax(0,1fr)_380px] min-[1101px]:gap-7 min-[1700px]:grid-cols-[minmax(0,1fr)_420px]"

export function Heading({ title, aside, description }: { title: string; aside?: React.ReactNode; description?: string }) {
  return (
    <div className="px-1">
      <div className="flex items-baseline gap-3">
        <h2 className="min-w-0 flex-1 text-[17px] font-bold text-ink">{title}</h2>
        {aside}
      </div>
      {description ? <p className="mt-0.5 text-[13px] text-ink-muted">{description}</p> : null}
    </div>
  )
}

/** Waiting requests in one line; a click opens the rows to answer them. */
function RequestBanner({ incoming, onChanged }: { incoming: FriendRequestView[]; onChanged: () => void }) {
  const [open, setOpen] = useState(false)
  const [a, b] = incoming
  const line =
    incoming.length === 1
      ? `${first(a)} wacht op je`
      : incoming.length === 2
        ? `${first(a)} en ${first(b)} wachten op je`
        : `${first(a)}, ${first(b)} en ${incoming.length - 2} anderen wachten op je`
  return (
    <section className="overflow-hidden rounded-card border border-line bg-surface">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full items-center gap-4 px-4 py-3.5 text-left outline-none hover:bg-line-soft focus-visible:bg-line-soft">
        <span className="flex flex-none">
          <span className={b ? "z-[1] rounded-full border-[2.5px] border-surface" : ""}><FriendAvatar name={a.user.name} image={a.user.image} size={44} /></span>
          {b ? <span className="-ml-5 mt-[2.5px]"><FriendAvatar name={b.user.name} image={b.user.image} size={44} /></span> : null}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2 text-[15px] font-semibold text-ink">
            <span className="truncate">Vriendschapsverzoeken</span>
            <span className="grid h-[22px] min-w-[22px] place-items-center rounded-full bg-teal px-1.5 text-[12px] font-bold tabular-nums text-white">{incoming.length}</span>
          </span>
          <span className="block truncate text-[13px] text-ink-muted">{line}</span>
        </span>
        <ChevronDown size={20} className={`flex-none text-ink-muted transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open ? (
        <div className="divide-y divide-line border-t border-line">
          {incoming.map((r) => <FriendRequestRow key={r.id} request={r} direction="incoming" onChanged={onChanged} />)}
        </div>
      ) : null}
    </section>
  )
}

export function KringTab({
  friends,
  requests,
  loading,
  onChanged,
  onDiscover,
}: {
  friends: FriendSummary[]
  requests: FriendRequestsResponse | null
  loading: boolean
  onChanged: () => void
  onDiscover: () => void
}) {
  const [query, setQuery] = useState("")
  const [known, setKnown] = useState<FriendSummary[]>([])
  const [readers, setReaders] = useState<PersonResult[]>([])
  const [blocked, setBlocked] = useState<BlockedUser[]>([])

  useEffect(() => {
    let alive = true
    void friendsClient.suggestions().then((r) => alive && r.ok && setKnown(r.data.suggestions))
    void friendsClient.people().then((r) => alive && r.ok && setReaders(r.data.people))
    void friendsClient.settings().then((r) => alive && r.ok && setBlocked(r.data.blocked ?? []))
    return () => {
      alive = false
    }
  }, [])

  const incoming = requests?.incoming ?? []
  const outgoing = requests?.outgoing ?? []
  const needle = fold(query.trim())
  const shown = needle ? friends.filter((f) => fold(f.name).includes(needle)) : friends

  // People they may know first, topped up with other readers.
  const kring = new Set(friends.map((f) => f.userId))
  const suggestions = known.filter((p) => !kring.has(p.userId)).slice(0, 8)
  const seen = new Set([...kring, ...suggestions.map((p) => p.userId)])
  const others = readers.filter((p) => p.relation === "none" && !seen.has(p.id)).slice(0, 8 - suggestions.length)

  const showMore = !needle && suggestions.length + others.length > 0
  const hasMain = loading || incoming.length > 0 || friends.length > 0 || showMore

  async function unblock(userId: string) {
    const result = await friendsClient.unblock(userId)
    if (result.ok) setBlocked((rows) => rows.filter((row) => row.userId !== userId))
  }

  return (
    <div className={`grid gap-6 min-[1101px]:items-start ${hasMain ? WITH_ASIDE : ""}`}>
      {hasMain ? (
      <div className="flex min-w-0 flex-col gap-6">
      {incoming.length > 0 ? <RequestBanner incoming={incoming} onChanged={onChanged} /> : null}

      {loading ? <div className="skeleton-pulse h-[216px] rounded-card bg-line" /> : null}
      {friends.length > 0 ? (
        <>
          <SearchField value={query} onChange={setQuery} placeholder="Zoek in je vrienden" />
          <section>
            <Heading title="Je kring" aside={<span className="text-[13px] tabular-nums text-ink-muted">{shown.length === 1 ? "1 vriend" : `${shown.length} vrienden`}</span>} />
            {shown.length === 0 ? (
              <div className="mt-3 flex flex-col items-center gap-2 rounded-card border border-line bg-surface p-6 text-center">
                <SearchX size={26} className="text-ink-faint" />
                <p className="text-[15px] font-semibold text-ink">Geen vrienden gevonden voor &ldquo;{query.trim()}&rdquo;</p>
                <button type="button" onClick={() => setQuery("")} className="mt-1 h-10 rounded-btn border border-line px-4 text-[14px] font-semibold text-ink">Wis zoekopdracht</button>
              </div>
            ) : (
              <ul className={`${CARDS} mt-3`}>
                {shown.map((friend) => {
                  const name = friend.name.trim() || "Een vriend"
                  const since = friend.friendsSince ? new Date(friend.friendsSince) : null
                  return (
                    <li key={friend.userId}>
                      <FriendLink person={friend} className="flex min-h-[72px] items-center gap-3.5 px-4 py-3 no-underline outline-none hover:bg-line-soft focus-visible:bg-line-soft">
                        <FriendAvatar name={friend.name} image={friend.image} size={44} />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[15px] font-semibold text-ink">{name}</span>
                          <span className="block truncate text-[13px] text-ink-muted">
                            {since ? `Vrienden sinds ${MONTHS[since.getMonth()]} ${since.getFullYear()}` : "Leest mee"}
                          </span>
                        </span>
                        {friend.streak > 0 ? <StreakPill streak={friend.streak} /> : null}
                        <ChevronRight size={20} className="flex-none text-ink-muted" />
                      </FriendLink>
                    </li>
                  )
                })}
              </ul>
            )}
          </section>
        </>
      ) : null}

      {showMore ? (
        <section>
          <Heading
            title={suggestions.length === 0 ? "Andere lezers" : "Mensen die je misschien kent"}
            aside={<button type="button" onClick={onDiscover} className="text-[14px] font-semibold text-teal-dark hover:underline dark:text-teal-400">Meer</button>}
          />
          <div className={`${CARDS} mt-3`}>
            {suggestions.map((p) => <PersonRow key={p.userId} person={{ ...p, id: p.userId }} onChanged={onChanged} />)}
            {others.map((p) => <PersonRow key={p.id} person={p} onChanged={onChanged} />)}
          </div>
        </section>
      ) : null}

      </div>
      ) : null}

      <div className="flex min-w-0 flex-col gap-6">
      {outgoing.length > 0 ? (
        <section>
          <Heading title="Verstuurd" />
          <div className={`${LIST} mt-3`}>
            {outgoing.map((r) => <FriendRequestRow key={r.id} request={r} direction="outgoing" onChanged={onChanged} />)}
          </div>
        </section>
      ) : null}

      <InviteFriendsCard onJoined={onChanged} wide={!hasMain} />

      {blocked.length > 0 ? (
        <section>
          <Heading title="Geblokkeerd" description="Jullie zien elkaars berichten en verzoeken niet, aan beide kanten." />
          <ul className={`${LIST} mt-3`}>
            {blocked.map((person) => (
              <li key={person.userId} className="flex items-center gap-3 px-4 py-2.5">
                <FriendAvatar name={person.name} image={person.image} size={40} />
                <span className="min-w-0 flex-1 truncate text-[14px] font-semibold text-ink">{person.name || "Een lezer"}</span>
                <button type="button" onClick={() => void unblock(person.userId)} className="h-10 rounded-btn border border-line px-3.5 text-[14px] font-semibold text-ink">Deblokkeren</button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      </div>
    </div>
  )
}

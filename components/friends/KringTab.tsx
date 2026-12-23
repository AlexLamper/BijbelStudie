"use client"

import { useEffect, useState } from "react"
import { ChevronDown, SearchX } from "lucide-react"
import { btn } from "../kit/Btn"
import { StreakFlame } from "../kit/StreakIcons"
import { friendsClient } from "../../lib/friends/client"
import type { BlockedUser, FriendRequestsResponse, FriendRequestView, FriendSummary, PersonResult } from "../../lib/friends/types"
import { FriendAvatar } from "./FriendAvatar"
import { FriendRequestRow } from "./FriendRequestRow"
import { InviteFriendsCard } from "./InviteFriendsCard"
import { PersonRow } from "./PersonRow"
import { SearchField } from "./SearchField"
import { FriendRowLink, GRID, PANEL, PanelHead, TEXT_BTN } from "./ui"

/** "Je vrienden": who waits for an answer, the kring with a filter, and who to add. The app's friends_kring_tab.dart. */

const MONTHS = [
  "januari", "februari", "maart", "april", "mei", "juni",
  "juli", "augustus", "september", "oktober", "november", "december",
]
const fold = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
const first = (r: FriendRequestView) => r.user.name.trim().split(" ")[0] || "Iemand"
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
    <section className={`${PANEL} overflow-hidden`}>
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full items-center gap-3.5 px-[18px] py-3.5 text-left outline-none hover:bg-sunken focus-visible:bg-sunken">
        <span className="flex flex-none">
          <span className={b ? "relative z-[1] rounded-full shadow-[0_0_0_2.5px_var(--surface)]" : ""}><FriendAvatar name={a.user.name} image={a.user.image} size={44} /></span>
          {b ? <span className="-ml-4"><FriendAvatar name={b.user.name} image={b.user.image} size={44} /></span> : null}
        </span>
        <span className="min-w-0 flex-1">
          <span className="bs-h3 flex items-center gap-2 text-ink">
            <span className="truncate">Vriendschapsverzoeken</span>
            <span className="grid h-[22px] min-w-[22px] place-items-center rounded-full bg-[#0F766E] px-1.5 text-[12px] font-bold tabular-nums text-white">{incoming.length}</span>
          </span>
          <span className="bs-meta block truncate">{line}</span>
        </span>
        <ChevronDown size={20} className={`flex-none text-ink-muted transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />
      </button>
      {open ? incoming.map((r) => <FriendRequestRow key={r.id} request={r} direction="incoming" onChanged={onChanged} />) : null}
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
    <div className={hasMain ? GRID : ""}>
      {hasMain ? (
        <div className="flex min-w-0 flex-col gap-3.5">
          {incoming.length > 0 ? <RequestBanner incoming={incoming} onChanged={onChanged} /> : null}

          {loading ? <div role="status" aria-label="Vrienden laden" className="skeleton-pulse h-[216px] rounded-card bg-line" /> : null}
          {friends.length > 0 ? (
            <>
              <SearchField value={query} onChange={setQuery} placeholder="Zoek in je vrienden" />
              <section className={`${PANEL} overflow-hidden`}>
                <PanelHead title="Je kring" aside={<span className="bs-meta tabular-nums">{shown.length === 1 ? "1 vriend" : `${shown.length} vrienden`}</span>} />
                {shown.length === 0 ? (
                  <div className="flex flex-col items-center gap-2.5 border-t border-line p-6 text-center">
                    <SearchX size={26} className="text-ink-faint" />
                    <p className="bs-h3 text-ink">Geen vrienden gevonden voor &ldquo;{query.trim()}&rdquo;</p>
                    <button type="button" onClick={() => setQuery("")} className={btn("s", "sm")}>Wis zoekopdracht</button>
                  </div>
                ) : (
                  shown.map((friend) => {
                    const since = friend.friendsSince ? new Date(friend.friendsSince) : null
                    return (
                      <FriendRowLink
                        key={friend.userId}
                        person={{ ...friend, name: friend.name.trim() || "Een vriend" }}
                        sub={since ? `Vrienden sinds ${MONTHS[since.getMonth()]} ${since.getFullYear()}` : "Leest mee"}
                        aside={
                          friend.streak > 0 ? (
                            <span aria-label={`Reeks van ${friend.streak} dagen`} className="inline-flex items-center gap-1 font-bold tabular-nums text-ink">
                              <StreakFlame size={20} />
                              {friend.streak}
                            </span>
                          ) : null
                        }
                      />
                    )
                  })
                )}
              </section>
            </>
          ) : null}

          {showMore ? (
            <section className={PANEL}>
              <PanelHead
                title={suggestions.length === 0 ? "Andere lezers" : "Mensen die je misschien kent"}
                aside={<button type="button" onClick={onDiscover} className={TEXT_BTN}>Meer</button>}
              />
              {suggestions.map((p) => <PersonRow key={p.userId} person={{ ...p, id: p.userId }} onChanged={onChanged} />)}
              {others.map((p) => <PersonRow key={p.id} person={p} onChanged={onChanged} />)}
            </section>
          ) : null}
        </div>
      ) : null}

      <div className="flex min-w-0 flex-col gap-3.5">
        {outgoing.length > 0 ? (
          <section className={PANEL}>
            <PanelHead title="Verstuurd" />
            {outgoing.map((r) => <FriendRequestRow key={r.id} request={r} direction="outgoing" onChanged={onChanged} />)}
          </section>
        ) : null}

        <InviteFriendsCard onJoined={onChanged} wide={!hasMain} />

        {blocked.length > 0 ? (
          <section className={PANEL}>
            <PanelHead title="Geblokkeerd" description="Jullie zien elkaars berichten en verzoeken niet, aan beide kanten." />
            <ul>
              {blocked.map((person) => (
                <li key={person.userId} className="flex min-h-16 items-center gap-3 border-t border-line px-[18px] py-2.5">
                  <FriendAvatar name={person.name} image={person.image} size={40} />
                  <span className="min-w-0 flex-1 truncate text-[14.5px] font-bold text-ink">{person.name || "Een lezer"}</span>
                  <button type="button" onClick={() => void unblock(person.userId)} className={btn("s", "sm", false, "mb-0")}>Deblokkeren</button>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </div>
  )
}

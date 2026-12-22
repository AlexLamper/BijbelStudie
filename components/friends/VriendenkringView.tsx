"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Card, Skeleton } from "../kit/primitives"
import { feedCursor, friendsClient } from "../../lib/friends/client"
import type { FriendPost, FriendRequestsResponse, FriendSummary } from "../../lib/friends/types"
import { FeedTimeline } from "./FeedTimeline"
import { FriendRequestRow } from "./FriendRequestRow"
import { FriendsStrip } from "./FriendsStrip"
import { InviteCard } from "./InviteCard"
import { InviteFriendsCard } from "./InviteFriendsCard"
import { Heading, KringTab, LIST } from "./KringTab"
import { PeopleTab } from "./PeopleTab"
import { SuggestionsCard } from "./SuggestionsCard"

/**
 * /vriendenkring in the app's three tabs (friends_screen.dart): Overzicht (the
 * faces of the kring, who you may know, the feed), Je vrienden and Ontdek.
 *
 * On a wide screen Overzicht puts the people to act on beside the feed; on a
 * phone they come first, as in the app.
 */
const TABS = [
  { key: "overzicht", label: "Overzicht" },
  { key: "vrienden", label: "Je vrienden" },
  { key: "ontdek", label: "Ontdek" },
] as const
type Tab = (typeof TABS)[number]["key"]

/** `FEED_PAGE_SIZE` in lib/friends/service.ts, which pulls in mongoose. */
const PAGE = 20

export function VriendenkringView() {
  const [tab, setTab] = useState<Tab>("overzicht")
  const [searching, setSearching] = useState(false)
  const [posts, setPosts] = useState<FriendPost[]>([])
  const [hasFriends, setHasFriends] = useState(false)
  const [hasMore, setHasMore] = useState(false)
  const [kring, setKring] = useState<FriendSummary[]>([])
  const [requests, setRequests] = useState<FriendRequestsResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState<string | null>(null)
  const [paging, setPaging] = useState(false)
  const scroller = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get("tab")
    const match = TABS.find((t) => t.key === asked)
    if (match) setTab(match.key)
  }, [])

  function open(next: Tab, search = false) {
    setTab(next)
    setSearching(search)
    scroller.current?.scrollTo({ top: 0 })
    const url = new URL(window.location.href)
    if (next === "overzicht") url.searchParams.delete("tab")
    else url.searchParams.set("tab", next)
    window.history.replaceState(null, "", `${url.pathname}${url.search}`)
  }

  const load = useCallback(async () => {
    const [feed, friends, open] = await Promise.all([
      friendsClient.feed({ limit: PAGE }),
      friendsClient.kring(),
      friendsClient.requests(),
    ])
    if (feed.ok) {
      setPosts(feed.data.posts)
      setHasFriends(feed.data.hasFriends)
      setHasMore(feed.data.posts.length >= PAGE)
    }
    setFailed(feed.ok ? null : feed.message)
    if (friends.ok) setKring(friends.data.friends)
    if (open.ok) setRequests(open.data)
    setLoading(false)
  }, [])
  useEffect(() => {
    void load().then(() => friendsClient.markSeen())
  }, [load])

  async function more() {
    const before = feedCursor(posts)
    if (paging || !before) return
    setPaging(true)
    const result = await friendsClient.feed({ limit: PAGE, before })
    setPaging(false)
    if (!result.ok) return
    setHasMore(result.data.posts.length >= PAGE)
    setPosts((rows) => {
      const seen = new Set(rows.map((row) => row.id))
      return [...rows, ...result.data.posts.filter((row) => !seen.has(row.id))]
    })
  }

  const incoming = requests?.incoming ?? []
  const index = TABS.findIndex((t) => t.key === tab)

  return (
    <div ref={scroller} className="flex-1 overflow-y-auto">
      <div className="sticky top-0 z-30 border-b border-line bg-surface">
        <div role="tablist" className="relative mx-auto flex h-12 max-w-[1080px] md:px-7">
          {TABS.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={tab === item.key}
              onClick={() => open(item.key)}
              className={`flex-1 truncate text-[15px] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal ${
                tab === item.key ? "font-bold text-teal-dark dark:text-teal-400" : "font-medium text-ink-muted hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] md:inset-x-7" aria-hidden="true">
            <span className="block h-full w-1/3 bg-teal transition-transform duration-200 ease-out motion-reduce:transition-none" style={{ transform: `translateX(${index * 100}%)` }} />
          </span>
        </div>
      </div>

      {tab === "overzicht" ? (
        <>
          <FriendsStrip friends={kring} onAdd={() => open("ontdek", true)} />
          <div className="mx-auto grid max-w-[1080px] gap-4 px-4 pb-10 pt-4 md:px-7 md:pt-6 min-[1101px]:grid-cols-[minmax(0,1fr)_380px] min-[1101px]:gap-7">
            <aside className="flex min-w-0 flex-col gap-4 min-[1101px]:col-start-2 min-[1101px]:row-start-1">
              {incoming.length > 0 ? (
                <section>
                  <Heading title={`Verzoeken (${incoming.length})`} />
                  <div className={`${LIST} mt-2.5`}>
                    {incoming.map((r) => <FriendRequestRow key={r.id} request={r} direction="incoming" onChanged={load} />)}
                  </div>
                </section>
              ) : null}
              <SuggestionsCard onAll={() => open("ontdek")} onChanged={load} />
              {/* Beside the feed there is room for the link; the app keeps it under Je vrienden. */}
              {kring.length > 0 ? <div className="max-[1100px]:hidden"><InviteCard onJoined={load} /></div> : null}
            </aside>
            <div className="min-w-0 min-[1101px]:col-start-1 min-[1101px]:row-start-1">
              {loading ? (
                <div className="flex flex-col gap-3" role="status" aria-label="Berichten laden">
                  <Skeleton className="h-[150px] w-full rounded-card" />
                  <Skeleton className="h-[150px] w-full rounded-card" />
                </div>
              ) : posts.length > 0 ? (
                <>
                  <FeedTimeline posts={posts} onChanged={load} />
                  {hasMore ? (
                    <button type="button" onClick={() => void more()} disabled={paging} className="press mt-3.5 h-11 w-full rounded-btn border border-line bg-surface text-[14px] font-semibold text-ink disabled:opacity-50">
                      {paging ? "Laden..." : "Meer laden"}
                    </button>
                  ) : null}
                </>
              ) : failed ? (
                <Card className="flex flex-col items-center gap-3 p-6 text-center">
                  <p className="text-[14px] text-ink-muted">{failed}</p>
                  <button type="button" onClick={() => void load()} className="h-10 rounded-btn border border-line px-4 text-[14px] font-semibold text-ink">Opnieuw proberen</button>
                </Card>
              ) : hasFriends || kring.length > 0 ? (
                <Card className="p-5 text-center">
                  <p className="text-[13.5px] text-ink-muted">
                    Nog niets te zien in je kring. Zodra iemand een studie afrondt of een tekst bewaart, staat het hier.
                  </p>
                </Card>
              ) : (
                <InviteFriendsCard onJoined={load} />
              )}
            </div>
          </div>
        </>
      ) : (
        <div className="mx-auto max-w-[720px] px-4 pb-10 pt-4 md:px-7 md:pt-6">
          {tab === "vrienden" ? (
            <KringTab friends={kring} requests={requests} loading={loading} onChanged={load} onDiscover={() => open("ontdek")} />
          ) : (
            <PeopleTab key={String(searching)} autoFocus={searching} onChanged={load} />
          )}
        </div>
      )}
    </div>
  )
}

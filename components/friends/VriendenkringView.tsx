"use client"

import { tr } from "../../lib/i18n";
import { useCallback, useEffect, useRef, useState } from "react"
import { btn } from "../kit/Btn"
import { PathArt } from "../learn/art/PathArt"
import { feedCursor, friendsClient } from "../../lib/friends/client"
import type { FriendPost, FriendRequestsResponse, FriendSummary } from "../../lib/friends/types"
import { FeedTimeline } from "./FeedTimeline"
import { FriendRequestRow } from "./FriendRequestRow"
import { InviteCard } from "./InviteCard"
import { InviteFriendsCard } from "./InviteFriendsCard"
import { KringTab } from "./KringTab"
import { PeopleTab } from "./PeopleTab"
import { SuggestionsCard } from "./SuggestionsCard"
import { GRID, PANEL, PanelHead } from "./ui"

/**
 * /vriendenkring in the app's three tabs (friends_screen.dart): Overzicht (who
 * you may know and the feed), Je vrienden and Ontdek.
 *
 * On a wide screen Overzicht puts the people to act on beside the feed; on a
 * narrow one they come first.
 */
const TABS = [
  { key: "overzicht", label: tr("components.friends.VriendenkringView.overzicht") },
  { key: "vrienden", label: tr("components.friends.VriendenkringView.je-vrienden") },
  { key: "ontdek", label: tr("components.friends.VriendenkringView.ontdek") },
] as const
type Tab = (typeof TABS)[number]["key"]

/** `FEED_PAGE_SIZE` in lib/friends/service.ts, which pulls in mongoose. */
const PAGE = 20

export function VriendenkringView() {
  const [tab, setTab] = useState<Tab>("overzicht")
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

  function open(next: Tab) {
    setTab(next)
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
  const friendly = hasFriends || kring.length > 0

  return (
    <div ref={scroller} className="flex-1 overflow-y-auto">
      <div className="sticky top-0 z-30 border-b border-line bg-surface px-7 max-md:px-0">
        <div role="tablist" aria-label={tr("components.friends.VriendenkringView.vriendenkring")} className="relative flex h-12 max-w-[540px]">
          {TABS.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={tab === item.key}
              onClick={() => open(item.key)}
              className={`flex-1 truncate text-[14px] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0D9488] ${
                tab === item.key ? "font-bold text-[var(--accent-ink)]" : "font-semibold text-ink-muted hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-px left-0 h-[3px] w-1/3 bg-[#0D9488] transition-transform duration-200 ease-out motion-reduce:transition-none"
            style={{ transform: `translateX(${index * 100}%)` }}
          />
        </div>
      </div>

      <div className="px-4 pb-10 pt-4 md:px-7 md:pt-[26px]">
        {tab === "overzicht" ? (
          <div className={`${GRID} min-[1101px]:has-[>aside:empty]:grid-cols-1`}>
            <aside className="flex min-w-0 flex-col gap-3.5 min-[1101px]:col-start-2 min-[1101px]:row-start-1 min-[1101px]:empty:hidden">
              {incoming.length > 0 ? (
                <section className={PANEL}>
                  <PanelHead title={tr("components.friends.VriendenkringView.verzoeken", { incoming: incoming.length })} />
                  {incoming.map((r) => <FriendRequestRow key={r.id} request={r} direction="incoming" onChanged={load} stacked />)}
                </section>
              ) : null}
              <SuggestionsCard onAll={() => open("ontdek")} onChanged={load} />
              {friendly ? <InviteCard onJoined={load} /> : null}
            </aside>
            <div className="min-w-0 min-[1101px]:col-start-1 min-[1101px]:row-start-1">
              {loading ? (
                <div className="flex flex-col gap-3.5" role="status" aria-label={tr("components.friends.VriendenkringView.berichten-laden")}>
                  <div className="skeleton-pulse h-[150px] rounded-card bg-line" />
                  <div className="skeleton-pulse h-[150px] rounded-card bg-line" />
                </div>
              ) : posts.length > 0 ? (
                <FeedTimeline
                  posts={posts}
                  onChanged={load}
                  footer={
                    hasMore ? (
                      <div className="border-t border-line p-1.5">
                        <button type="button" onClick={() => void more()} disabled={paging} className={btn("t", "md", true)}>
                          {paging ? tr("components.friends.VriendenkringView.laden") : tr("components.friends.VriendenkringView.meer-laden")}
                        </button>
                      </div>
                    ) : null
                  }
                />
              ) : failed ? (
                <div className="bs-card flex flex-col items-center gap-3 p-7 text-center">
                  <p className="bs-body">{failed}</p>
                  <button type="button" onClick={() => void load()} className={btn("s", "sm")}>{tr("components.friends.VriendenkringView.opnieuw-proberen")}</button>
                </div>
              ) : friendly ? (
                <div className="bs-card flex flex-col items-center gap-2.5 p-7 text-center">
                  <PathArt name="readingSill" size={128} />
                  <p className="bs-body max-w-[440px]">{tr("components.friends.VriendenkringView.nog-niets-te-zien-in-je")}</p>
                </div>
              ) : (
                <InviteFriendsCard onJoined={load} wide />
              )}
            </div>
          </div>
        ) : tab === "vrienden" ? (
          <KringTab friends={kring} requests={requests} loading={loading} onChanged={load} onDiscover={() => open("ontdek")} />
        ) : (
          <PeopleTab onChanged={load} />
        )}
      </div>
    </div>
  )
}

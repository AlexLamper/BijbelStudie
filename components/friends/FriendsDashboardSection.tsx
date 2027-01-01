"use client"

import { tr } from "../../lib/i18n";
import { useCallback, useEffect, useState } from "react"
import { SectionHeading, Skeleton } from "../kit/primitives"
import { friendsClient } from "../../lib/friends/client"
import type { FriendsFeed } from "../../lib/friends/types"
import { FeedTimeline } from "./FeedTimeline"
import { InviteFriendsCard } from "./InviteFriendsCard"

/**
 * "Bij je vrienden" on the dashboard: the two newest posts in the kring, in
 * the same timeline the Vriendenkring page uses, or the invitation when there is
 * no kring yet. Mirrors the app's Start tab, which shows the same two.
 *
 * Renders nothing at all while the feed has not answered yet - a reader with
 * friends must not see "nodig vrienden uit" flash by first.
 */
export function FriendsDashboardSection({ maxPosts = 2 }: { maxPosts?: number }) {
  const [feed, setFeed] = useState<FriendsFeed | null>(null)
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    const result = await friendsClient.feed({ limit: maxPosts })
    if (result.ok) setFeed(result.data)
    setLoading(false)
  }, [maxPosts])

  useEffect(() => {
    load()
  }, [load])

  const posts = feed ? feed.posts.slice(0, maxPosts) : []

  return (
    <>
      <SectionHeading title={tr("components.friends.FriendsDashboardSection.bij-je-vrienden")} action={{ label: tr("components.friends.FriendsDashboardSection.alles-bekijken"), href: "/vriendenkring" }} />
      {loading ? (
        <Skeleton className="h-28 w-full rounded-card" />
      ) : posts.length > 0 ? (
        <FeedTimeline posts={posts} onChanged={load} />
      ) : (
        <InviteFriendsCard onJoined={load} />
      )}
    </>
  )
}

"use client"

import { useCallback, useEffect, useState } from "react"

/**
 * The badges earned since this device last showed the profile, one at a time.
 * Only remembers on this device which ids were seen; the first visit celebrates
 * nothing.
 */
export function useNewBadges(userId: string | undefined, earned: string[] | undefined) {
  const [queue, setQueue] = useState<string[]>([])
  const list = earned?.join(",")

  useEffect(() => {
    if (!userId || list === undefined) return
    const ids = list ? list.split(",") : []
    const key = `bs.beloningen.gezien.${userId}`
    try {
      const before: unknown = JSON.parse(window.localStorage.getItem(key) ?? "null")
      window.localStorage.setItem(key, JSON.stringify(ids))
      if (Array.isArray(before)) {
        const fresh = ids.filter(id => !before.includes(id))
        if (fresh.length) setQueue(fresh)
      }
    } catch {
      // Private mode: nothing to compare with.
    }
  }, [userId, list])

  const next = useCallback(() => setQueue(q => q.slice(1)), [])
  return { badge: queue[0] as string | undefined, next }
}

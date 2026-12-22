"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { friendsClient, mutualLabel } from "../../lib/friends/client"
import type { PersonRelation } from "../../lib/friends/types"
import { FriendAvatar } from "./FriendAvatar"
import { FriendLink } from "./FriendLink"

export const ADD_BUTTON =
  "press inline-flex h-10 flex-none items-center justify-center gap-1.5 rounded-btn bg-teal px-3.5 text-[14px] font-semibold text-white outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 disabled:opacity-60"
export const DONE_BUTTON =
  "inline-flex h-10 flex-none items-center justify-center gap-1.5 rounded-btn border border-line bg-surface px-3.5 text-[14px] font-semibold text-ink-muted"

/** Sends the request and remembers what came of it, so the row can say so. */
export function useRelation(id: string, start: PersonRelation, onChanged?: () => void) {
  const [relation, setRelation] = useState(start)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  async function act() {
    if (busy) return
    setBusy(true)
    setError(null)
    const received = relation === "requestReceived"
    // The server turns a request onto a waiting one into a friendship.
    const result = await friendsClient.invite({ userId: id })
    setBusy(false)
    if (!result.ok) {
      setError(result.message)
      return
    }
    setRelation(received ? "friend" : "requestSent")
    onChanged?.()
  }
  return { relation, busy, error, act }
}

/** One person: a face, a name, what you share, and the one thing you can do. */
export function PersonRow({
  person,
  onChanged,
}: {
  person: { id: string; name: string; image: string | null; mutualCount?: number; relation?: PersonRelation }
  onChanged?: () => void
}) {
  const { relation, busy, error, act } = useRelation(person.id, person.relation ?? "none", onChanged)
  const name = person.name.trim() || "Een lezer"
  const line = error ?? mutualLabel(person)
  return (
    <div className="flex items-center gap-3 px-3.5 py-2.5">
      <FriendLink person={{ userId: person.id }} name={name} className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-teal">
        <FriendAvatar name={person.name} image={person.image} size={40} />
      </FriendLink>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[14px] font-semibold text-ink">
          <FriendLink person={{ userId: person.id }}>{name}</FriendLink>
        </p>
        {line ? <p role={error ? "alert" : undefined} className={`truncate text-[12.5px] ${error ? "text-danger" : "text-ink-muted"}`}>{line}</p> : null}
      </div>
      {relation === "friend" ? (
        <span className="pr-1.5 text-[12.5px] text-ink-muted">Vriend</span>
      ) : relation === "requestSent" ? (
        <span className={DONE_BUTTON}>Verzonden</span>
      ) : relation === "requestReceived" ? (
        <button type="button" onClick={() => void act()} disabled={busy} className={ADD_BUTTON}>{busy ? "Bezig..." : "Accepteren"}</button>
      ) : (
        <button type="button" onClick={() => void act()} disabled={busy} className={ADD_BUTTON}>
          {busy ? "Versturen..." : <><Plus size={17} /> Toevoegen</>}
        </button>
      )}
    </div>
  )
}

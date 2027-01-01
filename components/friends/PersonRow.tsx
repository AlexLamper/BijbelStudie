"use client"

import { tr } from "../../lib/i18n";
import { useState } from "react"
import { X } from "lucide-react"
import { friendsClient, mutualLabel } from "../../lib/friends/client"
import type { PersonRelation } from "../../lib/friends/types"
import { btn } from "../kit/Btn"
import { FriendAvatar } from "./FriendAvatar"
import { FriendLink } from "./FriendLink"
import { NAME, ROW } from "./ui"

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
  onHide,
  line: shared,
}: {
  person: { id: string; name: string; image: string | null; mutualCount?: number; relation?: PersonRelation }
  onChanged?: () => void
  /** Given: a cross that hides this row. */
  onHide?: () => void
  /** Instead of the usual "gezamenlijke vrienden" line. */
  line?: string | null
}) {
  const { relation, busy, error, act } = useRelation(person.id, person.relation ?? "none", onChanged)
  const name = person.name.trim() || tr("components.friends.PersonRow.een-lezer")
  const line = error ?? (shared === undefined ? mutualLabel(person) : shared)
  return (
    <div className={ROW}>
      <FriendLink person={{ userId: person.id }} name={name} className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]">
        <FriendAvatar name={person.name} image={person.image} size={40} />
      </FriendLink>
      <div className="min-w-0 flex-1">
        <FriendLink person={{ userId: person.id }} className={NAME}>{name}</FriendLink>
        {line ? <p role={error ? "alert" : undefined} className={`bs-meta truncate ${error ? "text-danger" : ""}`}>{line}</p> : null}
      </div>
      {relation === "friend" ? (
        <span className="bs-meta">{tr("components.friends.PersonRow.vriend")}</span>
      ) : relation === "requestSent" ? (
        <span className="bs-meta">{onHide ? tr("components.friends.PersonRow.verstuurd") : tr("components.friends.PersonRow.verzonden")}</span>
      ) : busy ? (
        <span className="bs-meta">{tr("components.friends.PersonRow.versturen")}</span>
      ) : relation === "requestReceived" ? (
        <button type="button" onClick={() => void act()} className={btn("p", "sm", false, "mb-0")}>{tr("components.friends.PersonRow.accepteren")}</button>
      ) : (
        <button type="button" onClick={() => void act()} className={btn("s", "sm", false, "mb-0")}>{tr("components.friends.PersonRow.toevoegen")}</button>
      )}
      {onHide ? (
        <button type="button" onClick={onHide} aria-label={tr("components.friends.PersonRow.verberg", { name: name })} title={tr("components.friends.PersonRow.verberg-2")} className="-ml-1 -mr-2 grid h-9 w-7 flex-none place-items-center rounded-[10px] text-ink-muted outline-none hover:bg-line-soft focus-visible:ring-2 focus-visible:ring-[#0D9488]">
          <X size={16} />
        </button>
      ) : null}
    </div>
  )
}

"use client"

import { useEffect, useState } from "react"
import { Check, Plus, X } from "lucide-react"
import { friendsClient, mutualLabel } from "../../lib/friends/client"
import type { FriendSummary } from "../../lib/friends/types"
import { FriendAvatar } from "./FriendAvatar"
import { FriendLink } from "./FriendLink"
import { ADD_BUTTON, DONE_BUTTON, useRelation } from "./PersonRow"

/**
 * "Mensen die je misschien kent": friends of friends as a row of faces you can
 * scroll sideways, each with its own button and a cross to hide it. The app's
 * friend_suggestions_section.dart. The API has no "hide", so hidden people come
 * back on the next visit.
 *
 * Nothing at all while there is nobody to suggest or the call failed.
 */
function Person({ person, onHide, onChanged }: { person: FriendSummary; onHide: () => void; onChanged?: () => void }) {
  const { relation, busy, error, act } = useRelation(person.userId, "none", onChanged)
  const name = person.name.trim() || "Een lezer"
  const why = error ?? mutualLabel(person)?.replace("gezamenlijke vrienden", "vrienden samen").replace("gezamenlijke vriend", "vriend samen")
  return (
    <li className="flex w-[142px] flex-none flex-col items-center text-center">
      <span className="relative">
        <FriendLink person={person} name={name} className="block rounded-full outline-none focus-visible:ring-2 focus-visible:ring-teal">
          <FriendAvatar name={person.name} image={person.image} size={76} />
        </FriendLink>
        <button
          type="button"
          onClick={onHide}
          aria-label={`Verberg ${name}`}
          className="absolute -right-3 -top-1 grid h-6 w-6 place-items-center rounded-full border-2 border-surface bg-line text-ink-body outline-none after:absolute after:-inset-2.5 focus-visible:ring-2 focus-visible:ring-teal"
        >
          <X size={12} strokeWidth={2.5} />
        </button>
      </span>
      <p className="mt-2.5 w-full truncate text-[15px] font-semibold text-ink">{name}</p>
      {why ? <p className="w-full truncate text-[12.5px] text-ink-muted">{why}</p> : null}
      <span className="mt-auto w-full pt-3">
        {relation === "none" ? (
          <button type="button" onClick={() => void act()} disabled={busy} className={`${ADD_BUTTON} w-full`}>
            {busy ? "Versturen..." : <><Plus size={17} /> Toevoegen</>}
          </button>
        ) : (
          <span className={`${DONE_BUTTON} w-full`}><Check size={16} /> Verstuurd</span>
        )}
      </span>
    </li>
  )
}

export function SuggestionsCard({ onAll, onChanged }: { onAll: () => void; onChanged?: () => void }) {
  const [people, setPeople] = useState<FriendSummary[]>([])
  const [hidden, setHidden] = useState<string[]>([])

  useEffect(() => {
    let alive = true
    void friendsClient.suggestions().then((result) => {
      if (alive && result.ok) setPeople(result.data.suggestions)
    })
    return () => {
      alive = false
    }
  }, [])

  if (people.length === 0) return null
  const shown = people.filter((p) => !hidden.includes(p.userId))
  return (
    <section className="rounded-card border border-line bg-surface pb-4 pt-1.5">
      <div className="flex min-h-11 items-center pl-4 pr-1.5">
        <h2 className="flex-1 text-[15px] font-bold text-ink">Mensen die je misschien kent</h2>
        <button type="button" onClick={onAll} className="h-11 rounded-btn px-2.5 text-[14px] font-semibold text-teal-dark outline-none hover:underline focus-visible:ring-2 focus-visible:ring-teal dark:text-teal-400">
          Alles
        </button>
      </div>
      {shown.length === 0 ? (
        <div className="flex items-center pl-4 pr-1.5">
          <p className="flex-1 text-[15px] text-ink-muted">Je bent helemaal bij.</p>
          <button type="button" onClick={() => setHidden([])} className="h-10 px-2.5 text-[14px] font-semibold text-teal-dark dark:text-teal-400">Herstel</button>
        </div>
      ) : (
        <ul className="flex gap-2.5 overflow-x-auto px-4 pb-1 pt-2 [scrollbar-width:thin]">
          {shown.map((person) => (
            <Person key={person.userId} person={person} onHide={() => setHidden([...hidden, person.userId])} onChanged={onChanged} />
          ))}
        </ul>
      )}
    </section>
  )
}

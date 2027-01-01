"use client"

import { tr } from "../../lib/i18n";
import { useEffect, useState } from "react"
import { friendsClient, mutualLabel } from "../../lib/friends/client"
import type { FriendSummary } from "../../lib/friends/types"
import { PersonRow } from "./PersonRow"
import { PANEL, PanelHead, ROW, TEXT_BTN } from "./ui"

/**
 * "Mensen die je misschien kent": friends of friends, each with its own button
 * and a cross to hide it. The API has no "hide", so hidden people come back on
 * the next visit. Nothing at all while there is nobody or the call failed.
 */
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
    <section className={PANEL}>
      <PanelHead
        title={tr("components.friends.SuggestionsCard.mensen-die-je-misschien-kent")}
        aside={<button type="button" onClick={onAll} className={TEXT_BTN}>{tr("components.friends.SuggestionsCard.alles")}</button>}
      />
      {shown.length === 0 ? (
        <div className={ROW}>
          <p className="bs-body flex-1">{tr("components.friends.SuggestionsCard.je-bent-helemaal-bij")}</p>
          <button type="button" onClick={() => setHidden([])} className={`${TEXT_BTN} h-9`}>{tr("components.friends.SuggestionsCard.herstel")}</button>
        </div>
      ) : (
        shown.map((person) => (
          <PersonRow
            key={person.userId}
            person={{ ...person, id: person.userId }}
            line={mutualLabel(person)?.replace("gezamenlijke vrienden", "vrienden samen").replace("gezamenlijke vriend", "vriend samen") ?? null}
            onHide={() => setHidden([...hidden, person.userId])}
            onChanged={onChanged}
          />
        ))
      )}
    </section>
  )
}

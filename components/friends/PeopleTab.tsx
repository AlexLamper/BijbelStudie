"use client"

import { tr } from "../../lib/i18n";
import { useCallback, useEffect, useRef, useState } from "react"
import { RefreshCw, SearchX } from "lucide-react"
import { friendsClient } from "../../lib/friends/client"
import type { PersonResult } from "../../lib/friends/types"
import { btn } from "../kit/Btn"
import { InviteCard } from "./InviteCard"
import { PersonRow } from "./PersonRow"
import { SearchField } from "./SearchField"
import { GRID, PANEL, PanelHead } from "./ui"

/** "Ontdek": search readers by name, or browse. The app's friends_people_tab.dart. */
const PAUSE = 350

export function PeopleTab({ onChanged }: { onChanged: () => void }) {
  const [text, setText] = useState("")
  const [query, setQuery] = useState("")
  const [people, setPeople] = useState<PersonResult[] | null>(null)
  const [cursor, setCursor] = useState<string | null>(null)
  const [failed, setFailed] = useState<string | null>(null)
  const [paging, setPaging] = useState(false)
  /** The newest request; an answer to an older one is dropped. */
  const turn = useRef(0)

  useEffect(() => {
    // Typing waits for a pause, so a word is one request.
    const timer = setTimeout(() => setQuery(text.trim()), PAUSE)
    return () => clearTimeout(timer)
  }, [text])

  const load = useCallback(async (q: string) => {
    const mine = ++turn.current
    setPeople(null)
    setFailed(null)
    const result = await friendsClient.people({ q })
    if (mine !== turn.current) return
    if (!result.ok) {
      setFailed(result.message)
      return
    }
    setPeople(result.data.people)
    setCursor(result.data.nextCursor)
  }, [])
  useEffect(() => void load(query), [load, query])

  async function more() {
    if (paging || !cursor) return
    const mine = turn.current
    setPaging(true)
    const result = await friendsClient.people({ q: query, cursor })
    setPaging(false)
    if (mine !== turn.current || !result.ok) return
    setPeople((rows) => {
      const seen = new Set(rows?.map((p) => p.id))
      return [...(rows ?? []), ...result.data.people.filter((p) => !seen.has(p.id))]
    })
    setCursor(result.data.nextCursor)
  }

  return (
    <div className={GRID}>
      <div className="flex min-w-0 flex-col gap-3.5">
        <SearchField value={text} onChange={setText} placeholder={tr("components.friends.PeopleTab.zoek-op-naam")} />
        <section className={`${PANEL} overflow-hidden`}>
          <PanelHead title={query ? tr("components.friends.PeopleTab.resultaten") : tr("components.friends.PeopleTab.ontdek-mensen")} description={query ? undefined : tr("components.friends.PeopleTab.mensen-uit-de-kring-van-je")} />
          {failed ? (
            <div className="flex flex-col items-center gap-3 border-t border-line p-6 text-center">
              <p className="bs-body">{failed}</p>
              <button type="button" onClick={() => void load(query)} className={btn("s", "sm")}>
                <RefreshCw size={16} />{tr("components.friends.PeopleTab.opnieuw-proberen")}</button>
            </div>
          ) : people === null ? (
            <div className="px-[18px] pb-[18px]">
              <div role="status" aria-label={tr("components.friends.PeopleTab.mensen-laden")} className="skeleton-pulse h-[240px] rounded-card bg-line" />
            </div>
          ) : people.length === 0 ? (
            <div className="flex flex-col items-center gap-1.5 border-t border-line p-6 text-center">
              <SearchX size={26} className="text-ink-faint" />
              <p className="bs-h3 mt-1 text-ink">{query ? tr("components.friends.PeopleTab.niemand-gevonden") : tr("components.friends.PeopleTab.nog-niemand-om-te-laten-zien")}</p>
              <p className="bs-meta max-w-[340px]">
                {query
                  ? tr("components.friends.PeopleTab.er-is-niemand-met-die-naam")
                  : tr("components.friends.PeopleTab.kom-later-nog-eens-terug-of")}
              </p>
            </div>
          ) : (
            <>
              {people.map((person) => <PersonRow key={person.id} person={person} onChanged={onChanged} />)}
              {cursor ? (
                <div className="border-t border-line p-1.5">
                  <button type="button" onClick={() => void more()} disabled={paging} className={btn("t", "md", true)}>
                    {paging ? tr("components.friends.PeopleTab.laden") : tr("components.friends.PeopleTab.meer-laden")}
                  </button>
                </div>
              ) : null}
            </>
          )}
        </section>
      </div>
      <aside className="min-w-0">
        <InviteCard onJoined={onChanged} />
      </aside>
    </div>
  )
}

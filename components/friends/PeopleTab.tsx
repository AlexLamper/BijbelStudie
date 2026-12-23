"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { RefreshCw, SearchX } from "lucide-react"
import { friendsClient } from "../../lib/friends/client"
import type { PersonResult } from "../../lib/friends/types"
import { InviteCard } from "./InviteCard"
import { CARDS, Heading, WITH_ASIDE } from "./KringTab"
import { PersonRow } from "./PersonRow"
import { SearchField } from "./SearchField"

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
    <div className={`grid min-[1101px]:items-start ${WITH_ASIDE}`}>
    <div className="flex min-w-0 flex-col gap-5">
      <SearchField value={text} onChange={setText} placeholder="Zoek op naam" />
      <section>
        <Heading title={query ? "Resultaten" : "Ontdek mensen"} description={query ? undefined : "Mensen uit de kring van je vrienden en andere lezers."} />
        <div className="mt-3">
          {failed ? (
            <div className="flex flex-col items-center gap-3 rounded-card border border-line bg-surface p-6 text-center">
              <p className="text-[14px] text-ink-muted">{failed}</p>
              <button type="button" onClick={() => void load(query)} className="inline-flex h-11 items-center gap-2 rounded-btn border border-line px-4 text-[14px] font-semibold text-ink">
                <RefreshCw size={16} /> Opnieuw proberen
              </button>
            </div>
          ) : people === null ? (
            <div role="status" aria-label="Mensen laden" className="skeleton-pulse h-[240px] rounded-card bg-line" />
          ) : people.length === 0 ? (
            <div className="flex flex-col items-center gap-2 rounded-card border border-line bg-surface p-6 text-center">
              <SearchX size={26} className="text-ink-faint" />
              <p className="text-[15px] font-semibold text-ink">{query ? "Niemand gevonden" : "Nog niemand om te laten zien"}</p>
              <p className="max-w-[340px] text-[13.5px] text-ink-muted">
                {query
                  ? "Er is niemand met die naam. Controleer de spelling of zoek op een andere naam."
                  : "Kom later nog eens terug, of nodig iemand uit met je link of code."}
              </p>
            </div>
          ) : (
            <>
              <div className={CARDS}>
                {people.map((person) => <PersonRow key={person.id} person={person} onChanged={onChanged} />)}
              </div>
              {cursor ? (
                <button type="button" onClick={() => void more()} disabled={paging} className="press mt-3.5 h-11 w-full rounded-btn border border-line bg-surface text-[14px] font-semibold text-ink disabled:opacity-50">
                  {paging ? "Laden..." : "Meer laden"}
                </button>
              ) : null}
            </>
          )}
        </div>
      </section>
    </div>
    {/* As on Overzicht: only where there is room beside the list. */}
    <aside className="min-w-0 max-[1100px]:hidden"><InviteCard onJoined={onChanged} /></aside>
    </div>
  )
}

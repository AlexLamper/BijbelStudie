"use client"

import { refLabel } from "../../lib/i18n/books";
import { tr, rich } from "../../lib/i18n";
import React, { useCallback, useEffect, useState } from "react"
import Link from "next/link"

import { Btn } from "../../components/kit/Btn"
import { PathArt } from "../../components/learn/art/PathArt"
import { artForChapter } from "../../components/learn/art/artFor"
import { Skeleton } from "../../components/kit/primitives"
import type { SavedStudyCard } from "../../lib/savedStudies"

/**
 * The "Bewaard" tab on /notities: the studies saved earlier, on the study pages
 * that made way for the path. A card opens its Bible book on the path.
 *
 * One GET /api/v1/saved-studies?expand=1 resolves the ids server-side (studies
 * are static data, so no lookup per id). Removing uses the same POST the study
 * page uses - a `$pull` on `savedStudies` - optimistically, and puts the card
 * back where it was if the write fails.
 */
/** The drawing for a saved study: the one of its first chapter. */
function artName(passage: string): string {
  const m = /^(.*?)(?: (\d+)(?::.*)?)?$/.exec(passage)
  return artForChapter(m?.[1] ?? passage, Number(m?.[2] ?? 1))?.names[0] ?? "bookOpen"
}

export default function SavedStudies() {
  const [studies, setStudies] = useState<SavedStudyCard[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    try {
      setLoading(true)
      const res = await fetch("/api/v1/saved-studies?expand=1")
      const data = await res.json().catch(() => null)
      if (!res.ok || !data || !Array.isArray(data.studies)) throw new Error("load failed")
      setStudies(data.studies)
      setError(null)
    } catch {
      setError(tr("app.notities.SavedStudies.bewaarde-studies-konden-niet-worden-geladen"))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { void load() }, [load])

  async function unsave(study: SavedStudyCard) {
    const index = studies.findIndex(s => s.id === study.id)
    if (index === -1) return
    setStudies(prev => prev.filter(s => s.id !== study.id))
    setError(null)
    try {
      const res = await fetch("/api/v1/saved-studies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studyId: study.id, saved: false }),
      })
      if (!res.ok) throw new Error("unsave failed")
    } catch {
      setStudies(prev => {
        if (prev.some(s => s.id === study.id)) return prev
        const next = [...prev]
        next.splice(Math.min(index, next.length), 0, study)
        return next
      })
      setError(tr("app.notities.SavedStudies.kon-niet-worden-verwijderd-uit-je", { title: refLabel(study.title) }))
    }
  }

  if (loading) {
    return (
      <div role="status" aria-label={tr("app.notities.SavedStudies.bewaarde-studies-laden")} className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-3.5 p-5">
        {[1, 2, 3].map(i => <Skeleton key={i} className="h-[150px] rounded-card" />)}
      </div>
    )
  }

  return (
    <div>
      {error && (
        <div role="alert" className="border-b border-line px-5 py-4 text-[13.5px] text-danger">
          {error}
        </div>
      )}

      {studies.length === 0 ? (
        !error && (
          <div className="flex flex-col items-center gap-2 px-5 py-11 text-center">
            <PathArt name="trail" size={104} />
            <h2 className="bs-h3">{tr("app.notities.SavedStudies.nog-geen-bewaarde-studies")}</h2>
            <p className="bs-meta">{tr("app.notities.SavedStudies.je-volgt-een-bijbelboek-op-je")}</p>
            <Btn kind="s" href="/studies" className="mt-2 no-underline">{tr("app.notities.SavedStudies.naar-je-pad")}</Btn>
          </div>
        )
      ) : (
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-3.5 p-5">
          {studies.map(study => {
            const lessons = `${study.lessonCount} ${study.lessonCount === 1 ? tr("app.notities.SavedStudies.les") : tr("app.notities.SavedStudies.lessen")}`
            return (
              <li key={study.id} className="bs-tile flex min-w-0 flex-col p-3.5">
                <Link href={`/studies/${study.id}`} className="block min-w-0 flex-1 no-underline">
                  <PathArt name={artName(study.passage)} size={96} className="mx-auto" />
                  <h3 className="bs-h3 mt-2 line-clamp-2">{refLabel(study.title)}</h3>
                  <p className="bs-small">{rich(tr("app.notities.SavedStudies.min"), { kind: study.kind, lessons: lessons, avgMinutes: study.avgMinutes })}</p>
                  <p className="bs-small truncate">{refLabel(study.passage)}</p>
                </Link>
                <button
                  type="button"
                  onClick={() => void unsave(study)}
                  aria-label={tr("app.notities.SavedStudies.niet-meer-bewaren", { title: refLabel(study.title) })}
                  className="bs-btn bs-btn-t bs-btn-sm -ml-3.5 mt-2 self-start"
                >{tr("app.notities.SavedStudies.niet-meer-bewaren-2")}</button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

"use client"

import { useState } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { Check, Copy, Ellipsis, Info, Search, X } from "lucide-react"
import { languageLabel, shortCode, sortVersions, versionFacts, versionLine, type BibleVersion } from "../../lib/bibleVersions"

/**
 * "Vertalingen": every translation with its code on a tile, a short line and
 * its name; what else there is to know waits behind the dots. The app's
 * source_picker_sheet.dart. The other languages wait behind "Meer vertalingen".
 */
export default function VersionPicker({
  versions,
  current,
  onPick,
  children,
}: {
  versions: BibleVersion[]
  current: string | null
  onPick: (id: string) => void
  /** The button that opens it. */
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(false)
  const [searching, setSearching] = useState(false)
  const [query, setQuery] = useState("")
  const [all, setAll] = useState(false)
  const [about, setAbout] = useState<string | null>(null)

  const needle = query.trim().toLowerCase()
  const found = sortVersions(versions).filter((v) => `${v.name} ${shortCode(v)} ${languageLabel(v)}`.toLowerCase().includes(needle))
  const language = found[0]?.language
  const shown = needle || all ? found : found.filter((v) => v.language === language || v.id === current)

  function change(next: boolean) {
    setOpen(next)
    if (next) return
    setSearching(false)
    setQuery("")
    setAll(false)
    setAbout(null)
  }

  const round = "grid h-11 w-11 flex-none place-items-center rounded-full text-ink-body outline-none hover:bg-line-soft focus-visible:ring-2 focus-visible:ring-teal"
  return (
    <Dialog.Root open={open} onOpenChange={change}>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[110] bg-slate-900/45" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-x-0 bottom-0 z-[111] flex max-h-[88dvh] flex-col rounded-t-[20px] bg-surface text-ink outline-none md:inset-auto md:left-1/2 md:top-1/2 md:max-h-[min(720px,calc(100dvh-3rem))] md:w-[460px] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-[20px] md:shadow-xl"
        >
          <div className="flex h-16 flex-none items-center gap-1 pl-6 pr-3 pt-2">
            <Dialog.Title className={searching ? "sr-only" : "min-w-0 flex-1 text-[21px] font-bold"}>Vertalingen</Dialog.Title>
            {searching ? (
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Zoek een vertaling"
                aria-label="Zoek een vertaling"
                className="h-11 min-w-0 flex-1 rounded-[12px] border-0 bg-line-soft px-3.5 text-[16px] text-ink outline-none focus-visible:ring-2 focus-visible:ring-teal"
              />
            ) : (
              <button type="button" onClick={() => setSearching(true)} aria-label="Zoek een vertaling" className={round}>
                <Search size={21} />
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (!searching) return change(false)
                setSearching(false)
                setQuery("")
              }}
              aria-label={searching ? "Zoeken sluiten" : "Sluiten"}
              className={round}
            >
              <X size={22} />
            </button>
          </div>
          <ul className="min-h-0 flex-1 overflow-y-auto px-3 pb-6">
            {shown.map((v) => {
              const on = v.id === current
              const code = shortCode(v)
              const facts = versionFacts(v.id)
              return (
                <li key={v.id}>
                  <div className="flex items-center">
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        onPick(v.id)
                        change(false)
                      }}
                      className="flex min-w-0 flex-1 items-center gap-4 rounded-[16px] py-[9px] pl-3 pr-1 text-left outline-none hover:bg-line-soft focus-visible:ring-2 focus-visible:ring-teal"
                    >
                      <span
                        className={`grid h-[60px] w-[60px] flex-none place-items-center rounded-[12px] font-lora font-semibold ${code.length > 4 ? "text-[14px]" : "text-[18px]"} ${
                          on ? "bg-teal/10 text-teal-dark dark:text-teal-400" : "bg-line-soft text-ink-body"
                        }`}
                      >
                        {code}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13px] text-ink-muted">{versionLine(v)}</span>
                        <span className="block text-[17px] font-semibold leading-[1.3] text-ink">{v.name}</span>
                      </span>
                      {on ? <Check size={21} strokeWidth={2.4} className="flex-none text-teal" /> : null}
                    </button>
                    <button type="button" onClick={() => setAbout(about === v.id ? null : v.id)} aria-expanded={about === v.id} aria-label={`Meer over ${v.name}`} className={`${round} text-ink-muted`}>
                      <Ellipsis size={20} />
                    </button>
                  </div>
                  {about === v.id ? (
                    <div className="mx-3 mb-2 mt-1 flex flex-col gap-2.5 rounded-[14px] bg-line-soft px-4 py-3 text-[14px] leading-[1.45] text-ink-body">
                      {facts.attribution ? <p className="flex gap-3"><Info size={18} className="mt-px flex-none text-ink-muted" />{facts.attribution}</p> : null}
                      <p className="flex gap-3"><Copy size={18} className="mt-px flex-none text-ink-muted" />{facts.copy}</p>
                    </div>
                  ) : null}
                </li>
              )
            })}
            {shown.length === 0 ? <li className="px-3 py-8 text-center text-[14px] text-ink-muted">Geen vertalingen gevonden. Probeer een andere naam of afkorting.</li> : null}
            {shown.length < found.length ? (
              <li className="pt-4 text-center">
                <button type="button" onClick={() => setAll(true)} className="press rounded-full bg-line-soft px-6 py-3.5 text-[15px] font-semibold text-ink outline-none hover:bg-line focus-visible:ring-2 focus-visible:ring-teal">
                  Meer vertalingen
                </button>
              </li>
            ) : null}
          </ul>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

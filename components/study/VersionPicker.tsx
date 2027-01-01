"use client"

import { tr } from "../../lib/i18n";
import { useState } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { Check, Copy, Ellipsis, Info, Search, X } from "lucide-react"
import { languageLabel, shortCode, sortVersions, versionFacts, versionLine, type BibleVersion } from "../../lib/bibleVersions"
import { cn } from "../../lib/utils"
import { btn } from "../kit/Btn"
import s from "./reader.module.css"

/**
 * "Vertalingen": every translation with its code on a tile, a short line and
 * its name; what else there is to know waits behind the dots. The other
 * languages wait behind "Meer vertalingen".
 */
export function VersionList({
  versions,
  current,
  onPick,
  onClose,
  title,
  listClassName = "max-h-[456px]",
}: {
  versions: BibleVersion[]
  current: string | null
  onPick: (id: string) => void
  onClose: () => void
  /** The heading, so a dialog can name itself with it. */
  title: React.ReactNode
  listClassName?: string
}) {
  const [searching, setSearching] = useState(false)
  const [query, setQuery] = useState("")
  const [all, setAll] = useState(false)
  const [about, setAbout] = useState<string | null>(null)

  const needle = query.trim().toLowerCase()
  const found = sortVersions(versions).filter((v) => `${v.name} ${shortCode(v)} ${languageLabel(v)}`.toLowerCase().includes(needle))
  const language = sortVersions(versions)[0]?.language
  const shown = needle || all ? found : found.filter((v) => v.language === language || v.id === current)

  return (
    <>
      <div className="flex min-h-11 flex-none items-center gap-1 pb-2 pl-2.5 pr-1.5">
        {searching ? (
          <label className="bs-field h-[38px] flex-1">
            <Search size={16} className="flex-none text-ink-muted" aria-hidden />
            <input autoFocus type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={tr("components.study.VersionPicker.zoek-een-vertaling")} aria-label={tr("components.study.VersionPicker.zoek-een-vertaling")} className="max-md:text-[16px]" />
          </label>
        ) : (
          <>
            <div className="min-w-0 flex-1">{title}</div>
            <button type="button" onClick={() => setSearching(true)} aria-label={tr("components.study.VersionPicker.zoek-een-vertaling")} className="bs-icon-btn h-9 w-9 flex-none">
              <Search size={18} aria-hidden />
            </button>
          </>
        )}
        <button
          type="button"
          onClick={() => {
            if (!searching) return onClose()
            setSearching(false)
            setQuery("")
          }}
          aria-label={searching ? tr("components.study.VersionPicker.zoeken-sluiten") : tr("components.study.VersionPicker.sluiten")}
          className="bs-icon-btn h-9 w-9 flex-none"
        >
          <X size={19} aria-hidden />
        </button>
      </div>
      <div className={cn("min-h-0 overflow-y-auto [scrollbar-width:thin]", listClassName)}>
        {shown.map((v) => {
          const on = v.id === current
          const code = shortCode(v)
          const facts = versionFacts(v.id)
          return (
            <div key={v.id}>
              <div className="flex items-center">
                <button type="button" aria-pressed={on} onClick={() => onPick(v.id)} className="bs-nav-row h-[60px] min-w-0 flex-1 gap-[13px] text-left">
                  <span
                    className={cn(
                      "grid h-[46px] w-[46px] flex-none place-items-center rounded-xl font-lora font-semibold",
                      code.length > 4 ? "text-[11px]" : "text-[15px]",
                      on ? "bg-teal-dark text-white" : "bg-line-soft text-ink-body",
                    )}
                  >
                    {code}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="bs-small bs-trunc block font-medium">{versionLine(v)}</span>
                    <span className="bs-trunc block text-[14.5px] font-bold text-ink">{v.name}</span>
                  </span>
                  {on ? <Check size={19} strokeWidth={2.8} className="flex-none text-teal" aria-hidden /> : null}
                </button>
                <button type="button" onClick={() => setAbout(about === v.id ? null : v.id)} aria-expanded={about === v.id} aria-label={tr("components.study.VersionPicker.meer-over", { name: v.name })} className="bs-icon-btn h-9 w-9 flex-none">
                  <Ellipsis size={18} aria-hidden />
                </button>
              </div>
              {about === v.id ? (
                <div className={cn(s.in, "mx-2 mb-2 mt-0.5 flex flex-col gap-2 rounded-xl bg-line-soft px-3.5 py-3")}>
                  {facts.attribution ? <p className="bs-meta flex gap-2.5"><Info size={16} className="mt-px flex-none" aria-hidden />{facts.attribution}</p> : null}
                  <p className="bs-meta flex gap-2.5"><Copy size={16} className="mt-px flex-none" aria-hidden />{facts.copy}</p>
                </div>
              ) : null}
            </div>
          )
        })}
        {shown.length === 0 ? <p className="bs-meta px-3 py-6 text-center">{tr("components.study.VersionPicker.geen-vertalingen-gevonden-probeer-een-andere")}</p> : null}
        {!needle && shown.length < found.length ? (
          <div className="px-2 pb-1 pt-2.5">
            <button type="button" onClick={() => setAll(true)} className={btn("s", "sm", true)}>{tr("components.study.VersionPicker.meer-vertalingen")}</button>
          </div>
        ) : null}
      </div>
    </>
  )
}

/** The same list in a dialog, for a lesson (components/leerpad/Verses.tsx). */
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
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[110] bg-black/50" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-x-0 bottom-0 z-[111] flex max-h-[88dvh] flex-col rounded-t-[24px] bg-surface px-2 pb-4 pt-3 text-ink shadow-pop outline-none md:inset-auto md:left-1/2 md:top-1/2 md:max-h-[min(640px,calc(100dvh-3rem))] md:w-[440px] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-[24px]"
        >
          <VersionList
            versions={versions}
            current={current}
            onPick={(id) => {
              onPick(id)
              setOpen(false)
            }}
            onClose={() => setOpen(false)}
            title={<Dialog.Title className="bs-h3">{tr("components.study.VersionPicker.vertalingen")}</Dialog.Title>}
            listClassName="flex-1"
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

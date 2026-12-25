"use client"

import { useEffect, useRef, useState } from "react"

/**
 * What a row says: the reader's words, then the verse. Kept short, as in the
 * app's note_row.dart: four lines each, and two of the verse under a study's
 * answer, which can carry a whole chapter. Only a row that is cut off reacts to
 * a click: it opens, and folds again on the next. A highlight is its verse, so
 * that is never cut.
 */
export default function NoteText({
  noteText,
  verseText,
  fromStudy,
  isHighlight,
}: {
  noteText: string
  verseText: string
  fromStudy: boolean
  isHighlight: boolean
}) {
  const [open, setOpen] = useState(false)
  const [cut, setCut] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = box.current
    if (!el || open) return
    // Half a line of slack: a font's own ascent can stick out a pixel or two.
    const measure = () =>
      setCut([...el.querySelectorAll<HTMLElement>("[data-clamp]")].some(t => t.scrollHeight > t.clientHeight + 10))
    measure()
    const watcher = new ResizeObserver(measure)
    watcher.observe(el)
    return () => watcher.disconnect()
  }, [open, noteText, verseText])

  const words = fromStudy ? noteText.replace(/\n{2,}/g, "\n") : noteText
  const text = (
    <>
      {words && (
        <span data-clamp className={`bs-body mt-0.5 whitespace-pre-line break-words font-medium text-ink ${open ? "block" : "line-clamp-4"}`}>
          {words}
        </span>
      )}
      {verseText && (
        <span
          className="bs-verse mt-2 block max-w-[720px] border-l-[3px] pl-3 text-[14.5px] leading-[1.65] text-ink-muted"
          style={{ borderColor: "var(--teal-soft)" }}
        >
          <span
            data-clamp
            className={`break-words ${open || isHighlight ? "block" : fromStudy ? "line-clamp-2" : "line-clamp-4"}`}
          >
            {verseText}
          </span>
        </span>
      )}
    </>
  )

  return (
    <div ref={box}>
      {cut ? (
        <button
          type="button"
          aria-expanded={open}
          className="block w-full cursor-pointer select-text text-left"
          onClick={() => {
            // Selecting words to copy ends in a click too.
            if (!window.getSelection()?.toString()) setOpen(o => !o)
          }}
        >
          {text}
        </button>
      ) : (
        text
      )}
    </div>
  )
}

"use client"

import { useState } from "react"
import { Plus } from "lucide-react"

/**
 * The one interactive element on the landing page, split out so the page around
 * it can stay a server component. Twelve of these hydrate; the other ~1300
 * lines of marketing markup now ship no JavaScript at all.
 *
 * The answer is always mounted and collapsed with a grid row rather than
 * unmounted. Previously `{open && <p/>}` kept every answer out of the served
 * HTML, so the whole FAQ was invisible to crawlers and the FAQPage structured
 * data on app/page.tsx described text that was not on the page.
 */
export function FAQItem({
  q,
  a,
  id,
  borderColor,
  cardColor,
  textColor,
  mutedColor,
}: {
  q: string
  a: string
  id: string
  borderColor: string
  cardColor: string
  textColor: string
  mutedColor: string
}) {
  const [open, setOpen] = useState(false)
  return (
    <div className="rounded-[14px] border px-5" style={{ borderColor, backgroundColor: cardColor }}>
      <h3>
        <button
          className="w-full flex items-center justify-between gap-4 py-4 text-left font-semibold text-sm select-none transition-opacity hover:opacity-80"
          style={{ color: textColor }}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={`${id}-answer`}
          id={`${id}-question`}
        >
          <span>{q}</span>
          <span className={`flex-shrink-0 transition-transform duration-200 ${open ? "rotate-45" : ""}`}>
            <Plus className="h-4 w-4" strokeWidth={2.5} style={{ color: "var(--lp-teal-text)" }} />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-answer`}
        role="region"
        aria-labelledby={`${id}-question`}
        className="grid transition-all duration-300 ease-out"
        style={{
          gridTemplateRows: open ? "1fr" : "0fr",
          opacity: open ? 1 : 0,
          overflow: "hidden",
        }}
      >
        {/* The padding has to live on a wrapper nested *inside* the grid item,
            not on the grid item itself. A "0fr" row still has to size around
            its item's full border box, padding included - `min-h-0` zeroes out
            the item's own content height, but `pb-5` on that same element was
            still 20px the row could never shrink below, which is exactly the
            gap a closed question showed. Pushing the padding one level down,
            past this wrapper's own `min-h-0`, lets the row collapse to 0. */}
        <div className="min-h-0 overflow-hidden">
          <p className="pb-5 text-sm leading-relaxed" style={{ color: mutedColor }}>{a}</p>
        </div>
      </div>
    </div>
  )
}

export default FAQItem

"use client"

import { tr } from "../../lib/i18n";
import { useEffect, useRef, type KeyboardEvent } from "react"
import { cn } from "../../lib/utils"

/**
 * A 24-hour hour/minute picker in the shape of the app's scroll wheel
 * (CupertinoDatePicker on "Wanneer wil je lezen?").
 *
 * Each column is a scroll-snap list: scroll, swipe or click a number and it
 * settles in the band in the middle. To assistive technology and the keyboard
 * each column is one `spinbutton` - arrows step by one, Page Up/Down by a
 * bigger step, Home/End jump to the ends - so nothing depends on scrolling.
 * The numbers themselves are hidden from AT; the spinbutton says the value.
 */

const ITEM = 44
/** The wheel's height; the chosen row sits in the middle. */
const HEIGHT = 180
const PAD = (HEIGHT - ITEM) / 2

const HOURS = Array.from({ length: 24 }, (_, i) => i)
const MINUTES = Array.from({ length: 60 }, (_, i) => i)

const two = (n: number) => String(n).padStart(2, "0")

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
}

function WheelColumn({
  values,
  value,
  onChange,
  label,
  unit,
  pageStep,
}: {
  values: number[]
  value: number
  onChange: (next: number) => void
  label: string
  unit: string
  pageStep: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const settle = useRef<number | undefined>(undefined)
  const index = Math.max(0, values.indexOf(value))

  // Follow the value when it changes from outside the scroll (keys, a click,
  // the first render). A value that came from scrolling is already in place.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const target = index * ITEM
    if (Math.abs(el.scrollTop - target) < ITEM / 2) return
    if (el.scrollTop === 0 && target > 0 && !el.dataset.ready) {
      el.scrollTop = target
    } else {
      el.scrollTo({ top: target, behavior: prefersReducedMotion() ? "auto" : "smooth" })
    }
    el.dataset.ready = "1"
  }, [index])

  useEffect(() => () => window.clearTimeout(settle.current), [])

  const onScroll = () => {
    window.clearTimeout(settle.current)
    settle.current = window.setTimeout(() => {
      const el = ref.current
      if (!el) return
      const i = Math.min(values.length - 1, Math.max(0, Math.round(el.scrollTop / ITEM)))
      if (values[i] !== value) onChange(values[i])
    }, 90)
  }

  const step = (by: number) => {
    const i = Math.min(values.length - 1, Math.max(0, index + by))
    if (values[i] !== value) onChange(values[i])
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, () => void> = {
      ArrowUp: () => step(-1),
      ArrowDown: () => step(1),
      PageUp: () => step(-pageStep),
      PageDown: () => step(pageStep),
      Home: () => onChange(values[0]),
      End: () => onChange(values[values.length - 1]),
    }
    const run = keys[e.key]
    if (!run) return
    e.preventDefault()
    run()
  }

  return (
    <div
      ref={ref}
      role="spinbutton"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={values[0]}
      aria-valuemax={values[values.length - 1]}
      aria-valuenow={value}
      aria-valuetext={`${two(value)} ${unit}`}
      onScroll={onScroll}
      onKeyDown={onKeyDown}
      className={cn(
        "relative z-10 w-[90px] snap-y snap-mandatory overflow-y-scroll overscroll-contain rounded-lg outline-none",
        "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        "focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 ring-offset-background",
        "[mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]",
      )}
      style={{ height: HEIGHT, paddingTop: PAD, paddingBottom: PAD }}
    >
      <div aria-hidden="true">
        {values.map(v => (
          <div
            key={v}
            onClick={() => onChange(v)}
            className={cn(
              "bs-num flex cursor-pointer snap-center items-center justify-center",
              v === value ? "text-[26px] font-bold text-ink" : "text-[20px] font-medium text-ink-faint",
              Math.abs(v - value) > 1 && "opacity-50",
            )}
            style={{ height: ITEM }}
          >
            {two(v)}
          </div>
        ))}
      </div>
    </div>
  )
}

/** Minutes past midnight in, minutes past midnight out. */
export function TimeWheel({
  minutes,
  onChange,
  dimmed = false,
}: {
  minutes: number
  onChange: (minutes: number) => void
  dimmed?: boolean
}) {
  const hour = Math.floor(minutes / 60)
  const minute = minutes % 60
  return (
    <div
      role="group"
      aria-label={tr("components.onboarding.time-wheel.leestijd", { hour: two(hour), minute: two(minute) })}
      className={cn(
        "bs-card relative flex items-center justify-center gap-3 !px-[18px] !py-0 transition-opacity duration-200 motion-reduce:transition-none",
        dimmed && "opacity-45",
      )}
    >
      {/* The band the chosen row settles in. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[18px] rounded-[12px] bg-[var(--teal-tint)]"
        style={{ top: `calc(50% - ${ITEM / 2}px)`, height: ITEM }}
      />
      <WheelColumn
        values={HOURS}
        value={hour}
        onChange={h => onChange(h * 60 + minute)}
        label={tr("components.onboarding.time-wheel.uur")}
        unit={tr("components.onboarding.time-wheel.uur-2")}
        pageStep={6}
      />
      <WheelColumn
        values={MINUTES}
        value={minute}
        onChange={m => onChange(hour * 60 + m)}
        label={tr("components.onboarding.time-wheel.minuten")}
        unit={tr("components.onboarding.time-wheel.minuten-2")}
        pageStep={10}
      />
    </div>
  )
}

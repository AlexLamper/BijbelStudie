"use client"

import { tr, rich } from "../../lib/i18n";
import { useEffect, useMemo, useRef, useState } from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { ArrowLeft, Check, CreditCard, LockOpen, XCircle } from "lucide-react"
import { usePathname, useRouter } from "next/navigation"
import { useIsPro } from "../../hooks/useIsPro"
import { toast } from "../../hooks/use-toast"
import { track } from "../../lib/analytics"
import { getBibleAttribution } from "../../lib/bible-attribution"
import { PLANS, euro } from "../../lib/pricing"
import { openProOffer } from "../../lib/proOffer"
import { cn } from "../../lib/utils"
import { PathArt } from "../learn/art/PathArt"
import { useStudyStyle, type StudyStyle } from "../providers/study-style-provider"
import { TimeWheel } from "./time-wheel"
import { siteBibleChoices } from "../../lib/i18n/content"
import { CONTENT_LANG } from "../../lib/i18n/locale"

/**
 * First-run questions - the same ones, in the same order and words, as the
 * app's setup flow (bijbelstudie_mobile features/onboarding/present/
 * setup_flow_screen.dart, Dec 2026):
 *
 * 1. Wat brengt je hier vandaag?
 * 2. Als je één ding kon veranderen... (the study goal)
 * 3. Hoe mogen we je noemen? (saved as the account name, PATCH /api/v1/me)
 * 4. Hoe goed ken je de Bijbel?
 * 5. Welke vertaling lees je het liefst?
 * 6. Wanneer wil je lezen? (hour/minute wheel, or "Ik kies later")
 * 7. Je plan is klaar - "Doorgaan" opens the Pro offer.
 *
 * The app has one more screen between 6 and 7, the home-screen widget, which
 * has no browser equivalent and is left out here.
 *
 * What reaches the server is what the app sends: the name through
 * PATCH /api/v1/me, and `onboardingCompleted`, `translation`, `reminderEnabled`,
 * `reminderMinutes` (+ `reminderTimezone`) through PATCH /api/v1/preferences.
 * The reason, goal and experience answers stay on the device, as in the app
 * (localStorage here, SharedPreferences there); the goal is also tracked as
 * `onboarding_goal_selected`.
 *
 * A full-screen surface, not a dialog over the page. Radix's Dialog primitives
 * are underneath for the focus trap, scroll lock and title wiring; Escape and
 * pointer-downs outside are cancelled. Skipping is the visible "Overslaan"
 * button, which keeps the defaults; it is never a gate.
 */

interface ApiEntry {
  id: string
  name: string
  language?: string
}

interface Choice {
  code: string
  label: string
  /** Contractual attribution, reproduced verbatim where one exists. */
  attribution?: string | null
}

const REASONS = [
  tr("components.onboarding.onboarding-modal.ik-wil-de-bijbel-beter-begrijpen"),
  tr("components.onboarding.onboarding-modal.ik-weet-niet-waar-ik-moet"),
  tr("components.onboarding.onboarding-modal.bijbellezen-voelt-als-een-plicht"),
  tr("components.onboarding.onboarding-modal.ik-wil-dichter-bij-god-komen"),
  tr("components.onboarding.onboarding-modal.ik-wil-me-verdiepen-in-de"),
  tr("components.onboarding.onboarding-modal.ik-wil-vaker-lezen"),
]

const CHANGES = [
  tr("components.onboarding.onboarding-modal.begrijpen-wat-ik-lees"),
  tr("components.onboarding.onboarding-modal.weten-waar-ik-moet-beginnen"),
  tr("components.onboarding.onboarding-modal.elke-dag-lezen-als-vaste-gewoonte"),
  tr("components.onboarding.onboarding-modal.dieper-studeren-met-goede-hulpmiddelen"),
]

/** The app's StudyGoal id for each CHANGES answer. */
const CHANGE_GOALS = ["understand_bible", "understand_bible", "daily_habit", "theology"] as const

const EXPERIENCE: Choice[] = [
  { code: "beginner", label: tr("components.onboarding.onboarding-modal.ik-begin-net") },
  { code: "stories", label: tr("components.onboarding.onboarding-modal.ik-ken-de-bekende-verhalen") },
  { code: "regular", label: tr("components.onboarding.onboarding-modal.ik-lees-regelmatig") },
  { code: "years", label: tr("components.onboarding.onboarding-modal.ik-studeer-al-jaren") },
]

/**
 * Every Dutch translation the reader serves, in the reader's (and the app's)
 * order and with the manifest's names. Shown as-is until /api/bible/versions
 * answers; after that anything the deployment does not serve drops out and a
 * Dutch translation added to the manifest later is appended after these.
 */
const ALL_TRANSLATIONS: { code: string; label: string }[] = [
  { code: "statenvertaling", label: tr("components.onboarding.onboarding-modal.statenvertaling") },
  { code: "hsv", label: tr("components.onboarding.onboarding-modal.herziene-statenvertaling") },
  { code: "openvertaling", label: "OpenVertaling" },
  { code: "nbg51", label: tr("components.onboarding.onboarding-modal.nbg-vertaling-1951") },
  { code: "canisiusbijbel", label: tr("components.onboarding.onboarding-modal.canisiusbijbel-1939") },
  { code: "heilige_schrift_1917", label: tr("components.onboarding.onboarding-modal.de-heilige-schrift-1917") },
]
const TRANSLATIONS: Choice[] = siteBibleChoices(ALL_TRANSLATIONS.map(c => ({ ...c, id: c.code })), b => ({ id: b.id, code: b.id, label: b.name }))
  .map(({ code, label }) => ({ code, label, attribution: getBibleAttribution(code) }))

const UNSURE = "unsure"

/** The app's default morning slot (notification_prefs.dart kDefaultMorningMinutes). */
const DEFAULT_REMINDER_MINUTES = 7 * 60 + 30

/** Local-only answers, mirroring what the app keeps in SharedPreferences. */
const LOCAL_ANSWERS_KEY = "bijbelstudie_onboarding_answers"

const TOTAL = 7

const STEP_NAME = 3
const STEP_REMINDER = 6

/**
 * Where a finished flow lands: the reader (app/lezen), with the Pro offer
 * over it. Closing the offer leaves the reader there.
 */
const FINISH_ROUTE = "/lezen"

/**
 * The study style is not asked. A finished or skipped flow keeps
 * writing the answer the old flow preselected, so the sidebar of a new account
 * keeps "Lezen" first - the same place a finished flow lands.
 */
const DEFAULT_STUDY_STYLE: StudyStyle = "self"

/**
 * Whether finishing the flow on `pathname` should move on to the reader. The
 * generic landing spots do; a deep link to a specific study, lesson or chapter
 * keeps the visitor where they asked to be.
 */
function shouldSendToReader(pathname: string | null): boolean {
  if (!pathname) return true
  if (pathname === FINISH_ROUTE || pathname.startsWith(`${FINISH_ROUTE}/`)) return false
  if (pathname.startsWith("/studies/") || pathname.startsWith("/studie/") || pathname.startsWith("/bijbel/")) return false
  return true
}

/** The living drawing beside each question. */
const STEP_ART: Record<number, string> = { 1: "trail", 2: "sower", 3: "letter", 4: "bookOpen", 5: "tablets", 6: "lamp" }

/** The served Dutch translations, known ones first in TRANSLATIONS order. */
function servedTranslations(entries: unknown): Choice[] | null {
  if (!Array.isArray(entries)) return null
  const dutch = (entries as ApiEntry[]).filter(e => e?.language === CONTENT_LANG && e?.id)
  if (dutch.length === 0) return null
  const served = new Set(dutch.map(e => e.id))
  const known = new Set(TRANSLATIONS.map(c => c.code))
  return [
    ...TRANSLATIONS.filter(c => served.has(c.code)),
    ...dutch
      .filter(e => !known.has(e.id))
      .map(e => ({ code: e.id, label: e.name || e.id, attribution: getBibleAttribution(e.id) })),
  ]
}

/** Not a placeholder like an Apple relay address or the email's local part. */
function usableFirstName(name: unknown, email: unknown): string {
  if (typeof name !== "string") return ""
  const trimmed = name.trim()
  if (!trimmed || trimmed.includes("@")) return ""
  if (typeof email === "string" && trimmed.toLowerCase() === email.split("@")[0]?.toLowerCase()) return ""
  return trimmed.split(/\s+/)[0]
}

function saveLocalAnswers(answers: Record<string, string>) {
  try {
    const previous = JSON.parse(localStorage.getItem(LOCAL_ANSWERS_KEY) ?? "{}") as Record<string, string>
    localStorage.setItem(LOCAL_ANSWERS_KEY, JSON.stringify({ ...previous, ...answers }))
  } catch {
    /* no storage: nothing on the server depends on these */
  }
}

/** One selectable row: a tile that takes the brand border when chosen. */
function cardClass(active: boolean) {
  return cn(
    "bs-tile !flex cursor-pointer items-center justify-between gap-3 text-left has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#0D9488]",
    active && "bs-on",
  )
}

/** The radio mark every row carries. Decorative to AT: the real radio is the sr-only input. */
function RadioMark({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex h-6 w-6 flex-none items-center justify-center rounded-full text-white",
        active ? "bg-[#0D9488]" : "border-2 border-line-strong",
      )}
    >
      {active && <Check size={14} strokeWidth={3.4} />}
    </span>
  )
}

function OptionRow({
  group,
  choice,
  active,
  onSelect,
}: {
  group: string
  choice: Choice
  active: boolean
  onSelect: () => void
}) {
  return (
    <label className={cardClass(active)}>
      <input
        type="radio"
        name={group}
        value={choice.code}
        checked={active}
        onChange={onSelect}
        className="sr-only"
      />
      <span className="min-w-0">
        <span className="block text-[15px] font-bold text-ink">{choice.label}</span>
        {/* Reproduced exactly as the licence requires. */}
        {choice.attribution && <span className="bs-small block">{choice.attribution}</span>}
      </span>
      <RadioMark active={active} />
    </label>
  )
}

interface OnboardingModalProps {
  isOpen: boolean
  onClose: () => void
  onComplete: () => void
  /**
   * Walk the flow without writing anything: no name, no preferences, no
   * `plant()`, no study style, no analytics. See
   * components/admin/OnboardingPreviewButton.tsx.
   */
  preview?: boolean
}

export function OnboardingModal({
  isOpen: initialIsOpen,
  onClose,
  onComplete,
  preview = false,
}: OnboardingModalProps) {
  const [open, setOpen] = useState(initialIsOpen)
  const [step, setStep] = useState(1)
  const router = useRouter()
  const isPro = useIsPro()
  const pathname = usePathname()
  const { setStudyStyle } = useStudyStyle()

  const [reason, setReason] = useState<number | null>(null)
  const [change, setChange] = useState<number | null>(null)
  const [name, setName] = useState("")
  const [experience, setExperience] = useState<string | null>(null)
  const [translation, setTranslation] = useState<string | null>(null)
  const [reminderMinutes, setReminderMinutes] = useState(DEFAULT_REMINDER_MINUTES)
  const [reminderLater, setReminderLater] = useState(false)
  /** Set once "Doorgaan" is pressed on the reminder step, like the app applies it there. */
  const [reminderAnswered, setReminderAnswered] = useState(false)

  const [translations, setTranslations] = useState<Choice[]>(TRANSLATIONS)
  /** The account's own name as stored, so an unchanged prefill is not re-sent. */
  const savedName = useRef("")

  useEffect(() => { setOpen(initialIsOpen) }, [initialIsOpen])

  useEffect(() => {
    let cancelled = false
    fetch("/api/bible/versions")
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
        const served = servedTranslations(data)
        if (!cancelled && served && served.length > 0) setTranslations(served)
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  // Prefill the name with the account's first name, as the app does.
  useEffect(() => {
    let cancelled = false
    fetch("/api/v1/me", { cache: "no-store" })
      .then(res => (res.ok ? res.json() : null))
      .then((me: { name?: unknown; email?: unknown } | null) => {
        if (cancelled || !me) return
        const first = usableFirstName(me.name, me.email)
        savedName.current = typeof me.name === "string" ? me.name.trim() : ""
        if (first) setName(current => current || first)
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  // The step-to-step transition: the question block fades and slides a few
  // pixels in the direction of travel; `motion-reduce` turns it off.
  const [entered, setEntered] = useState(false)
  const [direction, setDirection] = useState<1 | -1>(1)
  useEffect(() => {
    let inner = 0
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setEntered(true))
    })
    return () => {
      cancelAnimationFrame(outer)
      cancelAnimationFrame(inner)
    }
  }, [step])

  const goTo = (target: number) => {
    setDirection(target > step ? 1 : -1)
    setEntered(false)
    setStep(target)
  }

  const persistName = async () => {
    if (preview) return
    const trimmed = name.trim()
    if (!trimmed || trimmed === savedName.current) return
    try {
      const res = await fetch("/api/v1/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmed }),
      })
      if (!res.ok) throw new Error(String(res.status))
      savedName.current = trimmed
    } catch {
      toast({ description: tr("components.onboarding.onboarding-modal.naam-opslaan-mislukt-je-kunt-dit") })
    }
  }

  /** The PATCH /api/v1/preferences body for what has been answered so far. */
  const preferencesPatch = (): Record<string, unknown> => {
    const body: Record<string, unknown> = { studyStyle: DEFAULT_STUDY_STYLE }
    if (translation && translation !== UNSURE) body.translation = translation
    // "Ik kies later" changes nothing: no reminder is set, and none is
    // switched off either.
    if (reminderAnswered && !reminderLater) {
      body.reminderEnabled = true
      body.reminderMinutes = reminderMinutes
      body.reminderTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone
    }
    return body
  }

  // One finish at a time: a double tap must not post twice.
  const [busy, setBusy] = useState(false)

  const finish = async (complete: boolean) => {
    if (busy) return
    setBusy(true)
    try {
      if (preview) {
        setOpen(false)
        if (complete) onComplete()
        else onClose()
        return
      }
      const patch = preferencesPatch()
      setStudyStyle(DEFAULT_STUDY_STYLE)
      try {
        await fetch("/api/v1/preferences", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...patch, onboardingCompleted: true }),
        })
        router.refresh()
      } catch {}
      setOpen(false)
      if (complete) onComplete()
      else onClose()
    } finally {
      setBusy(false)
    }
  }

  const ready =
    (step === 1 && reason !== null) ||
    (step === 2 && change !== null) ||
    step === STEP_NAME ||
    (step === 4 && experience !== null) ||
    (step === 5 && translation !== null) ||
    step >= STEP_REMINDER

  const next = async () => {
    if (!ready || busy) return
    if (step === STEP_NAME) void persistName()
    if (step === STEP_REMINDER) setReminderAnswered(true)
    if (step < TOTAL) {
      goTo(step + 1)
      return
    }
    await finish(true)
    if (!preview && shouldSendToReader(pathname)) router.push(FINISH_ROUTE)
    // The paywall, as in the app. A subscriber is never shown it: skipped
    // here when the session already says Pro, and the dialog stays hidden
    // until the account's status is loaded otherwise.
    if (isPro) return
    openProOffer({
      surface: "onboarding",
      reason: tr("components.onboarding.onboarding-modal.je-plan-is-klaar-met-pro"),
    })
  }

  const firstName = name.trim()

  const question = useMemo((): { title: string; subtitle?: string } => {
    switch (step) {
      case 1:
        return { title: tr("components.onboarding.onboarding-modal.wat-brengt-je-hier-vandaag") }
      case 2:
        return { title: tr("components.onboarding.onboarding-modal.als-je-een-ding-kon-veranderen"), subtitle: tr("components.onboarding.onboarding-modal.kies-wat-het-meest-voor-je") }
      case 3:
        return { title: tr("components.onboarding.onboarding-modal.hoe-mogen-we-je-noemen"), subtitle: tr("components.onboarding.onboarding-modal.dan-maken-we-je-plan-persoonlijk") }
      case 4:
        return {
          title: firstName ? tr("components.onboarding.onboarding-modal.fijn-hoe-goed-ken-je-de", { firstName: firstName }) : tr("components.onboarding.onboarding-modal.hoe-goed-ken-je-de-bijbel"),
          subtitle: tr("components.onboarding.onboarding-modal.zo-passen-we-de-uitleg-aan"),
        }
      case 5:
        return { title: tr("components.onboarding.onboarding-modal.welke-vertaling-lees-je-het-liefst"), subtitle: tr("components.onboarding.onboarding-modal.je-kunt-later-altijd-wisselen") }
      case 6:
        return {
          title: tr("components.onboarding.onboarding-modal.wanneer-wil-je-lezen"),
          subtitle: tr("components.onboarding.onboarding-modal.we-sturen-je-dan-een-korte"),
        }
      default:
        return { title: tr("components.onboarding.onboarding-modal.je-plan-is-klaar") }
    }
  }, [step, firstName])

  const isPlanStep = step === TOTAL

  const renderChoices = (group: string, choices: Choice[], selected: string | null, onSelect: (code: string) => void) => (
    <div className="flex flex-col gap-2" role="radiogroup" aria-label={question.title}>
      {choices.map(c => (
        <OptionRow
          key={c.code}
          group={group}
          choice={c}
          active={selected === c.code}
          onSelect={() => onSelect(c.code)}
        />
      ))}
    </div>
  )

  const body = (() => {
    switch (step) {
      case 1:
        return renderChoices(
          "reason",
          REASONS.map((label, i) => ({ code: String(i), label })),
          reason === null ? null : String(reason),
          code => {
            const i = Number(code)
            setReason(i)
            if (!preview) saveLocalAnswers({ reason: REASONS[i] })
          },
        )
      case 2:
        return renderChoices(
          "change",
          CHANGES.map((label, i) => ({ code: String(i), label })),
          change === null ? null : String(change),
          code => {
            const i = Number(code)
            setChange(i)
            if (preview) return
            const goal = CHANGE_GOALS[i]
            saveLocalAnswers({ goal })
            track("onboarding_goal_selected", { goal })
          },
        )
      case 3:
        return (
          <div>
            <label htmlFor="onboarding-name" className="bs-meta mb-[7px] block font-semibold">{tr("components.onboarding.onboarding-modal.voornaam")}</label>
            <span className="bs-field !h-[52px]">
              <input
                id="onboarding-name"
                type="text"
                autoComplete="given-name"
                autoCapitalize="words"
                maxLength={120}
                value={name}
                onChange={e => setName(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter") void next() }}
                className="!text-[17px]"
              />
            </span>
          </div>
        )
      case 4:
        return renderChoices("experience", EXPERIENCE, experience, code => {
          setExperience(code)
          if (!preview) saveLocalAnswers({ experience: code })
        })
      case 5:
        return renderChoices(
          "translation",
          [...translations, { code: UNSURE, label: tr("components.onboarding.onboarding-modal.weet-ik-nog-niet") }],
          translation,
          setTranslation,
        )
      case 6:
        return (
          <div className="flex flex-col gap-3">
            <TimeWheel
              minutes={reminderMinutes}
              dimmed={reminderLater}
              onChange={m => {
                setReminderMinutes(m)
                // Turning the wheel is a choice for a time.
                setReminderLater(false)
              }}
            />
            <label className={cardClass(reminderLater)}>
              <input
                type="checkbox"
                checked={reminderLater}
                onChange={e => setReminderLater(e.target.checked)}
                className="sr-only"
              />
              <span className="block text-[15px] font-bold text-ink">{tr("components.onboarding.onboarding-modal.ik-kies-later")}</span>
              <RadioMark active={reminderLater} />
            </label>
          </div>
        )
      default:
        return <PlanReady />
    }
  })()

  return (
    <DialogPrimitive.Root open={open}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-ground" />
        <DialogPrimitive.Content
          className="bs fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-ground outline-none"
          onOpenAutoFocus={e => {
            // Focus the surface itself, so "Overslaan" does not open with a focus ring.
            e.preventDefault()
            ;(e.currentTarget as HTMLElement).focus()
          }}
          onEscapeKeyDown={e => e.preventDefault()}
          onPointerDownOutside={e => e.preventDefault()}
          onInteractOutside={e => e.preventDefault()}
        >
          <div className="flex min-h-full flex-col">
            {/* Top bar: back, progress, and the way out. Hidden on the plan
                screen, like the app's. The bar is aria-hidden; "Stap x van y"
                says the same in words. */}
            <div
              className={cn(
                "flex items-center justify-center gap-3 px-4 py-[18px] sm:gap-[18px] sm:px-7",
                isPlanStep && "invisible",
              )}
            >
              <button
                type="button"
                onClick={() => goTo(step - 1)}
                disabled={step === 1 || busy}
                aria-label={tr("components.onboarding.onboarding-modal.vorige-stap")}
                className="bs-icon-btn flex-none disabled:invisible"
              >
                <ArrowLeft size={22} />
              </button>
              <div aria-hidden="true" className="bs-bar max-w-[720px] flex-1">
                <i style={{ width: `${(step / TOTAL) * 100}%` }} />
              </div>
              <button
                type="button"
                onClick={() => finish(false)}
                disabled={busy}
                className="bs-btn bs-btn-t flex-none disabled:opacity-60"
              >{tr("components.onboarding.onboarding-modal.overslaan")}</button>
            </div>

            <div className="flex flex-1 px-4 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-3 sm:px-7">
              <div
                className={cn(
                  "m-auto w-full max-w-[560px] transition-all duration-300 ease-out motion-reduce:transition-none",
                  entered
                    ? "translate-y-0 opacity-100"
                    : cn(
                        "opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100",
                        direction === 1 ? "translate-y-3" : "-translate-y-3",
                      ),
                )}
              >
                <div className={cn(isPlanStep ? "text-center" : "mb-5 flex items-center gap-[18px]")}>
                  {isPlanStep && <PathArt name="chestOpen" size={128} className="mx-auto mb-2" />}
                  <div aria-live="polite" aria-atomic="true" className="min-w-0 flex-1">
                    {!isPlanStep && (
                      <p className="bs-eyebrow">{rich(tr("components.onboarding.onboarding-modal.stap-van"), { step: step, tOTAL: TOTAL })}
                      </p>
                    )}
                    <DialogPrimitive.Title asChild>
                      <h1 className={cn("text-[28px] font-bold leading-[1.2] tracking-[-.6px] text-ink", !isPlanStep && "mt-[5px]")}>
                        {question.title}
                      </h1>
                    </DialogPrimitive.Title>
                    {question.subtitle ? (
                      <DialogPrimitive.Description className="bs-body mt-1.5 !text-[15.5px]">
                        {question.subtitle}
                      </DialogPrimitive.Description>
                    ) : (
                      <DialogPrimitive.Description className={isPlanStep ? "bs-body mt-1.5 !text-[16px]" : "sr-only"}>
                        {isPlanStep ? tr("components.onboarding.onboarding-modal.ontgrendel-het-met-pro-en-begin") : tr("components.onboarding.onboarding-modal.kies-het-antwoord-dat-het-best")}
                      </DialogPrimitive.Description>
                    )}
                  </div>
                  {STEP_ART[step] && <PathArt key={step} name={STEP_ART[step]} size={104} />}
                </div>

                {body}

                <button
                  type="button"
                  onClick={next}
                  disabled={!ready || busy}
                  data-track={isPlanStep && !preview ? "onboarding_complete" : undefined}
                  className={cn("bs-btn bs-btn-lg bs-btn-full mt-[22px]", ready && !busy ? "bs-btn-p" : "bs-btn-off")}
                >{tr("components.onboarding.onboarding-modal.doorgaan")}</button>
              </div>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

/**
 * The app's "Je plan is klaar" screen, without its trial timeline: the
 * website sells no proefperiode (lib/promo.ts `TRIALS_ENABLED`), so the rows
 * say what Pro gives, what it costs and how to stop instead. Prices come from
 * lib/pricing.ts; the Pro offer that "Doorgaan" opens shows the live ones.
 */
function PlanReady() {
  const rows = [
    {
      Icon: LockOpen,
      title: tr("components.onboarding.onboarding-modal.vandaag"),
      text: tr("components.onboarding.onboarding-modal.alles-van-pro-open-alle-commentaren"),
    },
    {
      Icon: CreditCard,
      title: tr("components.onboarding.onboarding-modal.wat-het-kost"),
      text: tr("components.onboarding.onboarding-modal.per-week-of-per-jaar", { amountCents: euro(PLANS.weekly.amountCents), amountCents2: euro(PLANS.annual.amountCents) }),
    },
    {
      Icon: XCircle,
      title: tr("components.onboarding.onboarding-modal.opzeggen"),
      text: tr("components.onboarding.onboarding-modal.wanneer-je-wilt-via-instellingen-lezen"),
    },
  ]
  return (
    <ul className="bs-card bs-rows mt-5 !px-5 !py-1">
      {rows.map(({ Icon, title, text }) => (
        <li key={title} className="bs-row !items-start py-[13px]">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-[var(--teal-tint)] text-[color:var(--accent-ink)]"
          >
            <Icon size={18} />
          </span>
          <div className="min-w-0">
            <h2 className="bs-h3">{title}</h2>
            <p className="bs-body">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

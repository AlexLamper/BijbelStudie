"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { ArrowLeft, Check, CreditCard, LockOpen, XCircle } from "lucide-react"
import { usePathname, useRouter } from "next/navigation"
import { useIsPro } from "../../hooks/useIsPro"
import { useProgressTree } from "../../hooks/useProgressTree"
import { toast } from "../../hooks/use-toast"
import { track } from "../../lib/analytics"
import { getBibleAttribution } from "../../lib/bible-attribution"
import { writeGuestOnboarding } from "../../lib/guestOnboarding"
import { PLANS, euro } from "../../lib/pricing"
import { openProOffer } from "../../lib/proOffer"
import { cn } from "../../lib/utils"
import { useStudyStyle, type StudyStyle } from "../providers/study-style-provider"
import { TimeWheel } from "./time-wheel"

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
  "Ik wil de Bijbel beter begrijpen",
  "Ik weet niet waar ik moet beginnen",
  "Bijbellezen voelt als een plicht",
  "Ik wil dichter bij God komen",
  "Ik wil me verdiepen in de grondtekst",
  "Ik wil vaker lezen",
]

const CHANGES = [
  "Begrijpen wat ik lees",
  "Weten waar ik moet beginnen",
  "Elke dag lezen, als vaste gewoonte",
  "Dieper studeren met goede hulpmiddelen",
]

/** The app's StudyGoal id for each CHANGES answer. */
const CHANGE_GOALS = ["understand_bible", "understand_bible", "daily_habit", "theology"] as const

const EXPERIENCE: Choice[] = [
  { code: "beginner", label: "Ik begin net" },
  { code: "stories", label: "Ik ken de bekende verhalen" },
  { code: "regular", label: "Ik lees regelmatig" },
  { code: "years", label: "Ik studeer al jaren" },
]

/**
 * Every Dutch translation the reader serves, in the reader's (and the app's)
 * order and with the manifest's names. Shown as-is until /api/bible/versions
 * answers; after that anything the deployment does not serve drops out and a
 * Dutch translation added to the manifest later is appended after these.
 */
const TRANSLATIONS: Choice[] = [
  { code: "statenvertaling", label: "Statenvertaling" },
  { code: "hsv", label: "Herziene Statenvertaling" },
  { code: "openvertaling", label: "OpenVertaling" },
  { code: "nbg51", label: "NBG-vertaling 1951" },
  { code: "canisiusbijbel", label: "Canisiusbijbel 1939" },
  { code: "heilige_schrift_1917", label: "De Heilige Schrift 1917" },
].map(c => ({ ...c, attribution: getBibleAttribution(c.code) }))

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
 * The tree is not a question here (nor in the app), but an account still gets
 * the same starting tree it always got: the eik, planted silently.
 */
const DEFAULT_SPECIES = "eik" as const

/**
 * The study style is not asked either. A finished or skipped flow keeps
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

const TEAL = "#0D9488"
/** #0D9488 is 3.7:1 on white - a fill colour, not a text colour. */
const TEAL_TEXT = "#0F766E"
/** Teal as ink, in both themes (teal-400 on the dark ground). */
const TEAL_INK = "text-teal-700 dark:text-teal-400"

/** The served Dutch translations, known ones first in TRANSLATIONS order. */
function servedTranslations(entries: unknown): Choice[] | null {
  if (!Array.isArray(entries)) return null
  const dutch = (entries as ApiEntry[]).filter(e => e?.language === "nl" && e?.id)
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

/** One selectable row. Selected takes the brand border and a mint tint. */
function cardClass(active: boolean) {
  return cn(
    "group relative flex cursor-pointer items-center justify-between gap-3 rounded-xl border-2 p-4 text-left transition-all duration-200 motion-reduce:transition-none",
    "ring-offset-background has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-teal-600 has-[:focus-visible]:ring-offset-2",
    active
      ? "bg-teal-50 shadow-[0_10px_26px_-14px_rgba(13,148,136,0.55)] dark:bg-[rgba(13,148,136,0.14)]"
      : "border-border bg-card shadow-sm hover:border-gray-300 dark:shadow-none dark:hover:border-neutral-600",
  )
}

/** The radio mark every row carries. Decorative to AT: the real radio is the sr-only input. */
function RadioMark({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-200 motion-reduce:transition-none",
        !active && "border-gray-300 bg-transparent dark:border-neutral-600",
      )}
      style={active ? { borderColor: TEAL, backgroundColor: TEAL } : undefined}
    >
      {active && <Check className="h-3 w-3 text-white" />}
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
    <label className={cardClass(active)} style={active ? { borderColor: TEAL } : undefined}>
      <input
        type="radio"
        name={group}
        value={choice.code}
        checked={active}
        onChange={onSelect}
        className="sr-only"
      />
      <span className="min-w-0">
        <span className="block text-[15px] font-semibold text-foreground">{choice.label}</span>
        {/* Reproduced exactly as the licence requires. */}
        {choice.attribution && (
          <span className="mt-1 block text-[11px] text-gray-600 dark:text-muted-foreground">
            {choice.attribution}
          </span>
        )}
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
  /**
   * Run for a visitor with no account. Same questions, same order; the answers
   * go to localStorage and are replayed onto the account the visitor later
   * makes (lib/guestOnboarding.ts). The name is not carried over: the
   * registration form asks for it again.
   */
  guest?: boolean
}

export function OnboardingModal({
  isOpen: initialIsOpen,
  onClose,
  onComplete,
  preview = false,
  guest = false,
}: OnboardingModalProps) {
  const [open, setOpen] = useState(initialIsOpen)
  const [step, setStep] = useState(1)
  const router = useRouter()
  const isPro = useIsPro()
  const pathname = usePathname()
  const { setStudyStyle } = useStudyStyle()
  const { plant } = useProgressTree()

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
    if (guest) return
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
  }, [guest])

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
    if (preview || guest) return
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
      toast({ description: "Naam opslaan mislukt. Je kunt dit later bij je profiel doen." })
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

  // One finish at a time: a double tap must not plant twice or post twice.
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
      if (guest) {
        writeGuestOnboarding(
          complete
            ? {
                translation: typeof patch.translation === "string" ? patch.translation : undefined,
                reminderMinutes: typeof patch.reminderMinutes === "number" ? patch.reminderMinutes : undefined,
                reminderTimezone: typeof patch.reminderTimezone === "string" ? patch.reminderTimezone : undefined,
                studyStyle: DEFAULT_STUDY_STYLE,
                species: DEFAULT_SPECIES,
              }
            // A skip answered nothing worth carrying onto a later account.
            : { skipped: true },
        )
      } else {
        try {
          await fetch("/api/v1/preferences", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...patch, onboardingCompleted: true }),
          })
          router.refresh()
        } catch {}
        if (complete) await plant(DEFAULT_SPECIES)
      }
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
      reason: "Je plan is klaar. Met Pro gebruik je vanaf vandaag alles wat BijbelStudie heeft.",
    })
  }

  /** Guests only: keep the answers, then make an account for them. */
  const registerInstead = async () => {
    await finish(true)
    router.push("/registreren")
  }

  const firstName = name.trim()

  const question = useMemo((): { title: string; subtitle?: string } => {
    switch (step) {
      case 1:
        return { title: "Wat brengt je hier vandaag?" }
      case 2:
        return { title: "Als je één ding kon veranderen...", subtitle: "Kies wat het meest voor je telt." }
      case 3:
        return { title: "Hoe mogen we je noemen?", subtitle: "Dan maken we je plan persoonlijk." }
      case 4:
        return {
          title: firstName ? `Fijn, ${firstName}. Hoe goed ken je de Bijbel?` : "Hoe goed ken je de Bijbel?",
          subtitle: "Zo passen we de uitleg aan op waar je staat.",
        }
      case 5:
        return { title: "Welke vertaling lees je het liefst?", subtitle: "Je kunt later altijd wisselen." }
      case 6:
        return {
          title: "Wanneer wil je lezen?",
          subtitle: "We sturen je dan een korte herinnering. Je kunt dit altijd wijzigen bij Instellingen.",
        }
      default:
        return { title: "Je plan is klaar." }
    }
  }, [step, firstName])

  const isPlanStep = step === TOTAL

  const renderChoices = (group: string, choices: Choice[], selected: string | null, onSelect: (code: string) => void) => (
    <div className="mt-8 flex flex-col gap-3" role="radiogroup" aria-label={question.title}>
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
          <div className="mt-8">
            <label htmlFor="onboarding-name" className="mb-2 block text-sm font-semibold text-gray-700 dark:text-muted-foreground">
              Voornaam
            </label>
            <input
              id="onboarding-name"
              type="text"
              autoComplete="given-name"
              autoCapitalize="words"
              maxLength={120}
              value={name}
              onChange={e => setName(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") void next() }}
              className="w-full rounded-xl border-2 border-border bg-card px-4 py-3.5 text-[17px] text-foreground outline-none transition-colors focus:border-teal-600 motion-reduce:transition-none"
            />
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
          [...translations, { code: UNSURE, label: "Weet ik nog niet" }],
          translation,
          setTranslation,
        )
      case 6:
        return (
          <div className="mt-8 flex flex-col gap-3">
            <TimeWheel
              minutes={reminderMinutes}
              dimmed={reminderLater}
              onChange={m => {
                setReminderMinutes(m)
                // Turning the wheel is a choice for a time.
                setReminderLater(false)
              }}
            />
            <label className={cardClass(reminderLater)} style={reminderLater ? { borderColor: TEAL } : undefined}>
              <input
                type="checkbox"
                checked={reminderLater}
                onChange={e => setReminderLater(e.target.checked)}
                className="sr-only"
              />
              <span className="block text-[15px] font-semibold text-foreground">Ik kies later</span>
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
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-background" />
        <DialogPrimitive.Content
          className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-background text-foreground outline-none"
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
                "flex items-center gap-4 px-5 py-4 transition-opacity duration-200 motion-reduce:transition-none sm:gap-6 sm:px-8 sm:py-5",
                isPlanStep && "invisible opacity-0",
              )}
            >
              <button
                type="button"
                onClick={() => goTo(step - 1)}
                disabled={step === 1 || busy}
                aria-label="Vorige stap"
                className="flex h-9 w-9 flex-none items-center justify-center rounded-full text-gray-600 transition-colors hover:bg-muted hover:text-gray-900 disabled:invisible motion-reduce:transition-none dark:text-muted-foreground dark:hover:text-foreground"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div aria-hidden="true" className="h-2.5 flex-1 overflow-hidden rounded-full bg-gray-200 dark:bg-neutral-800">
                <span
                  className="block h-full rounded-full transition-[width] duration-300 ease-out motion-reduce:transition-none"
                  style={{ backgroundColor: TEAL, width: `${(step / TOTAL) * 100}%` }}
                />
              </div>
              <button
                type="button"
                onClick={() => finish(false)}
                disabled={busy}
                className="flex-none py-2 text-sm text-gray-600 transition-colors hover:text-gray-900 disabled:opacity-60 motion-reduce:transition-none dark:text-muted-foreground dark:hover:text-foreground"
              >
                Overslaan
              </button>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center px-5 pt-6 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-8 sm:pt-8">
              <div
                className={cn(
                  "w-full max-w-[560px] transition-all duration-300 ease-out motion-reduce:transition-none",
                  entered
                    ? "translate-y-0 opacity-100"
                    : cn(
                        "opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100",
                        direction === 1 ? "translate-y-3" : "-translate-y-3",
                      ),
                )}
              >
                <div aria-live="polite" aria-atomic="true" className={cn(isPlanStep && "text-center")}>
                  {!isPlanStep && (
                    <p className={cn("mb-3 text-xs font-bold uppercase tracking-widest", TEAL_INK)}>
                      Stap {step} van {TOTAL}
                    </p>
                  )}
                  {isPlanStep && <AppIconWithPro />}
                  <DialogPrimitive.Title asChild>
                    <h1 className="text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl">
                      {question.title}
                    </h1>
                  </DialogPrimitive.Title>
                  {question.subtitle ? (
                    <DialogPrimitive.Description className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-gray-600 dark:text-muted-foreground sm:text-base">
                      {question.subtitle}
                    </DialogPrimitive.Description>
                  ) : (
                    <DialogPrimitive.Description className="sr-only">
                      {isPlanStep ? "Ontgrendel je plan met Pro." : "Kies het antwoord dat het best bij je past."}
                    </DialogPrimitive.Description>
                  )}
                </div>

                {body}

                <div className="mt-8">
                  <button
                    onClick={next}
                    disabled={!ready || busy}
                    data-track={isPlanStep && !preview ? "onboarding_complete" : undefined}
                    className="w-full rounded-xl py-3.5 text-[15px] font-semibold text-white transition-opacity hover:opacity-90 active:opacity-80 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
                    style={{ backgroundColor: TEAL_TEXT }}
                  >
                    Doorgaan
                  </button>

                  {isPlanStep && guest && (
                    <button
                      onClick={registerInstead}
                      disabled={busy}
                      data-track="onboarding_guest_register"
                      className={cn(
                        "mt-3 block w-full rounded-xl border-2 py-3 text-center text-[15px] font-semibold transition-colors hover:bg-teal-50 disabled:opacity-60 motion-reduce:transition-none dark:hover:bg-[rgba(13,148,136,0.14)]",
                        TEAL_INK,
                      )}
                      style={{ borderColor: TEAL }}
                    >
                      Gratis account maken
                    </button>
                  )}

                  {isPlanStep && guest && (
                    <p className="mt-4 text-center text-xs leading-relaxed text-gray-600 dark:text-muted-foreground">
                      Je keuzes staan klaar in deze browser. Maak later gratis een account aan: je voorkeuren gaan dan mee.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

function AppIconWithPro() {
  return (
    <div className="relative mx-auto mb-6 h-16 w-16" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/logo-pad.svg"
        alt=""
        width={64}
        height={64}
        className="h-16 w-16 rounded-[15px] shadow-[0_10px_24px_-10px_rgba(17,24,39,0.25)]"
      />
      <span className="absolute -bottom-2 left-[34px] rounded-full border-2 border-background bg-teal-700 px-2 py-0.5 text-[11px] font-extrabold tracking-[0.8px] text-white">
        PRO
      </span>
    </div>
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
      title: "Vandaag",
      text: "Alles van Pro open: alle commentaren, de grondtekst en meer vragen aan de assistent.",
    },
    {
      Icon: CreditCard,
      title: "Wat het kost",
      text: `${euro(PLANS.weekly.amountCents)} per week, of ${euro(PLANS.annual.amountCents)} per jaar.`,
    },
    {
      Icon: XCircle,
      title: "Opzeggen",
      text: "Wanneer je wilt, via Instellingen. Lezen in elke vertaling blijft gratis.",
    },
  ]
  return (
    <div className="mt-6">
      <p className="text-center text-[17px] leading-relaxed text-gray-700 dark:text-muted-foreground">
        Ontgrendel het met Pro en begin direct.
      </p>
      <ul className="mt-6 rounded-2xl border border-border bg-card p-5">
        {rows.map(({ Icon, title, text }, i) => (
          <li key={title} className={cn("flex gap-3.5", i > 0 && "mt-4")}>
            <span
              aria-hidden="true"
              className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-[rgba(13,148,136,0.12)] text-teal-700 dark:bg-[rgba(13,148,136,0.24)] dark:text-teal-300"
            >
              <Icon className="h-[18px] w-[18px]" />
            </span>
            <span className="min-w-0">
              <span className="block text-[15px] font-semibold text-foreground">{title}</span>
              <span className="mt-0.5 block text-[14px] leading-[1.45] text-gray-600 dark:text-muted-foreground">{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

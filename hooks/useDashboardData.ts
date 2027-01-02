"use client"

import { tr } from "../lib/i18n"

import { useEffect, useMemo, useState } from "react"
import { useSession } from "next-auth/react"
import { CHAPTER_COUNTS } from "../lib/data/bible-chapter-counts"
import type { DailyVerse } from "../components/dashboard/DailyVerseCard"
import {
  FREEZE_EVERY_DAYS,
  availableFreezes,
  currentStreak,
  pendingStreakLoss,
  streakHeldByFreeze,
  type StreakLoss,
} from "../lib/streak"
import { DEFAULT_BIBLE } from "../lib/i18n/content"
import { INTL_LOCALE } from "../lib/i18n/locale"
import { DAYTEXT_DEFAULT_VERSION, pickDashboardVersion } from "../lib/dailyVerseTranslation"
import { READER_VERSION_KEY, readReaderVersion } from "../lib/dailyVerseStore"

/**
 * Everything the dashboard shows, fetched once and derived in one place.
 *
 * The design variants under /dashboard/versie-* read from this hook so
 * they differ in layout only, never in numbers. The endpoints and the parsing
 * are the ones `app/dashboard/page.tsx` uses - the current dashboard is left
 * untouched on purpose so it can be compared against the variants.
 */

/* ── Dutch Bible book names (66), canonical order ───────────────── */
export const OT_BOOKS: readonly string[] = [
  "Genesis", "Exodus", "Leviticus", "Numeri", "Deuteronomium",
  "Jozua", "Richteren", "Ruth", "1 Samuël", "2 Samuël",
  "1 Koningen", "2 Koningen", "1 Kronieken", "2 Kronieken", "Ezra",
  "Nehemia", "Esther", "Job", "Psalmen", "Spreuken",
  "Prediker", "Hooglied", "Jesaja", "Jeremia", "Klaagliederen",
  "Ezechiël", "Daniël", "Hosea", "Joël", "Amos",
  "Obadja", "Jona", "Micha", "Nahum", "Habakuk",
  "Zefanja", "Haggaï", "Zacharia", "Maleachi",
]
export const NT_BOOKS: readonly string[] = [
  "Mattheüs", "Markus", "Lukas", "Johannes", "Handelingen",
  "Romeinen", "1 Korinthe", "2 Korinthe", "Galaten", "Efeziërs",
  "Filippenzen", "Kolossenzen", "1 Thessalonicenzen", "2 Thessalonicenzen", "1 Timotheüs",
  "2 Timotheüs", "Titus", "Filémon", "Hebreeën", "Jakobus",
  "1 Petrus", "2 Petrus", "1 Johannes", "2 Johannes", "3 Johannes",
  "Judas", "Openbaring",
]
export const ALL_BOOKS: readonly string[] = [...OT_BOOKS, ...NT_BOOKS]

export interface LastRead { book: string; chapter: number; version: string }
export interface WeekDay {
  label: string
  count: number
  heightPct: number
  isToday: boolean
  /** No reading on this day, but a freeze covered it - not a gap. */
  frozen?: boolean
}
export interface LevelInfo {
  level: number
  xp: number
  progressPercentage: number
  xpIntoLevel: number
  xpForNextLevel: number
}
export interface RecentNote {
  _id: string
  book: string
  chapter: number
  verse?: number
  noteText: string
  createdAt: string
}
/** Lessons, studies and plans, from the same gamification call that carries the level. */
export interface StudyCounts { lessonsCompleted: number; studiesCompleted: number; plansActive: number }
export type { DailyVerse }
export type { StreakLoss }

export const EMPTY_WEEK: WeekDay[] = [tr("hooks.useDashboardData.ma"), tr("hooks.useDashboardData.di"), tr("hooks.useDashboardData.wo"), tr("hooks.useDashboardData.do"), tr("hooks.useDashboardData.vr"), tr("hooks.useDashboardData.za"), tr("hooks.useDashboardData.zo")].map(label => ({
  label, count: 0, heightPct: 0, isToday: false, frozen: false,
}))

export function getGreeting(name: string, date = new Date()): string {
  const h = date.getHours()
  if (h >= 0 && h < 6) return tr("hooks.useDashboardData.goedenacht", { name: name })
  if (h < 12) return tr("hooks.useDashboardData.goedemorgen", { name: name })
  if (h < 18) return tr("hooks.useDashboardData.goedemiddag", { name: name })
  if (h < 22) return tr("hooks.useDashboardData.goedenavond", { name: name })
  return tr("hooks.useDashboardData.goedenacht", { name: name })
}

/** "Dinsdag 8 september" - only the first letter raised, unlike CSS `capitalize`. */
export function formatDate(date = new Date()): string {
  const label = date.toLocaleDateString(INTL_LOCALE, { weekday: "long", day: "numeric", month: "long" })
  return label.charAt(0).toUpperCase() + label.slice(1)
}

export function readHref(book: string, chapter: number, version: string = DEFAULT_BIBLE): string {
  return `/lezen?book=${encodeURIComponent(book)}&chapter=${chapter}&version=${encodeURIComponent(version)}`
}

/** Local calendar day, so a note written at 23:30 still counts as today. */
export function isToday(iso: string | null | undefined): boolean {
  if (!iso) return false
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return false
  const now = new Date()
  return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate()
}

export function useDashboardData() {
  const { data: session } = useSession()

  const [lastRead, setLastRead] = useState<LastRead | null>(null)
  const [level, setLevel] = useState<LevelInfo | null>(null)
  const [studyCounts, setStudyCounts] = useState<StudyCounts | null>(null)
  const [verse, setVerse] = useState<DailyVerse | null>(null)
  const [streak, setStreak] = useState(0)
  /** Banked freezes, and whether one is holding the run up right now. */
  const [freezes, setFreezes] = useState(0)
  const [freezeHolding, setFreezeHolding] = useState(false)
  const [lastStreakDate, setLastStreakDate] = useState<string | null>(null)
  /**
   * A run that ended, once, if it ended recently and was worth mourning.
   *
   * Announced in the line under the greeting rather than in a card or a dialog:
   * a reader who has just lost a fourteen-day streak does not need a second
   * screen about it, they need the one sentence that says a new run starts with
   * one chapter. Posting /api/v1/streak/seen right away is what keeps it to
   * once - the marker lives on the account, so the phone does not get its own
   * turn at the same bad news.
   */
  const [streakLoss, setStreakLoss] = useState<StreakLoss | null>(null)
  const [loading, setLoading] = useState(true)
  const [verseLoading, setVerseLoading] = useState(true)
  const [notesCount, setNotesCount] = useState(0)
  const [weekDays, setWeekDays] = useState<WeekDay[]>([])
  const [weekTotal, setWeekTotal] = useState(0)
  const [statsLoading, setStatsLoading] = useState(true)
  const [recentNotes, setRecentNotes] = useState<RecentNote[]>([])
  const [readChapters, setReadChapters] = useState<Record<string, number[]>>({})
  const [greeting, setGreeting] = useState("")
  const [dateLabel, setDateLabel] = useState("")

  const firstName = session?.user?.name?.split(" ")[0] || tr("hooks.useDashboardData.gebruiker")

  // Greeting and date are computed on the client, in the reader's own
  // timezone, and refreshed every minute so they stay right across midnight.
  useEffect(() => {
    const tick = () => {
      setGreeting(getGreeting(firstName))
      setDateLabel(formatDate())
    }
    tick()
    const interval = setInterval(tick, 60_000)
    return () => clearInterval(interval)
  }, [firstName])

  useEffect(() => {
    fetch("/api/user/weekly-stats")
      .then(r => r.ok ? r.json() : null)
      .then(d => { if (d?.days) { setWeekDays(d.days); setWeekTotal(d.totalThisWeek ?? 0) } })
      .catch(() => {})
      .finally(() => setStatsLoading(false))
  }, [])

  useEffect(() => {
    let cancelled = false
    const toJson = (r: Response) => (r.ok ? r.json() : null)

    // Read once, used twice: the "waar je gebleven was" card below, and the
    // translation the verse of the day is shown in.
    const lastReadRequest = fetch("/api/user/last-read").then(toJson).catch(() => null)

    // The verse of the day, in the translation the reader reads in. This
    // effect runs on every visit to the dashboard (client navigation remounts
    // the page), so a translation switched in /lezen shows up on the way back
    // without a refresh. Each translation is its own URL, and so its own
    // shared CDN copy; the Statenvertaling keeps the plain URL it always had.
    let shownVersion: string | null = null
    const loadVerse = (lastRead: typeof lastReadRequest) => lastRead
      .then(async (ld) => {
        const lr = ld?.book ? ld : ld?.lastReadChapter
        const local = readReaderVersion()
        // The preference only matters when there is no last-read translation,
        // exactly as in the reader, so it costs a request only then.
        const preferred = !lr?.version && !local
          ? (await fetch("/api/user/preferences").then(toJson).catch(() => null))?.preferences?.translation
          : null
        const readerVersion = pickDashboardVersion({ local, lastRead: lr, preferred })
        if (readerVersion === shownVersion) return
        const query = readerVersion === DAYTEXT_DEFAULT_VERSION
          ? ""
          : `?version=${encodeURIComponent(readerVersion)}`
        const d = await fetch(`/api/bible/daytext${query}`).then(toJson)
        if (!cancelled && d?.text) {
          shownVersion = readerVersion
          setVerse({ ...d, readerVersion })
        }
      })
      .catch(() => {})
      .finally(() => { if (!cancelled) setVerseLoading(false) })
    loadVerse(lastReadRequest)

    // A dashboard that stays open - another tab, or one restored from the
    // back/forward cache without remounting - would otherwise keep the verse
    // in the translation it first showed. A switch in the reader writes the
    // device's stamp (`rememberReaderVersion`), so that is what to listen for.
    const onStorage = (event: StorageEvent) => {
      if (event.key === READER_VERSION_KEY) loadVerse(lastReadRequest)
    }
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) loadVerse(fetch("/api/user/last-read").then(toJson).catch(() => null))
    }
    window.addEventListener("storage", onStorage)
    window.addEventListener("pageshow", onPageShow)

    Promise.all([
      fetch("/api/user").then(toJson),
      lastReadRequest,
      // Three notes are rendered and the total comes back in `pagination`.
      fetch("/api/notes?limit=3").then(toJson),
      fetch("/api/user/reading-progress").then(toJson),
      fetch("/api/v1/gamification").then(toJson),
    ])
      .then(([ud, ld, nd, rp, gd]) => {
        // `currentStreak`, not `user.streak`: the stored number is only
        // rewritten when something advances it, so a run that ended days ago
        // still sits in it. The app has read it this way all along.
        setStreak(ud?.user ? currentStreak(ud.user) : 0)
        setFreezes(ud?.user ? availableFreezes(ud.user) : 0)
        setFreezeHolding(ud?.user ? streakHeldByFreeze(ud.user) : false)
        setLastStreakDate(ud?.user?.lastStreakDate ?? null)

        const loss = ud?.user ? pendingStreakLoss(ud.user) : null
        if (loss) {
          setStreakLoss(loss)
          void fetch("/api/v1/streak/seen", { method: "POST" }).catch(() => {})
        }

        const lr = ld?.book ? ld : ld?.lastReadChapter
        if (lr?.book) setLastRead({ book: lr.book, chapter: lr.chapter, version: lr.version })

        if (Array.isArray(nd?.notes)) {
          setNotesCount(nd.pagination?.totalCount ?? nd.notes.length)
          // The endpoint already sorts by createdAt descending.
          setRecentNotes(nd.notes.slice(0, 3))
        }

        if (rp?.readChapters) setReadChapters(rp.readChapters)

        if (gd?.level) {
          setLevel({
            level: gd.level,
            xp: gd.xp ?? 0,
            progressPercentage: gd.progressPercentage ?? 0,
            xpIntoLevel: gd.xpIntoLevel ?? 0,
            xpForNextLevel: gd.xpForNextLevel ?? 0,
          })
          setStudyCounts({
            lessonsCompleted: gd.lessonsCompleted ?? 0,
            studiesCompleted: gd.studiesCompleted ?? 0,
            plansActive: gd.plansActive ?? 0,
          })
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))

    return () => {
      cancelled = true
      window.removeEventListener("storage", onStorage)
      window.removeEventListener("pageshow", onPageShow)
    }
  }, [])

  const derived = useMemo(() => {
    const bookReadCount = (book: string) => (readChapters[book] ?? []).length
    const bookReadRatio = (book: string) => bookReadCount(book) / (CHAPTER_COUNTS[book] ?? 1)
    let chaptersRead = 0
    let booksWithProgress = 0
    let booksCompleted = 0
    for (const book of ALL_BOOKS) {
      const read = bookReadCount(book)
      chaptersRead += read
      if (read > 0) booksWithProgress += 1
      if (read >= (CHAPTER_COUNTS[book] ?? Infinity)) booksCompleted += 1
    }
    return { bookReadCount, bookReadRatio, chaptersRead, booksWithProgress, booksCompleted }
  }, [readChapters])

  const days = weekDays.length ? weekDays : EMPTY_WEEK
  const todayCount = days.find(d => d.isToday)?.count ?? 0
  const readToday = todayCount > 0
  const noteToday = recentNotes.some(n => isToday(n.createdAt))
  const streakToday = isToday(lastStreakDate)

  return {
    // identity and time
    firstName, greeting, dateLabel,
    // raw
    lastRead, level, studyCounts, verse, streak, streakLoss, notesCount, recentNotes, readChapters,
    freezes, freezeHolding, freezeEveryDays: FREEZE_EVERY_DAYS,
    weekDays: days, weekTotal,
    // loading flags, one per fetch group, as on the current dashboard
    loading, verseLoading, statsLoading,
    // derived
    todayCount, readToday, noteToday, streakToday,
    ...derived,
  }
}

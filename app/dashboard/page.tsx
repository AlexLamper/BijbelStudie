"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { ChartNoAxesColumn, Snowflake } from "lucide-react"
import { useDashboardData } from "../../hooks/useDashboardData"
import type { DashboardResume } from "../../lib/resumeTypes"
import ResumeCard, { ResumeCardSkeleton } from "../../components/dashboard/ResumeCard"
import BillingNotices from "../../components/pricing/BillingNotices"
import BibleCard from "../../components/dashboard/BibleCard"
import DailyVerseCard from "../../components/dashboard/DailyVerseCard"
import DashboardFeedbackSlot from "../../components/feedback/DashboardFeedbackSlot"
import StoreReviewPopup from "../../components/feedback/StoreReviewPopup"
import { FriendsDashboardSection } from "../../components/friends/FriendsDashboardSection"
import { useTreeSummary } from "../../components/dashboard/ProgressTree"
import DailyGoalCard from "../../components/dailyGoal/DailyGoalCard"
import AppShell from "../../components/shell/AppShell"
import StreakPill from "../../components/kit/StreakPill"
import {
  Card,
  WeekBars,
} from "../../components/kit/primitives"

/**
 * The dashboard (design_handoff_web/PAGES.md §1).
 *
 * Two columns: the work at `flex-1` and a 320 px rail, 20 px apart. The work
 * column is the one thing to carry on with (ResumeCard), the verse and the
 * friends block; the rail is today's goal, the week and the 66 books.
 *
 * Every number on this screen comes from the hooks that were already here -
 * `useDashboardData` and `useTreeSummary` are untouched. The one addition is
 * `useDashboardResume` below: the server-built `DashboardResume`, so "Verder
 * waar je was" names the running lesson or the last chapter.
 */

/**
 * The resume card's data, from GET /api/v1/dashboard/resume.
 *
 * That route replaces this page's former /api/v1/study-enrollments call: the
 * same single indexed enrolment read, and the server builds the whole
 * `DashboardResume` (lib/dashboardResume.ts) - the exact object the app gets
 * inside GET /api/v1/dashboard - so lesson, step and schedule are resolved once,
 * on the server, with the lesson's real step list. A guest gets a 401 before
 * any query and the card shows its start prompt.
 */
function useDashboardResume() {
  const [resume, setResume] = useState<DashboardResume | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    fetch("/api/v1/dashboard/resume")
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (cancelled) return
        setResume((data?.resume as DashboardResume | undefined) ?? null)
      })
      .catch(() => {})
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [])

  return { resume, loading }
}

/**
 * The one line a guest sees at the top of the otherwise-generic dashboard:
 * everything below it is already the empty state a brand new account would
 * see (hooks/useDashboardData.ts fails closed with no session), this just
 * says why and offers the two doors GuestGate used to.
 */
function GuestBanner() {
  return (
    <Card className="flex flex-none flex-wrap items-center justify-between gap-x-6 gap-y-3 border-teal/30 bg-teal-faint px-6 py-4 max-md:px-5">
      <p className="min-w-[min(100%,260px)] flex-1 text-[13.5px] leading-[1.6] text-ink-body">
        Dit is een voorbeelddashboard. Maak een gratis account om je leesstreak, voortgang en
        tekst van de dag te bewaren.
      </p>
      <div className="flex flex-none items-center gap-3">
        <Link
          href="/registreren?next=%2Fdashboard"
          data-track="guest_gate_register"
          className="inline-flex h-9 items-center rounded-btn bg-teal px-4 text-[13px] font-semibold text-white no-underline transition-opacity hover:opacity-90"
        >
          Gratis account maken
        </Link>
        <Link
          href="/inloggen?next=%2Fdashboard"
          data-track="guest_gate_signin"
          className="text-[13px] font-semibold text-ink-body no-underline transition-colors hover:text-teal dark:hover:text-teal-400"
        >
          Ik heb al een account
        </Link>
      </div>
    </Card>
  )
}

export default function DashboardPage() {
  const { status } = useSession()
  const isGuest = status !== "authenticated"
  const d = useDashboardData()
  const tree = useTreeSummary()
  const { resume, loading: resumeLoading } = useDashboardResume()

  const level = d.level?.level ?? tree.level
  const remainingXp = d.level ? Math.max(0, d.level.xpForNextLevel - d.level.xpIntoLevel) : tree.remainingXp

  const todayIndex = Math.max(0, d.weekDays.findIndex(day => day.isToday))

  return (
    <AppShell title="Dashboard">
      <StoreReviewPopup />
      <div className="flex min-h-full gap-5 max-md:flex-col">
        {/* ── The work ─────────────────────────────────────────────── */}
        {/* Below md the page stacks: this column first at its own height, the
            rail under it, everything 20 px apart. */}
        <div className="flex min-w-0 flex-1 flex-col gap-[18px] max-md:flex-none max-md:gap-5">
          {isGuest && <GuestBanner />}

          {/* A flex gap is not created for a `display:none` child, so on the
              usual screen - where there is no billing notice - the verse still
              starts flush with the rail beside it. */}
          <div className="empty:hidden">
            <BillingNotices />
          </div>

          {/* First, as on the app's Start tab. Nothing when there is nothing to
              carry on with. */}
          {resumeLoading && !isGuest ? <ResumeCardSkeleton /> : <ResumeCard resume={resume} />}

          <DailyVerseCard verse={d.verse} loading={d.verseLoading} />

          {/* At most one feedback card: an unseen answer or a welcome-back
              question. Usually nothing. */}
          <DashboardFeedbackSlot />

          {/* Bij je vrienden: the two newest posts in the kring, or the
              invitation. The same block the app's Start tab carries, so the
              kring is in the same place on both. */}
          <FriendsDashboardSection />
        </div>

        {/* ── The rail ─────────────────────────────────────────────── */}
        <aside className="flex w-[320px] flex-none flex-col gap-4 max-md:w-full">
          {/* Vandaag: the daily goal ring and the level with its XP bar.
              Signed in only - a guest has no goal to keep. */}
          {!isGuest && (
            <DailyGoalCard
              level={level}
              xpIntoLevel={d.level?.xpIntoLevel ?? 0}
              xpForNextLevel={d.level?.xpForNextLevel ?? Math.max(1, remainingXp)}
            />
          )}

          {/* Deze week */}
          <Card className="flex-none p-[18px]">
            <div className="flex items-center gap-[9px]">
              <ChartNoAxesColumn size={16} className="text-teal" />
              <span className="flex-1 text-[15px] font-bold text-ink">Deze week</span>
              <span className="text-[12.5px] text-ink-faint tabular-nums">
                {d.weekTotal}× gelezen
              </span>
            </div>
            <div className="mt-[15px]">
              <WeekBars
                values={d.weekDays.map(day => day.count)}
                labels={d.weekDays.map(day => day.label)}
                frozen={d.weekDays.map(day => Boolean(day.frozen))}
                todayIndex={todayIndex}
              />
            </div>
            {/* The streak, under the week it is made of: a flame and the days
                in a row, so the number says what it counts. Hidden at 0 -
                there is no reeks to name yet. The vriesdag line under it is
                the one place the web said nothing: a reader could not see that
                they had freezes, or how a freeze is earned, until one quietly
                saved a day. */}
            {d.streak > 0 && (
              <div className="mt-[15px] border-t border-line-soft pt-[13px]">
                <StreakPill streak={d.streak} withLabel frozen={d.freezeHolding} />
                <p className="mt-[9px] flex items-start gap-[6px] text-[12px] leading-[1.45] text-ink-muted">
                  <Snowflake
                    size={13}
                    strokeWidth={2.2}
                    aria-hidden
                    className="mt-[2px] flex-none"
                    style={{ color: "var(--frost)" }}
                  />
                  <span>
                    {d.freezeHolding
                      ? `Een vriesdag houdt je reeks heel voor de dag die je oversloeg. Je hebt er nog ${d.freezes} over.`
                      : d.freezes > 0
                        ? `${d.freezes} ${d.freezes === 1 ? "vriesdag" : "vriesdagen"} gespaard: mis je een dag, dan blijft je reeks staan. Je krijgt er een bij elke ${d.freezeEveryDays} dagen op rij.`
                        : `Nog geen vriesdagen. Je krijgt er een bij elke ${d.freezeEveryDays} dagen op rij; die vangt een dag op die je mist.`}
                  </span>
                </p>
              </div>
            )}
          </Card>

          <BibleCard readChapters={d.readChapters} />
        </aside>
      </div>
    </AppShell>
  )
}

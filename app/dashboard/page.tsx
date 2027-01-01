"use client"

import { tr, rich } from "../../lib/i18n";
import { useEffect, useState } from "react"
import { Snowflake } from "lucide-react"
import { readHref, useDashboardData } from "../../hooks/useDashboardData"
import { useProgressTree } from "../../hooks/useProgressTree"
import type { DashboardResume } from "../../lib/resumeTypes"
import ResumeCard, { ResumeCardSkeleton } from "../../components/dashboard/ResumeCard"
import BillingNotices from "../../components/pricing/BillingNotices"
import BibleCard from "../../components/dashboard/BibleCard"
import DailyVerseCard from "../../components/dashboard/DailyVerseCard"
import DashboardFeedbackSlot from "../../components/feedback/DashboardFeedbackSlot"
import StoreReviewPopup from "../../components/feedback/StoreReviewPopup"
import { FriendsDashboardSection } from "../../components/friends/FriendsDashboardSection"
import GoalCard from "../../components/dashboard/GoalCard"
import ReadingCard from "../../components/dashboard/ReadingCard"
import AppShell from "../../components/shell/AppShell"
import { StreakFlame, StreakFrost } from "../../components/kit/StreakIcons"
import { WeekBars } from "../../components/kit/primitives"

/**
 * The dashboard (design_handoff_web/PAGES.md §1).
 *
 * Two columns: the work (the resume banner, a feedback card, the friends) and
 * a 320 px rail (the verse, today's goal, the last chapter, the week and the 66
 * books). Below md the two columns dissolve into one, with the verse directly
 * under the banner.
 *
 * The numbers come from `useDashboardData`, with the shared level state as the
 * stand-in until it answers. The one addition is `useDashboardResume` below: the server-built `DashboardResume`, so "Verder
 * waar je was" names the running lesson or the last chapter.
 */

/**
 * The resume card's data, from GET /api/v1/dashboard/resume.
 *
 * That route replaces this page's former /api/v1/study-enrollments call: the
 * same single indexed enrolment read, and the server builds the whole
 * `DashboardResume` (lib/dashboardResume.ts) - the exact object the app gets
 * inside GET /api/v1/dashboard - so lesson, step and schedule are resolved once,
 * on the server, with the lesson's real step list. 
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

export default function DashboardPage() {
  const d = useDashboardData()
  // Fetched once by the root layout, so it is usually there before `d.level`.
  const { data: progress } = useProgressTree()
  const { resume, loading: resumeLoading } = useDashboardResume()

  const xp = d.level ?? progress
  const level = xp?.level ?? 1
  const remainingXp = xp ? Math.max(0, xp.xpForNextLevel - xp.xpIntoLevel) : 0

  const todayIndex = Math.max(0, d.weekDays.findIndex(day => day.isToday))

  return (
    <AppShell title={tr("app.dashboard.page.dashboard")}>
      <StoreReviewPopup />
      <div className="grid items-start gap-[22px] max-md:flex max-md:flex-col max-md:items-stretch max-md:gap-3.5 md:grid-cols-[minmax(0,1fr)_320px] min-[1700px]:grid-cols-[minmax(0,1fr)_340px]">
        {/* ── The work ─────────────────────────────────────────────── */}
        <div className="flex min-w-0 flex-col gap-3.5 max-md:contents">
          {/* A flex gap is not created for a `display:none` child. */}
          <div className="empty:hidden">
            <BillingNotices />
          </div>

          {resumeLoading ? <ResumeCardSkeleton /> : <ResumeCard resume={resume} />}

          {/* At most one feedback card. Usually nothing. */}
          <div className="empty:hidden max-md:order-2">
            <DashboardFeedbackSlot />
          </div>

          {/* Bij je vrienden: the two newest posts, or the invitation. */}
          <section className="mt-2 flex flex-col gap-2.5 max-md:order-2">
            <FriendsDashboardSection />
          </section>
        </div>

        {/* ── The rail ─────────────────────────────────────────────── */}
        <aside className="flex min-w-0 flex-col gap-3.5 max-md:contents">
          <div className="max-md:order-1">
            <DailyVerseCard verse={d.verse} loading={d.verseLoading} />
          </div>

          <div className="max-md:order-3">
            <GoalCard
              level={level}
              xpIntoLevel={d.level?.xpIntoLevel ?? 0}
              xpForNextLevel={d.level?.xpForNextLevel ?? Math.max(1, remainingXp)}
            />
          </div>

          {/* When the banner already is the last chapter, this would say it twice. */}
          {d.lastRead && !resumeLoading && resume?.primary.kind !== "chapter" && (
            <div className="max-md:order-3">
              <ReadingCard
                book={d.lastRead.book}
                chapter={d.lastRead.chapter}
                href={readHref(d.lastRead.book, d.lastRead.chapter, d.lastRead.version)}
              />
            </div>
          )}

          <section className="bs-card max-md:order-3">
            <div className="flex items-baseline">
              <h2 className="bs-h3 flex-1">{tr("app.dashboard.page.deze-week")}</h2>
              <span className="bs-meta bs-num">{rich(tr("app.dashboard.page.gelezen"), { weekTotal: d.weekTotal })}</span>
            </div>
            <div className="mt-3.5">
              <WeekBars
                values={d.weekDays.map(day => day.count)}
                labels={d.weekDays.map(day => day.label)}
                frozen={d.weekDays.map(day => Boolean(day.frozen))}
                todayIndex={todayIndex}
              />
            </div>
            {d.streak > 0 && (
              <div className="mt-3.5 flex items-start gap-2.5 border-t border-line pt-3">
                {d.freezeHolding ? <StreakFrost size={26} /> : <StreakFlame size={26} />}
                <div className="min-w-0 flex-1">
                  <div className="text-[14.5px] font-bold text-ink">
                    {rich(tr("app.dashboard.page.op-rij"), { streak: d.streak, dagen: d.streak === 1 ? tr("app.dashboard.page.dag") : tr("app.dashboard.page.dagen") })}</div>
                  <p className="bs-small mt-1 flex items-start gap-1.5">
                    <Snowflake size={14} strokeWidth={2.2} aria-hidden className="mt-px flex-none" style={{ color: "var(--frost)" }} />
                    <span>
                      {d.freezeHolding
                        ? tr("app.dashboard.page.een-vriesdag-houdt-je-reeks-heel", { freezes: d.freezes })
                        : d.freezes > 0
                          ? tr("app.dashboard.page.gespaard-mis-je-een-dag-dan", { freezes: d.freezes, vriesdagen: d.freezes === 1 ? tr("app.dashboard.page.vriesdag") : tr("app.dashboard.page.vriesdagen"), freezeEveryDays: d.freezeEveryDays })
                          : tr("app.dashboard.page.nog-geen-vriesdagen-je-krijgt-er", { freezeEveryDays: d.freezeEveryDays })}
                    </span>
                  </p>
                </div>
              </div>
            )}
          </section>

          <div className="flex flex-col max-md:order-3">
            <BibleCard readChapters={d.readChapters} />
          </div>
        </aside>
      </div>
    </AppShell>
  )
}

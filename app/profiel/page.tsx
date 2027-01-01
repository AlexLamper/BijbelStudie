"use client"

import { INTL_LOCALE } from "../../lib/i18n/locale";
import { tr } from "../../lib/i18n";
import { useEffect, useState } from "react"
import { useSession, getSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { BADGE_TOTAL, BadgesDialog, RewardsCard, knownBadges } from "../../components/profile/badges"
import BadgeReward from "../../components/profile/BadgeReward"
import { useNewBadges } from "../../components/profile/useNewBadges"
import ActivityFeed, { type ActivityFilter } from "../../components/profile/ActivityFeed"
import AppShell from "../../components/shell/AppShell"
import { Skeleton } from "../../components/kit/primitives"
import { useProgressTree } from "../../hooks/useProgressTree"
import { useIsPro } from "../../hooks/useIsPro"
import { INTENT_EVENT, PROFIEL_ACTIES, consumeIntent, readIntent } from "../../lib/commands/deepLink"
import AccountCard from "../../components/profile/AccountCard"
import { HAS_LIBRARY } from "../../lib/i18n/content"
import LibraryCard, { BookcaseCard } from "../../components/profile/LibraryCard"
import ProfileHeader, { ProfileBio, type SaveStatus } from "../../components/profile/ProfileHeader"
import ProfileStats from "../../components/profile/ProfileStats"
import StreakCard, { type WeekDay } from "../../components/profile/StreakCard"
import { ProfileStyles } from "../../components/profile/ui"
import { FreeMembershipPanel, ProMembershipPanel, proChipWord, type BillingInfo } from "../../components/profile/MembershipPanel"
import InviteCard from "../../components/profile/InviteCard"
import { computeBibleProgress } from "../../lib/bibleProgress"
import { streakView } from "../../lib/streak"

interface UserData {
  _id: string
  name: string
  email: string
  bio?: string
  image?: string
  subscribed?: boolean
  stripeSubscriptionId?: string
  isAdmin?: boolean
  badges?: string[]
  streak?: number
  // What the streak rules need to answer "is this run still standing, and how
  // many vriesdagen are there" - see lib/streak.ts.
  freezeCount?: number
  freezesUsedInRun?: number
  lastStreakDate?: string | null
  createdAt?: string
}

/**
 * /profiel: the profile card, four figures and the activity on the left; the
 * streak, rewards, bookcase, library, membership, invite and account beside it.
 *
 * Reads and writes: GET /api/user, PUT /api/user/update for the name and the
 * bio, and `updateSession()` after a rename so the sidebar does not keep the old
 * one. The level and the lesson counts come from `useProgressTree`; the books,
 * the week and the days in the app from GET /api/v1/dashboard. For Pro accounts
 * GET /api/subscription/billing-state gives the plan.
 *
 * Pro comes from `useIsPro` (the session's resolved entitlement), the same
 * source as the top bar and the sidebar - `/api/user`'s `subscribed` is only the
 * Stripe flag.
 */
export default function ProfilePage() {
  const { update: updateSession } = useSession()
  const router = useRouter()
  const { data: progressTree } = useProgressTree()
  const [user, setUser] = useState<UserData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  const [editing, setEditing] = useState<"name" | "bio" | null>(null)
  const [draftName, setDraftName] = useState("")
  const [draftBio, setDraftBio] = useState("")
  const [nameStatus, setNameStatus] = useState<SaveStatus>("idle")
  const [bioStatus, setBioStatus] = useState<SaveStatus>("idle")
  const [activityTab, setActivityTab] = useState<ActivityFilter>("all")
  const [badgesOpen, setBadgesOpen] = useState(false)

  const isPro = useIsPro()
  const [billing, setBilling] = useState<BillingInfo | null>(null)
  const [reading, setReading] = useState<{ books: number; chapters: number; total: number; days: number | null; week: WeekDay[] } | null>(null)

  useEffect(() => { setMounted(true) }, [])

  useEffect(() => {
    if (!mounted) return
    async function fetchUserData() {
      try {
        const session = await getSession()
        if (!session?.user) {
          router.push("/inloggen")
          return
        }
        const res = await fetch("/api/user")
        if (!res.ok) throw new Error(tr("app.profiel.page.profiel-kon-niet-worden-geladen"))
        const data = await res.json()
        if (!data.user) throw new Error(tr("app.profiel.page.gebruiker-niet-gevonden"))
        setUser(data.user)
        setDraftName(data.user.name || "")
        setDraftBio(data.user.bio || "")
      } catch (err) {
        setError(err instanceof Error ? err.message : tr("app.profiel.page.onbekende-fout"))
      } finally {
        setLoading(false)
      }
    }
    fetchUserData()
  }, [mounted, router])

  // Deep links from the command palette: ?actie=naam|bio opens that editor,
  // ?actie=badges the badges dialog. Waits for the profile, since the editors
  // are drafted from it, then consumes the intent.
  const profileReady = mounted && !loading && !!user
  useEffect(() => {
    if (!profileReady) return
    function applyIntent() {
      const actie = readIntent("actie", PROFIEL_ACTIES)
      if (!actie) return
      consumeIntent("actie")
      if (actie === "naam") setEditing("name")
      else if (actie === "bio") setEditing("bio")
      else setBadgesOpen(true)
    }
    applyIntent()
    window.addEventListener(INTENT_EVENT, applyIntent)
    return () => window.removeEventListener(INTENT_EVENT, applyIntent)
  }, [profileReady])

  // The reading figures. Without an answer they show a dash.
  useEffect(() => {
    if (!mounted) return
    let cancelled = false
    fetch("/api/v1/dashboard")
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
        if (cancelled || !data) return
        const { totals } = computeBibleProgress(data.readChapters)
        setReading({
          books: totals.booksCompleted,
          chapters: totals.chaptersRead,
          total: totals.chaptersTotal,
          week: Array.isArray(data.weeklyStats?.days) ? data.weeklyStats.days : [],
          days: typeof data.activeDaysThisYear === "number" ? data.activeDaysThisYear : null,
        })
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [mounted])

  // Plan and renewal date for the membership panel - read-only, real Pro only.
  useEffect(() => {
    if (!mounted || !isPro) return
    let cancelled = false
    fetch("/api/subscription/billing-state")
      .then(res => (res.ok ? res.json() : null))
      .then(data => { if (!cancelled && data) setBilling(data as BillingInfo) })
      .catch(() => {})
    return () => { cancelled = true }
  }, [mounted, isPro])

  useEffect(() => {
    if (nameStatus === "success" || nameStatus === "error") {
      const t = setTimeout(() => setNameStatus("idle"), 2500)
      return () => clearTimeout(t)
    }
  }, [nameStatus])
  useEffect(() => {
    if (bioStatus === "success" || bioStatus === "error") {
      const t = setTimeout(() => setBioStatus("idle"), 2500)
      return () => clearTimeout(t)
    }
  }, [bioStatus])

  async function saveName() {
    if (!user) return
    const trimmed = draftName.trim()
    if (!trimmed) {
      setNameStatus("error")
      return
    }
    if (trimmed === user.name) {
      setEditing(null)
      return
    }
    setNameStatus("saving")
    try {
      const res = await fetch("/api/user/update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmed, bio: user.bio || "" }),
      })
      if (!res.ok) throw new Error()
      setUser({ ...user, name: trimmed })
      await updateSession({ name: trimmed })
      setNameStatus("success")
      setEditing(null)
    } catch {
      setNameStatus("error")
    }
  }

  async function saveBio() {
    if (!user) return
    const trimmed = draftBio.trim()
    if (trimmed === (user.bio || "")) {
      setEditing(null)
      return
    }
    setBioStatus("saving")
    try {
      const res = await fetch("/api/user/update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: user.name, bio: trimmed }),
      })
      if (!res.ok) throw new Error()
      setUser({ ...user, bio: trimmed })
      setBioStatus("success")
      setEditing(null)
    } catch {
      setBioStatus("error")
    }
  }

  function cancelEdit() {
    if (!user) return
    setDraftName(user.name || "")
    setDraftBio(user.bio || "")
    setEditing(null)
    setNameStatus("idle")
    setBioStatus("idle")
  }

  const waiting = !mounted || loading
  // A badge earned since the last visit is celebrated once.
  const reward = useNewBadges(user?._id, user ? knownBadges(user.badges ?? []).map(b => b.id) : undefined)

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(INTL_LOCALE, { month: "long", year: "numeric" })
    : null
  const earnedBadges = user?.badges || []
  // The one streak every surface shows (lib/streak `streakView`) - the same
  // function behind /api/v1/dashboard, the app's Start and its Profiel. Not
  // `user.streak`: that still holds a run that ended days ago. The freeze bank
  // and whether one is holding the run up right now come with it.
  const view = user ? streakView(user) : null
  const streak = view ? view.streak : progressTree?.streak ?? 0
  const freezes = view ? view.freezes : 0
  const freezeHolding = view ? view.freezeHolding : false
  const isAdmin = isPro && !!user?.isAdmin

  return (
    <AppShell title={tr("app.profiel.page.profiel")}>
      <ProfileStyles />
      <div className="pb-6">
        {error && (
          <p role="alert" className="bs-card bs-body mb-3.5 !text-danger">{error}</p>
        )}

        <div className="pr-grid">
          <div className="pr-col">
            <ProfileHeader
              loading={waiting}
              name={user?.name ?? ""}
              email={user?.email ?? ""}
              memberSince={memberSince}
              isPro={isPro}
              proWord={proChipWord(billing, isAdmin)}
              streak={streak}
              freezes={freezes}
              freezeHolding={freezeHolding}
              editing={editing === "name"}
              draft={draftName}
              status={nameStatus}
              onDraft={setDraftName}
              onEdit={() => setEditing("name")}
              onSave={saveName}
              onCancel={cancelEdit}
            >
              <ProfileBio
                bio={user?.bio ?? ""}
                editing={editing === "bio"}
                draft={draftBio}
                status={bioStatus}
                onDraft={setDraftBio}
                onEdit={() => setEditing("bio")}
                onSave={saveBio}
                onCancel={cancelEdit}
              />
            </ProfileHeader>
            <ProfileStats
              streak={waiting ? null : streak}
              badges={waiting ? null : knownBadges(earnedBadges).length}
              badgeTotal={BADGE_TOTAL}
              lessons={progressTree?.lessonsCompleted ?? null}
              studies={progressTree?.studiesCompleted ?? null}
            />
            <ActivityFeed filter={activityTab} onFilter={setActivityTab} name={user?.name} />
          </div>

          <aside className="pr-col">
            <StreakCard streak={streak} freezes={freezes} week={reading?.week ?? []} />
            <RewardsCard earned={earnedBadges} loading={waiting} onOpen={() => setBadgesOpen(true)} />
            <BookcaseCard books={reading?.books ?? null} chapters={reading?.chapters ?? 0} total={reading?.total ?? 1189} />
            {HAS_LIBRARY && <LibraryCard />}
            {waiting ? (
              <Skeleton className="h-[190px] w-full !rounded-card" />
            ) : isPro ? (
              <ProMembershipPanel billing={billing} isAdmin={isAdmin} />
            ) : (
              <FreeMembershipPanel />
            )}
            <InviteCard />
            <AccountCard
              rows={[
                { label: tr("app.profiel.page.e-mailadres"), value: user?.email ?? "-" },
                { label: tr("app.profiel.page.lid-sinds"), value: memberSince ?? "-" },
                { label: tr("app.profiel.page.dagen-in-de-app-dit-jaar"), value: reading?.days != null ? String(reading.days) : "-" },
                { label: tr("app.profiel.page.vriesdagen"), value: waiting ? "-" : String(freezes) },
              ]}
              level={
                progressTree
                  ? {
                      level: progressTree.level,
                      percent: progressTree.progressPercentage,
                      xpInto: progressTree.xpIntoLevel,
                      xpFor: progressTree.xpForNextLevel,
                    }
                  : null
              }
            />
          </aside>
        </div>
      </div>

      <BadgesDialog open={badgesOpen} onClose={() => setBadgesOpen(false)} earned={earnedBadges} />
      {reward.badge && <BadgeReward key={reward.badge} id={reward.badge} onClose={reward.next} />}
    </AppShell>
  )
}

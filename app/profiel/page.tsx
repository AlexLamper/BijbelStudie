"use client"

import { useEffect, useState } from "react"
import { useSession, getSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { BadgesDialog, RewardsCard } from "../../components/profile/badges"
import ActivityFeed, { type ActivityFilter } from "../../components/profile/ActivityFeed"
import AppShell from "../../components/shell/AppShell"
import { Card, Skeleton } from "../../components/kit/primitives"
import { useProgressTree } from "../../hooks/useProgressTree"
import { useIsPro } from "../../hooks/useIsPro"
import { INTENT_EVENT, PROFIEL_ACTIES, consumeIntent, readIntent } from "../../lib/commands/deepLink"
import AccountCard from "../../components/profile/AccountCard"
import LibraryCard from "../../components/profile/LibraryCard"
import ProfileHeader, { ProfileBio, type SaveStatus } from "../../components/profile/ProfileHeader"
import ProfileMenu from "../../components/profile/ProfileMenu"
import ProfileStats from "../../components/profile/ProfileStats"
import { SectionTitle } from "../../components/profile/ui"
import { FreeMembershipPanel, ProMembershipPanel, proChipWord, type BillingInfo } from "../../components/profile/MembershipPanel"
import InviteCard from "../../components/profile/InviteCard"
import { computeBibleProgress } from "../../lib/bibleProgress"
import { FREEZE_EVERY_DAYS, streakView } from "../../lib/streak"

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
 * /profiel, drawn as the app's Profiel tab on a wide canvas.
 *
 * The header, three figures, then one grid that is a single column on a phone:
 * Beloningen, Bibliotheek, the invite, Activiteit, membership and account. From
 * lg the activity takes the wide column and the rest stands beside it.
 *
 * Reads and writes: GET /api/user, PUT /api/user/update for the name and the
 * bio, and `updateSession()` after a rename so the sidebar does not keep the old
 * one. The level and the lesson counts come from `useProgressTree`, the Bible
 * books and the days in the app from GET /api/v1/dashboard, as in the app. For
 * Pro accounts GET /api/subscription/billing-state gives the plan.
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
  const [reading, setReading] = useState<{ books: number; days: number | null } | null>(null)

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
        if (!res.ok) throw new Error("Profiel kon niet worden geladen")
        const data = await res.json()
        if (!data.user) throw new Error("Gebruiker niet gevonden")
        setUser(data.user)
        setDraftName(data.user.name || "")
        setDraftBio(data.user.bio || "")
      } catch (err) {
        setError(err instanceof Error ? err.message : "Onbekende fout")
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

  // The two reading figures. Without an answer the tiles show a dash.
  useEffect(() => {
    if (!mounted) return
    let cancelled = false
    fetch("/api/v1/dashboard")
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
        if (cancelled || !data) return
        setReading({
          books: computeBibleProgress(data.readChapters).totals.booksStarted,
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

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("nl-NL", { month: "long", year: "numeric" })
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
    <AppShell title="Profiel">
      <div className="mx-auto w-full max-w-[1320px] pb-6 max-md:-mt-2">
        <ProfileMenu />

        {error && (
          <Card className="mt-3 p-5">
            <p role="alert" className="text-[14px] text-danger dark:text-red-400">{error}</p>
          </Card>
        )}

        <div className="mt-[10px] lg:mt-2">
          <ProfileHeader
            loading={waiting}
            name={user?.name ?? ""}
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
        </div>

        <div className="mt-[22px] lg:mt-9">
          <ProfileStats
            books={reading?.books ?? null}
            days={reading?.days ?? null}
            streak={waiting ? null : streak}
          />
        </div>

        {/* The last row takes the slack, so the cards beside a long feed stay
            together at the top. */}
        <div className="mt-[22px] grid grid-cols-1 lg:mt-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:grid-rows-[auto_auto_1fr] lg:gap-x-5 xl:grid-cols-[minmax(0,1fr)_400px]">
          <div className="min-w-0">
            <RewardsCard earned={earnedBadges} loading={waiting} onOpen={() => setBadgesOpen(true)} />
          </div>
          <div className="mt-3 min-w-0 lg:mt-0">
            <LibraryCard />
          </div>
          <div className="mt-[22px] min-w-0 empty:hidden lg:col-start-2 lg:mt-9">
            <InviteCard />
          </div>
          <section aria-label="Activiteit" className="mt-[22px] min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-2 lg:mt-9">
            <SectionTitle>Activiteit</SectionTitle>
            <ActivityFeed filter={activityTab} onFilter={setActivityTab} name={user?.name} />
          </section>
          <div className="mt-[22px] flex min-w-0 flex-col gap-[22px] lg:col-start-2 lg:mt-9 lg:gap-9">
            {waiting ? (
              <Skeleton className="h-[190px] w-full !rounded-card" />
            ) : isPro ? (
              <ProMembershipPanel billing={billing} isAdmin={isAdmin} />
            ) : (
              <FreeMembershipPanel />
            )}
            <AccountCard
              rows={[
                { label: "E-mailadres", value: user?.email ?? "-" },
                { label: "Lid sinds", value: memberSince ?? "-" },
                { label: "Lessen afgerond", value: progressTree ? String(progressTree.lessonsCompleted) : "-" },
                { label: "Studies afgerond", value: progressTree ? String(progressTree.studiesCompleted) : "-" },
                { label: "Vriesdagen", value: waiting ? "-" : `${freezes} (een per ${FREEZE_EVERY_DAYS} dagen op rij)` },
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
          </div>
        </div>
      </div>

      <BadgesDialog open={badgesOpen} onClose={() => setBadgesOpen(false)} earned={earnedBadges} />
    </AppShell>
  )
}

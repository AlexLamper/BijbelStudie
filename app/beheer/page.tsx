"use client"

import Link from "next/link"
import { useCallback, useEffect, useMemo, useState } from "react"
import { BarChart3, CreditCard, MessageSquare, RefreshCw, Search, Settings, Users } from "lucide-react"
import BillingHealthCard, { type BillingStats } from "../../components/admin/BillingHealthCard"
import NewFeedbackCard from "../../components/admin/NewFeedbackCard"
import TrialsCard from "../../components/admin/TrialsCard"
import { ADMIN_BUTTON, ADMIN_FIELD, ADMIN_PRIMARY, isRecentlyActive, relativeTime } from "../../components/admin/adminSurface"
import OnboardingPreviewButton from "../../components/admin/OnboardingPreviewButton"
import AppShell from "../../components/shell/AppShell"
import { Card, Skeleton, StatCard } from "../../components/kit/primitives"

/**
 * Every figure is nullable because /api/admin/stats degrades per query: one
 * collection it cannot read leaves that one number null and names it in
 * `degraded`, instead of failing the whole response. Null means "unknown" and
 * must render as a dash - never as 0, which reads as a real measurement.
 */
interface Stats {
  users: {
    total: number | null
    premium: number | null
    paying: number | null
    stripeSubscribers: number | null
    storeSubscribers: number | null
    comped: number | null
    admins: number | null
    newLast24h: number | null
    newLast7d: number | null
    newLast30d: number | null
    activeStreak: number | null
    premiumPercent: number | null
  }
  billing: BillingStats
  revenue: {
    /** Stripe alone. */
    mrrEur: number | null
    arrEur: number | null
    /** Stripe + the app stores. Null when a half is configured but unreadable. */
    totalMrrEur: number | null
    totalArrEur: number | null
    priceEur: number
    annualPriceEur: number
    /** App Store + Play, read from RevenueCat rather than from the database. */
    store: {
      configured: boolean
      mrrEur: number | null
      revenueEur: number | null
      revenuePeriod: string | null
      activeSubscriptions: number | null
      activeTrials: number | null
      currency: string | null
      updatedAt: string | null
      /**
       * Headcount per store, from our own database. Counts, never euros:
       * RevenueCat reports app money as a single figure with no store
       * dimension, and dividing it by headcount would invent a number.
       */
      subscribersApple: number | null
      subscribersGoogle: number | null
      unknownPlatform: number | null
    }
  }
  /** Which clients accounts were made on and are used on. Absent on an older API. */
  platforms?: {
    signups: PlatformCounts | null
    signupsLast30d: PlatformCounts | null
    /** Seen on that client in 30 days. One account on two clients counts twice; `multi` is the overlap. */
    active30d: { ios: number; android: number; web: number; any: number; multi: number } | null
  }
  content: {
    notes: number | null
    notesLast7d: number | null
    readingSessions: number | null
    sessionsLast7d: number | null
    groups: number | null
    plans: number | null
  }
  /** Signup-week cohorts (lib/adminCohorts). Absent on an older API. */
  cohorts?: {
    weeks: Array<{
      weekStart: string
      signups: number
      trialsD7: number
      paidD7: number
      paidD35: number
      matureD35: boolean
      revenuePerSignupD60Eur: number
      matureD60: boolean
    }>
    recentD35Percent: number | null
    recentD7Percent: number | null
    recentTrialD7Percent: number | null
    recentRevenuePerSignupD60Eur: number | null
  } | null
  /** Dutch labels of the figures that could not be read. Empty when healthy. */
  degraded?: string[]
}

type PlatformCounts = { ios: number; android: number; web: number; unknown: number }

interface InsightsResponse {
  signups: { date: string; count: number }[]
  notes: { date: string; count: number }[]
  readingSessions: { date: string; count: number }[]
}

interface RecentUser {
  _id: string
  name: string
  email: string
  image?: string
  subscribed: boolean
  isPro?: boolean
  isAdmin: boolean
  streak?: number
  lastStreakDate?: string | null
  /** Newest sign of use on any client (lib/winback.ts lastActiveAt). */
  lastActiveAt?: string | null
  createdAt: string
  signupPlatform?: string | null
}

function formatNumber(n: number | null | undefined): string {
  if (n == null) return "-"
  return n.toLocaleString("nl-NL")
}

/** Same dash-for-unknown rule as formatNumber: a missing amount is never 0. */
function formatEuro(n: number | null | undefined): string {
  if (n == null) return "-"
  return `€ ${n.toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

/** "P28D" -> "28 dagen", for the label on RevenueCat's trailing revenue. */
function formatPeriod(period: string | null | undefined): string | null {
  if (!period) return null
  const match = /^P(\d+)D$/.exec(period)
  return match ? `${match[1]} dagen` : period
}

function formatDate(d: string): string {
  return new Date(d).toLocaleDateString("nl-NL", { day: "numeric", month: "short" })
}

function monthYear(d: string): string {
  return new Date(d).toLocaleDateString("nl-NL", { month: "short", year: "numeric" })
}

interface FetchResult {
  data: unknown
  /** HTTP status, or null when the request never reached the server at all. */
  status: number | null
  /** The server's own `error` field, when it sent one. */
  detail?: string
}

/**
 * The old wording ended every failure with "controleer je admin-sessie", which
 * for a 500 sent the reader after the one thing that is certainly fine: a 500 is
 * the server failing to answer a request it already accepted and authorised, so
 * signing in again cannot help and refreshing reproduces it. The status now
 * decides the wording, and the server's own message is shown when it sent one -
 * on this page the reader is the person who can act on it.
 */
function describeStatsFailure({ status, detail }: FetchResult): string {
  const details = detail ? ` Details: ${detail}` : ""
  if (status === null) {
    return "Kon statistieken niet laden: de server was niet bereikbaar. Controleer je internetverbinding en probeer het opnieuw."
  }
  if (status === 401) {
    return "Kon statistieken niet laden: je bent niet (meer) ingelogd. Log opnieuw in."
  }
  if (status === 403) {
    return "Kon statistieken niet laden: dit account heeft geen beheerdersrechten."
  }
  if (status === 503) {
    return `Kon statistieken niet laden: de database is nu niet bereikbaar. Dit ligt niet aan je verbinding of je admin-sessie.${details}`
  }
  if (status >= 500) {
    return `Kon statistieken niet laden: serverfout ${status}. Dit ligt niet aan je verbinding of je admin-sessie; de oorzaak staat in de serverlogs.${details}`
  }
  return `Kon statistieken niet laden (${status}).${details}`
}

/**
 * /beheer (design_handoff_web/PAGES.md §5).
 *
 * One column: six figures with MRR and ARR first, then the users table, then the two
 * cards under it as siblings of that table - never nested in it. Everything
 * below those three blocks is what the design has no row for and RULES.md §2
 * forbids throwing away: the Stripe health card, the two 30-day charts, the
 * content counters and today's funnel, in the same light surfaces.
 *
 * Restyle only. Every fetch, retry, degradation path, handler and endpoint on
 * this page is unchanged, including the two nullable-figure rules: a null
 * renders as "-", never as 0, and `degraded` names which figures those are.
 *
 * THREE THINGS THE DESIGN DRAWS ARE NOT WIRED, because doing so would mean a new
 * fetch or a new endpoint:
 *   - "Recente feedback" would need /api/admin/feedback, which this page does
 *     not call; the slot holds the subscription breakdown instead, built from
 *     the stats response that is already fetched.
 *   - The table's filter field and its subscription select narrow the rows that
 *     are loaded, client-side. Full search lives on /beheer/gebruikers.
 *   - "Gebruiker toevoegen" has no endpoint at all (admin tooling can only
 *     toggle isAdmin/subscribed), so the primary button is the link to
 *     /beheer/gebruikers instead.
 * The three admin sub-routes (/beheer/gebruikers, /beheer/inzichten, /beheer/feedback)
 * wear the same AppShell and the shared admin classes in
 * components/admin/adminSurface.ts.
 *
 * Below `lg` the side-by-side card pairs stack; below `md` the users table
 * scrolls sideways inside its card, never the page.
 */
export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [insights, setInsights] = useState<InsightsResponse | null>(null)
  const [recent, setRecent] = useState<RecentUser[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [userQuery, setUserQuery] = useState("")
  const [planFilter, setPlanFilter] = useState<"all" | "pro" | "free">("all")

  const loadData = useCallback(async () => {
    const fetchJson = async (url: string): Promise<FetchResult> => {
      try {
        const response = await fetch(url, { cache: "no-store", credentials: "include" })
        const body = await response.json().catch(() => null)
        if (!response.ok) {
          return {
            data: null,
            status: response.status,
            detail: typeof body?.error === "string" ? body.error : undefined,
          }
        }
        return { data: body, status: response.status }
      } catch {
        // fetch itself rejected: DNS, offline, request never dispatched.
        return { data: null, status: null }
      }
    }

    const fetchStatsWithRetry = async (attempt = 0): Promise<FetchResult> => {
      const result = await fetchJson("/api/admin/stats")
      // Only retry what a second attempt could plausibly fix. A 401 or 403 is a
      // decision, not a hiccup, and asking again 400ms later gets the same
      // answer while making the page feel slower than it is.
      const worthRetrying = result.status === null || result.status >= 500
      if (result.data || attempt >= 1 || !worthRetrying) return result
      await new Promise((resolve) => setTimeout(resolve, 400))
      return fetchStatsWithRetry(attempt + 1)
    }

    return Promise.all([
      fetchStatsWithRetry(),
      fetchJson("/api/admin/insights?days=30"),
      fetchJson("/api/admin/users?limit=8"),
    ])
      .then(([statsRes, insightsRes, usersRes]) => {
        const s = statsRes.data
        const i = insightsRes.data
        const u = usersRes.data

        if (s) setStats(s as Stats)
        if (i) setInsights(i as InsightsResponse)
        if (u && typeof u === "object" && "users" in u && Array.isArray((u as { users?: unknown[] }).users)) {
          setRecent((u as { users: RecentUser[] }).users)
        }
        setLoadError(s ? null : describeStatsFailure(statsRes))
        if (s) setLastUpdated(new Date())
      })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    void loadData()
  }, [loadData])

  const handleRefresh = useCallback(() => {
    setRefreshing(true)
    void loadData().finally(() => setRefreshing(false))
  }, [loadData])

  const degraded = stats?.degraded ?? []

  const signupChart = useMemo(() => {
    const data = insights?.signups ?? []
    const max = Math.max(1, ...data.map(d => d.count))
    return { data, max }
  }, [insights])

  const activityChart = useMemo(() => {
    const data = insights?.readingSessions ?? []
    const max = Math.max(1, ...data.map(d => d.count))
    return { data, max }
  }, [insights])

  /** The table's own narrowing, over the rows that are loaded. */
  const tableRows = useMemo(() => {
    const needle = userQuery.trim().toLowerCase()
    return recent.filter(u => {
      const pro = Boolean(u.isPro ?? (u.subscribed || u.isAdmin))
      if (planFilter === "pro" && !pro) return false
      if (planFilter === "free" && pro) return false
      if (!needle) return true
      return (u.name || "").toLowerCase().includes(needle) || u.email.toLowerCase().includes(needle)
    })
  }, [recent, userQuery, planFilter])

  const GRID = "grid grid-cols-[1.9fr_1fr_.9fr_.8fr_.9fr] gap-[14px]"

  return (
    <AppShell title="Beheer">
      <div className="flex flex-col gap-4">
        {/* The one control the design has no row for, kept small: what the
            figures below were read at, and the way to read them again. */}
        <div className="flex flex-none items-center gap-3">
          <p className="min-w-0 flex-1 text-[12px] text-ink-faint">
            {lastUpdated
              ? `Bijgewerkt ${lastUpdated.toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" })}`
              : " "}
            {degraded.length > 0 && (
              <span className="text-warn dark:text-orange-400"> · {degraded.length} cijfer(s) niet leesbaar: {degraded.join(", ")}</span>
            )}
          </p>
          <button
            onClick={handleRefresh}
            disabled={refreshing || loading}
            className={ADMIN_BUTTON}
          >
            <RefreshCw size={14} className={refreshing ? "animate-spin" : ""} aria-hidden /> Vernieuwen
          </button>
        </div>

        {loadError && (
          <div role="alert" className="flex-none rounded-card border border-danger/40 bg-surface p-4">
            <p className="text-[13.5px] leading-relaxed text-danger dark:text-red-400">{loadError}</p>
          </div>
        )}

        {/* ── Six figures, MRR and ARR first ────────────────────────── */}
        <div className="grid flex-none grid-cols-2 gap-[13px] sm:grid-cols-3 xl:grid-cols-6">
          {/* Every channel, not Stripe alone - the app stores earn real money
              and used to be missing from these tiles entirely. The label says
              so only when there is a second channel wired up to say it about.
              Both tiles open a breakdown of where the total comes from. */}
          <RevenueCard
            label={stats?.revenue.store.configured ? "MRR (alle kanalen)" : "MRR"}
            // The two money figures in this row are shown in the same green the
            // rest of the page keeps for a gain. A missing total stays a plain
            // dash: an unknown amount is not a good number, so it is not green.
            total={stats?.revenue.totalMrrEur ?? null}
            stripe={stats?.revenue.mrrEur ?? null}
            store={stats?.revenue.store ?? null}
            // Per month, so the per-channel lines are the monthly figures.
            multiplier={1}
            periodLabel="per maand"
          />
          <RevenueCard
            label={stats?.revenue.store.configured ? "ARR (alle kanalen)" : "ARR"}
            // MRR times twaalf, straight from the API - never recomputed here.
            total={stats?.revenue.totalArrEur ?? null}
            stripe={stats?.revenue.arrEur ?? null}
            store={stats?.revenue.store ?? null}
            // The API only reports a monthly app figure, so the breakdown
            // scales each channel by twelve to match the headline.
            multiplier={12}
            periodLabel="per jaar"
          />
          <StatCard className="min-w-0" label="Betalende gebruikers" value={formatNumber(stats?.users.paying)} />
          <StatCard
            className="min-w-0"
            label="Gebruikers totaal"
            value={formatNumber(stats?.users.total)}
            delta={stats?.users.newLast7d != null ? `+${formatNumber(stats.users.newLast7d)}` : undefined}
          />
          {/* Signup-to-paid within 35 days over the last four finished signup
              weeks - the figure the 7% target is about. The all-time ratio
              (everyone paying / every account ever) barely moves when new users
              convert better, so it is kept only as the small print. */}
          <StatCard
            className="min-w-0"
            label="Conversie nieuwe accounts (35 d)"
            value={formatPercent(stats?.cohorts?.recentD35Percent ?? stats?.cohorts?.recentD7Percent)}
            delta={stats?.users.premiumPercent != null ? `alle accounts ${formatPercent(stats.users.premiumPercent)}` : undefined}
          />
          <StatCard className="min-w-0" label="Actieve reeksen" value={formatNumber(stats?.users.activeStreak)} />
        </div>

        <NewFeedbackCard />

        <TrialsCard />

        <CohortCard cohorts={stats?.cohorts} loading={loading} />

        {/* ── The users table ───────────────────────────────────────── */}
        <Card className="flex-none overflow-hidden">
          <div className="flex flex-wrap items-center gap-[11px] px-4 py-[14px] sm:px-5">
            <div className="flex min-w-0 items-baseline gap-[11px]">
              <h2 className="text-[15.5px] font-bold text-ink">Gebruikers beheren</h2>
              <span className="text-[12px] text-ink-faint tabular-nums">
                {formatNumber(stats?.users.total)} accounts
              </span>
            </div>
            <div className="hidden flex-1 md:block" />

            <div className="search-field flex h-[34px] w-full items-center gap-2 rounded-[9px] bg-line-soft px-[11px] sm:w-[210px]">
              <Search size={14} className="flex-none text-ink-muted" aria-hidden />
              <input
                value={userQuery}
                onChange={e => setUserQuery(e.target.value)}
                placeholder="Naam of e-mailadres"
                aria-label="Filter gebruikers"
                className="min-w-0 flex-1 border-0 bg-transparent text-[12.5px] text-ink outline-none placeholder:text-ink-faint"
              />
            </div>

            <select
              value={planFilter}
              onChange={e => setPlanFilter(e.target.value as "all" | "pro" | "free")}
              aria-label="Filter op abonnement"
              className={`min-w-0 flex-1 cursor-pointer sm:flex-none ${ADMIN_FIELD}`}
            >
              <option value="all">Alle abonnementen</option>
              <option value="pro">Pro</option>
              <option value="free">Gratis</option>
            </select>

            <button
              type="button"
              onClick={() => exportUsers(tableRows)}
              disabled={tableRows.length === 0}
              className={ADMIN_BUTTON}
            >
              Exporteren
            </button>

            <Link href="/beheer/gebruikers" className={ADMIN_PRIMARY}>
              Alle gebruikers
            </Link>
          </div>

          {/* Below `md` the five columns cannot share the width, so the rows
              scroll sideways inside the card - never the page. */}
          <div className="overflow-x-auto">
          <div className="min-w-[680px]">
          <div className={`${GRID} px-5 pb-[10px]`}>
            {["Gebruiker", "Abonnement", "Lid sinds", "Laatst actief", "Voortgang"].map(h => (
              <div key={h} className="text-[10.5px] font-semibold uppercase tracking-[0.8px] text-ink-faint">
                {h}
              </div>
            ))}
          </div>

          {loading ? (
            <div className="space-y-3 px-5 pb-4">
              {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-10 w-full" />)}
            </div>
          ) : tableRows.length === 0 ? (
            <p className="border-t border-line-soft px-5 py-6 text-[13px] text-ink-muted">
              Geen gebruiker past bij dit filter.
            </p>
          ) : (
            tableRows.map(u => {
              const pro = Boolean(u.isPro ?? (u.subscribed || u.isAdmin))
              return (
                <div key={u._id} className={`${GRID} items-center border-t border-line-soft px-5 py-3`}>
                  <div className="flex min-w-0 items-center gap-[11px]">
                    <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-line-soft text-[12px] font-semibold text-ink-muted">
                      {(u.name || u.email).slice(0, 1).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold text-ink">{u.name || "Naamloos"}</p>
                      <p className="mt-[2px] truncate text-[11.5px] text-ink-faint">{u.email}</p>
                    </div>
                  </div>
                  <div>
                    {pro ? (
                      <span className="rounded-full bg-pro-soft px-[9px] py-1 text-[11px] font-semibold text-gold-ink dark:text-gold-badge">
                        {u.isAdmin ? "Admin" : "Pro"}
                      </span>
                    ) : (
                      <span className="rounded-full bg-line-soft px-[9px] py-1 text-[11px] font-semibold text-ink-muted">
                        Gratis
                      </span>
                    )}
                  </div>
                  <div className="text-[12.5px] text-ink-muted">{monthYear(u.createdAt)}</div>
                  <div className="flex items-center gap-[6px]">
                    <span
                      className="h-[7px] w-[7px] flex-none rounded-full"
                      style={{ backgroundColor: isRecentlyActive(u.lastActiveAt ?? u.lastStreakDate) ? "var(--success-fill)" : "var(--line-strong)" }}
                      aria-hidden
                    />
                    <span className="truncate text-[12.5px] text-ink-muted">
                      {(u.lastActiveAt ?? u.lastStreakDate) ? relativeTime((u.lastActiveAt ?? u.lastStreakDate)!) : "onbekend"}
                    </span>
                  </div>
                  <div className="text-[12.5px] text-ink-faint tabular-nums">
                    {u.streak ? `${u.streak} dagen reeks` : "-"}
                  </div>
                </div>
              )
            })
          )}
          </div>
          </div>
        </Card>

        {/* ── The two cards under it: siblings, never nested ────────── */}
        <div className="flex flex-none flex-col gap-4 lg:flex-row">
          {/* The slot the design fills with "Recente feedback". Recent sign-ups
              stood here, but the table above already lists the newest accounts
              and the "Nieuwe gebruikers" chart already counts them. The one
              question nothing else on this page answers is where the MRR at the
              top comes from: Stripe, the app stores and hand-granted access are
              three different stories behind one amount, and only this card
              tells them apart. */}
          <Card className="min-w-0 flex-1 p-4 sm:p-[17px]">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="flex-1 whitespace-nowrap text-[14.5px] font-bold text-ink">Abonnementen uitgesplitst</h2>
              {!loading && stats?.users.premiumPercent != null && (
                <span className="text-[12px] text-ink-faint tabular-nums">
                  {stats.users.premiumPercent.toLocaleString("nl-NL", { maximumFractionDigits: 1 })} % van alle accounts betaalt
                </span>
              )}
            </div>
            <p className="mt-1 text-[12.5px] text-ink-muted">Waar de betalende gebruikers vandaan komen</p>

            {/* The three ways an account has Pro. The first two are `users.paying`
                split by channel; the third is access nobody pays for, which is
                why it is reported here and kept out of every money figure. */}
            <dl className="mt-3 grid grid-cols-1 gap-[13px] min-[420px]:grid-cols-3">
              <MiniStat label="Via Stripe" value={formatNumber(stats?.users.stripeSubscribers)} loading={loading} />
              <MiniStat label="Via de app" value={formatNumber(stats?.users.storeSubscribers)} loading={loading} />
              <MiniStat label="Gratis toegang" value={formatNumber(stats?.users.comped)} loading={loading} />
            </dl>

            {/* The interval counts come from the Stripe filter only, never from
                the app stores, so the label says so - otherwise month + year
                reads as if it should add up to every paying account. */}
            <dl className="mt-[14px]">
              <FunnelRow label="Stripe: maandelijks" value={stats?.billing.monthlySubscribers} loading={loading} />
              <FunnelRow label="Stripe: jaarlijks" value={stats?.billing.annualSubscribers} loading={loading} />
              {/* Shown only when it is not zero: a Stripe subscriber whose interval
                  was never recorded is priced as monthly in the MRR above, so any
                  count here is a data gap worth chasing. A row that permanently
                  reads "0" is noise. */}
              {(stats?.billing.unknownInterval ?? 0) > 0 && (
                <FunnelRow label="Stripe: termijn onbekend" value={stats?.billing.unknownInterval} loading={loading} />
              )}
              <FunnelRow label="Beheerders" value={stats?.users.admins} loading={loading} last />
            </dl>

            {/* Where the MRR at the top splits. The Stripe line is modelled from
                the database and lib/pricing; the app line is RevenueCat's own
                MRR, because nothing stored about a store subscriber can price
                one. Both are gross - what the customer is charged - so the two
                add up; the app line is before Apple's and Google's commission.
                Shown only once RevenueCat is wired up: before that the top tile
                is Stripe and a split of one row explains nothing. */}
            {stats?.revenue.store.configured && (
              <>
                <dl className="mt-[14px] border-t border-line pt-[10px]">
                  <FunnelRow label="MRR via Stripe" display={formatEuro(stats.revenue.mrrEur)} loading={loading} />
                  <FunnelRow
                    label="MRR via de apps"
                    display={formatEuro(stats.revenue.store.mrrEur)}
                    loading={loading}
                  />
                  {stats.revenue.store.activeTrials != null && stats.revenue.store.activeTrials > 0 && (
                    <FunnelRow
                      label="Proefperiodes in de apps"
                      value={stats.revenue.store.activeTrials}
                      loading={loading}
                    />
                  )}
                  <FunnelRow
                    label={`Omzet apps (${formatPeriod(stats.revenue.store.revenuePeriod) ?? "recent"})`}
                    display={formatEuro(stats.revenue.store.revenueEur)}
                    loading={loading}
                    last
                  />
                </dl>
                <p className="mt-2 text-[11.5px] leading-relaxed text-ink-faint">
                  App-cijfers komen van RevenueCat en zijn bruto, vóór de commissie van Apple en Google.
                </p>
              </>
            )}
          </Card>

          <Card className="w-full flex-none p-[14px] lg:w-[340px]">
            <h2 className="text-[14.5px] font-bold text-ink">Snel naar</h2>
            <div className="mt-[11px] flex flex-col gap-[6px]">
              {[
                { href: "/beheer/gebruikers", label: "Gebruikersbeheer", icon: Users },
                { href: "/beheer/inzichten", label: "Inzichten & analytics", icon: BarChart3 },
                { href: "/beheer/feedback", label: "Feedback", icon: MessageSquare },
                { href: "/beheer/prijstest", label: "Prijstest", icon: CreditCard },
                { href: "/abonnement", label: "Abonnementen", icon: CreditCard },
                { href: "/instellingen", label: "Mijn instellingen", icon: Settings },
              ].map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex min-h-[40px] items-center gap-[11px] rounded-btn border border-line px-[13px] py-[7px] no-underline transition-colors hover:bg-line-soft"
                >
                  <Icon size={18} className="flex-none text-ink-body" aria-hidden />
                  <span className="flex-1 text-[13px] font-semibold text-ink-body">{label}</span>
                  <span className="text-[13px] text-ink-faint">›</span>
                </Link>
              ))}
              <OnboardingPreviewButton />
            </div>
          </Card>
        </div>

        {/* ── Kept from the old page: everything the design has no row
               for and RULES.md §2 forbids dropping. ─────────────────── */}
        <BillingHealthCard billing={stats?.billing} loading={loading} />

        <div className="flex flex-none flex-col gap-4 lg:flex-row">
          <ChartCard
            title="Nieuwe gebruikers"
            subtitle="Aanmeldingen per dag (laatste 30 dagen)"
            chart={signupChart}
            loading={loading}
          />
          <ChartCard
            title="Leessessies"
            subtitle="Activiteit per dag (laatste 30 dagen)"
            chart={activityChart}
            loading={loading}
          />
        </div>

        <PlatformsCard platforms={stats?.platforms} totalUsers={stats?.users.total} loading={loading} />

        <div className="flex flex-none flex-col gap-4 lg:flex-row">
          <Card className="min-w-0 flex-1 p-4 sm:p-[17px]">
            <h2 className="text-[14.5px] font-bold text-ink">Content &amp; engagement</h2>
            <p className="mt-1 text-[12.5px] text-ink-muted">Door gebruikers gegenereerde data</p>
            <div className="mt-3 grid grid-cols-2 gap-[13px] md:grid-cols-4">
              <MiniStat label="Notities" value={formatNumber(stats?.content.notes)} delta={stats ? `+${stats.content.notesLast7d}` : ""} loading={loading} />
              <MiniStat label="Leessessies" value={formatNumber(stats?.content.readingSessions)} delta={stats ? `+${stats.content.sessionsLast7d}` : ""} loading={loading} />
              <MiniStat label="Studiegroepen" value={formatNumber(stats?.content.groups)} loading={loading} />
              <MiniStat label="Leesplannen" value={formatNumber(stats?.content.plans)} loading={loading} />
            </div>
          </Card>

          <Card className="w-full flex-none p-4 sm:p-[17px] lg:w-[340px]">
            <h2 className="text-[14.5px] font-bold text-ink">Vandaag</h2>
            <dl className="mt-2">
              <FunnelRow label="Nieuwe aanmeldingen" value={stats?.users.newLast24h} loading={loading} />
              <FunnelRow label="Nieuw in 7 dagen" value={stats?.users.newLast7d} loading={loading} />
              <FunnelRow label="Nieuw in 30 dagen" value={stats?.users.newLast30d} loading={loading} />
              <FunnelRow label="Notities deze week" value={stats?.content.notesLast7d} loading={loading} />
              <FunnelRow label="Sessies deze week" value={stats?.content.sessionsLast7d} loading={loading} last />
            </dl>
          </Card>
        </div>
      </div>
    </AppShell>
  )
}

/* ── Sub components ───────────────────────────────────────────── */

/** The rows on screen, as a CSV written in the browser. No endpoint is called. */
function exportUsers(rows: RecentUser[]) {
  const head = "naam;e-mail;abonnement;lid sinds;reeks;aangemaakt op"
  const body = rows
    .map(u =>
      [
        (u.name || "").replace(/;/g, ","),
        u.email,
        (u.isPro ?? (u.subscribed || u.isAdmin)) ? "Pro" : "Gratis",
        new Date(u.createdAt).toLocaleDateString("nl-NL"),
        String(u.streak ?? 0),
        u.signupPlatform && u.signupPlatform !== "unknown" ? u.signupPlatform : "onbekend",
      ].join(";"),
    )
    .join("\n")
  const blob = new Blob([`${head}\n${body}`], { type: "text/csv;charset=utf-8" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = "bijbelstudie-gebruikers.csv"
  link.click()
  URL.revokeObjectURL(url)
}

function ChartCard({
  title, subtitle, chart, loading,
}: {
  title: string
  subtitle: string
  chart: { data: { date: string; count: number }[]; max: number }
  loading: boolean
}) {
  const total = chart.data.reduce((s, d) => s + d.count, 0)
  return (
    <Card className="min-w-0 flex-1 p-4 sm:p-[17px]">
      <div className="flex items-baseline gap-3">
        <h2 className="text-[14.5px] font-bold text-ink">{title}</h2>
        <div className="flex-1" />
        {!loading && (
          <p className="text-[12px] text-ink-faint">
            Totaal: <span className="font-semibold text-ink tabular-nums">{total.toLocaleString("nl-NL")}</span>
          </p>
        )}
      </div>
      <p className="mt-1 text-[12.5px] text-ink-muted">{subtitle}</p>
      {loading ? (
        <Skeleton className="mt-4 h-32 w-full" />
      ) : (
        <div className="mt-4">
          <div className="flex h-32 items-end gap-[3px]">
            {chart.data.map((d) => {
              const pct = (d.count / chart.max) * 100
              return (
                <div key={d.date} className="relative flex h-full flex-1 flex-col justify-end">
                  <div
                    className="w-full rounded-t-sm"
                    style={{
                      height: d.count === 0 ? "4px" : `${Math.max(pct, 4)}%`,
                      backgroundColor: d.count === 0 ? "var(--line)" : "var(--teal)",
                    }}
                    title={`${formatDate(d.date)}: ${d.count}`}
                  />
                </div>
              )
            })}
          </div>
          <div className="mt-2 flex justify-between text-[10.5px] text-ink-faint tabular-nums">
            <span>{chart.data.length > 0 && formatDate(chart.data[0].date)}</span>
            <span>{chart.data.length > 0 && formatDate(chart.data[chart.data.length - 1].date)}</span>
          </div>
        </div>
      )}
    </Card>
  )
}

/**
 * A money tile that can say where its number came from.
 *
 * The headline adds Stripe and the app stores together, which makes it the one
 * figure on this page that hides something: two channels, priced differently,
 * with two separate sources of truth (lib/pricing models Stripe from the
 * database; RevenueCat reports the apps). Hovering or tapping opens the split,
 * rather than sending an admin to two dashboards to reconcile it.
 *
 * Hover alone would make this desktop-only and /beheer gets opened on a phone,
 * so the panel is also toggled by click and the tile is a real button. With no
 * app channel configured there is nothing to split, so it falls back to a plain
 * tile: no button, no panel, no affordance promising detail that is not there.
 */
function RevenueCard({
  label,
  total,
  stripe,
  store,
  multiplier,
  periodLabel,
}: {
  label: string
  total: number | null
  stripe: number | null
  store: Stats["revenue"]["store"] | null
  multiplier: number
  periodLabel: string
}) {
  const [open, setOpen] = useState(false)

  const value =
    total != null ? (
      <span className="text-success dark:text-emerald-400">{formatEuro(total)}</span>
    ) : (
      "-"
    )

  if (!store?.configured) {
    return <StatCard className="col-span-2 min-w-0 sm:col-span-1" label={label} value={value} />
  }

  // Both channels are stored as monthly amounts, so the yearly tile scales each
  // line by twelve. Rounded to whole cents per line, the same way the API
  // rounds the headline, so the two lines still add up to it on screen.
  const scale = (amount: number | null | undefined) =>
    amount == null ? null : Math.round(amount * multiplier * 100) / 100

  const unknownStore = (store.unknownPlatform ?? 0) > 0

  return (
    <div className="group relative col-span-2 min-w-0 sm:col-span-1">
      <button
        type="button"
        onClick={() => setOpen((wasOpen) => !wasOpen)}
        aria-expanded={open}
        className="w-full text-left"
      >
        <StatCard className="min-w-0" label={label} value={value} />
      </button>

      <div
        className={`absolute left-0 top-full z-20 mt-1 w-full min-w-[232px] rounded-card border border-line bg-surface p-[14px] shadow-lg sm:w-[262px] ${
          open ? "block" : "hidden group-hover:block"
        }`}
      >
        <p className="text-[10.5px] font-semibold uppercase tracking-wide text-ink-faint">
          Herkomst {periodLabel}
        </p>
        <dl className="mt-[6px]">
          <FunnelRow label="Stripe (web)" display={formatEuro(scale(stripe))} loading={false} />
          <FunnelRow
            label="Apps (iOS + Android)"
            display={formatEuro(scale(store.mrrEur))}
            loading={false}
            last
          />
        </dl>

        <p className="mt-[12px] border-t border-line pt-[10px] text-[10.5px] font-semibold uppercase tracking-wide text-ink-faint">
          App-abonnees per store
        </p>
        <dl className="mt-[6px]">
          <FunnelRow label="iPhone (App Store)" value={store.subscribersApple} loading={false} />
          <FunnelRow
            label="Android (Play Store)"
            value={store.subscribersGoogle}
            loading={false}
            last={!unknownStore}
          />
          {/* Only when it happens: a purchase recorded before the platform was
              stored, or a webhook that set storePremium without one. */}
          {unknownStore && (
            <FunnelRow label="Store onbekend" value={store.unknownPlatform} loading={false} last />
          )}
        </dl>

        <p className="mt-[10px] text-[11px] leading-relaxed text-ink-faint">
          RevenueCat rapporteert één bedrag voor beide stores, dus het geld is niet per store te
          splitsen - de aantallen hierboven wel. Bruto, vóór de commissie van Apple en Google.
        </p>
      </div>
    </div>
  )
}

function MiniStat({ label, value, delta, loading }: { label: string; value: string; delta?: string; loading: boolean }) {
  return (
    <div className="rounded-[10px] border border-line bg-sunken p-3">
      <dt className="mb-1 text-[10.5px] font-semibold uppercase tracking-[0.8px] text-ink-faint">{label}</dt>
      {loading ? (
        <dd><Skeleton className="h-5 w-2/3" /></dd>
      ) : (
        <dd className="content-in flex items-baseline gap-1.5">
          <span className="text-[18px] font-bold text-ink tabular-nums">{value}</span>
          {delta && <span className="text-[11px] font-semibold text-success tabular-nums dark:text-emerald-400">{delta}</span>}
        </dd>
      )}
    </div>
  )
}

/**
 * Where accounts come from and which clients they use. Two questions, kept
 * apart: "made on" is one platform per account and adds up to the total;
 * "active on" counts an account on every client it used in 30 days, so it
 * does not - the overlap row says by how much.
 */
function PlatformsCard({
  platforms,
  totalUsers,
  loading,
}: {
  platforms: Stats["platforms"]
  totalUsers: number | null | undefined
  loading: boolean
}) {
  const signups = platforms?.signups ?? null
  const recent = platforms?.signupsLast30d ?? null
  const active = platforms?.active30d ?? null
  const share = (n: number | undefined) =>
    n == null || !totalUsers ? "" : `${Math.round((n / totalUsers) * 100)} %`
  const rows: { key: keyof PlatformCounts; label: string }[] = [
    { key: "ios", label: "iOS-app" },
    { key: "android", label: "Android-app" },
    { key: "web", label: "Website" },
    { key: "unknown", label: "Onbekend" },
  ]
  return (
    <div className="flex flex-none flex-col gap-4 lg:flex-row">
      <Card className="min-w-0 flex-1 p-4 sm:p-[17px]">
        <h2 className="text-[14.5px] font-bold text-ink">Aangemaakt op</h2>
        <p className="mt-1 text-[12.5px] text-ink-muted">Waar accounts zijn aangemaakt, met de groei van de laatste 30 dagen</p>
        <div className="mt-3 grid grid-cols-2 gap-[13px] md:grid-cols-4">
          {rows.map(r => (
            <MiniStat
              key={r.key}
              label={r.label}
              value={signups ? formatNumber(signups[r.key]) : "-"}
              delta={recent && recent[r.key] > 0 ? `+${formatNumber(recent[r.key])}` : ""}
              loading={loading}
            />
          ))}
        </div>
        {!loading && signups && (
          <p className="mt-2 text-[11.5px] leading-relaxed text-ink-faint">
            {`iOS ${share(signups.ios)} · Android ${share(signups.android)} · website ${share(signups.web)}. `}
            Onbekend zijn accounts van vóór deze meting.
          </p>
        )}
      </Card>

      <Card className="w-full flex-none p-4 sm:p-[17px] lg:w-[340px]">
        <h2 className="text-[14.5px] font-bold text-ink">Actief in 30 dagen</h2>
        <dl className="mt-2">
          <FunnelRow label="iOS-app" value={active?.ios} loading={loading} />
          <FunnelRow label="Android-app" value={active?.android} loading={loading} />
          <FunnelRow label="Website" value={active?.web} loading={loading} />
          <FunnelRow label="Op meerdere platforms" value={active?.multi} loading={loading} />
          <FunnelRow label="Actieve accounts" value={active?.any} loading={loading} last />
        </dl>
      </Card>
    </div>
  )
}

/** `display` replaces the formatted count, for rows that hold an amount. */
function FunnelRow({ label, value, display, loading, last }: { label: string; value?: number | null; display?: string; loading: boolean; last?: boolean }) {
  return (
    <div className={`flex items-center justify-between gap-3 py-2 ${last ? "" : "border-b border-line-soft"}`}>
      <dt className="text-[12.5px] text-ink-muted">{label}</dt>
      {loading ? (
        <dd><Skeleton className="h-3 w-8" /></dd>
      ) : (
        <dd className="text-[13px] font-bold text-ink tabular-nums">{display ?? formatNumber(value)}</dd>
      )}
    </div>
  )
}


function formatPercent(value: number | null | undefined): string {
  return value == null ? "-" : `${value.toLocaleString("nl-NL", { maximumFractionDigits: 1 })} %`
}

/**
 * Signup-week cohorts: of the accounts made in a week, how many started a trial
 * and paid within 7 and 35 days, and the estimated first-payment revenue per
 * signup. Grey figures belong to weeks that are still too young to be final.
 */
function CohortCard({ cohorts, loading }: { cohorts: Stats["cohorts"]; loading: boolean }) {
  const weeks = (cohorts?.weeks ?? []).slice(-10).reverse()
  const pct = (n: number, d: number) => (d > 0 ? formatPercent(Math.round((n / d) * 1000) / 10) : "-")
  return (
    <Card className="flex-none p-4 sm:p-[17px]">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 className="flex-1 text-[14.5px] font-bold text-ink">Conversie per aanmeldweek</h2>
        {cohorts?.recentRevenuePerSignupD60Eur != null && (
          <span className="text-[12px] text-ink-faint tabular-nums">
            ≈ €{cohorts.recentRevenuePerSignupD60Eur.toLocaleString("nl-NL", { minimumFractionDigits: 2 })} per aanmelding (60 d)
          </span>
        )}
      </div>
      <p className="mt-1 text-[12.5px] text-ink-muted">
        Doel: 7 % betaalt binnen 35 dagen. Grijze cijfers lopen nog op.
      </p>
      {loading ? (
        <p className="mt-3 text-[12.5px] text-ink-faint">Laden…</p>
      ) : weeks.length === 0 ? (
        <p className="mt-3 text-[12.5px] text-ink-faint">Nog geen cohortgegevens.</p>
      ) : (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-[12.5px] tabular-nums">
            <thead className="text-left text-ink-faint">
              <tr>
                <th className="py-1 pr-3 font-medium">Week van</th>
                <th className="py-1 pr-3 font-medium">Aanmeldingen</th>
                <th className="py-1 pr-3 font-medium">Proef (7 d)</th>
                <th className="py-1 pr-3 font-medium">Betaald (7 d)</th>
                <th className="py-1 pr-3 font-medium">Betaald (35 d)</th>
                <th className="py-1 font-medium">€ / aanmelding (60 d)</th>
              </tr>
            </thead>
            <tbody className="text-ink">
              {weeks.map((w) => (
                <tr key={w.weekStart} className="border-t border-line-soft">
                  <td className="py-1 pr-3">{new Date(w.weekStart).toLocaleDateString("nl-NL", { day: "numeric", month: "short" })}</td>
                  <td className="py-1 pr-3">{w.signups}</td>
                  <td className="py-1 pr-3">{pct(w.trialsD7, w.signups)}</td>
                  <td className="py-1 pr-3">{pct(w.paidD7, w.signups)}</td>
                  <td className={`py-1 pr-3 ${w.matureD35 ? "" : "text-ink-faint"}`}>{pct(w.paidD35, w.signups)}</td>
                  <td className={`py-1 ${w.matureD60 ? "" : "text-ink-faint"}`}>
                    €{w.revenuePerSignupD60Eur.toLocaleString("nl-NL", { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  )
}

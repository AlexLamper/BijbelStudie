"use client"

import { tr } from "../../lib/i18n";
import { useState, useEffect, useCallback } from "react"
import { GROEPEN_ACTIES, INTENT_EVENT, consumeIntent, readIntent } from "../../lib/commands/deepLink"
import Link from "next/link"
import { Plus, Search, Lock, Globe, RefreshCw, ChevronRight, UserPlus } from "lucide-react"
import { GroupDialog } from "./_GroupDialog"
import AppShell from "../../components/shell/AppShell"
import { Card, SectionHeading, Skeleton } from "../../components/kit/primitives"
import { openProOffer } from "../../lib/proOffer"
import { GROUP_LIMIT_MESSAGE } from "../../lib/entitlements"

interface Member { _id: string; name: string; image?: string }
interface Group {
  _id: string
  name: string
  description: string
  isPublic: boolean
  createdBy: Member
  members: { userId: Member; role: string }[]
  createdAt: string
}

/**
 * #0D9488 is 3.7:1 on white - fine as a fill or a border, short of AA as small
 * type and as a ground for white type. Type in the brand colour is teal-dark
 * (#0F766E) on the light surface and teal-400 on the dark one; a filled button
 * that carries white type is teal-dark as well (5.5:1).
 */
const TEAL_TEXT = "text-[var(--accent-ink)]"

/** The one filled button shape on this page. */
const BTN_PRIMARY = "bs-btn bs-btn-p"

/** The quiet button next to it: a hairline, no fill. */
const BTN_SECONDARY = "bs-btn bs-btn-s"

/** A text field on the page (not inside the dialog). */
const FIELD = "bs-field text-[14.5px] text-ink outline-none max-md:!text-[16px]"

/** A text field inside the dialogs. */
const DIALOG_FIELD = "bs-field text-[14.5px] text-ink outline-none max-md:!text-[16px]"

/** The small uppercase label the rail cards on /notities use. */
const EYEBROW = "bs-eyebrow"

/* ── One group, as a row in the list ────────────────────────────── */
/**
 * The group is a record, so it is set as one: the name and what it is on the
 * left, who is in it and the one action on the right, a hairline between rows -
 * the same row shape as ListRow in components/kit/primitives.tsx.
 */
function GroupRow({ group, isMember, onJoin, first }: {
  group: Group
  isMember: boolean
  onJoin: (group: Group) => void
  first: boolean
}) {
  return (
    <li className={`px-[18px] py-4 max-md:px-4 sm:grid sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-6 ${
      first ? "" : "border-t border-line-soft"
    }`}>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          {/* Identifies who can see the group - a data type, not decoration. */}
          {group.isPublic
            ? <Globe size={12} className="shrink-0 text-ink-faint" aria-hidden />
            : <Lock size={12} className="shrink-0 text-ink-faint" aria-hidden />}
          <span className="bs-tag">
            {group.isPublic ? tr("app.groepen.page.openbaar") : tr("app.groepen.page.prive")}
          </span>
          {isMember && (
            <span className="bs-tag bs-teal">{tr("app.groepen.page.lid")}</span>
          )}
        </div>

        <h3 className="bs-h3 mt-1.5 truncate text-ink">{group.name}</h3>
        {group.description && (
          <p className="bs-meta mt-0.5 line-clamp-2 break-words">{group.description}</p>
        )}

        <div className="mt-2 flex items-center gap-2">
          <div className="flex -space-x-1.5" aria-hidden>
            {group.members.slice(0, 4).map((m, i) => (
              <span key={i}
                className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border-2 border-surface bg-teal-dark text-[10px] font-bold text-white"
                style={{ zIndex: 4 - i }}>
                {m.userId?.name?.[0]?.toUpperCase() ?? "?"}
              </span>
            ))}
          </div>
          <span className="text-[12px] text-ink-faint">
            {group.members.length} {group.members.length === 1 ? tr("app.groepen.page.lid-2") : tr("app.groepen.page.leden")}
          </span>
        </div>
      </div>

      <div className="mt-3 flex-shrink-0 sm:mt-0">
        {isMember ? (
          <Link href={`/groepen/${group._id}`} className={`${BTN_SECONDARY} bs-btn-sm`}>{tr("app.groepen.page.bekijken")}<ChevronRight size={14} aria-hidden />
          </Link>
        ) : (
          <button onClick={() => onJoin(group)} className={`${BTN_PRIMARY} bs-btn-sm`}>
            <UserPlus size={14} aria-hidden />{tr("app.groepen.page.deelnemen")}</button>
        )}
      </div>
    </li>
  )
}

/* ── Join modal ─────────────────────────────────────────────── */
function JoinModal({ group, onClose, onJoined }: {
  group: Group
  onClose: () => void
  onJoined: () => void
}) {
  const [code, setCode] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleJoin = async () => {
    setError(""); setLoading(true)
    const body = group.isPublic ? {} : { inviteCode: code.trim().toUpperCase() }
    try {
      const res = await fetch(`/api/groepen/${group._id}/join`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error || tr("app.groepen.page.deelnemen-mislukt")); return }
      onJoined()
    } finally { setLoading(false) }
  }

  return (
    <GroupDialog
      open
      onOpenChange={o => { if (!o) onClose() }}
      title={tr("app.groepen.page.deelnemen-aan-groep")}
      description={group.isPublic
        ? tr("app.groepen.page.wilt-u-deelnemen-aan-u-kunt", { name: group.name })
        : tr("app.groepen.page.voer-de-uitnodigingscode-in-voor", { name: group.name })}
      className="max-w-sm"
    >
      <div>
        {!group.isPublic && (
          <input
            value={code} onChange={e => setCode(e.target.value.toUpperCase())}
            aria-label={tr("app.groepen.page.uitnodigingscode")}
            placeholder={tr("app.groepen.page.bijv-abc123")}
            maxLength={6}
            className={`${DIALOG_FIELD} mb-3 text-center font-mono tracking-widest`}
          />
        )}
        {error && <p className="mb-3 text-sm text-danger">{error}</p>}
        <button onClick={handleJoin} disabled={loading || (!group.isPublic && code.length < 6)}
          className={`${BTN_PRIMARY} bs-btn-full`}>
          {loading ? tr("app.groepen.page.bezig") : tr("app.groepen.page.deelnemen-2")}
        </button>
      </div>
    </GroupDialog>
  )
}

/* ── Create group modal ─────────────────────────────────────── */
function CreateModal({ onClose, onCreated }: { onClose: () => void; onCreated: () => void }) {
  const [form, setForm]     = useState({ name: "", description: "", isPublic: true })
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState("")
  // Creating a group is a Pro feature. Surfaced as an upgrade path rather than a
  // bare error, since "Aanmaken mislukt" tells the user nothing they can act on.
  const [needsPro, setNeedsPro] = useState(false)

  const handleCreate = async () => {
    if (!form.name.trim()) { setError(tr("app.groepen.page.naam-is-verplicht")); return }
    setError(""); setNeedsPro(false); setLoading(true)
    try {
      const res = await fetch("/api/groepen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) {
        // GROUP_LIMIT_REACHED: a free account already leads a group
        // (lib/entitlements.ts). SUBSCRIPTION_REQUIRED is the code the route
        // answered before the free group existed; kept for a cached page.
        if (data.code === "GROUP_LIMIT_REACHED" || data.code === "SUBSCRIPTION_REQUIRED") {
          setNeedsPro(true)
          openProOffer({ surface: "group_limit", reason: GROUP_LIMIT_MESSAGE })
        }
        else setError(data.error || tr("app.groepen.page.aanmaken-mislukt"))
        return
      }
      onCreated()
    } finally { setLoading(false) }
  }

  const visibilityOption = (active: boolean) =>
    `press flex flex-col gap-1 rounded-btn p-3 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#0D9488] ${
      active ? "border-2 border-teal bg-teal-faint" : "border border-line bg-surface hover:border-line-strong"
    }`

  return (
    <GroupDialog
      open
      onOpenChange={o => { if (!o) onClose() }}
      title={tr("app.groepen.page.nieuwe-groep-aanmaken")}
      description={tr("app.groepen.page.een-studiegroep-leest-samen-hetzelfde-gedeelte")}
    >
      <div>
        <div className="space-y-4">
          <div>
            <label htmlFor="groep-naam" className={`mb-1.5 block ${EYEBROW}`}>{tr("app.groepen.page.naam")}</label>
            <input id="groep-naam" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
              placeholder={tr("app.groepen.page.bijv-zondagsgroep-amsterdam")}
              className={DIALOG_FIELD}
            />
          </div>
          <div>
            <label htmlFor="groep-beschrijving" className={`mb-1.5 block ${EYEBROW}`}>{tr("app.groepen.page.beschrijving")}</label>
            <textarea id="groep-beschrijving" value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
              placeholder={tr("app.groepen.page.vertel-iets-over-de-groep")}
              rows={3}
              className={`${DIALOG_FIELD} !h-auto resize-none py-3`}
            />
          </div>
          <div className="grid grid-cols-2 gap-3 max-[380px]:grid-cols-1">
            <button
              type="button"
              aria-pressed={form.isPublic}
              onClick={() => setForm(p => ({ ...p, isPublic: true }))}
              className={visibilityOption(form.isPublic)}>
              {/* Identifies the visibility - a data type, not decoration. */}
              <span className={`flex items-center gap-2 whitespace-nowrap text-sm font-semibold ${form.isPublic ? TEAL_TEXT : "text-ink"}`}>
                <Globe size={14} className="shrink-0" aria-hidden />{tr("app.groepen.page.openbaar-2")}</span>
              <span className="text-xs leading-snug text-ink-muted">{tr("app.groepen.page.iedereen-kan-de-groep-vinden-en")}</span>
            </button>
            <button
              type="button"
              aria-pressed={!form.isPublic}
              onClick={() => setForm(p => ({ ...p, isPublic: false }))}
              className={visibilityOption(!form.isPublic)}>
              <span className={`flex items-center gap-2 whitespace-nowrap text-sm font-semibold ${!form.isPublic ? TEAL_TEXT : "text-ink"}`}>
                <Lock size={14} className="shrink-0" aria-hidden />{tr("app.groepen.page.prive-2")}</span>
              <span className="text-xs leading-snug text-ink-muted">{tr("app.groepen.page.alleen-met-uitnodigingscode")}</span>
            </button>
          </div>
        </div>

        {error && <p className="mt-3 text-sm text-danger">{error}</p>}
        {needsPro && (
          <div className="mt-3 rounded-btn border border-line bg-teal-faint p-3">
            <p className="text-sm text-ink">
              {GROUP_LIMIT_MESSAGE}
            </p>
            <Link href="/abonnement"
              className={`mt-2 inline-block text-sm font-semibold underline underline-offset-2 ${TEAL_TEXT}`}>{tr("app.groepen.page.bekijk-pro")}</Link>
          </div>
        )}

        <div className="mt-5 flex gap-3">
          <button onClick={onClose} className={`${BTN_SECONDARY} flex-1`}>{tr("app.groepen.page.annuleren")}</button>
          <button onClick={handleCreate} disabled={loading} className={`${BTN_PRIMARY} flex-1`}>
            {loading ? tr("app.groepen.page.aanmaken") : tr("app.groepen.page.aanmaken-2")}
          </button>
        </div>
      </div>
    </GroupDialog>
  )
}

/* ── Invite code join ─────────────────────────────────────────── */
function InviteJoinBar({ onJoined }: { onJoined: () => void }) {
  const [code, setCode]     = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState("")
  const [success, setSuccess] = useState(false)

  const handleJoin = async () => {
    if (code.trim().length < 6) return
    setError(""); setLoading(true)
    try {
      // The server resolves the code. Matching it client-side against the public
      // list could never find a private group - the only kind that needs a code.
      const res = await fetch("/api/groepen/join-by-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inviteCode: code.trim().toUpperCase() }),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error || tr("app.groepen.page.deelnemen-mislukt")); return }
      setSuccess(true)
      onJoined()
    } finally { setLoading(false) }
  }

  return (
    <div className="min-w-0">
      <label htmlFor="groepen-code" className={EYEBROW}>{tr("app.groepen.page.uitnodigingscode")}</label>
      <div className="mt-2 flex gap-2">
        <input id="groepen-code" value={code} onChange={e => setCode(e.target.value.toUpperCase())}
          placeholder="ABC123" maxLength={6}
          className={`${FIELD} font-mono tracking-widest`}
          onKeyDown={e => e.key === "Enter" && handleJoin()}
        />
        <button onClick={handleJoin} disabled={loading || code.length < 6}
          className={`${BTN_PRIMARY} flex-shrink-0 px-4`}>
          {loading ? "..." : tr("app.groepen.page.deelnemen-2")}
        </button>
      </div>
      {error && <p className="mt-2 text-[12px] text-danger">{error}</p>}
      {success && <p className={`mt-2 text-[12px] font-medium ${TEAL_TEXT}`}>{tr("app.groepen.page.succesvol-lid-geworden")}</p>}
    </div>
  )
}

/* ── Page ─────────────────────────────────────────────────────── */
/**
 * Groepen, in the shared app shell (components/shell/AppShell.tsx) - the same
 * sidebar-and-top-bar frame as /dashboard, /notities and /abonnement, rather
 * than the immersive landscape this page used to draw.
 *
 * Three blocks, top to bottom:
 *   1. the intro   - what a group is, and the one Pro action (aanmaken).
 *   2. the toolbar - the two ways in: an uitnodigingscode and the search box
 *                    with the twee tabbladen. That is what a reader reaches for
 *                    first.
 *   3. the list    - the groups, as rows in one card.
 *
 * A signed-out visitor never reaches this component: app/groepen/layout.tsx
 * answers them with the GuestGate in the same shell.
 *
 * Nothing about the data changed: the same GET /api/groepen, the same
 * join / join-by-code / create endpoints with the same bodies, the same
 * client-side filter, the same three empty states and the same Pro path on
 * SUBSCRIPTION_REQUIRED.
 */
export default function GroepenPage() {
  const [publicGroups, setPublicGroups] = useState<Group[]>([])
  const [myGroups, setMyGroups]         = useState<Group[]>([])
  const [loading, setLoading]           = useState(true)
  const [search, setSearch]             = useState("")
  const [tab, setTab]                   = useState<"discover"|"mine">("discover")
  const [joinTarget, setJoinTarget]     = useState<Group | null>(null)
  const [showCreate, setShowCreate]     = useState(false)
  const [loadFailed, setLoadFailed]     = useState(false)

  const myGroupIds = new Set(myGroups.map(g => g._id))

  const loadGroups = useCallback(async () => {
    setLoading(true)
    try {
      const res  = await fetch("/api/groepen")
      // A failed request used to fall through to `data.publicGroups || []`, so a
      // 401, a 404 ("Gebruiker niet gevonden") or a 500 rendered as the ordinary
      // "geen groepen gevonden" empty state. Those are different claims - "there
      // are none" versus "we could not look" - and the second one is the more
      // likely explanation for a discover list that is empty on a live site.
      if (!res.ok) throw new Error(`GET /api/groepen ${res.status}`)
      const data = await res.json()
      setPublicGroups(data.publicGroups || [])
      setMyGroups(data.myGroups || [])
      setLoadFailed(false)
    } catch {
      setLoadFailed(true)
      setPublicGroups([])
      setMyGroups([])
    } finally { setLoading(false) }
  }, [])

  useEffect(() => { loadGroups() }, [loadGroups])

  // Deep links from the command palette: ?actie=aanmaken opens the create
  // dialog, ?actie=code puts the cursor in the invite-code field. Consumed
  // after use so a reload does not reopen the dialog.
  useEffect(() => {
    function applyIntent() {
      const actie = readIntent("actie", GROEPEN_ACTIES)
      if (!actie) return
      consumeIntent("actie")
      if (actie === "aanmaken") {
        setShowCreate(true)
        return
      }
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
      const tryFocus = (left: number) => {
        const input = document.getElementById("groepen-code") as HTMLInputElement | null
        if (!input) {
          if (left > 0) window.setTimeout(() => tryFocus(left - 1), 100)
          return
        }
        input.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" })
        input.focus({ preventScroll: true })
      }
      tryFocus(20)
    }
    applyIntent()
    window.addEventListener(INTENT_EVENT, applyIntent)
    return () => window.removeEventListener(INTENT_EVENT, applyIntent)
  }, [])

  const query    = search.trim()
  const filtered = (tab === "discover" ? publicGroups : myGroups).filter(g =>
    g.name.toLowerCase().includes(search.toLowerCase()) ||
    g.description?.toLowerCase().includes(search.toLowerCase())
  )

  // Three different situations shared one message before. "Probeer een andere
  // zoekterm" is meaningless while the search box is empty, and on the discover
  // tab it blamed the user's search for what is really "nobody has made a
  // public group yet" - which also hid the free way in: an invite code.
  const empty = query
    ? {
        title: tr("app.groepen.page.geen-groepen-gevonden"),
        body: tr("app.groepen.page.geen-groep-met-in-de-naam", { query: query }),
      }
    : tab === "mine"
      ? {
          title: tr("app.groepen.page.u-bent-nog-geen-lid-van"),
          body: tr("app.groepen.page.neem-deel-aan-een-openbare-groep"),
        }
      : {
          title: tr("app.groepen.page.er-zijn-nog-geen-openbare-groepen"),
          body: tr("app.groepen.page.zodra-iemand-een-openbare-groep-aanmaakt"),
        }

  return (
    <AppShell title={tr("app.groepen.page.groepen")}>
      <div className="max-w-[64rem]">
        {/* -- The intro --------------------------------------------------- */}
        {/* The top bar already carries the page's h1, so the intro starts at h2. */}
        <section aria-labelledby="groepen-titel" className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div className="min-w-0 max-w-[40rem]">
            <p className={EYEBROW}>{tr("app.groepen.page.groepen")}</p>
            <h2 id="groepen-titel" className="mt-2 bs-h1 text-ink">{tr("app.groepen.page.samen-lezen")}</h2>
            <p className="bs-body mt-2">{tr("app.groepen.page.een-kleine-groep-leest-hetzelfde-gedeelte")}</p>
          </div>
          <button onClick={() => setShowCreate(true)} className={`${BTN_PRIMARY}`}>
            <Plus size={16} aria-hidden />{tr("app.groepen.page.groep-aanmaken")}</button>
        </section>

        {/* -- The toolbar: the two ways in -------------------------------- */}
        <Card className="mt-6 grid gap-5 p-[18px] md:grid-cols-2 md:gap-6 max-md:p-4">
          <InviteJoinBar onJoined={loadGroups} />

          <div className="min-w-0">
            <label htmlFor="groepen-zoeken" className={EYEBROW}>{tr("app.groepen.page.zoeken")}</label>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <div className="bs-field min-w-0 flex-1">
                {/* Identifies the field, not decoration. */}
                <Search size={15} aria-hidden className="flex-none text-ink-muted" />
                <input id="groepen-zoeken" type="search" value={search} onChange={e => setSearch(e.target.value)}
                  placeholder={tr("app.groepen.page.zoek-groepen")}
                  className="min-w-0 flex-1 border-0 bg-transparent text-[13.5px] text-ink outline-none placeholder:text-ink-faint max-md:text-base"
                />
              </div>

              <div className="bs-seg flex-shrink-0 max-md:w-full">
                {(["discover", "mine"] as const).map(t => (
                  <button key={t} type="button" onClick={() => setTab(t)} aria-pressed={tab === t}
                    className={`outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] max-md:flex-1 ${tab === t ? "bs-on" : ""}`}>
                    {t === "discover" ? tr("app.groepen.page.ontdekken") : tr("app.groepen.page.mijn-groepen", { myGroups: myGroups.length })}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* -- The list ---------------------------------------------------- */}
        <div className="mt-8">
          <SectionHeading
            title={tab === "discover" ? tr("app.groepen.page.openbare-groepen") : tr("app.groepen.page.mijn-groepen-2")}
            meta={
              !loading && !loadFailed && filtered.length > 0 ? (
                <span className="tabular-nums">
                  {filtered.length} {filtered.length === 1 ? tr("app.groepen.page.groep") : tr("app.groepen.page.groepen-2")}
                </span>
              ) : undefined
            }
          />

          {loading ? (
            <Card className="mt-3 overflow-hidden">
              <ul role="status" aria-label={tr("app.groepen.page.groepen-laden")}>
                {Array.from({ length: 4 }).map((_, i) => (
                  <li key={i} className={`space-y-2 px-[18px] py-4 max-md:px-4 ${i === 0 ? "" : "border-t border-line-soft"}`}>
                    <Skeleton className="h-3 w-20" />
                    <Skeleton className="h-4 w-56 max-w-full" />
                    <Skeleton className="h-3 w-72 max-w-full" />
                  </li>
                ))}
              </ul>
            </Card>
          ) : loadFailed ? (
            <Card className="content-in mt-3 p-[22px] max-md:p-4">
              <div className="max-w-xl">
                <h3 className="bs-h3 text-ink">{tr("app.groepen.page.groepen-konden-niet-worden-geladen")}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink-muted">{tr("app.groepen.page.er-ging-iets-mis-bij-het")}</p>
                <button onClick={loadGroups} className={`${BTN_PRIMARY} mt-5`}>
                  <RefreshCw size={15} aria-hidden />{tr("app.groepen.page.opnieuw-proberen")}</button>
              </div>
            </Card>
          ) : filtered.length === 0 ? (
            <Card className="content-in mt-3 p-[22px] max-md:p-4">
              <div className="max-w-2xl">
                <h3 className="bs-h3 text-ink">{empty.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink-muted">{empty.body}</p>

                {/* The explainer and the aanmaak-CTA are onboarding, not search results:
                    showing them under "geen treffers voor <zoekterm>" buries the one
                    thing that helps there, namely zoeken op iets anders. */}
                {!query && (
                  <>
                    <div className="mt-6 border-t border-line pt-5">
                      <h4 className="text-[14px] font-semibold text-ink">{tr("app.groepen.page.wat-is-een-bijbelstudiegroep")}</h4>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-ink-muted">{tr("app.groepen.page.een-kleine-groep-die-hetzelfde-bijbelgedeelte")}</p>
                      <dl className="mt-4 grid gap-3 sm:grid-cols-3">
                        {[
                          { title: tr("app.groepen.page.wekelijkse-opdracht"), body: tr("app.groepen.page.een-hoofdstuk-of-gedeelte-voor-de") },
                          { title: tr("app.groepen.page.bespreking"),          body: tr("app.groepen.page.stel-vragen-en-reageer-op-elkaar") },
                          { title: tr("app.groepen.page.gedeelde-notities"),   body: tr("app.groepen.page.deel-wat-u-ontdekt-met-de") },
                        ].map(({ title, body }) => (
                          <div key={title} className="min-w-0 rounded-btn border border-line bg-sunken px-3.5 py-3">
                            <dt className="text-[13.5px] font-semibold text-ink">{title}</dt>
                            <dd className="mt-0.5 text-[12px] leading-snug text-ink-muted">{body}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                    <button onClick={() => setShowCreate(true)} className={`${BTN_PRIMARY} mt-6`}>
                      <Plus size={15} aria-hidden />{tr("app.groepen.page.groep-aanmaken")}</button>
                  </>
                )}
              </div>
            </Card>
          ) : (
            <Card className="mt-3 overflow-hidden">
              <ul className="stagger-in">
                {filtered.map((group, i) => (
                  <GroupRow key={group._id} group={group}
                    isMember={myGroupIds.has(group._id)}
                    onJoin={setJoinTarget}
                    first={i === 0}
                  />
                ))}
              </ul>
            </Card>
          )}
        </div>
      </div>

      {/* Modals */}
      {joinTarget && (
        <JoinModal group={joinTarget} onClose={() => setJoinTarget(null)}
          onJoined={() => { setJoinTarget(null); loadGroups() }} />
      )}
      {showCreate && (
        <CreateModal onClose={() => setShowCreate(false)}
          onCreated={() => { setShowCreate(false); loadGroups() }} />
      )}
    </AppShell>
  )
}

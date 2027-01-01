"use client"

import { tr, rich } from "../../lib/i18n";
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { Star, CheckCircle2, AlertCircle, Mail } from "lucide-react"
import AppShell from "../../components/shell/AppShell"
import { Switch } from "../../components/ui/switch"
import { PathArt } from "../../components/learn/art/PathArt"
import MyFeedbackList from "../../components/feedback/MyFeedbackList"
import { BRAND } from "../../lib/i18n/brand";

type Category = "bug" | "feature" | "praise" | "other"

/**
 * The four choices, in the design's row of four boxes.
 *
 * The design labels them Idee · Probleem · Vraag · Anders. The API has four
 * categories and "vraag" is not one of them, so the third box keeps the value
 * that does exist (`praise`) under its own Dutch word rather than sending two
 * different boxes to `other` - see app/api/feedback/route.ts, which the admin
 * feedback view filters on.
 */
const CATEGORIES: { value: Category; label: string }[] = [
  { value: "feature", label: tr("app.feedback.page.idee") },
  { value: "bug", label: tr("app.feedback.page.probleem") },
  { value: "praise", label: tr("app.feedback.page.compliment") },
  { value: "other", label: tr("app.feedback.page.anders") },
]

const REASONS = [
  {
    title: tr("app.feedback.page.het-wordt-echt-gelezen"),
    body: tr("app.feedback.page.elke-inzending-komt-direct-binnen-er"),
  },
  {
    title: tr("app.feedback.page.het-bepaalt-de-volgorde"),
    body: tr("app.feedback.page.de-meest-genoemde-punten-gaan-als"),
  },
  {
    title: tr("app.feedback.page.je-ziet-wat-ermee-gebeurt"),
    body: tr("app.feedback.page.je-ziet-in-mijn-feedback-wat"),
  },
]

type Status = "idle" | "sending" | "success" | "error"

/**
 * /feedback (design_handoff_web/PAGES.md §9).
 *
 * One card at full width beside a 350 px rail: the rating block, the four kinds,
 * a subject, the message, and the send row. No max-width of 700 on the form -
 * the card IS the column.
 *
 * The submission is the one this page always made: POST /api/feedback with
 * {category, rating, message, page, website}, the same honeypot, the same
 * four-second reset after a success and the same minimum of four characters.
 *
 * "Onderwerp" is its own field (`subject` on the document). The tick box
 * appends the browser's user-agent string to the message, and only when the
 * reader has ticked it. `context` carries `platform: "web"` and the path, which
 * the route folds to a route key.
 *
 * Two tabs: the form, and "Mijn feedback" (`?tab=mijn`), where a reader follows
 * what happened to what they sent and reads any answer.
 */
export default function FeedbackPage() {
  const pathname = usePathname()
  const [category, setCategory] = useState<Category>("feature")
  const [rating, setRating] = useState<number>(0)
  const [hoverRating, setHoverRating] = useState<number>(0)
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [sendDevice, setSendDevice] = useState(false)
  const [status, setStatus] = useState<Status>("idle")
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  // Honeypot. Left empty by anyone who can see the form; a bot fills
  // every input it finds. The server answers 200 and writes nothing when
  // this arrives filled - see app/api/feedback/route.ts.
  const [website, setWebsite] = useState("")
  const [tab, setTab] = useState<"nieuw" | "mijn">("nieuw")

  // `?tab=mijn` (the reply email and the dashboard card link here). Read from
  // window: useSearchParams would need a Suspense boundary around the page.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("tab") === "mijn") setTab("mijn")
  }, [])

  function switchTab(next: "nieuw" | "mijn") {
    setTab(next)
    window.history.replaceState(null, "", next === "mijn" ? "/feedback?tab=mijn" : "/feedback")
  }

  useEffect(() => {
    if (status !== "success") return
    const t = setTimeout(() => {
      setSubject("")
      setMessage("")
      setRating(0)
      setStatus("idle")
    }, 4000)
    return () => clearTimeout(t)
  }, [status])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (status === "sending") return
    if (message.trim().length < 4) {
      setErrorMsg(tr("app.feedback.page.vertel-ons-iets-meer-minimaal-4"))
      setStatus("error")
      return
    }
    setStatus("sending")
    setErrorMsg(null)

    const body = [
      message.trim(),
      sendDevice && typeof navigator !== "undefined" ? `- ${navigator.userAgent}` : "",
    ]
      .filter(Boolean)
      .join("\n\n")

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          rating: rating || undefined,
          subject: subject.trim(),
          message: body,
          page: pathname || "",
          context: { platform: "web", path: pathname || "/feedback" },
          website,
        }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setErrorMsg(data?.error || tr("app.feedback.page.versturen-mislukt"))
        setStatus("error")
        return
      }
      setStatus("success")
    } catch {
      setErrorMsg(tr("app.feedback.page.netwerkfout"))
      setStatus("error")
    }
  }

  const canSend = message.trim().length >= 4 && status !== "sending"

  return (
    <AppShell title={tr("app.feedback.page.feedback")}>
      {/* Tabs: the form, and what became of earlier feedback. */}
      <div role="tablist" aria-label={tr("app.feedback.page.feedback")} className="bs-tabs -mt-[26px] mb-[18px] max-md:-mt-5">
        {([
          { id: "nieuw", label: tr("app.feedback.page.nieuw-bericht") },
          { id: "mijn", label: tr("app.feedback.page.mijn-feedback") },
        ] as const).map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => switchTab(t.id)}
            className={tab === t.id ? "bs-on" : ""}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Below lg the rail stacks under the form instead of squeezing it. */}
      <div className="grid items-start gap-[22px] [grid-template-columns:minmax(0,1fr)] lg:[grid-template-columns:minmax(0,1fr)_320px]">
        {tab === "mijn" ? (
          <div className="min-w-0">
            <MyFeedbackList />
          </div>
        ) : (
        /* ── The form ─────────────────────────────────────────────── */
        <form onSubmit={handleSubmit} className="bs-card bs-a-rise flex min-w-0 flex-col gap-[18px] !p-[22px]">
          {/* Honeypot: off-screen rather than display:none, which some bots
              skip, and aria-hidden + tabIndex so it is invisible to assistive
              technology and to the keyboard. */}
          <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
          />

          <div className="bs-row">
            <div className="flex-1">
              <h2 className="bs-h2 text-ink">{tr("app.feedback.page.wat-kan-er-beter")}</h2>
              <p className="bs-meta mt-1 max-w-[520px]">{tr("app.feedback.page.alles-wordt-gelezen-vertel-gerust-wat")}</p>
            </div>
            <PathArt name="letter" size={76} />
          </div>

          <div className="bs-row flex-wrap border-y border-line py-[14px]">
            <div className="min-w-0 flex-1">
              <h3 className="text-[14.5px] font-bold text-ink">{tr("app.feedback.page.hoe-beoordeel-je-bijbelstudie")}</h3>
              <p className="bs-small">{tr("app.feedback.page.optioneel-een-tik")}</p>
            </div>
            <div className="flex gap-[5px]">
              {[1, 2, 3, 4, 5].map((n) => {
                const filled = (hoverRating || rating) >= n
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setRating(n === rating ? 0 : n)}
                    onMouseEnter={() => setHoverRating(n)}
                    onMouseLeave={() => setHoverRating(0)}
                    className={`rounded-[6px] transition-[color,transform] duration-150 motion-reduce:transition-none ${filled ? "scale-[1.06]" : ""}`}
                    style={{ color: filled ? "var(--straw)" : "var(--line)" }}
                    aria-label={tr("app.feedback.page.sterren", { n: n })}
                    aria-pressed={rating >= n}
                  >
                    <Star size={30} strokeWidth={1.6} fill="currentColor" aria-hidden />
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <h3 className="bs-meta mb-2 !font-semibold">{tr("app.feedback.page.soort")}</h3>
            <div role="group" aria-label={tr("app.feedback.page.soort")} className="grid grid-cols-2 gap-[10px] sm:grid-cols-4">
              {CATEGORIES.map((c) => {
                const active = category === c.value
                return (
                  <button
                    key={c.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(c.value)}
                    className={`bs-tile text-center font-bold text-ink ${active ? "bs-on" : ""}`}
                  >
                    {c.label}
                  </button>
                )
              })}
            </div>
          </div>

          <label className="block">
            <span className="bs-meta mb-[7px] block !font-semibold">{tr("app.feedback.page.onderwerp")}</span>
            <span className="bs-field">
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                maxLength={120}
                placeholder={tr("app.feedback.page.kort-samengevat")}
                className="text-ink"
              />
            </span>
          </label>

          <label className="block">
            <span className="bs-meta mb-[7px] block !font-semibold">{tr("app.feedback.page.toelichting")}</span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              maxLength={4000}
              placeholder={tr("app.feedback.page.wat-gebeurde-er-en-wat-had")}
              className="bs-field block text-[14.5px] text-ink"
            />
            <span className="bs-small mt-1.5 block tabular-nums">{rich(tr("app.feedback.page.minimaal-4-tekens-4000"), { message: message.length })}</span>
          </label>

          <div className="bs-row">
            <Switch checked={sendDevice} onCheckedChange={setSendDevice} aria-label={tr("app.feedback.page.stuur-mijn-browser-en-apparaat-mee")} />
            <span className="font-semibold text-ink">{tr("app.feedback.page.stuur-mijn-browser-en-apparaat-mee")}</span>
          </div>

          {/* Banners */}
          {status === "error" && errorMsg && (
            <div role="alert" className="flex items-center gap-3 rounded-[14px] px-4 py-3 font-semibold text-danger" style={{ background: "var(--danger-wash)" }}>
              <AlertCircle size={22} aria-hidden className="flex-none" />
              <span>{errorMsg}</span>
            </div>
          )}
          {status === "success" && (
            <div role="status" className="bs-a-rise flex items-center gap-3 rounded-[14px] px-4 py-3 font-semibold text-success" style={{ background: "var(--success-wash)" }}>
              <CheckCircle2 size={22} aria-hidden className="flex-none" />
              <span>{rich(tr("app.feedback.page.dankjewel-je-feedback-is-verzonden-je"), { button: <button type="button" onClick={() => switchTab("mijn")} className="font-bold underline">{tr("app.feedback.page.mijn-feedback")}</button> })}</span>
            </div>
          )}

          <div className="bs-row flex-wrap">
            <button type="submit" disabled={!canSend} className={`bs-btn ${canSend ? "bs-btn-p" : "bs-btn-off"}`}>
              {status === "sending" ? tr("app.feedback.page.versturen") : tr("app.feedback.page.versturen-2")}
            </button>
            <span className="bs-small">{tr("app.feedback.page.een-antwoord-verschijnt-in-mijn-feedback")}</span>
          </div>
        </form>
        )}

        {/* ── The rail ─────────────────────────────────────────────── */}
        <aside className="flex min-w-0 flex-col gap-[14px]">
          <div className="bs-card">
            <h2 className="bs-h3 text-ink">{tr("app.feedback.page.waarom-feedback-geven")}</h2>
            <p className="bs-meta mb-1.5 mt-1">{tr("app.feedback.page.bijbelstudie-wordt-door-een-persoon-gemaakt")}</p>
            <div className="bs-rows">
              {REASONS.map((reason, i) => (
                <div key={reason.title} className="flex gap-3 py-3">
                  <span className="bs-tag bs-teal !h-[26px] w-[26px] flex-none justify-center !rounded-full tabular-nums">{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[14.5px] font-bold text-ink">{reason.title}</h3>
                    <p className="bs-meta">{reason.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bs-card">
            <h2 className="bs-h3 text-ink">{tr("app.feedback.page.liever-direct-contact")}</h2>
            <p className="bs-meta mb-3 mt-1">{tr("app.feedback.page.voor-vragen-over-je-abonnement-of")}</p>
            {/* Straight to the mail client rather than to /contact, which sits
                in the marketing chrome and only shows this same address. */}
            <a href={`mailto:${BRAND.email}`} className="bs-btn bs-btn-s bs-btn-full">
              <Mail size={17} aria-hidden />{tr("app.feedback.page.mail-het-team")}</a>
          </div>
        </aside>
      </div>
    </AppShell>
  )
}

"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Ban, ChevronLeft, ChevronRight, Copy, Ellipsis, Flag, Heart, MessageSquare } from "lucide-react"
import { friendsClient } from "../../lib/friends/client"
import { REPORT_REASONS, type FriendPost, type FriendPostComment, type ReportReason } from "../../lib/friends/types"
import { btn } from "../kit/Btn"
import { PathArt } from "../learn/art/PathArt"
import { FriendAvatar } from "./FriendAvatar"
import { FriendLink } from "./FriendLink"
import { milestoneOf, sentenceOf, studyIdOf } from "./milestone"

/**
 * The Vriendenkring feed as a calm timeline: one card, a heading per day, one
 * row per post with a line down to the next. Also on the dashboard
 * ("Bij je vrienden").
 */

const WEEKDAYS = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"]
const MONTHS = [
  "januari", "februari", "maart", "april", "mei", "juni",
  "juli", "augustus", "september", "oktober", "november", "december",
]
const STAT = "bs-stat inline-flex h-9 items-center gap-1.5 rounded-[10px] px-[9px] text-[14.5px] font-bold tabular-nums text-ink outline-none hover:bg-line-soft focus-visible:ring-2 focus-visible:ring-[#0D9488]"

const midnight = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())

function dayTitle(day: Date): string {
  const diff = Math.round((midnight(new Date()).getTime() - day.getTime()) / 86_400_000)
  if (diff === 0) return "Vandaag"
  if (diff === 1) return "Gisteren"
  const name = WEEKDAYS[day.getDay()]
  return name[0].toUpperCase() + name.slice(1)
}

const REASONS: Record<ReportReason, string> = {
  spam: "Spam of reclame",
  inappropriate: "Ongepast",
  hate: "Haatdragend",
  harassment: "Pesten of lastigvallen",
  misinformation: "Onjuiste informatie",
  other: "Iets anders",
}

/** The dots: copy the text, report the post or block its author. */
function MoreMenu({ post, onBlocked }: { post: FriendPost; onBlocked?: () => void }) {
  const [open, setOpen] = useState<null | "menu" | "report" | "block" | "done">(null)
  const box = useRef<HTMLSpanElement>(null)
  const [message, setMessage] = useState("")
  const name = post.authorName.trim() || "Deze persoon"

  useEffect(() => {
    if (!open) return
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(null)
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null)
    document.addEventListener("pointerdown", away)
    document.addEventListener("keydown", esc)
    return () => {
      document.removeEventListener("pointerdown", away)
      document.removeEventListener("keydown", esc)
    }
  }, [open])

  async function report(reason: ReportReason) {
    const result = await friendsClient.report(post.id, { reason })
    setMessage(result.ok ? "Bedankt, we kijken ernaar." : result.message)
    setOpen("done")
  }
  async function block() {
    const result = await friendsClient.block(post.authorId)
    if (result.ok) onBlocked?.()
    setMessage(result.ok ? `${name} is geblokkeerd.` : result.message)
    setOpen("done")
  }

  const row = "flex min-h-10 w-full items-center gap-3 rounded-[10px] px-3 text-left text-[14.5px] text-ink outline-none hover:bg-line-soft focus-visible:bg-line-soft"
  return (
    <span ref={box} className="relative ml-auto">
      <button
        type="button"
        aria-label="Meer"
        aria-expanded={open !== null}
        onClick={() => setOpen(open ? null : "menu")}
        className="-mr-2.5 inline-flex h-10 w-10 items-center justify-center rounded-[12px] text-ink-muted outline-none hover:bg-line-soft focus-visible:ring-2 focus-visible:ring-[#0D9488]"
      >
        <Ellipsis size={18} />
      </button>
      {open ? (
        <span className="bs-a-rise absolute right-0 top-[42px] z-20 block w-[270px] rounded-[14px] border border-line bg-surface p-1.5 shadow-[var(--pop)]">
          {open === "menu" ? (
            <>
              <button
                type="button"
                className={row}
                onClick={() => {
                  void navigator.clipboard?.writeText([post.body, post.reference].filter(Boolean).join("\n")).catch(() => {})
                  setOpen(null)
                }}
              >
                <Copy size={17} className="text-ink-muted" /> Tekst kopiëren
              </button>
              <button type="button" className={row} onClick={() => setOpen("report")}>
                <Flag size={17} className="text-ink-muted" /> Melden
              </button>
              <button type="button" className={row} onClick={() => setOpen("block")}>
                <Ban size={17} className="text-ink-muted" /> <span className="truncate">{name} blokkeren</span>
              </button>
            </>
          ) : open === "report" ? (
            <>
              <button type="button" className={`${row} font-semibold`} onClick={() => setOpen("menu")}>
                <ChevronLeft size={17} className="text-ink-muted" /> Waarom meld je dit?
              </button>
              {REPORT_REASONS.map((reason) => (
                <button key={reason} type="button" className={row} onClick={() => void report(reason)}>
                  {REASONS[reason]}
                </button>
              ))}
            </>
          ) : open === "block" ? (
            <span className="block px-2.5 pb-1.5 pt-2">
              <span className="bs-h3 block text-ink">{name} blokkeren?</span>
              <span className="bs-meta mt-1 block">
                Jullie zijn dan geen vrienden meer en zien elkaars berichten niet.
              </span>
              <span className="mt-3 flex gap-2">
                <button type="button" onClick={() => setOpen(null)} className={btn("s", "sm", false, "flex-1")}>
                  Annuleren
                </button>
                <button type="button" onClick={() => void block()} className={btn("bad", "sm", false, "flex-1")}>
                  Blokkeren
                </button>
              </span>
            </span>
          ) : (
            <span role="status" className="bs-body block px-2.5 py-2 text-ink">{message}</span>
          )}
        </span>
      ) : null}
    </span>
  )
}

function Content({ post }: { post: FriendPost }) {
  const [expanded, setExpanded] = useState(false)
  const body = post.body.trim()
  const reference = post.reference?.trim() ?? ""

  if (post.kind === "verse") {
    if (!body && !reference) return null
    return (
      <div className="mt-2 border-l-[3px] border-[#0D9488] pl-3.5">
        {body ? <p className="bs-verse line-clamp-6 max-w-[860px] text-[16px] leading-[1.6] text-ink">{`\u201C${body}\u201D`}</p> : null}
        {reference ? <p className="mt-1 text-[13px] font-bold text-[var(--accent-ink)]">{reference}</p> : null}
      </div>
    )
  }
  if (post.kind === "milestone") {
    const m = milestoneOf(post)
    const studyId = studyIdOf(post)
    const source = post.sourceId ?? ""
    const art = studyId ? "bread" : m.tone === "flame" || source.startsWith("streak:") ? "runner" : "chestOpen"
    const tile = (
      <>
        <PathArt name={art} size={52} ground={false} className="flex-none" />
        <span className="min-w-0">
          <span className="bs-h3 flex items-center gap-1 text-ink">
            <span className="line-clamp-2">{m.label}</span>
            {studyId ? <ChevronRight size={17} strokeWidth={2.4} className="flex-none text-ink-muted" /> : null}
          </span>
          {m.description ? <span className="bs-meta block truncate">{m.description}</span> : null}
        </span>
      </>
    )
    const box = "mt-1.5 flex items-center gap-3 no-underline"
    return studyId ? (
      <Link href={`/studies/${encodeURIComponent(studyId)}`} prefetch={false} className={box}>{tile}</Link>
    ) : (
      <div className={box}>{tile}</div>
    )
  }
  if (!body) return null
  return (
    <div className="mt-1">
      <p className={`bs-body max-w-[860px] whitespace-pre-line text-ink ${expanded ? "" : "line-clamp-4"}`}>{body}</p>
      {body.length > 320 ? (
        <button type="button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded} className="mt-1 text-[13.5px] font-bold text-[var(--accent-ink)]">
          {expanded ? "Minder lezen" : "Meer lezen"}
        </button>
      ) : null}
    </div>
  )
}

function Comments({ post, onSent }: { post: FriendPost; onSent: () => void }) {
  const [rows, setRows] = useState<FriendPostComment[] | null>(null)
  const [text, setText] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function load() {
    const result = await friendsClient.comments(post.id)
    setRows(result.ok ? result.data.comments : [])
    if (!result.ok) setError(result.message)
  }
  useEffect(() => {
    void load()
    // Once, when the reactions are opened.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function send() {
    const body = text.trim()
    if (!body || busy) return
    setBusy(true)
    setError(null)
    const result = await friendsClient.comment(post.id, body)
    setBusy(false)
    if (!result.ok) {
      setError(result.message)
      return
    }
    setText("")
    onSent()
    void load()
  }

  return (
    <div className="mb-3 mt-1.5 flex flex-col gap-2.5">
      {(rows ?? []).map((comment) => (
        <div key={comment.id} className="flex gap-2.5">
          <FriendAvatar name={comment.authorName} image={comment.authorImage} size={28} />
          <p className="bs-body min-w-0 flex-1 text-ink">
            <b className="block text-[13px]">{comment.authorName || "Een vriend"}</b>
            {comment.body}
          </p>
        </div>
      ))}
      <div className="flex items-start gap-2">
        <label className="bs-field min-w-0 flex-1">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && void send()}
            placeholder="Schrijf een reactie"
            aria-label="Schrijf een reactie"
            maxLength={500}
            className="text-ink placeholder:text-ink-muted max-md:!text-[16px]"
          />
        </label>
        <button type="button" onClick={() => void send()} disabled={busy || !text.trim()} className={btn(text.trim() && !busy ? "p" : "off", "md", false, "disabled:opacity-100")}>
          Plaatsen
        </button>
      </div>
      {error ? <p role="alert" className="text-[13px] text-danger">{error}</p> : null}
    </div>
  )
}

function PostRow({ post, last, onChanged }: { post: FriendPost; last: boolean; onChanged?: () => void }) {
  const [liked, setLiked] = useState(post.likedByMe)
  const [likes, setLikes] = useState(post.likeCount)
  const [comments, setComments] = useState(post.commentCount)
  const [open, setOpen] = useState(false)
  const name = post.authorName.trim() || "Een vriend"
  const author = { userId: post.authorId }
  const when = new Date(post.createdAt)
  const clock = `${String(when.getHours()).padStart(2, "0")}:${String(when.getMinutes()).padStart(2, "0")}`

  // The heart answers the click and is put back if the server refuses.
  async function toggleLike() {
    const next = !liked
    setLiked(next)
    setLikes((n) => Math.max(0, n + (next ? 1 : -1)))
    const result = await friendsClient.like(post.id, next)
    if (!result.ok) {
      setLiked(!next)
      setLikes((n) => Math.max(0, n + (next ? -1 : 1)))
    }
  }

  return (
    <article className="flex gap-3.5 px-[18px] max-sm:gap-3 max-sm:px-3.5">
      <div className="flex w-11 flex-none flex-col items-center pt-3.5">
        <FriendLink person={author} name={name} className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-teal">
          <FriendAvatar name={post.authorName} image={post.authorImage} size={44} />
        </FriendLink>
        {last ? null : <span aria-hidden="true" className="mt-2 w-0.5 flex-1 rounded-full bg-line" />}
      </div>
      <div className={`min-w-0 flex-1 pt-3.5 pb-1.5`}>
        <div className="flex items-baseline gap-3">
          <p className="min-w-0 flex-1 bs-body">
            <FriendLink person={author} className="font-bold text-ink no-underline hover:underline">{name}</FriendLink> {sentenceOf(post)}
          </p>
          <time dateTime={post.createdAt} className="bs-meta flex-none tabular-nums">{clock}</time>
        </div>
        <Content post={post} />
        <div className="-ml-[9px] mt-1 flex items-center gap-1">
          <button type="button" onClick={toggleLike} aria-pressed={liked} aria-label={liked ? "Hart weghalen" : "Hart geven"} className={STAT}>
            <Heart size={18} className={liked ? "fill-current text-danger" : ""} /> {likes}
          </button>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Reageren" className={STAT}>
            <MessageSquare size={18} /> {comments}
          </button>
          <MoreMenu post={post} onBlocked={onChanged} />
        </div>
        {open ? <Comments post={post} onSent={() => setComments((n) => n + 1)} /> : null}
      </div>
    </article>
  )
}

/** `footer`: what stands under the last day, inside the card. */
export function FeedTimeline({ posts, onChanged, footer }: { posts: FriendPost[]; onChanged?: () => void; footer?: React.ReactNode }) {
  // Posts arrive newest first; group them by local calendar day, in order.
  const days: { day: Date; posts: FriendPost[] }[] = []
  for (const post of posts) {
    const day = midnight(new Date(post.createdAt))
    const current = days[days.length - 1]
    if (current && current.day.getTime() === day.getTime()) current.posts.push(post)
    else days.push({ day, posts: [post] })
  }
  return (
    // Not clipped: the menu behind the dots may stick out.
    <div className="bs-card p-0">
      {days.map(({ day, posts: rows }, d) => (
        <section key={day.getTime()} className={d ? "border-t border-line" : ""}>
          <div className="flex items-baseline gap-3 border-b border-line px-[18px] py-3">
            <h3 className="bs-h3 flex-1 text-ink">{dayTitle(day)}</h3>
            <span className="bs-meta">{WEEKDAYS[day.getDay()]} {day.getDate()} {MONTHS[day.getMonth()]}</span>
          </div>
          {rows.map((post, i) => (
            <PostRow key={post.id} post={post} last={i === rows.length - 1} onChanged={onChanged} />
          ))}
        </section>
      ))}
      {footer}
    </div>
  )
}

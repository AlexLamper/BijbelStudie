"use client"

import { Fragment, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Ban, ChevronLeft, Copy, Ellipsis, Flag, Heart, MessageSquare } from "lucide-react"
import { friendsClient } from "../../lib/friends/client"
import { REPORT_REASONS, type FriendPost, type FriendPostComment, type ReportReason } from "../../lib/friends/types"
import { FriendAvatar } from "./FriendAvatar"
import { FriendLink } from "./FriendLink"
import { milestoneOf, sentenceOf, studyIdOf, TONE } from "./milestone"

/**
 * The Vriendenkring feed as a calm timeline: one heading per day, one card per
 * day, one row per post with a line down to the next. The app's
 * friend_feed_timeline.dart, also on the dashboard ("Bij je vrienden").
 */

const WEEKDAYS = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"]
const MONTHS = [
  "januari", "februari", "maart", "april", "mei", "juni",
  "juli", "augustus", "september", "oktober", "november", "december",
]
const ICON = "press inline-flex h-10 min-w-10 items-center justify-center gap-1.5 rounded-full px-1.5 text-[13px] font-medium tabular-nums outline-none transition-colors focus-visible:ring-2 focus-visible:ring-teal"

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

  const row = "flex w-full items-center gap-3 px-4 py-2.5 text-left text-[14px] text-ink outline-none hover:bg-line-soft focus-visible:bg-line-soft"
  return (
    <span ref={box} className="relative ml-auto">
      <button
        type="button"
        aria-label="Meer"
        aria-expanded={open !== null}
        onClick={() => setOpen(open ? null : "menu")}
        className={`${ICON} text-ink-muted hover:text-ink`}
      >
        <Ellipsis size={18} />
      </button>
      {open ? (
        <span className="absolute right-0 top-10 z-20 block w-[250px] overflow-hidden rounded-[14px] border border-line bg-surface py-1.5 shadow-[0_12px_32px_rgba(17,24,39,.16)]">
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
            <span className="block px-4 py-2">
              <span className="block text-[14px] font-semibold text-ink">{name} blokkeren?</span>
              <span className="mt-1 block text-[13px] leading-[1.45] text-ink-muted">
                Jullie zijn dan geen vrienden meer en zien elkaars berichten niet.
              </span>
              <span className="mt-3 flex gap-2">
                <button type="button" onClick={() => setOpen(null)} className="h-9 flex-1 rounded-btn border border-line text-[13.5px] font-semibold text-ink">
                  Annuleren
                </button>
                <button type="button" onClick={() => void block()} className="h-9 flex-1 rounded-btn bg-danger text-[13.5px] font-semibold text-white">
                  Blokkeren
                </button>
              </span>
            </span>
          ) : (
            <span role="status" className="block px-4 py-2 text-[14px] text-ink">{message}</span>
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
      <div className="mt-2.5 rounded-[12px] border border-teal/20 bg-teal-tint px-4 py-3.5">
        {body ? <p className="line-clamp-6 max-w-[720px] font-lora text-[16px] leading-[1.55] text-ink">{`\u201C${body}\u201D`}</p> : null}
        {reference ? <p className="mt-2 text-[13px] font-semibold text-teal-dark dark:text-teal-400">{reference}</p> : null}
      </div>
    )
  }
  if (post.kind === "milestone") {
    const m = milestoneOf(post)
    const studyId = studyIdOf(post)
    const tile = (
      <>
        <span className={`grid h-10 w-10 flex-none place-items-center rounded-full bg-surface ${TONE[m.tone]}`}>
          <m.icon size={21} aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className="line-clamp-2 text-[15px] font-semibold leading-[1.35] text-ink">{m.label}</span>
          {m.description ? <span className="block truncate text-[13px] text-ink-muted">{m.description}</span> : null}
        </span>
      </>
    )
    const box = "mt-2.5 flex items-center gap-3 rounded-[14px] bg-line-soft px-3 py-2.5 no-underline"
    return studyId ? (
      <Link href={`/studies/${encodeURIComponent(studyId)}`} prefetch={false} className={box}>{tile}</Link>
    ) : (
      <div className={box}>{tile}</div>
    )
  }
  if (!body) return null
  return (
    <div className="mt-1.5">
      <p className={`max-w-[720px] whitespace-pre-line text-[15px] leading-[1.45] text-ink ${expanded ? "" : "line-clamp-6"}`}>{body}</p>
      {body.length > 320 ? (
        <button type="button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded} className="mt-1 text-[13px] font-semibold text-teal-dark dark:text-teal-400">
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
    <div className="mb-2 mt-1 flex flex-col gap-2.5">
      {(rows ?? []).map((comment) => (
        <div key={comment.id} className="flex gap-2.5">
          <FriendAvatar name={comment.authorName} image={comment.authorImage} size={28} />
          <p className="min-w-0 flex-1 rounded-[12px] bg-line-soft px-3 py-2 text-[14px] leading-[1.45] text-ink">
            <b className="block text-[13px]">{comment.authorName || "Een vriend"}</b>
            {comment.body}
          </p>
        </div>
      ))}
      <div className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && void send()}
          placeholder="Schrijf een reactie"
          aria-label="Schrijf een reactie"
          maxLength={500}
          className="h-10 min-w-0 flex-1 rounded-btn border border-line bg-surface px-3 text-[14px] text-ink outline-none focus-visible:ring-2 focus-visible:ring-teal max-md:text-[16px]"
        />
        <button type="button" onClick={() => void send()} disabled={busy || !text.trim()} className="press h-10 rounded-btn bg-teal px-4 text-[14px] font-semibold text-white disabled:opacity-50">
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
    <article className="flex gap-3 px-4">
      <div className="flex w-11 flex-none flex-col items-center pt-3">
        <FriendLink person={author} name={name} className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-teal">
          <FriendAvatar name={post.authorName} image={post.authorImage} size={44} />
        </FriendLink>
        {last ? null : <span aria-hidden="true" className="mt-2 w-0.5 flex-1 rounded-full bg-line" />}
      </div>
      <div className={`min-w-0 flex-1 pt-3.5 ${last ? "pb-1" : "pb-2"}`}>
        <div className="flex items-baseline gap-3">
          <p className="min-w-0 flex-1 text-[15px] leading-[1.4] text-ink-body">
            <FriendLink person={author} className="font-semibold text-ink no-underline hover:underline">{name}</FriendLink> {sentenceOf(post)}
          </p>
          <time dateTime={post.createdAt} className="flex-none text-[13px] font-medium tabular-nums text-ink-muted">{clock}</time>
        </div>
        <Content post={post} />
        <div className="-ml-1.5 mt-0.5 flex items-center gap-1.5">
          <button type="button" onClick={toggleLike} aria-pressed={liked} aria-label={liked ? "Hart weghalen" : "Hart geven"} className={`${ICON} ${liked ? "text-[#EA580C]" : "text-ink-muted hover:text-ink"}`}>
            <Heart size={18} className={liked ? "fill-current" : ""} /> {likes}
          </button>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Reageren" className={`${ICON} text-ink-muted hover:text-ink`}>
            <MessageSquare size={18} /> {comments}
          </button>
          <MoreMenu post={post} onBlocked={onChanged} />
        </div>
        {open ? <Comments post={post} onSent={() => setComments((n) => n + 1)} /> : null}
      </div>
    </article>
  )
}

/** How many columns of days fit beside the side column on /vriendenkring. */
function useDayColumns(spread: boolean): number {
  const [columns, setColumns] = useState(1)
  useEffect(() => {
    if (!spread) return
    const two = window.matchMedia("(min-width: 1700px)")
    const three = window.matchMedia("(min-width: 2400px)")
    const read = () => setColumns(three.matches ? 3 : two.matches ? 2 : 1)
    read()
    two.addEventListener("change", read)
    three.addEventListener("change", read)
    return () => {
      two.removeEventListener("change", read)
      three.removeEventListener("change", read)
    }
  }, [spread])
  return columns
}

type Day = { day: Date; posts: FriendPost[] }

/** `spread`: on a very wide screen the days stand side by side. */
export function FeedTimeline({ posts, onChanged, spread = false }: { posts: FriendPost[]; onChanged?: () => void; spread?: boolean }) {
  const wanted = useDayColumns(spread)
  // Posts arrive newest first; group them by local calendar day, in order.
  const days: Day[] = []
  for (const post of posts) {
    const day = midnight(new Date(post.createdAt))
    const current = days[days.length - 1]
    if (current && current.day.getTime() === day.getTime()) current.posts.push(post)
    else days.push({ day, posts: [post] })
  }
  // Each day goes to the column with the fewest posts, so newest stays top left.
  const columns: Day[][] = Array.from({ length: Math.max(1, Math.min(wanted, days.length)) }, () => [])
  const size = (column: Day[]) => column.reduce((n, d) => n + d.posts.length, 0)
  for (const day of days) {
    columns.reduce((best, column) => (size(column) < size(best) ? column : best)).push(day)
  }
  const list = (column: Day[]) => (
    <div className="flex min-w-0 flex-1 flex-col gap-4">
      {column.map(({ day, posts: rows }) => (
        <section key={day.getTime()}>
          <div className="mb-2.5 flex items-baseline px-1">
            <h3 className="flex-1 text-[17px] font-bold text-ink">{dayTitle(day)}</h3>
            <span className="text-[13px] text-ink-muted">{WEEKDAYS[day.getDay()]} {day.getDate()} {MONTHS[day.getMonth()]}</span>
          </div>
          {/* Not clipped: the menu behind the dots may stick out. */}
          <div className="rounded-card border border-line bg-surface py-1">
            {rows.map((post, i) => (
              <PostRow key={post.id} post={post} last={i === rows.length - 1} onChanged={onChanged} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
  if (columns.length === 1) return list(columns[0])
  return <div className="flex items-start gap-7">{columns.map((column, i) => <Fragment key={i}>{list(column)}</Fragment>)}</div>
}

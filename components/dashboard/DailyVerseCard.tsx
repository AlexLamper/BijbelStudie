"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Heart, Share2, MoreHorizontal, BookOpen, History, Users } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "../ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog"
import {
  dailyVersePhoto,
  dayKeyNL,
  dayLabel,
  isLiked as isReferenceLiked,
  parseDayTextArchive,
  previousDays,
  readHistory,
  readLikes,
  rememberVerse,
  toggleLike,
  versionAbbreviation,
  type StoredVerse,
} from "../../lib/dailyVerseStore"
import { getBibleAttribution } from "../../lib/bible-attribution"
import {
  SHARE_TO_KRING_FEEDBACK,
  SHARE_TO_KRING_LABEL,
  useShareToKring,
} from "../friends/ShareToKring"
import {
  loadImage,
  renderDailyVerseShareImage,
  shareFileName,
  shareOrDownload,
} from "../../lib/dailyVerseShareImage"

const TEAL = "#0D9488"
/** The liked heart: red-600, the same red as the app's heart. Unliked it stays a white outline. */
const HEART_RED = "#DC2626"

/**
 * Half of the heart's beat: it swells for this long and settles back over the
 * same interval, so the whole thing is 260 ms - the far end of the 120-260 ms
 * the rest of the vocabulary works in (app/globals.css, "Arrival and
 * micro-interaction vocabulary"). One number, read by both the timer that ends
 * the beat and the transition that draws it.
 */
const BEAT_MS = 130

/** The app icon in the share image's wordmark. */
const SHARE_LOGO = "/images/icon-512.png?v=2"

export type DailyVerse = {
  text: string
  reference: string
  book: string
  chapter: number
  verse?: number
  version?: string
  /** Translation id the text is in; the server falls back to "statenvertaling". */
  versionId?: string
  /** Copyright notice that must be shown with this text, verbatim (NBG51). */
  attribution?: string | null
  /** The translation the reader reads in - where "Lees het hele hoofdstuk" opens. */
  readerVersion?: string
}

/**
 * "Tekst van de dag" - the same card the app shows at the top of its Start tab
 * (`lib/features/dashboard/present/daily_verse_card.dart`).
 *
 * The layout is deliberately identical, so the two products read as one: a
 * full-bleed background, the eyebrow and the reference at the top left,
 * the verse itself set in a serif underneath and left-aligned, and a centred
 * row of three plain icon actions along the bottom. Icons only - no button
 * chrome - because the verse is the content here and a row of filled buttons
 * would compete with it.
 *
 * Everything drawn over the photograph is literal white rather than a theme
 * token, and it sits on a scrim: the colours have to hold up over any of the
 * photographs, in either light or dark mode, and a token that flips with the
 * theme would go invisible on half of them.
 *
 * The background is the day's nature photo, the same file the app shows.
 * "Delen" draws a 1080 x 1920 status image over that photo
 * (`lib/dailyVerseShareImage.ts`).
 *
 * Like the app's card, the heart and the record of each day this browser saw
 * live in localStorage (`/api/bible/daytext` serves today's verse only).
 * "Bekijk voorgaande dagen" merges that record with the shared archive,
 * `GET /api/v1/daytext/history`, fetched only when the dialog is opened. See
 * `lib/dailyVerseStore.ts`.
 */
export default function DailyVerseCard({
  verse,
  loading,
}: {
  verse: DailyVerse | null
  loading: boolean
}) {
  const [liked, setLiked] = useState(false)
  const [beating, setBeating] = useState(false)
  const beatTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [history, setHistory] = useState<StoredVerse[]>([])
  const [historyOpen, setHistoryOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const [shareNote, setShareNote] = useState<string | null>(null)
  // The shared archive behind "Voorgaande dagen", and where its request is.
  const [archive, setArchive] = useState<StoredVerse[]>([])
  const [archiveState, setArchiveState] = useState<"idle" | "loading" | "done" | "failed">("idle")
  const archiveRequest = useRef<AbortController | null>(null)

  const cardRef = useRef<HTMLDivElement>(null)
  const verseRef = useRef<HTMLParagraphElement>(null)
  const [sharing, setSharing] = useState(false)
  // Sharing the verse itself with the vriendenkring, which is a different act
  // from "Delen" above: that one hands the reader an image for anywhere.
  const kringShare = useShareToKring()
  // The last image drawn, so a second tap (after the browser refused a share
  // that came too long after the first) shares at once.
  const lastShare = useRef<{ key: string; blob: Blob } | null>(null)

  // The id first: it is exact, where the display name ("De Heilige Schrift
  // 1917") has no abbreviation of its own.
  const version = versionAbbreviation(verse?.versionId ?? verse?.version)
  const attribution = verse?.attribution ?? null

  // Read the archive after mount, never during render: localStorage does not
  // exist on the server, and touching it in the render pass would make the
  // first client paint disagree with the server's HTML.
  useEffect(() => {
    setHistory(readHistory())
  }, [])

  // Record today's verse, and pick up whether it was already hearted.
  useEffect(() => {
    if (!verse) return
    setLiked(isReferenceLiked(verse.reference, readLikes()))
    setHistory(
      rememberVerse({
        // Amsterdam's day, the one the verse and the server archive belong to.
        date: dayKeyNL(),
        text: verse.text,
        reference: verse.reference,
        book: verse.book,
        chapter: verse.chapter,
        verse: verse.verse,
        version,
        versionId: verse.versionId,
      }),
    )
  }, [verse, version])

  // The shared archive, from the same public route the app reads
  // (`?limit=60` as the app asks, so both share one cached copy). Only once
  // the dialog is opened, and at most once per mount: most dashboard visits
  // never open it, and a request on every load would spend Active CPU for
  // nothing. A failure leaves the device's own days on screen.
  useEffect(() => {
    if (!historyOpen || archiveRequest.current) return
    const controller = new AbortController()
    archiveRequest.current = controller
    setArchiveState("loading")
    fetch("/api/v1/daytext/history?limit=60", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((body) => {
        setArchive(parseDayTextArchive(body))
        setArchiveState("done")
      })
      .catch(() => {
        if (!controller.signal.aborted) setArchiveState("failed")
      })
  }, [historyOpen])

  // Cancelled on unmount, and forgotten, so a remount (Fast Refresh in dev)
  // asks again instead of waiting on a request that was aborted.
  useEffect(() => () => {
    archiveRequest.current?.abort()
    archiveRequest.current = null
  }, [])

  // Earlier days only: today is on the card itself. Worked out on every render
  // (a merge of at most 120 short rows) rather than memoised, so the clock is
  // read afresh: a dashboard left open past midnight moves yesterday's verse
  // into the list when the dialog is next opened.
  const earlierDays = previousDays(history, archive, dayKeyNL())

  // A short confirmation after a copy, since the clipboard gives no feedback
  // of its own.
  useEffect(() => {
    if (!shareNote) return
    const timer = setTimeout(() => setShareNote(null), 2500)
    return () => clearTimeout(timer)
  }, [shareNote])

  async function buildShareImage(label: string): Promise<Blob> {
    const logo = loadImage(SHARE_LOGO).catch(() => null)
    const background = await loadImage(photo).catch(() => null)
    // The page's own fonts (next/font's Lora and Inter), resolved.
    const serifFamily = verseRef.current
      ? getComputedStyle(verseRef.current).fontFamily
      : "Georgia, serif"
    const sansFamily = cardRef.current
      ? getComputedStyle(cardRef.current).fontFamily
      : "system-ui, sans-serif"
    return renderDailyVerseShareImage({
      background,
      text: verse?.text ?? "",
      label,
      // A licensed translation's notice travels with its text, off the site too.
      attribution,
      logo: await logo,
      serifFamily,
      sansFamily,
    })
  }

  async function deliverShare(blob: Blob, title: string) {
    const result = await shareOrDownload(blob, shareFileName(), title)
    if (result === "blocked") setShareNote("Afbeelding klaar, tik nogmaals op delen")
    else if (result === "downloaded") setShareNote("Afbeelding gedownload")
  }

  // A 1080 x 1920 image of the verse over the day's photo: through the
  // share sheet where the browser can share files, else as a download.
  async function handleShare() {
    if (!verse || sharing) return
    const label = version ? `${verse.reference} ${version}` : verse.reference
    const title = `Tekst van de dag - ${verse.reference}`
    const key = `${photo}|${label}|${verse.text}`
    const cached = lastShare.current
    if (cached && cached.key === key) {
      await deliverShare(cached.blob, title)
      return
    }
    setSharing(true)
    try {
      const blob = await buildShareImage(label)
      lastShare.current = { key, blob }
      await deliverShare(blob, title)
    } catch {
      setShareNote("Delen lukte niet")
    } finally {
      setSharing(false)
    }
  }

  // A beat left running past unmount would set state on a gone component.
  useEffect(() => () => {
    if (beatTimer.current) clearTimeout(beatTimer.current)
  }, [])

  function handleLike() {
    if (!verse) return
    const next = toggleLike(verse.reference)
    const nowLiked = next.includes(verse.reference)
    setLiked(nowLiked)

    // The beat plays on the way in only. Taking a verse back out of the
    // favourites is a correction, and a flourish on it would be celebrating
    // the wrong half of the toggle.
    if (!nowLiked) return
    if (beatTimer.current) clearTimeout(beatTimer.current)
    setBeating(true)
    beatTimer.current = setTimeout(() => setBeating(false), BEAT_MS)
  }

  /**
   * Put today's verse in the reader's vriendenkring, as a copy: the reference
   * and the words travel with the request, so the post stands on its own even
   * after the day rolls over. `sourceId` is the day, which is what a later
   * "you already shared this" check would key on.
   */
  async function shareWithKring() {
    if (!verse) return
    await kringShare.share({
      kind: "verse",
      body: verse.text,
      reference: version ? `${verse.reference} ${version}` : verse.reference,
      sourceId: `daytext:${dayKeyNL()}`,
    })
  }

  const chapterHref = verse
    ? `/lezen?book=${encodeURIComponent(verse.book)}&chapter=${verse.chapter}&version=${encodeURIComponent(verse.readerVersion ?? verse.versionId ?? "statenvertaling")}`
    : "/lezen"

  const photo = dailyVersePhoto()

  return (
    // `min-h`, not `h`: 218 px is the design's height, but a long verse at a
    // phone's width (or four lines at the 680 px measure) needs more, and a
    // fixed height clipped it under the action row.
    <div
      ref={cardRef}
      className="relative flex min-h-[218px] min-w-0 flex-none flex-col overflow-hidden rounded-card"
    >
      {/* The day's nature photograph, the same file the app shows today
          (`dailyVersePhoto`), under a light wash of its own: the photos are
          mid-bright, and the wash is what keeps white text readable on the
          lightest skies and dunes.

          Two scrims go over it: a flat layer that guarantees contrast over a
          bright sky, and a gradient that keeps the eyebrow and the action row
          readable over a light patch at either edge. Both are copied from the
          app's _PhotoScrim. */}
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        <DayPhoto src={photo} />
      </div>
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundColor: "rgba(0,0,0,0.34)",
          backgroundImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.46) 0%, rgba(0,0,0,0.22) 45%, rgba(0,0,0,0.52) 100%)",
        }}
      />

      <div className="relative z-[1] flex flex-1 flex-col px-[26px] pb-5 pt-[22px] max-md:px-5">
        {/* One eyebrow carries both the label and the reference, so the verse
            itself is the next thing the eye lands on. */}
        <p className="text-[10.5px] font-semibold uppercase tracking-[1.5px] text-white/[0.82]">
          Tekst van de dag
          {verse ? ` · ${verse.reference}${version ? ` ${version}` : ""}` : ""}
        </p>

        {loading ? (
          <div className="mt-3 space-y-2.5">
            <div className="skeleton-pulse h-4 rounded bg-white/25" />
            <div className="skeleton-pulse h-4 w-4/5 rounded bg-white/25" />
          </div>
        ) : verse ? (
          <p
            ref={verseRef}
            className="content-in mt-3 max-w-[680px] font-serif text-[21px] font-normal leading-[1.45] text-white sm:text-[25px] lg:text-[22px]"
            style={{ textShadow: "0 1px 3px rgba(0,0,0,.28)", overflowWrap: "break-word" }}
          >
            {verse.text}
          </p>
        ) : null}

        {/* The licensing line, verbatim - the NBG51 notice is a contractual
            string, so nothing here may reword or truncate it. Public-domain
            translations have none and render nothing. */}
        {!loading && verse && attribution && (
          <p className="mt-2 text-[11px] leading-snug text-white/[0.78]">{attribution}</p>
        )}

        <div className="flex-1" />

        {/* Three round actions along the foot of the card, in the design's
            order: heart, share, overflow. */}
        <div className="mt-4 flex items-center gap-[10px]">
          <RoundAction
            label={liked ? "Verwijder uit favorieten" : "Favoriet"}
            onClick={handleLike}
            disabled={!verse}
          >
            {/* The moment of the tap: the heart swells and settles on the same
                ease-out curve `.content-in` uses, and that is all - what liked
                LOOKS like is still the fill.

                A transition between two states rather than a keyframe, because
                app/globals.css owns the keyframes and this one is needed in a
                single place. The scale is the half that carries `motion-safe:`,
                so a reader who asked for less motion never gets a transform at
                all and the transition below has nothing to draw - the same
                opt-in the rest of the vocabulary uses. */}
            <span
              className={`block ${beating ? "motion-safe:scale-[1.32]" : "motion-safe:scale-100"}`}
              style={{ transition: `transform ${BEAT_MS}ms cubic-bezier(0.16, 1, 0.3, 1)` }}
            >
              <Heart
                size={19}
                color={liked ? HEART_RED : "currentColor"}
                fill={liked ? HEART_RED : "none"}
              />
            </span>
          </RoundAction>

          <RoundAction label="Delen" onClick={handleShare} disabled={!verse || sharing}>
            <Share2 size={19} />
          </RoundAction>

          {/* NOT MODAL, because an item here opens a Dialog. A modal menu and a
              modal Dialog both freeze the page by setting `pointer-events:
              none` on <body> and later put back the value they found. But
              react-menu and react-dialog each bundle their own copy of Radix's
              DismissableLayer (1.1.5 and 1.1.4), so neither sees the other.
              onSelect mounts the Dialog while the menu is still open, so the
              Dialog records the menu's "none" as the value to restore; the menu
              then closes and restores "", and closing the Dialog writes "none"
              back for good - nothing on the page could be clicked until a
              reload. A non-modal menu never touches <body>, so there is nothing
              to leave behind. Escape, an outside click and the arrow keys still
              work as before. The same fix is on the notes menu
              (app/notities/page.tsx). */}
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <button
                ref={menuButton}
                type="button"
                aria-label="Meer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.32] text-white transition-colors hover:bg-white/20"
                style={{ backgroundColor: "rgba(17,24,39,.45)" }}
              >
                <MoreHorizontal size={19} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              <DropdownMenuItem asChild>
                <Link href={chapterHref} className="cursor-pointer">
                  <BookOpen size={14} className="mr-2" />
                  Lees het hele hoofdstuk
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem
                className="cursor-pointer"
                onSelect={() => setHistoryOpen(true)}
              >
                <History size={14} className="mr-2" />
                Bekijk voorgaande dagen
              </DropdownMenuItem>
              {/* The kring gets the words, not the picture: "Delen" above
                  builds a 1080 x 1920 image for anywhere else, while this
                  posts the verse itself so a friend can tap through to the
                  chapter. Explicit, per plan section 8 - nothing about the
                  daily verse posts on its own. */}
              <DropdownMenuItem
                className="cursor-pointer"
                disabled={!verse || kringShare.busy}
                onSelect={() => void shareWithKring()}
              >
                <Users size={14} className="mr-2" />
                {SHARE_TO_KRING_LABEL}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {kringShare.state !== "idle" && (
            <span role="status" className="text-[11px] text-white/85">
              {kringShare.message || SHARE_TO_KRING_FEEDBACK[kringShare.state]}
            </span>
          )}

          {sharing && (
            <span role="status" className="text-[11px] text-white/85">
              Afbeelding maken...
            </span>
          )}
          {!sharing && shareNote && (
            <span role="status" className="text-[11px] text-white/85">
              {shareNote}
            </span>
          )}
        </div>
      </div>

      <Dialog open={historyOpen} onOpenChange={setHistoryOpen}>
        {/* The Dialog has no trigger of its own (it opens from a menu item
            that is gone by then), so without this focus would drop to the top
            of the page on close. Back to the "…" button it came from. */}
        <DialogContent
          className="max-w-lg max-h-[72vh] overflow-y-auto"
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            menuButton.current?.focus()
          }}
        >
          <DialogHeader>
            <DialogTitle>Voorgaande dagen</DialogTitle>
          </DialogHeader>

          {/* The device's own days show at once; the archive's join them when
              it answers. "idle" counts as waiting: it is the one render
              between opening and the request going out. */}
          {earlierDays.length === 0 ? (
            archiveState === "idle" || archiveState === "loading" ? (
              <p role="status" className="text-sm text-gray-500 dark:text-muted-foreground">
                Eerdere dagen laden…
              </p>
            ) : archiveState === "failed" ? (
              <p className="text-sm text-gray-500 dark:text-muted-foreground">
                De eerdere dagen konden nu niet worden geladen. Probeer het later nog eens.
              </p>
            ) : (
              <p className="text-sm text-gray-500 dark:text-muted-foreground">
                Er zijn nog geen eerdere dagen. De tekst van vandaag staat hier vanaf morgen.
              </p>
            )
          ) : (
            <ul className="divide-y divide-gray-200 dark:divide-border">
              {earlierDays.map((entry) => (
                <li key={entry.date} className="py-3.5">
                  <Link
                    href={`/lezen?book=${encodeURIComponent(entry.book)}&chapter=${entry.chapter}&version=${encodeURIComponent(entry.versionId ?? "statenvertaling")}`}
                    className="block group no-underline"
                    onClick={() => setHistoryOpen(false)}
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-400 dark:text-muted-foreground">
                      {dayLabel(entry.date)}
                    </p>
                    <p className="text-sm font-semibold mt-1.5" style={{ color: TEAL }}>
                      {entry.reference}
                      {entry.version ? ` ${entry.version}` : ""}
                    </p>
                    <p
                      className="text-sm text-gray-600 dark:text-muted-foreground mt-1 line-clamp-3"
                      style={{ fontFamily: "Georgia, serif" }}
                    >
                      {entry.text}
                    </p>
                    {getBibleAttribution(entry.versionId) && (
                      <p className="mt-1 text-[11px] leading-snug text-gray-500 dark:text-muted-foreground">
                        {getBibleAttribution(entry.versionId)}
                      </p>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {earlierDays.length > 0 && (archiveState === "idle" || archiveState === "loading") && (
            <p role="status" className="pt-1 text-xs text-gray-400 dark:text-muted-foreground">
              Meer dagen laden…
            </p>
          )}
          {earlierDays.length > 0 && archiveState === "failed" && (
            <p className="pt-1 text-xs text-gray-400 dark:text-muted-foreground">
              Alleen de dagen die in deze browser bewaard zijn; de rest kon nu niet worden geladen.
            </p>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

/** The day's photo, cover-cropped, under a light wash of its own. */
function DayPhoto({ src }: { src: string }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        decoding="async"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/[0.18]" />
    </>
  )
}

/**
 * One of the three actions: a 40 px disc of smoked glass with a white glyph,
 * so the row reads as controls over a photograph rather than as three icons
 * floating on it.
 */
function RoundAction({
  label,
  onClick,
  disabled = false,
  children,
}: {
  label: string
  onClick: () => void
  disabled?: boolean
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.32] text-white transition-colors hover:bg-white/20 disabled:opacity-50"
      style={{ backgroundColor: "rgba(17,24,39,.45)" }}
    >
      {children}
    </button>
  )
}

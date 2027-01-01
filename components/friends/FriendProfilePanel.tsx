"use client"

import { tr } from "../../lib/i18n";
import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Ban, MoreHorizontal, UserMinus } from "lucide-react"
import { btn } from "../kit/Btn"
import { PathArt } from "../learn/art/PathArt"
import { StreakFlame } from "../kit/StreakIcons"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "../ui/dropdown-menu"
import { ConfirmDialog } from "../ui/ConfirmDialog"
import { friendsClient, mutualLabel, profileHref, theirKringState } from "../../lib/friends/client"
import type { FriendProfileView } from "../../lib/friends/types"
import { BLOCK_CONFIRM_COPY, blockConfirmTitle } from "../settings/vriendenkringCopy"
import { FriendAvatar } from "./FriendAvatar"
import { FriendRowLink, PANEL, PanelHead } from "./ui"
import {
  PROFILE_COPY,
  friendCountLabel,
  friendsSinceLabel,
  moreMutualsLabel,
  noOtherFriendsLabel,
  publicProfileLabel,
  removeConfirmTitle,
  theirKringTitle,
} from "./profileCopy"

/**
 * /vriendenkring/<id> - one person, from `GET /api/v1/friends/:userId`.
 *
 * The better link target than `/gebruiker/<id>`: the public page is opt-in and
 * 404s for everyone who did not switch it on, while this one answers for
 * anyone the reader is allowed to look at. It links on to that page when
 * `publicProfile` says that page exists.
 *
 * What is shown is graded by the server, not here (lib/friends/service.ts):
 *
 * - a non-friend's `streak` and `friendsSince` come back zeroed, so
 *   those lines are left off rather than rendered as zeros;
 * - `friends` is `null` for a non-friend, which means "not yours to see" and
 *   gets no section at all. An empty-list state there would read as "they have
 *   no friends", which is a different claim and not ours to make. An actual
 *   empty array - a friend whose only friend is the reader - does get a line,
 *   because then it is true and the reader may know it.
 *
 * A 404 is Next's not-found, never a message: the endpoint answers the same
 * 404 for a block in either direction, a deleted account, a malformed id and
 * the reader's own id, and the UI must not let a visitor tell those apart.
 */
export function FriendProfilePanel({ userId }: { userId: string }) {
  const [view, setView] = useState<FriendProfileView | null>(null)
  const [status, setStatus] = useState<"loading" | "ready" | "missing" | "failed">("loading")
  const [confirming, setConfirming] = useState<"remove" | "block" | null>(null)
  const [busy, setBusy] = useState(false)
  const [invited, setInvited] = useState(false)

  const load = useCallback(async () => {
    const result = await friendsClient.profile(userId)
    if (result.ok) {
      setView(result.data)
      setStatus("ready")
      return
    }
    // Only a 404 is a missing page. A 401 is handled by the route's guest gate
    // and anything else is a bad moment, not a verdict about this person.
    setStatus(result.kind === "not_found" ? "missing" : "failed")
  }, [userId])

  useEffect(() => {
    void load()
  }, [load])

  async function invite() {
    if (busy) return
    setBusy(true)
    const result = await friendsClient.invite({ userId, source: "link" })
    setBusy(false)
    if (!result.ok) return
    setInvited(true)
    // Inviting someone who already asked makes you friends on the spot, so the
    // profile is re-read rather than assumed to be pending.
    void load()
  }

  async function act(what: "remove" | "block") {
    setBusy(true)
    const result = what === "block"
      ? await friendsClient.block(userId)
      : await friendsClient.removeFriend(userId)
    setBusy(false)
    setConfirming(null)
    // After a block the endpoint answers 404 for this person, which `load`
    // turns into the not-found page. That is the right landing, and it is the
    // same page a stranger would get - nothing leaks either way.
    if (result.ok) void load()
  }

  // Thrown during render, which is the only place `notFound()` works.
  if (status === "missing") notFound()

  if (status === "failed") {
    return (
      <div className="bs-card p-7 text-center">
        <p className="bs-body">{PROFILE_COPY.unavailable}</p>
      </div>
    )
  }

  if (status === "loading" || !view) {
    return (
      <div className="grid gap-[22px] min-[1101px]:grid-cols-[360px_minmax(0,1fr)]" role="status" aria-label={tr("components.friends.FriendProfilePanel.profiel-laden")}>
        <div className="skeleton-pulse h-40 rounded-card bg-line" />
        <div className="skeleton-pulse h-40 rounded-card bg-line" />
      </div>
    )
  }

  const person = view.user
  const name = person.name || tr("components.friends.FriendProfilePanel.een-lezer")
  const since = view.isFriend ? friendsSinceLabel(person.friendsSince) : null
  const mutual = mutualLabel({ mutualCount: view.mutualCount })
  const hiddenMutuals = moreMutualsLabel(view.mutualCount - view.mutuals.length)
  const publicHref = profileHref(person)
  const kringState = theirKringState(view.friends)
  // From 1101 px the lists stand beside the card; without lists it takes the width.
  const hasLists = Boolean(mutual) || kringState !== "hidden"

  return (
    <div className={`grid items-start gap-[22px] ${hasLists ? "min-[1101px]:grid-cols-[360px_minmax(0,1fr)]" : ""}`}>
      <section className="bs-card p-5">
        <div className="flex items-start gap-4">
          <FriendAvatar name={person.name} image={person.image} size={64} />
          <div className="min-w-0 flex-1">
            <h1 className="bs-h2 truncate text-ink">{name}</h1>
            {/* A non-friend's numbers are zeroed server-side, so the line is
                left off rather than printed as a row of zeros. */}
            {view.isFriend && (
              <p className="bs-meta mt-0.5 flex items-center gap-2.5">
                {PROFILE_COPY.readsAlong}
                {person.streak > 0 && (
                  <span aria-label={tr("components.friends.FriendProfilePanel.reeks-van-dagen", { streak: person.streak })} className="inline-flex items-center gap-1 font-bold tabular-nums text-ink">
                    <StreakFlame size={18} />
                    {person.streak}
                  </span>
                )}
              </p>
            )}
            <p className="bs-meta mt-0.5">{friendCountLabel(view.friendCount)}</p>
            {since && <p className="bs-meta mt-0.5">{since}</p>}
          </div>

          {view.isFriend && (
            /* Not modal: a modal Radix menu plus a Radix dialog each set
               `pointer-events: none` on <body>, and the dialog closing puts
               the menu's back. */
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label={tr("components.friends.FriendProfilePanel.acties-voor", { name: name })}
                  className="-mr-1.5 -mt-1.5 grid h-10 w-10 shrink-0 place-items-center rounded-[12px] text-ink-muted outline-none hover:bg-line-soft focus-visible:ring-2 focus-visible:ring-[#0D9488]"
                >
                  <MoreHorizontal size={20} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[210px] rounded-[14px] p-1.5 shadow-[var(--pop)]">
                <DropdownMenuItem className="min-h-10 cursor-pointer gap-3 rounded-[10px] px-3 text-[14.5px]" onSelect={() => setConfirming("remove")}>
                  <UserMinus size={18} className="text-ink-muted" />
                  {PROFILE_COPY.remove}
                </DropdownMenuItem>
                <DropdownMenuItem className="min-h-10 cursor-pointer gap-3 rounded-[10px] px-3 text-[14.5px] text-danger focus:text-danger" onSelect={() => setConfirming("block")}>
                  <Ban size={18} />
                  {PROFILE_COPY.block}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        {!view.isFriend && !invited && (
          <button type="button" onClick={() => void invite()} disabled={busy} className={btn(busy ? "off" : "p", "md", true, "mt-4 disabled:opacity-100")}>
            {busy ? PROFILE_COPY.befriending : PROFILE_COPY.befriend}
          </button>
        )}
        {!view.isFriend && invited && (
          <p role="status" className="bs-meta bs-a-rise mt-3.5">{PROFILE_COPY.requestSent}</p>
        )}

        {/* The one place `/gebruiker/<id>` is still worth linking: a deliberate
            way on to the public profile, shown only when its owner opted in. */}
        {publicHref && (
          <p className="mt-3.5 border-t border-line pt-3.5">
            <Link href={publicHref} prefetch={false} className="bs-link no-underline hover:underline">
              {publicProfileLabel(name)}
            </Link>
          </p>
        )}
      </section>

      {hasLists && (
        <div className="flex min-w-0 flex-col gap-3.5">
          {mutual && (
            <section className={`${PANEL} overflow-hidden`}>
              <PanelHead title={mutual} description={PROFILE_COPY.mutualsHint} />
              {view.mutuals.map((friend) => (
                <FriendRowLink key={friend.userId} person={friend} />
              ))}
              {hiddenMutuals && <p className="bs-meta border-t border-line px-[18px] py-3">{hiddenMutuals}</p>}
            </section>
          )}

          {/* `null` is "not yours to see" and gets nothing at all; `[]` is a
              friend whose only friend is the reader. `theirKringState` owns
              that call. */}
          {kringState !== "hidden" && (
            <section className={`${PANEL} overflow-hidden`}>
              <PanelHead title={theirKringTitle(name)} />
              {kringState === "list" ? (
                view.friends!.map((friend) => <FriendRowLink key={friend.userId} person={friend} />)
              ) : (
                <div className="flex flex-col items-center gap-2.5 border-t border-line p-7 text-center">
                  <PathArt name="readingSill" size={128} />
                  <p className="bs-body">{noOtherFriendsLabel(name)}</p>
                </div>
              )}
            </section>
          )}
        </div>
      )}

      <ConfirmDialog
        open={confirming === "remove"}
        onCancel={() => setConfirming(null)}
        onConfirm={() => void act("remove")}
        title={removeConfirmTitle(name)}
        description={PROFILE_COPY.removeBody}
        confirmLabel={PROFILE_COPY.removeAction}
        pendingLabel={PROFILE_COPY.removePending}
        pending={busy}
        destructive
      />
      <ConfirmDialog
        open={confirming === "block"}
        onCancel={() => setConfirming(null)}
        onConfirm={() => void act("block")}
        title={blockConfirmTitle(name)}
        description={BLOCK_CONFIRM_COPY.body}
        confirmLabel={BLOCK_CONFIRM_COPY.action}
        pendingLabel={PROFILE_COPY.blockPending}
        pending={busy}
        destructive
      />
    </div>
  )
}

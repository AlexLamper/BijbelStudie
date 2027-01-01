"use client"

import { tr } from "../../lib/i18n";
import { useState } from "react"
import { friendsClient, type PublicProfileFlag } from "../../lib/friends/client"
import type { FriendRequestView, FriendSummary } from "../../lib/friends/types"
import { btn } from "../kit/Btn"
import { FriendAvatar } from "./FriendAvatar"
import { FriendLink } from "./FriendLink"
import { NAME, ROW } from "./ui"

/**
 * A pending verzoek. Incoming gets "Accepteren" and a quiet "Weigeren";
 * outgoing gets "Intrekken" and nothing else - there is nothing to decide on
 * your own request.
 */
export function FriendRequestRow({
  request,
  direction,
  onChanged,
  stacked = false,
}: {
  request: FriendRequestView & { user: FriendSummary & PublicProfileFlag }
  direction: "incoming" | "outgoing"
  onChanged?: () => void
  /** In a narrow column: the two buttons under the name. */
  stacked?: boolean
}) {
  const [busy, setBusy] = useState(false)
  const name = request.user.name || tr("components.friends.FriendRequestRow.iemand")

  async function act(action: "accept" | "decline" | "cancel") {
    setBusy(true)
    const result =
      action === "accept"
        ? await friendsClient.accept(request.id)
        : action === "decline"
          ? await friendsClient.decline(request.id)
          : await friendsClient.cancel(request.id)
    setBusy(false)
    if (result.ok) onChanged?.()
  }

  const buttons =
    direction === "incoming" ? (
      <>
        <button type="button" onClick={() => act("accept")} disabled={busy} className={btn("p", "sm", false, "mb-0")}>{tr("components.friends.FriendRequestRow.accepteren")}</button>
        <button type="button" onClick={() => act("decline")} disabled={busy} className={btn("t", "sm", false, stacked ? "" : "-ml-2")}>{tr("components.friends.FriendRequestRow.weigeren")}</button>
      </>
    ) : (
      <button type="button" onClick={() => act("cancel")} disabled={busy} className={btn("s", "sm", false, "mb-0")}>{tr("components.friends.FriendRequestRow.intrekken")}</button>
    )

  return (
    <div className={`${ROW} ${stacked ? "items-start pb-3.5 pt-3" : "flex-wrap"}`}>
      <FriendLink
        person={request.user}
        name={name}
        className="shrink-0 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
      >
        <FriendAvatar name={request.user.name} image={request.user.image} size={40} />
      </FriendLink>
      <div className="min-w-[130px] flex-1">
        <FriendLink person={request.user} className={NAME}>{name}</FriendLink>
        <p className="bs-meta truncate">{direction === "incoming" ? tr("components.friends.FriendRequestRow.wil-vrienden-worden") : tr("components.friends.FriendRequestRow.verzoek-verstuurd")}</p>
        {stacked ? <div className="mt-2 flex gap-1">{buttons}</div> : null}
      </div>
      {stacked ? null : <span className="flex items-center gap-3">{buttons}</span>}
    </div>
  )
}

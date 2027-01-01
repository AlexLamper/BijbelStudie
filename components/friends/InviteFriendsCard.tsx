"use client"

import { tr } from "../../lib/i18n";
import { PathArt } from "../learn/art/PathArt"
import { InviteFields } from "./InviteFields"

const TITLE = tr("components.friends.InviteFriendsCard.lees-samen-met-vrienden")
const TEXT = tr("components.friends.InviteFriendsCard.zie-waar-zij-lezen-en-moedig")
const APP = tr("components.friends.InviteFriendsCard.in-de-app-kun-je-ook")

/**
 * "Lees samen met vrienden": the card a reader without a vriendenkring sees, on
 * /vriendenkring and on the dashboard. `wide` is the full-width one of an empty
 * Overzicht; the other one is as wide as a column.
 */
export function InviteFriendsCard({ onJoined, wide = false }: { onJoined?: () => void; wide?: boolean }) {
  if (wide) {
    return (
      <div className="bs-card grid items-center gap-x-10 gap-y-[22px] p-7 min-[1101px]:grid-cols-2">
        <div className="flex items-center gap-[22px] max-sm:flex-col max-sm:text-center">
          <PathArt name="house" size={150} />
          <div className="min-w-0">
            <h2 className="bs-h1 text-ink">{TITLE}</h2>
            <p className="bs-body mt-1.5">{TEXT}</p>
          </div>
        </div>
        <div className="min-w-0">
          <InviteFields onJoined={onJoined} />
          <p className="bs-small mt-2.5">{APP}</p>
        </div>
      </div>
    )
  }
  return (
    <section className="bs-card">
      <div className="mb-3.5 flex items-start gap-3">
        <PathArt name="house" size={76} ground={false} />
        <div className="min-w-0 flex-1">
          <h2 className="bs-h3 text-ink">{TITLE}</h2>
          <p className="bs-meta mt-0.5">{TEXT}</p>
        </div>
      </div>
      <InviteFields onJoined={onJoined} />
      <p className="bs-small mt-2.5">{APP}</p>
    </section>
  )
}

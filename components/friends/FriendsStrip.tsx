"use client"

import { Plus } from "lucide-react"
import { StreakFlame } from "../kit/StreakIcons"
import type { FriendSummary } from "../../lib/friends/types"
import { FriendAvatar } from "./FriendAvatar"
import { FriendLink } from "./FriendLink"

/** The kring as a row of faces under the tabs, ending in a way to add someone. */
export function FriendsStrip({ friends, onAdd }: { friends: FriendSummary[]; onAdd: () => void }) {
  if (friends.length === 0) return null
  return (
    <div className="border-b border-line bg-surface">
      <ul className="mx-auto flex max-w-[1080px] gap-0 overflow-x-auto px-3 pb-3.5 pt-4 [scrollbar-width:thin] md:px-7">
        {friends.map((friend) => {
          const name = friend.name.trim() || "Vriend"
          const days = friend.streak
          return (
            <li key={friend.userId} className="w-[72px] flex-none">
              <FriendLink
                person={friend}
                name={days > 0 ? `${name}, leesreeks ${days}` : name}
                className="flex flex-col items-center rounded-[12px] no-underline outline-none focus-visible:ring-2 focus-visible:ring-teal"
              >
                <span className={`relative grid h-[60px] w-[60px] place-items-center rounded-full border-[2.5px] ${days > 0 ? "border-teal" : "border-line"}`}>
                  <FriendAvatar name={friend.name} image={friend.image} size={49} />
                  {days > 0 ? (
                    <span className="absolute -bottom-[11px] left-1/2 flex h-5 -translate-x-1/2 items-center gap-0.5 rounded-full border border-line bg-surface pl-1 pr-1.5 text-[11.5px] font-bold leading-none tabular-nums text-ink">
                      <StreakFlame size={12} className="text-[#EA580C]" />
                      {days}
                    </span>
                  ) : null}
                </span>
                <span className="mt-3 w-full truncate px-1 text-center text-[13px] font-medium text-ink">{name.split(/\s+/)[0]}</span>
              </FriendLink>
            </li>
          )
        })}
        <li className="w-[72px] flex-none">
          <button type="button" onClick={onAdd} className="flex w-full flex-col items-center rounded-[12px] outline-none focus-visible:ring-2 focus-visible:ring-teal">
            <span className="grid h-[60px] w-[60px] place-items-center rounded-full border-2 border-dashed border-teal bg-teal-tint text-teal-dark dark:text-teal-400">
              <Plus size={25} />
            </span>
            <span className="mt-3 text-[13px] font-semibold text-teal-dark dark:text-teal-400">Toevoegen</span>
          </button>
        </li>
      </ul>
    </div>
  )
}

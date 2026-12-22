"use client"

import { useState } from "react"

/**
 * A friend's picture, or their initials in white on a colour that belongs to
 * the name, so a list of people without photos still reads as faces. The app's
 * UserAvatar: the same colours and the same hash, so a person has one colour
 * on both.
 */

/** All carry white text at AA contrast. */
const FILLS = ["#0F766E", "#1D4ED8", "#7E22CE", "#B45309", "#BE185D", "#4D7C0F", "#0E7490", "#9F1239"]

/** "Jan de Vries" -> "JV", "Noor" -> "N", an emoji stays one whole emoji. */
export function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return "?"
  const first = Array.from(words[0])[0].toUpperCase()
  const last = Array.from(words[words.length - 1])[0].toUpperCase()
  const letter = /^\p{L}$/u
  return words.length > 1 && letter.test(first) && letter.test(last) ? first + last : first
}

export function avatarFill(name: string): string {
  let hash = 0
  const key = name.trim().toLowerCase()
  // Kept inside 31 bits at every step, as the app does.
  for (let i = 0; i < key.length; i++) hash = (Math.imul(hash, 31) + key.charCodeAt(i)) & 0x7fffffff
  return FILLS[hash % FILLS.length]
}

export function FriendAvatar({
  name,
  image,
  size = 36,
}: {
  name: string
  image?: string | null
  size?: number
}) {
  const [failed, setFailed] = useState<string | null>(null)
  const src = image?.trim().replace(/(googleusercontent\.com.*)=s\d+(-c)?$/, "$1=s384-c") || null
  const initials = initialsOf(name)
  return (
    <span
      aria-hidden="true"
      className="relative grid flex-none place-items-center overflow-hidden rounded-full font-semibold leading-none text-white"
      style={{
        width: size,
        height: size,
        backgroundColor: avatarFill(name),
        fontSize: Math.round(size * (initials.length > 1 ? 0.42 : 0.52)),
      }}
    >
      {initials}
      {src && failed !== src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          // An error that happened before hydration never reaches onError.
          ref={(el) => {
            if (el && el.complete && el.naturalWidth === 0) setFailed(src)
          }}
          src={src}
          alt=""
          width={size}
          height={size}
          referrerPolicy="no-referrer"
          onError={() => setFailed(src)}
          className="absolute inset-0 h-full w-full bg-white object-cover"
        />
      )}
    </span>
  )
}

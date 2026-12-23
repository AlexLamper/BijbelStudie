"use client";

import { useState } from "react";

/** One of eight fills, the same one for the same name on web and in the app. */
const FILLS = ["#0F766E", "#1D4ED8", "#7E22CE", "#B45309", "#BE185D", "#4D7C0F", "#0E7490", "#9F1239"];

export function avatarFill(name: string | null | undefined): string {
  let h = 0;
  for (const c of (name ?? "").trim().toLowerCase()) h = (h * 31 + c.charCodeAt(0)) & 0x7fffffff;
  return FILLS[h % FILLS.length];
}

/**
 * A reader's picture, or the first letter of their name in white on a fill - the
 * app's `ProfileAvatar`. The initial sits underneath, so it also covers a photo
 * that is still loading or fails to load.
 *
 * `image` is `User.image`: an uploaded photo (/api/v1/avatars/<id>?v=..., a new
 * URL on every upload) or the Google / Apple picture. A plain <img>: the upload
 * is already small and served with an immutable cache header.
 */
export default function UserPhoto({
  name,
  image,
  size,
  fill,
  className = "",
}: {
  name: string | null | undefined;
  image?: string | null;
  size: number;
  /** The reader's own circle is always the brand green. */
  fill?: string;
  className?: string;
}) {
  const [failed, setFailed] = useState<string | null>(null);
  const src = image?.trim() || null;
  const initial = Array.from((name ?? "").trim())[0]?.toUpperCase() ?? "?";

  return (
    <span
      aria-hidden="true"
      className={`relative grid flex-none place-items-center overflow-hidden rounded-full font-bold leading-none text-white ${className}`}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.4), backgroundColor: fill ?? avatarFill(name) }}
    >
      {initial}
      {src && failed !== src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          // An error that happened before hydration never reaches onError.
          ref={(el) => {
            if (el && el.complete && el.naturalWidth === 0) setFailed(src);
          }}
          src={src}
          alt=""
          width={size}
          height={size}
          referrerPolicy="no-referrer"
          onError={() => setFailed(src)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </span>
  );
}

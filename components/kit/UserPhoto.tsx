"use client";

import { useState } from "react";

/**
 * A reader's picture, or the first letter of their name on the brand tint - the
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
  className = "",
}: {
  name: string | null | undefined;
  image?: string | null;
  size: number;
  className?: string;
}) {
  const [failed, setFailed] = useState<string | null>(null);
  const src = image?.trim() || null;
  const initial = Array.from((name ?? "").trim())[0]?.toUpperCase() ?? "?";

  return (
    <span
      aria-hidden="true"
      className={`relative grid flex-none place-items-center overflow-hidden rounded-full bg-teal-tint font-bold leading-none text-teal-dark dark:text-teal-400 ${className}`}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.42) }}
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
          className="absolute inset-0 h-full w-full bg-teal-tint object-cover"
        />
      )}
    </span>
  );
}

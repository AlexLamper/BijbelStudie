"use client";

import { useSession } from "next-auth/react";
import UserPhoto from "./UserPhoto";

/**
 * A profile photo is a plain circle: no ring, no gap, no mark, for a free and a
 * Pro account alike (besluit Alex, december 2026).
 */
export function AvatarFrame({
  size,
  className = "",
  face,
}: {
  size: number;
  /** Kept for the callers: Pro no longer changes the photo. */
  pro?: boolean;
  mark?: boolean;
  className?: string;
  /** What fills the disc, given its diameter. */
  face: (inner: number) => React.ReactNode;
}) {
  return (
    <span
      className={`relative inline-block flex-none overflow-hidden rounded-full ${className}`}
      style={{ width: size, height: size }}
    >
      {face(size)}
    </span>
  );
}

/**
 * The account's face: the reader's photo, or the initial. The top bar, the
 * sidebar foot and the profile header all draw this one component.
 */
export default function AccountAvatar({ size, className }: { size: number; className?: string }) {
  const { data: session } = useSession();
  return (
    <AvatarFrame
      face={(inner) => <UserPhoto name={session?.user?.name} image={session?.user?.image} size={inner} fill="#0F766E" />}
      size={size}
      className={className}
    />
  );
}

"use client";

import { useSession } from "next-auth/react";
import UserPhoto from "./UserPhoto";
import { useIsPro } from "../../hooks/useIsPro";

/** The Pro ring: a teal-to-emerald sweep, its soft glow and the hairline on the disc. */
const PRO_FRAME = {
  gradient: "conic-gradient(from 210deg, #0D9488, #10B981 30%, #5EEAD4 50%, #10B981 70%, #0D9488)",
  glow: "rgba(13,148,136,.16)",
  inner: "rgba(13,148,136,.28)",
};

/**
 * Ring and corner-mark metrics per avatar size, so a 36 px sidebar avatar and a
 * 96 px profile avatar are the same object at two scales rather than two
 * designs.
 *
 * `size` is always the full footprint: ring, gap and disc together. The ring
 * never grows the box, so swapping a free account for a Pro one moves nothing.
 *
 * `pill.x` / `pill.y` are the offsets from the right and bottom edges, for the
 * one corner mark left on the avatar: the PRO pill at bottom-right. The streak
 * is no longer drawn here - it sits beside the bell in the top bar
 * (components/shell/TopBar.tsx), where it has room to name what it counts.
 */
function metrics(size: number) {
  if (size < 48) {
    return { stroke: 1.5, gap: 2, glow: 6, pill: { font: 9.5, height: 15, padX: 4, track: 0.9, outline: 2, x: -7, y: -3 } };
  }
  if (size < 80) {
    return { stroke: 1.75, gap: 2.5, glow: 10, pill: { font: 10, height: 16, padX: 5, track: 1, outline: 2, x: -5, y: -2 } };
  }
  return { stroke: 2, gap: 3.5, glow: 18, pill: { font: 10, height: 19, padX: 7, track: 1.4, outline: 2.5, x: 2, y: 6 } };
}

function pillBase(size: number): React.CSSProperties {
  const { pill } = metrics(size);
  return {
    right: pill.x,
    bottom: pill.y,
    height: pill.height,
    paddingLeft: pill.padX,
    paddingRight: pill.padX,
    fontSize: pill.font,
  };
}

/**
 * The compact PRO mark, bottom-right: a `--teal-dark` plate with letter-spaced
 * white type, plus an outline in the surface colour so it sits cleanly over the
 * ring it overlaps. No gold, no icon.
 *
 * `--teal-dark` (#0F766E) is the app's own fill for white type - the same
 * pairing the "Inloggen" button in the top bar uses - and white on it is 5.5:1,
 * so it holds at these 10-11 px. Plain `--teal` (#0D9488) is only 3.4:1 and is
 * deliberately not used here.
 */
function ProMark({ size }: { size: number }) {
  const { pill } = metrics(size);
  return (
    <span
      className="absolute inline-flex items-center justify-center rounded-full font-semibold uppercase leading-none"
      style={{
        ...pillBase(size),
        letterSpacing: pill.track,
        paddingLeft: pill.padX + pill.track / 2,
        backgroundColor: "var(--teal-dark, #0F766E)",
        color: "#FFFFFF",
        boxShadow: `0 0 0 ${pill.outline}px var(--surface, #fff), 0 1px 3px rgba(15,23,42,.12)`,
      }}
    >
      Pro
    </span>
  );
}

/**
 * The frame every account avatar shares: the disc, a gap in the surface
 * colour, and the ring. Pro draws a thin teal-to-emerald ring with a barely
 * visible teal glow and a second hairline on the disc itself; a free account
 * draws one hairline in `line`, at the same inset, so the photo is the same size
 * either way.
 *
 * `pro` is passed in rather than read here so callers that already know it do
 * not need a session.
 */
export function AvatarFrame({
  size,
  pro,
  mark = false,
  className = "",
  face,
}: {
  size: number;
  pro: boolean;
  /** Draw the PRO mark in the bottom-right corner (only when `pro`). */
  mark?: boolean;
  className?: string;
  /** What fills the disc, given its diameter. */
  face: (inner: number) => React.ReactNode;
}) {
  const { stroke, gap, glow } = metrics(size);
  const inset = stroke + gap;
  const inner = Math.max(1, Math.round(size - inset * 2));


  return (
    <span
      className={`relative inline-block flex-none ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Ring: a filled disc with the surface punched out of it. */}
      <span
        aria-hidden
        className="absolute inset-0 rounded-full"
        style={
          pro
            ? {
                backgroundImage: PRO_FRAME.gradient,
                boxShadow: `0 0 ${glow}px ${PRO_FRAME.glow}`,
              }
            : { backgroundColor: "var(--line, #E5E7EB)" }
        }
      />
      <span
        aria-hidden
        className="absolute rounded-full"
        style={{ inset: pro ? stroke : 1, backgroundColor: "var(--surface, #fff)" }}
      />
      {/* The disc. */}
      <span
        className="absolute overflow-hidden rounded-full bg-sky"
        style={{ top: inset, left: inset, width: inner, height: inner }}
      >
        {face(inner)}
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute rounded-full"
        style={{
          top: inset,
          left: inset,
          width: inner,
          height: inner,
          boxShadow: pro ? `inset 0 0 0 1px ${PRO_FRAME.inner}` : "inset 0 0 0 1px rgba(15,23,42,.06)",
        }}
      />
      {pro && mark && <ProMark size={size} />}
    </span>
  );
}

/**
 * The account's face: the reader's photo (or initial), the Pro ring and the PRO
 * mark. The top bar, the sidebar foot and the profile header all draw this one
 * component, with Pro from one source - `useIsPro`, the session's resolved
 * entitlement - so they can never show different things for the same account.
 *
 * The streak is not drawn here. It is its own pill beside the bell in the top
 * bar (components/shell/TopBar.tsx), reading the same
 * `useProgressTree().data.streak` this component used to crowd into a corner.
 */
export default function AccountAvatar({
  size,
  className,
}: {
  size: number;
  className?: string;
}) {
  const pro = useIsPro();
  const { data: session } = useSession();
  return (
    <AvatarFrame
      face={(inner) => <UserPhoto name={session?.user?.name} image={session?.user?.image} size={inner} />}
      size={size}
      pro={pro}
      mark
      className={className}
    />
  );
}

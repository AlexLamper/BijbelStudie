/**
 * The app's streak marks on the web, drawn with the same glyphs Flutter uses
 * in `StreakFlamePill` (features/dashboard/present/widgets/home_header_actions.dart)
 * and the streak sheet: Material Icons `local_fire_department` for a live run
 * and `ac_unit` for a run held by a freeze. Paths from
 * google/material-design-icons, 24px, filled with currentColor so callers
 * colour them with a text class (`text-warn`, `text-ink-muted`) or a style.
 */
type IconProps = {
  size?: number
  className?: string
  style?: React.CSSProperties
}

export function StreakFlame({ size = 15, className = "", style }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={`flex-none ${className}`}
      style={style}
      aria-hidden
    >
      <path d="M12 12.9l-2.13 2.09C9.31 15.55 9 16.28 9 17.06 9 18.68 10.35 20 12 20s3-1.32 3-2.94c0-.78-.31-1.52-.87-2.07L12 12.9z" />
      <path d="M16 6l-.44.55C14.38 8.02 12 7.19 12 5.3V2s-8 4-8 11c0 2.92 1.56 5.47 3.89 6.86C7.33 19.07 7 18.1 7 17.06c0-1.32.52-2.56 1.47-3.5L12 10.1l3.53 3.47c.95.93 1.47 2.17 1.47 3.5 0 1.02-.31 1.96-.85 2.75 1.89-1.15 3.29-3.06 3.71-5.3C20.52 10.97 18.79 7.62 16 6z" />
    </svg>
  )
}

export function StreakFrost({ size = 15, className = "", style }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={`flex-none ${className}`}
      style={style}
      aria-hidden
    >
      <path d="M22 11h-4.17l3.24-3.24-1.41-1.42L15 11h-2V9l4.66-4.66-1.42-1.41L13 6.17V2h-2v4.17L7.76 2.93 6.34 4.34 11 9v2H9L4.34 6.34 2.93 7.76 6.17 11H2v2h4.17l-3.24 3.24 1.41 1.42L9 13h2v2l-4.66 4.66 1.42 1.41L11 17.83V22h2v-4.17l3.24 3.24 1.42-1.41L13 15v-2h2l4.66 4.66 1.41-1.42L17.83 13H22z" />
    </svg>
  )
}

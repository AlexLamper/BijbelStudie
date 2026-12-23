/**
 * The streak marks, the same drawing as in the app: a two-tone flame for a live
 * run, a snowflake (Material `ac_unit`) for a run held by a freeze.
 *
 * The flame brings its own colours. `quiet` draws it in currentColor, for a
 * reader without a run.
 */
type IconProps = {
  size?: number
  className?: string
  style?: React.CSSProperties
  quiet?: boolean
}

export function StreakFlame({ size = 24, className = "", style, quiet = false }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={`flex-none ${className}`} style={style} aria-hidden>
      <path
        d="M12.5 1.8c.6 3.9 5.9 6.3 5.9 12.1a6.4 6.4 0 0 1-12.8 0c0-2.6 1.3-4.6 2.7-6.1.3 1.4 1 2.2 1.8 2.6 0-3.5.6-6.3 2.4-8.6z"
        fill={quiet ? "currentColor" : "#EA580C"}
      />
      <path
        d="M12.2 11.3c.4 1.9 2.7 2.7 2.7 5.2a2.9 2.9 0 0 1-5.8 0c0-2.2 2.2-3.1 3.1-5.2z"
        fill={quiet ? "var(--surface)" : "#F4C95D"}
      />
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

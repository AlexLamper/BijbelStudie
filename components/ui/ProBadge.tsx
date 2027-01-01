import { tr } from "../../lib/i18n";
import { cn } from "../../lib/utils"

/**
 * The three sizes the call sites actually need, smallest first.
 *
 * Nothing drops below 10 px - TOKENS.md says "Niets onder 10 px. Ook badges
 * niet."
 */
const SIZES = {
  xs: "px-[7px] py-[2px] text-[10px] tracking-[0.7px]",
  sm: "px-[9px] py-[3px] text-[10.5px] tracking-[0.8px]",
  md: "px-[12px] py-[5px] text-[11px] tracking-[0.9px]",
} as const

export type ProBadgeSize = keyof typeof SIZES

/**
 * `solid` - `--teal-dark` plate, white type, and a border in the same teal so
 *           the plate reads as one flat shape. The default, and the one that
 *           works on every ground: white cards, the dark /abonnement hero,
 *           dark admin cards.
 * `soft`  - teal-faint plate, deep teal type, hairline teal border. For a Pro
 *           marker that stands in a row of quiet chips.
 */
const TONES = {
  solid: { backgroundColor: "var(--teal-dark)", borderColor: "var(--teal-dark)", color: "#FFFFFF" },
  soft: {},
} as const

/**
 * Tone colours that have to follow the theme live in classes, not inline
 * style. `solid` reads the same on light and dark grounds, so it stays inline;
 * `soft` resolves through the flipping teal-faint token and swaps to teal-300
 * type on a teal hairline in dark mode.
 */
const TONE_CLASSES: Record<keyof typeof TONES, string> = {
  solid: "",
  soft: "bg-teal-faint text-teal-dark border-[rgba(13,148,136,.32)] dark:text-teal-300 dark:border-[rgba(45,212,191,.35)]",
}

export type ProBadgeTone = keyof typeof TONES

/**
 * The one Pro badge in the web app, and the same mark as the PRO pill on the
 * account avatar (components/kit/AccountAvatar).
 *
 * Teal, no gold, no gradient, no glow, no icon: a compact small-caps word is
 * the whole mark. White on `--teal-dark` (#0F766E) is 5.5:1, well above 4.5:1
 * for these 10-11 px words - plain `--teal` (#0D9488) would be 3.4:1, so the
 * plate is the darker teal. The soft tone's ink is #0F766E on #F0FDFA.
 */
export function ProBadge({
  size = "sm",
  tone = "solid",
  label = tr("components.ui.ProBadge.pro"),
  className,
}: {
  size?: ProBadgeSize
  tone?: ProBadgeTone
  label?: string
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border font-bold uppercase leading-none whitespace-nowrap",
        SIZES[size],
        TONE_CLASSES[tone],
        className,
      )}
      style={TONES[tone]}
    >
      {label}
    </span>
  )
}

export default ProBadge

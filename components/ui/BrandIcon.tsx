import Image from "next/image"
import { cn } from "../../lib/utils"

/**
 * The brand mark: the path that starts at the foot of the cross. One green
 * tile in light and dark; it stands out on both, so there is no dark copy.
 *
 * The SVG draws its own rounded corners. `rounded-none` keeps a caller's radius
 * from clipping them.
 */
export const BRAND_ICON = "/images/logo-pad.svg"

export function BrandIcon({
  size,
  alt = "",
  className,
  priority,
}: {
  size: number
  alt?: string
  className?: string
  priority?: boolean
}) {
  return (
    <Image
      src={BRAND_ICON}
      alt={alt}
      width={size}
      height={size}
      className={cn(className, "rounded-none")}
      priority={priority}
    />
  )
}

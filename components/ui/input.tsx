import { tr } from "../../lib/i18n";
import * as React from "react"

import { cn } from "../../lib/utils"

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-btn border border-line-strong bg-surface px-3.5 py-2 text-[14.5px] text-ink file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-ink-faint focus-visible:border-teal focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--teal-tint)] disabled:cursor-not-allowed disabled:opacity-50 max-md:text-[16px]",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = tr("components.ui.input.input")

export { Input }

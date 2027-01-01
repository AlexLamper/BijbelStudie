import { tr } from "../../lib/i18n";
import * as React from "react"

import { cn } from "../../lib/utils"

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[80px] w-full rounded-btn border border-line-strong bg-surface px-3.5 py-3 text-[14.5px] text-ink file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-ink-faint focus-visible:border-teal focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--teal-tint)] disabled:cursor-not-allowed disabled:opacity-50 max-md:text-[16px]",
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Textarea.displayName = tr("components.ui.textarea.textarea")

export { Textarea }

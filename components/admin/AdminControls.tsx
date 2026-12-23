import { Check, ChevronDown, Minus } from "lucide-react"

/**
 * The two form controls of the admin screens that need markup of their own:
 * a select that reads as a picker (chevron at the right, like the buttons
 * beside it) and the square checkbox. Both are the native element underneath.
 */
export function AdminSelect({
  className = "",
  children,
  ...rest
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <span
      className={`relative inline-flex h-9 items-center rounded-[10px] border border-line-strong bg-surface focus-within:border-teal focus-within:shadow-[0_0_0_3px_var(--teal-tint)] ${className}`}
    >
      <select
        {...rest}
        className="h-[34px] w-full max-w-full cursor-pointer appearance-none rounded-[10px] border-0 bg-transparent pl-3 pr-8 text-[13.5px] font-semibold text-ink-body outline-none disabled:opacity-60 [&>option]:bg-surface [&>option]:text-ink"
      >
        {children}
      </select>
      <ChevronDown size={15} className="pointer-events-none absolute right-2.5 text-ink-muted" aria-hidden />
    </span>
  )
}

export function AdminCheck({
  indeterminate = false,
  ...rest
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "className"> & { indeterminate?: boolean }) {
  return (
    <span className="relative inline-flex h-[18px] w-[18px] flex-none items-center justify-center text-white">
      <input
        {...rest}
        type="checkbox"
        ref={el => {
          if (el) el.indeterminate = indeterminate
        }}
        className="peer absolute inset-0 m-0 h-full w-full cursor-pointer appearance-none rounded-[5px] border-[1.5px] border-line-strong bg-surface outline-none checked:border-[#0D9488] checked:bg-[#0D9488] indeterminate:border-[#0D9488] indeterminate:bg-[#0D9488] focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-1 disabled:cursor-default disabled:opacity-60"
      />
      <Check size={13} strokeWidth={3.4} className="pointer-events-none relative hidden peer-checked:block peer-indeterminate:hidden" aria-hidden />
      <Minus size={13} strokeWidth={3.4} className="pointer-events-none relative hidden peer-indeterminate:block" aria-hidden />
    </span>
  )
}

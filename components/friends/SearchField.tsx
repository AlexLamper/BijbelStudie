import { Search, X } from "lucide-react"

export function SearchField({
  value,
  onChange,
  placeholder,
  autoFocus,
}: {
  value: string
  onChange: (value: string) => void
  placeholder: string
  autoFocus?: boolean
}) {
  return (
    <label className="flex h-[52px] items-center gap-3 rounded-[14px] border border-line bg-surface px-4 focus-within:ring-2 focus-within:ring-teal">
      <Search size={20} className="flex-none text-ink-muted" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        autoFocus={autoFocus}
        className="min-w-0 flex-1 border-0 bg-transparent text-[16px] text-ink outline-none placeholder:text-ink-muted"
      />
      {value ? (
        <button type="button" onClick={() => onChange("")} aria-label="Wissen" className="grid h-8 w-8 flex-none place-items-center rounded-full text-ink-muted hover:bg-line-soft">
          <X size={18} />
        </button>
      ) : null}
    </label>
  )
}

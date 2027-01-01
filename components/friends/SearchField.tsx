import { tr } from "../../lib/i18n";
import { Search, X } from "lucide-react"

export function SearchField({
  value,
  onChange,
  placeholder,
}: {
  value: string
  onChange: (value: string) => void
  placeholder: string
}) {
  return (
    <label className="bs-field">
      <Search size={18} className="flex-none text-ink-muted" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="text-ink placeholder:text-ink-muted max-md:!text-[16px]"
      />
      {value ? (
        <button type="button" onClick={() => onChange("")} aria-label={tr("components.friends.SearchField.wissen")} className="-mr-2 grid h-8 w-8 flex-none place-items-center rounded-[10px] text-ink-muted hover:bg-line-soft">
          <X size={18} />
        </button>
      ) : null}
    </label>
  )
}

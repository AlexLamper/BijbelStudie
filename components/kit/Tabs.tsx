"use client";

/**
 * Two tab shapes, one component.
 *
 * `underline` - green label with a 3 px rule under it, on a hairline. For the
 * parts of a page.
 * `segmented` - a grey tray with a white plate behind the active label. For a
 * choice between two or three views of the same thing.
 *
 * `tone="dark"` is the underline on a dark ground: white on the active tab,
 * 60 % white on the rest.
 */

export type TabItem = {
  value: string;
  label: string;
  icon?: React.ReactNode;
  /** Rendered after the label - the PRO badge on Grondtekst, for instance. */
  badge?: React.ReactNode;
};

export default function Tabs({
  items,
  value,
  onChange,
  variant = "underline",
  tone = "light",
  className = "",
}: {
  items: TabItem[];
  value: string;
  onChange: (value: string) => void;
  variant?: "underline" | "segmented";
  tone?: "light" | "dark";
  className?: string;
}) {
  if (variant === "segmented") {
    return (
      <div className={`bs-seg ${className}`}>
        {items.map((item) => {
          const active = item.value === value;
          return (
            <button
              key={item.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(item.value)}
              className={`gap-2 whitespace-nowrap transition-colors${active ? " bs-on" : ""}`}
            >
              {item.icon}
              {item.label}
              {item.badge}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`bs-tabs ${tone === "dark" ? "border-white/15" : ""} ${className}`}>
      {items.map((item) => {
        const active = item.value === value;
        const colour = tone === "dark" ? (active ? "text-white" : "text-white/60 hover:text-white/85") : "";
        return (
          <button
            key={item.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(item.value)}
            className={`inline-flex items-center gap-[6px] whitespace-nowrap transition-colors ${colour}${active ? " bs-on" : ""}`}
          >
            {item.icon}
            {item.label}
            {item.badge}
          </button>
        );
      })}
    </div>
  );
}

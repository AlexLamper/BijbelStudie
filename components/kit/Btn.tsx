import Link from "next/link";

/**
 * The one button of the site: a thick edge underneath that it sinks into when
 * pressed. `p` is the green main button, `s` the white one beside it, `d` white
 * with red type, `bad` solid red, `ok` solid green for a right answer, `t` text
 * only, `off` a plate that cannot be pressed. Metrics live in app/globals.css
 * (`.bs-btn`), so a plain <a> or <button> can take `btn(...)` too.
 */
export type BtnKind = "p" | "s" | "d" | "ok" | "bad" | "t" | "off";
export type BtnSize = "sm" | "md" | "lg";

// Whole class names: Tailwind drops what it cannot read literally.
const KIND: Record<BtnKind, string> = {
  p: "bs-btn-p",
  s: "bs-btn-s",
  d: "bs-btn-d",
  ok: "bs-btn-ok",
  bad: "bs-btn-bad",
  t: "bs-btn-t",
  off: "bs-btn-off",
};
const SIZE: Record<BtnSize, string> = { sm: "bs-btn-sm", md: "", lg: "bs-btn-lg" };

export function btn(kind: BtnKind = "p", size: BtnSize = "md", full = false, className = ""): string {
  return ["bs-btn", KIND[kind], SIZE[size], full ? "bs-btn-full" : "", className].filter(Boolean).join(" ");
}

export function Btn({
  kind = "p",
  size = "md",
  full = false,
  href,
  className = "",
  children,
  type = "button",
  onClick,
  ...rest
}: {
  kind?: BtnKind;
  size?: BtnSize;
  full?: boolean;
  /** Given: a link that looks like the button. */
  href?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const cls = btn(kind, size, full, className);
  if (href) {
    return (
      <Link
        href={href}
        className={cls}
        onClick={onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
        aria-label={rest["aria-label"]}
      >
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls} {...rest}>
      {children}
    </button>
  );
}

export default Btn;

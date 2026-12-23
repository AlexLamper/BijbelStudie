import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

/**
 * Small pieces the three Bronnen pages share. Presentation only: they take
 * numbers and draw them; progress comes from useBronProgress in the caller.
 */

/** The living drawing of each work (components/learn/art/library.ts). */
export const BRON_ART: Record<string, string> = {
  "drie-algemene-belijdenissen": "bronBelijdenissen",
  "nederlandse-geloofsbelijdenis": "bronNgb",
  "heidelbergse-catechismus": "bronHeidelberg",
  "dordtse-leerregels": "bronDordt",
  "kort-begrip": "bronKortBegrip",
  hellenbroek: "bronHellenbroek",
  ledeboer: "bronLedeboer",
  "liturgische-formulieren": "bronFormulieren",
  "christelijke-gebeden": "bronGebeden",
  "kerkorde-dordrecht": "bronKerkorde",
  ziekentroost: "bronZiekentroost",
};

export function pct(read: number, total: number): number {
  return total > 0 ? Math.round((read / total) * 100) : 0;
}

export function ProgressBar({ value, className = "" }: { value: number; className?: string }) {
  return (
    <span aria-hidden className={`bs-bar bs-sm block ${className}`}>
      <i style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </span>
  );
}

export function DoneTag() {
  return (
    <span className="bs-tag bs-teal flex-none">
      <Check size={13} strokeWidth={3} aria-hidden />
      Gelezen
    </span>
  );
}

/** The end of a list row: an arrow (not begun), a bar with percentage, or "Gelezen". */
export function WorkProgressMark({ read, total }: { read: number; total: number }) {
  if (read <= 0) {
    return <ArrowRight size={18} className="flex-none text-ink-faint" aria-label="Nog niet begonnen" />;
  }
  if (read >= total) return <DoneTag />;
  const value = pct(read, total);
  return (
    <span className="inline-flex flex-none items-center gap-[7px]" aria-label={`${value}% gelezen`}>
      <ProgressBar value={value} className="w-11" />
      <span className="bs-small bs-num font-bold">{value}%</span>
    </span>
  );
}

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="bs-meta mb-3.5 inline-flex items-center gap-1.5 font-semibold no-underline hover:text-ink"
    >
      <ArrowLeft size={16} aria-hidden />
      {label}
    </Link>
  );
}

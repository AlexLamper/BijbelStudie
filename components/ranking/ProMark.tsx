import { tr } from "../../lib/i18n";
/**
 * The small "PRO" beside a name on the Ranglijst, raised to the top of the
 * text. The reader's own row is tinted already, so there the plate is white.
 * The twin of the app's pro_mark.dart.
 */
export default function ProMark({ mine = false, className = '-translate-y-[4px]' }: { mine?: boolean; className?: string }) {
  return (
    <span
      className={`inline-flex h-[15px] flex-none items-center rounded-[4.5px] px-[4.5px] text-[9px] font-bold leading-none tracking-[.4px] text-[color:var(--accent-ink)] ${
        mine ? 'bg-surface' : 'bg-[var(--teal-tint)]'
      } ${className}`}
    >{tr("components.ranking.ProMark.pro")}</span>
  );
}

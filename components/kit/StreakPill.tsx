"use client";

import { tr, rich } from "../../lib/i18n";
import { StreakFlame, StreakFrost } from "./StreakIcons";
import { streakMark } from "../../lib/streak";

/**
 * The reading streak as an object instead of a bare number.
 *
 * A number on its own ("2") says nothing about what is being counted, which is
 * why the app replaced its own corner number with a flame pill
 * (`features/dashboard/present/widgets/home_header_actions.dart`,
 * `StreakFlamePill`, RETENTION_PLAN.md §3.1). This is that pill on the web, so
 * both platforms mark the streak the same way: a surface plate with a hairline,
 * an orange flame and the count in bold.
 *
 * The flame is `--warn`, the one orange the palette has and the same orange the
 * streak badges on /profiel already use - so it is not a decorative icon but
 * the mark that identifies which number this is.
 *
 * `withLabel` spells the unit out ("2 dagen op rij") for a surface with room
 * for it; without it the pill is flame + count, for a row of chips.
 *
 * `frozen` is the state where the run is standing on a banked freeze rather
 * than on today's reading (`streakHeldByFreeze`): the flame becomes a frost
 * snowflake, the same swap the app's own pill makes, so the reader can see that
 * the streak is being held and not earned today.
 *
 * At 0 the pill goes quiet instead of disappearing - flame and number in
 * `ink-muted`, the plate unchanged. That is the app's `dormant` state
 * (`StreakFlamePill`, `features/dashboard/present/widgets/home_header_actions.dart`):
 * nothing is going yet, so the mark stops claiming a run, but it keeps its
 * place rather than letting the row it sits in change shape. It is derived from
 * the count instead of passed in, so a caller cannot show a dormant 3 or a
 * live 0.
 */
export default function StreakPill({
  streak,
  withLabel = false,
  frozen = false,
  className = "",
}: {
  streak: number;
  withLabel?: boolean;
  frozen?: boolean;
  className?: string;
}) {
  const days = Math.max(0, Math.floor(streak));
  const word = days === 1 ? tr("components.kit.StreakPill.dag") : tr("components.kit.StreakPill.dagen");
  // Which of the three marks to draw is decided in lib/streak, so this pill and
  // the app's own make the same choice from the same two inputs.
  const mark = streakMark(days, frozen);
  const dormant = mark === "dormant";
  const frost = mark === "frozen";
  const label = dormant
    ? tr("components.kit.StreakPill.nog-geen-reeks")
    : frost
      ? tr("components.kit.StreakPill.reeks-van-bevroren-met-een-vriesdag", { days: days, word: word })
      : tr("components.kit.StreakPill.reeks-van", { days: days, word: word });
  return (
    <span
      aria-label={label}
      title={label}
      className={`inline-flex items-center gap-[5px] whitespace-nowrap rounded-full border border-line bg-surface py-[5px] pl-[8px] pr-[10px] text-[13px] font-bold leading-none ${dormant ? "text-ink-muted" : "text-ink"} ${className}`}
    >
      {frost ? (
        <StreakFrost size={16} style={{ color: "var(--frost)" }} />
      ) : (
        <StreakFlame size={18} quiet={dormant} className={dormant ? "text-ink-muted" : ""} />
      )}
      <span className="tabular-nums">{days}</span>
      {withLabel && <span className="font-semibold text-ink-muted">{rich(tr("components.kit.StreakPill.op-rij"), { word: word })}</span>}
    </span>
  );
}

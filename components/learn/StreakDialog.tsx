'use client';

import { tr } from "../../lib/i18n";
import { StreakFlame, StreakFrost } from '../kit/StreakIcons';
import { Btn } from '../kit/Btn';
import LearnModal from './LearnModal';
import type { LearnState } from './types';

const days = (n: number) => `${n} ${n === 1 ? tr("components.learn.StreakDialog.dag") : tr("components.learn.StreakDialog.dagen")}`;

function freezeLine(freezes: number, holding: boolean): string {
  if (holding) {
    return tr("components.learn.StreakDialog.een-vriesdag-houdt-je-reeks-heel", { freezes: freezes });
  }
  if (freezes > 0) {
    return tr("components.learn.StreakDialog.je-hebt-gespaard-mis-je-een", { freezes: freezes, vriesdagen: freezes === 1 ? tr("components.learn.StreakDialog.vriesdag") : tr("components.learn.StreakDialog.vriesdagen") });
  }
  return tr("components.learn.StreakDialog.nog-geen-vriesdagen-lees-zeven-dagen");
}

/** "Je leesreeks", the website's version of the app's sheet. */
export default function StreakDialog({
  state,
  open,
  onClose,
}: {
  state: Pick<LearnState, 'streak' | 'reeks'>;
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;
  const { streak, reeks } = state;
  const frozen = reeks.freezeHolding && streak > 0;
  return (
    <LearnModal label={tr("components.learn.StreakDialog.je-leesreeks")} width={420} side="right" onClose={onClose}>
      <div className="flex flex-col items-center text-center">
        {frozen ? (
          <StreakFrost size={64} style={{ color: 'var(--frost)' }} />
        ) : (
          <StreakFlame size={76} quiet={streak <= 0} className="text-line-strong" />
        )}
        <p className="bs-eyebrow mt-2">{tr("components.learn.StreakDialog.je-leesreeks")}</p>
        <h2 className="bs-h1 bs-num mt-0.5">{streak > 0 ? tr("components.learn.StreakDialog.op-rij", { streak: days(streak) }) : tr("components.learn.StreakDialog.nog-geen-reeks")}</h2>
        {reeks.best > 0 ? (
          <p className="bs-meta bs-num mt-0.5">
            {streak >= reeks.best ? tr("components.learn.StreakDialog.je-beste-reeks-tot-nu-toe") : tr("components.learn.StreakDialog.beste-reeks", { best: days(reeks.best) })}
          </p>
        ) : null}
      </div>

      <ol className="mt-5 flex gap-2">
        {reeks.week.map((day) => (
          <li key={day.label} className="flex flex-1 flex-col items-center gap-1.5">
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-full ${
                day.done ? 'bg-warn-wash' : day.frozen ? 'bg-[#E0F2FE] dark:bg-[rgba(56,189,248,.16)]' : 'bg-line-soft'
              } ${day.isToday ? 'ring-2 ring-inset ring-flame' : ''}`}
            >
              {day.done ? (
                <StreakFlame size={22} />
              ) : day.frozen ? (
                <StreakFrost size={18} style={{ color: 'var(--frost)' }} />
              ) : null}
              <span className="sr-only">{day.done ? tr("components.learn.StreakDialog.gelezen") : day.frozen ? tr("components.learn.StreakDialog.vriesdag") : tr("components.learn.StreakDialog.niet-gelezen")}</span>
            </span>
            <span className={`text-[12px] font-bold ${day.isToday ? 'text-ink' : 'text-ink-muted'}`}>{day.label}</span>
          </li>
        ))}
      </ol>

      <p className="bs-body mt-5">{tr("components.learn.StreakDialog.elke-dag-een-hoofdstuk-lezen-of")}</p>
      <div className="mt-2.5 flex items-start gap-2">
        <StreakFrost size={16} className="mt-0.5" style={{ color: 'var(--frost)' }} />
        <p className="bs-meta">{freezeLine(reeks.freezes, frozen)}</p>
      </div>
      <Btn full className="mt-5" onClick={onClose}>{tr("components.learn.StreakDialog.verder")}</Btn>
    </LearnModal>
  );
}

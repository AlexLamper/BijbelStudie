'use client';

import { StreakFlame, StreakFrost } from '../kit/StreakIcons';
import { Btn } from '../kit/Btn';
import LearnModal from './LearnModal';
import type { LearnState } from './types';

const days = (n: number) => `${n} ${n === 1 ? 'dag' : 'dagen'}`;

function freezeLine(freezes: number, holding: boolean): string {
  if (holding) {
    return `Een vriesdag houdt je reeks heel voor de dag die je oversloeg. Je hebt er nog ${freezes} over. Lees je vandaag, dan loopt je reeks gewoon door.`;
  }
  if (freezes > 0) {
    return `Je hebt ${freezes} ${freezes === 1 ? 'vriesdag' : 'vriesdagen'} gespaard: mis je een dag, dan blijft je reeks staan. Je krijgt er een bij elke zevende dag op rij.`;
  }
  return 'Nog geen vriesdagen. Lees zeven dagen op rij, dan krijg je er een: die vangt een dag op die je mist.';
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
    <LearnModal label="Je leesreeks" width={420} side="right" onClose={onClose}>
      <div className="flex flex-col items-center text-center">
        {frozen ? (
          <StreakFrost size={64} style={{ color: 'var(--frost)' }} />
        ) : (
          <StreakFlame size={76} quiet={streak <= 0} className="text-line-strong" />
        )}
        <p className="bs-eyebrow mt-2">Je leesreeks</p>
        <h2 className="bs-h1 bs-num mt-0.5">{streak > 0 ? `${days(streak)} op rij` : 'Nog geen reeks'}</h2>
        {reeks.best > 0 ? (
          <p className="bs-meta bs-num mt-0.5">
            {streak >= reeks.best ? 'Je beste reeks tot nu toe' : `Beste reeks: ${days(reeks.best)}`}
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
              <span className="sr-only">{day.done ? 'gelezen' : day.frozen ? 'vriesdag' : 'niet gelezen'}</span>
            </span>
            <span className={`text-[12px] font-bold ${day.isToday ? 'text-ink' : 'text-ink-muted'}`}>{day.label}</span>
          </li>
        ))}
      </ol>

      <p className="bs-body mt-5">Elke dag een hoofdstuk lezen of een les afronden houdt je reeks lopend.</p>
      <div className="mt-2.5 flex items-start gap-2">
        <StreakFrost size={16} className="mt-0.5" style={{ color: 'var(--frost)' }} />
        <p className="bs-meta">{freezeLine(reeks.freezes, frozen)}</p>
      </div>
      <Btn full className="mt-5" onClick={onClose}>Verder</Btn>
    </LearnModal>
  );
}

'use client';

import { Check } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { StreakFlame, StreakFrost } from '../kit/StreakIcons';
import { Btn } from './ui';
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
  const { streak, reeks } = state;
  const frozen = reeks.freezeHolding && streak > 0;
  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[120] bg-slate-900/45" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-[121] w-[calc(100%-2rem)] max-w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-[20px] bg-surface p-6 text-ink shadow-xl outline-none"
        >
          <div className="flex items-center gap-3.5">
            {frozen ? (
              <StreakFrost size={40} className="text-[#0284c7]" />
            ) : (
              <StreakFlame size={40} className={streak > 0 ? 'text-[#ea580c]' : 'text-ink-muted'} />
            )}
            <div>
              <Dialog.Title className="text-[19px] font-bold">Je leesreeks</Dialog.Title>
              <p className="mt-0.5 text-[13px] font-semibold text-teal-dark dark:text-teal-400">
                {streak > 0 ? `${days(streak)} op rij` : 'Nog geen reeks'}
              </p>
              {reeks.best > 0 ? (
                <p className="mt-0.5 text-[12px] text-ink-faint">
                  {streak >= reeks.best ? 'Je beste reeks tot nu toe' : `Beste reeks: ${days(reeks.best)}`}
                </p>
              ) : null}
            </div>
          </div>

          <ol className="mt-5 flex gap-2">
            {reeks.week.map((day) => (
              <li key={day.label} className="flex flex-1 flex-col items-center gap-1.5">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-white ${day.done ? 'bg-teal' : day.frozen ? 'bg-[#0284c7]' : 'bg-line'} ${day.isToday ? 'border-2 border-teal' : ''}`}
                >
                  {day.done ? <Check size={14} strokeWidth={3} /> : day.frozen ? <StreakFrost size={14} /> : null}
                </span>
                <span className={`text-[11px] font-bold ${day.isToday ? 'text-teal-dark dark:text-teal-400' : 'text-ink-faint'}`}>
                  {day.label}
                </span>
              </li>
            ))}
          </ol>

          <p className="mt-5 text-[14px] leading-[1.5] text-ink-muted">
            Elke dag een hoofdstuk lezen of een les afronden houdt je reeks lopend.
          </p>
          <div className="mt-3 flex items-start gap-2">
            <StreakFrost size={16} className="mt-0.5 text-[#0284c7]" />
            <p className="text-[12.5px] leading-[1.5]">{freezeLine(reeks.freezes, frozen)}</p>
          </div>
          <div className="mt-5">
            <Btn onClick={onClose}>Verder</Btn>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

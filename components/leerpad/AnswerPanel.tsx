'use client';

/** The verdict, rising from the bottom, with "Doorgaan" in it. */
import { tr } from "../../lib/i18n";
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Flame, RotateCcw, X } from 'lucide-react';
import { MainButton, SOFT } from './ui';

const PRAISE = [tr("components.leerpad.AnswerPanel.goed-zo"), tr("components.leerpad.AnswerPanel.helemaal-goed"), tr("components.leerpad.AnswerPanel.mooi"), tr("components.leerpad.AnswerPanel.precies"), tr("components.leerpad.AnswerPanel.sterk"), tr("components.leerpad.AnswerPanel.uitstekend")];
const COMFORT = [tr("components.leerpad.AnswerPanel.net-niet"), tr("components.leerpad.AnswerPanel.nog-niet-goed"), tr("components.leerpad.AnswerPanel.bijna"), tr("components.leerpad.AnswerPanel.helaas")];

/** Past its size and back. */
const SPRING: [number, number, number, number] = [0.34, 1.56, 0.64, 1];

export default function AnswerPanel({
  correct,
  seed,
  combo,
  rightAnswer,
  explanation,
  link,
  note,
  buttonLabel,
  busy,
  onNext,
  footer,
}: {
  correct: boolean;
  /** Picks the headline. */
  seed: number;
  combo: number;
  rightAnswer?: string;
  explanation?: string;
  link?: React.ReactNode;
  note?: string;
  buttonLabel: string;
  busy: boolean;
  onNext: () => void;
  footer?: React.ReactNode;
}) {
  const still = useReducedMotion();
  const words = correct ? PRAISE : COMFORT;
  const wash = correct ? 'var(--success-wash)' : 'var(--danger-wash)';
  return (
    <motion.div
      data-panel={correct ? 'ok' : 'bad'}
      initial={still ? false : { height: 0 }}
      animate={{ height: 'auto' }}
      transition={{ duration: 0.32, ease: [0.33, 1, 0.68, 1] }}
      // The shadow falls on the question above, so the box itself does not clip it.
      className="relative z-10 flex-none overflow-hidden rounded-t-[22px] shadow-[0_-4px_24px_rgba(17,24,39,0.12)]"
      style={{ background: `linear-gradient(${wash}, ${wash}), var(--surface)` }}
    >
      <div className="px-5 pb-[max(16px,env(safe-area-inset-bottom))] pt-4">
        <div className="flex gap-3.5">
          <Verdict correct={correct} />
          {/* A long explanation scrolls here, so the button stays on screen. */}
          <div className="max-h-[30dvh] min-w-0 flex-1 overflow-y-auto">
            <div role="status" className="flex min-h-9 items-center gap-3">
              <p className={`text-[18px] font-bold leading-[1.5] tracking-[-0.2px] ${correct ? 'text-success' : 'text-danger-ink'}`}>
                {words[seed % words.length]}
              </p>
              {correct && combo >= 3 ? (
                <motion.span
                  initial={still ? false : { scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.45, ease: SPRING, delay: 0.22 }}
                  className="inline-flex h-[30px] flex-none items-center gap-1 rounded-full bg-surface pl-2 pr-3 text-[13.5px] font-bold"
                >
                  <Flame size={17} className="fill-flame text-flame" aria-hidden />
                  {combo}{tr("components.leerpad.AnswerPanel.op-rij")}</motion.span>
              ) : null}
            </div>
            {!correct && rightAnswer ? (
              <p className="text-[14.5px] leading-[1.45]">
                <span className="text-ink-muted">{tr("components.leerpad.AnswerPanel.goede-antwoord")}</span> <b>{rightAnswer}</b>
              </p>
            ) : null}
            {explanation ? <p className="mt-0.5 text-[14.5px] leading-[1.5]">{explanation}</p> : null}
            {link || note ? (
              <div className="mt-2.5 flex flex-wrap items-center gap-x-3.5 gap-y-2">
                {link}
                {note ? (
                  <p className={`flex items-center gap-1.5 ${SOFT}`}>
                    <RotateCcw size={15} className="flex-none" aria-hidden />
                    {note}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
        <div className="mt-3.5 flex flex-col items-center">
          {footer}
          <MainButton label={buttonLabel} kind={correct ? 'ok' : 'bad'} busy={busy} onClick={onNext} />
        </div>
      </div>
    </motion.div>
  );
}

/** The round mark springs in; a right one throws a few sparks. */
function Verdict({ correct }: { correct: boolean }) {
  const still = useReducedMotion();
  const Icon = correct ? Check : X;
  return (
    <span className="relative h-9 w-9 flex-none">
      {correct && !still
        ? Array.from({ length: 9 }, (_, i) => {
            const angle = (i * 2 * Math.PI) / 9 - Math.PI / 2;
            const reach = 21 + (i % 2 ? 13 : 20);
            return (
              <motion.span
                key={i}
                aria-hidden
                className="absolute left-[15px] top-[15px] h-1.5 w-1.5 rounded-full"
                style={{ background: ['#059669', '#0D9488', '#F4C95D'][i % 3] }}
                initial={{ x: Math.cos(angle) * 18, y: Math.sin(angle) * 18, scale: 1 }}
                animate={{ x: Math.cos(angle) * reach, y: Math.sin(angle) * reach, scale: 0 }}
                transition={{ duration: 0.72, ease: 'easeOut' }}
              />
            );
          })
        : null}
      <motion.span
        initial={still ? false : { scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, ease: SPRING }}
        className={`flex h-9 w-9 items-center justify-center rounded-full text-white ${correct ? 'bg-success-fill' : 'bg-danger'}`}
      >
        <Icon size={22} strokeWidth={3} aria-hidden />
      </motion.span>
    </span>
  );
}

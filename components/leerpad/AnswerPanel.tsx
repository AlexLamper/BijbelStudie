'use client';

/** The verdict, rising from the bottom, with "Doorgaan" in it. */
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Flame, RotateCcw, X } from 'lucide-react';
import { BAD_FILL, BAD_TEXT, MainButton, OK_FILL, OK_TEXT } from './ui';

const PRAISE = ['Goed zo!', 'Helemaal goed!', 'Mooi!', 'Precies!', 'Sterk!', 'Uitstekend!'];
const COMFORT = ['Net niet', 'Nog niet goed', 'Bijna', 'Helaas'];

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
  return (
    <motion.div
      data-panel={correct ? 'ok' : 'bad'}
      initial={still ? false : { height: 0 }}
      animate={{ height: 'auto' }}
      transition={{ duration: 0.32, ease: [0.33, 1, 0.68, 1] }}
      // The shadow falls on the question above, so the box itself does not clip it.
      className={`relative z-10 flex-none overflow-hidden rounded-t-[22px] shadow-[0_-4px_24px_rgba(17,24,39,0.12)] ${
        correct ? 'bg-[#ECFDF5] dark:bg-[#10312A]' : 'bg-surface'
      }`}
    >
      <div className="px-5 pb-[max(16px,env(safe-area-inset-bottom))] pt-[18px]">
        <div role="status" className="flex items-center gap-3">
          <Verdict correct={correct} />
          <p className={`min-w-0 flex-1 text-[length:calc(21*var(--u,1px))] font-bold leading-[1.2] tracking-[-0.5px] ${correct ? OK_TEXT : BAD_TEXT}`}>
            {words[seed % words.length]}
          </p>
          {correct && combo >= 3 ? (
            <motion.span
              initial={still ? false : { scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 14, delay: 0.22 }}
              className="flex flex-none items-center gap-1 rounded-full bg-surface py-1.5 pl-2 pr-3 text-[length:calc(14*var(--u,1px))] font-bold text-ink"
            >
              <Flame size={18} className="fill-[#EA580C] text-[#EA580C]" aria-hidden />
              {combo} op rij
            </motion.span>
          ) : null}
        </div>
        {/* A long explanation scrolls here, so the button stays on screen. */}
        <div className="max-h-[30dvh] overflow-y-auto">
          {!correct && rightAnswer ? (
            <div className="mt-3">
              <p className="text-[length:calc(12*var(--u,1px))] font-bold text-ink-muted">Goede antwoord</p>
              <p className="mt-0.5 text-[length:calc(16*var(--u,1px))] font-semibold leading-[1.35] text-ink">{rightAnswer}</p>
            </div>
          ) : null}
          {explanation ? <p className="mt-2.5 text-[length:calc(15*var(--u,1px))] leading-[1.45] text-ink">{explanation}</p> : null}
          {link ? <div className="mt-2.5">{link}</div> : null}
          {note ? (
            <p className="mt-2.5 flex items-center gap-1.5 text-[length:calc(12*var(--u,1px))] text-ink-muted">
              <RotateCcw size={16} className="flex-none" aria-hidden />
              {note}
            </p>
          ) : null}
        </div>
        <div className="mt-4">
          {footer}
          <MainButton label={buttonLabel} busy={busy} onClick={onNext} />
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
    <span className="relative flex-none">
      {correct && !still
        ? Array.from({ length: 9 }, (_, i) => {
            const angle = (i * 2 * Math.PI) / 9 - Math.PI / 2;
            const reach = 21 + (i % 2 ? 13 : 20);
            return (
              <motion.span
                key={i}
                aria-hidden
                className="absolute left-[18px] top-[18px] h-1.5 w-1.5 rounded-full"
                style={{ background: ['#059669', '#0D9488', '#EA580C'][i % 3] }}
                initial={{ x: Math.cos(angle) * 21, y: Math.sin(angle) * 21, scale: 1 }}
                animate={{ x: Math.cos(angle) * reach, y: Math.sin(angle) * reach, scale: 0 }}
                transition={{ duration: 0.72, ease: 'easeOut' }}
              />
            );
          })
        : null}
      <motion.span
        initial={still ? false : { scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 13 }}
        className={`flex h-[42px] w-[42px] items-center justify-center rounded-full text-white ${correct ? OK_FILL : BAD_FILL}`}
      >
        <Icon size={27} strokeWidth={3} aria-hidden />
      </motion.span>
    </span>
  );
}

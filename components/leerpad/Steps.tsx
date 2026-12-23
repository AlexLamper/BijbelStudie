'use client';

/** The steps that only tell or ask for words: info, outline, read, reflect. */
import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Step } from '../../lib/leerpad/types';
import { PassageCard, ReaderControls } from './Verses';
import { selectFeel } from './sound';
import { CARD, FOCUS, LessonIcon, Title } from './ui';

type Of<T extends Step['t']> = Extract<Step, { t: T }>;

export function Info({ step }: { step: Of<'info'> }) {
  return (
    <div>
      <Title>{step.title}</Title>
      {step.body ? <p className="mt-3 text-[length:calc(17*var(--u,1px))] leading-[1.55] text-ink-muted">{step.body}</p> : null}
      {step.facts?.length ? (
        <dl className={`${CARD} mt-[18px] divide-y divide-line px-4 py-1`}>
          {step.facts.map((fact) => (
            <div key={fact.label} className="flex items-center gap-3.5 py-[calc(13*var(--u,1px))]">
              <span className="flex h-[calc(42*var(--u,1px))] w-[calc(42*var(--u,1px))] flex-none items-center justify-center rounded-[12px] bg-line-soft text-ink-muted">
                <LessonIcon name={fact.icon} size={21} className="h-[calc(21*var(--u,1px))] w-[calc(21*var(--u,1px))]" />
              </span>
              <div className="min-w-0 flex-1">
                <dt className="text-[length:calc(12*var(--u,1px))] leading-[1.45] text-ink-muted">{fact.label}</dt>
                <dd className="mt-px text-[length:calc(16*var(--u,1px))] font-semibold leading-[1.3] text-ink">{fact.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      ) : null}
      {(step.passages ?? []).map((p, i) => (
        <div key={i} className="mt-3.5">
          <PassageCard passage={p} />
        </div>
      ))}
      {step.source ? <p className="mt-3.5 text-[length:calc(12*var(--u,1px))] leading-[1.45] text-ink-faint">{step.source}</p> : null}
    </div>
  );
}

const lengthOf = (range: string) => {
  const n = (range.match(/\d+/g) ?? []).map(Number);
  return n.length < 2 ? 1 : Math.min(200, Math.max(1, n[1] - n[0] + 1));
};

/** The book as a road of parts: a bar shows how long each is, a tap opens one. */
export function Outline({ step, chapter }: { step: Of<'outline'>; chapter: number }) {
  const [open, setOpen] = useState(step.current);
  const tap = (i: number) => {
    selectFeel();
    setOpen(i);
  };
  return (
    <div>
      <Title>{step.title}</Title>
      {step.body ? <p className="mt-2.5 text-[length:calc(15*var(--u,1px))] leading-[1.5] text-ink-muted">{step.body}</p> : null}
      <div className="mt-[18px] flex h-[calc(46*var(--u,1px))] gap-1">
        {step.parts.map((part, i) => (
          <button
            key={i}
            type="button"
            onClick={() => tap(i)}
            aria-label={`${part.title}, hoofdstuk ${part.range}`}
            aria-pressed={i === open}
            style={{ flexGrow: lengthOf(part.range) + 1 }}
            className={`min-w-0 basis-0 overflow-hidden whitespace-nowrap text-[length:calc(14*var(--u,1px))] font-bold transition-colors duration-200 ${FOCUS} ${
              i === open ? 'bg-ink-muted text-surface' : 'bg-line text-ink-muted'
            } ${i === 0 ? 'rounded-l-[14px]' : 'rounded-l-[5px]'} ${i === step.parts.length - 1 ? 'rounded-r-[14px]' : 'rounded-r-[5px]'}`}
          >
            {part.range}
          </button>
        ))}
      </div>
      <p className="mb-3.5 mt-1.5 text-[length:calc(12*var(--u,1px))] text-ink-faint">Hoofdstukken</p>
      {step.parts.map((part, i) => (
        <button
          key={i}
          type="button"
          onClick={() => tap(i)}
          aria-expanded={i === open}
          className={`flex w-full items-stretch gap-3.5 rounded-[12px] text-left ${FOCUS}`}
        >
          <span className="flex flex-col items-center">
            <span
              className={`flex h-[calc(44*var(--u,1px))] w-[calc(44*var(--u,1px))] flex-none items-center justify-center rounded-full ${
                i === open ? 'bg-ink-muted text-surface' : 'bg-line text-ink-muted'
              }`}
            >
              <LessonIcon name={part.icon} size={22} className="h-[calc(22*var(--u,1px))] w-[calc(22*var(--u,1px))]" />
            </span>
            <span className={`my-1 w-[calc(3*var(--u,1px))] flex-1 ${i === step.parts.length - 1 ? '' : 'bg-line'}`} />
          </span>
          <span className="block min-w-0 flex-1 pb-[18px] pt-[3px]">
            <span className="block text-[length:calc(17*var(--u,1px))] font-semibold text-ink">{part.title}</span>
            <span className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[length:calc(12*var(--u,1px))] leading-[1.45]">
              <span className="text-ink-muted">Hoofdstuk {part.range.replace('-', ' t/m ')}</span>
              {i === step.current ? <span className="font-bold text-ink">Je bent hier: hoofdstuk {chapter}</span> : null}
            </span>
            <AnimatePresence initial={false}>
              {i === open && part.desc ? (
                <motion.span
                  className="block overflow-hidden"
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  exit={{ height: 0 }}
                  transition={{ duration: 0.22 }}
                >
                  <span className="block pt-1.5 text-[length:calc(15*var(--u,1px))] leading-[1.45] text-ink-muted">{part.desc}</span>
                </motion.span>
              ) : null}
            </AnimatePresence>
          </span>
        </button>
      ))}
    </div>
  );
}

export function Read({ step }: { step: Of<'read'> }) {
  return (
    <div>
      <Title>Lees zelf</Title>
      {step.wise ? <p className="mt-2.5 text-[length:calc(15*var(--u,1px))] leading-[1.5] text-ink-muted">{step.wise}</p> : null}
      <div className="mt-4">
        <ReaderControls />
      </div>
      {step.passages.map((p, i) => (
        <div key={i} className="mt-3">
          <PassageCard passage={p} />
        </div>
      ))}
    </div>
  );
}

export function Reflect({ step, value, onChange }: { step: Of<'reflect'>; value: string; onChange: (text: string) => void }) {
  return (
    <div>
      <Title>{step.q}</Title>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        maxLength={2000}
        aria-label={step.q}
        autoCapitalize="sentences"
        placeholder="Schrijf op wat je bijblijft (mag ook leeg blijven)"
        className="mt-4 block min-h-[calc(132*var(--u,1px))] w-full resize-y rounded-[12px] border border-line bg-surface px-4 py-3.5 text-[length:calc(16*var(--u,1px))] leading-[1.5] text-ink outline-none placeholder:text-[length:calc(14*var(--u,1px))] placeholder:text-ink-muted focus:border-teal focus:ring-1 focus:ring-teal"
      />
      <p className="mt-2 text-[length:calc(12*var(--u,1px))] leading-[1.45] text-ink-muted">Wat je opschrijft vind je terug bij Notities.</p>
    </div>
  );
}

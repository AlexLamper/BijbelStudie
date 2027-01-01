'use client';

/** The steps that only tell or ask for words: info, outline, read, reflect. */
import { tr, rich } from "../../lib/i18n";
import React, { useState } from 'react';
import type { Step } from '../../lib/leerpad/types';
import { PathArt } from '../learn/art/PathArt';
import { artForChapter } from '../learn/art/artFor';
import { PassageCard, useReader } from './Verses';
import { selectFeel } from './sound';
import { LessonIcon, SOFT, Stage, TEXT, TITLE, TWO } from './ui';

type Of<T extends Step['t']> = Extract<Step, { t: T }>;

export function Info({ step, stage, chapter, first }: { step: Of<'info'>; stage?: string; chapter: number; first: boolean }) {
  const { book } = useReader();
  const art = first ? artForChapter(book, chapter)?.names[0] : undefined;
  const passages = step.passages ?? [];
  const aside = !!step.facts?.length || passages.length > 0;
  return (
    <div className={aside ? TWO : ''}>
      <div className="min-w-0">
        <Stage>{stage}</Stage>
        <h1 className={`mt-1 ${TITLE}`}>{step.title}</h1>
        {step.body ? <p className={`mt-2 ${TEXT}`}>{step.body}</p> : null}
        {art ? <PathArt name={art} size={148} className="mx-auto mt-[18px]" /> : null}
      </div>
      {aside ? (
        <div className="min-w-0 space-y-3.5">
          {step.facts?.length ? (
            <dl className="bs-card bs-rows px-[18px] py-1">
              {step.facts.map((fact) => (
                <div key={fact.label} className="bs-row py-[13px]">
                  <span className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-[12px] bg-line-soft text-ink-muted">
                    <LessonIcon name={fact.icon} size={19} />
                  </span>
                  <div className="min-w-0">
                    <dt className="bs-small">{fact.label}</dt>
                    <dd className="mt-px text-[15px] font-semibold leading-[1.35]">{fact.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          ) : null}
          {passages.map((p, i) => (
            <PassageCard key={i} passage={p} />
          ))}
          {step.source ? <p className="bs-small">{step.source}</p> : null}
        </div>
      ) : step.source ? (
        <p className="bs-small mt-3.5">{step.source}</p>
      ) : null}
    </div>
  );
}

const lengthOf = (range: string) => {
  const n = (range.match(/\d+/g) ?? []).map(Number);
  return n.length < 2 ? 1 : Math.min(200, Math.max(1, n[1] - n[0] + 1));
};

const PART_ON = 'bg-teal-dark text-white';
const PART_OFF = 'bg-line text-ink-muted';

/** The book as a road of parts: a bar shows how long each is, a tap opens one. */
export function Outline({ step, stage, chapter }: { step: Of<'outline'>; stage?: string; chapter: number }) {
  const [open, setOpen] = useState(step.current);
  const last = step.parts.length - 1;
  const tap = (i: number) => {
    selectFeel();
    setOpen(i);
  };
  return (
    <div className={TWO}>
      <div className="min-w-0">
        <Stage>{stage}</Stage>
        <h1 className={`mt-1 ${TITLE}`}>{step.title}</h1>
        {step.body ? <p className={`mt-2 ${TEXT}`}>{step.body}</p> : null}
        <div className="mt-[18px] flex h-9 gap-1">
          {step.parts.map((part, i) => (
            <button
              key={i}
              type="button"
              onClick={() => tap(i)}
              aria-label={tr("components.leerpad.Steps.hoofdstuk", { title: part.title, range: part.range })}
              aria-pressed={i === open}
              style={{ flexGrow: lengthOf(part.range) + 1 }}
              className={`min-w-0 basis-0 overflow-hidden whitespace-nowrap text-center text-[13px] font-bold transition-colors duration-200 ${
                i === open ? PART_ON : PART_OFF
              } ${i === 0 ? 'rounded-l-[11px]' : 'rounded-l-[5px]'} ${i === last ? 'rounded-r-[11px]' : 'rounded-r-[5px]'}`}
            >
              {part.range}
            </button>
          ))}
        </div>
        <p className="bs-small mt-1.5">{tr("components.leerpad.Steps.hoofdstukken")}</p>
      </div>
      <div className="bs-card px-[18px] pb-1 pt-3.5">
        {step.parts.map((part, i) => (
          <button key={i} type="button" onClick={() => tap(i)} aria-expanded={i === open} className="flex w-full items-stretch gap-3 text-left">
            <span className="flex flex-col items-center">
              <span
                aria-hidden
                className={`flex h-[34px] w-[34px] flex-none items-center justify-center rounded-full text-[15px] font-bold tabular-nums transition-colors duration-200 ${i === open ? PART_ON : PART_OFF}`}
              >
                {i + 1}
              </span>
              <span className={`my-[3px] w-[3px] flex-1 rounded-full ${i === last ? '' : 'bg-line'}`} />
            </span>
            <span className="min-w-0 flex-1 pb-3.5">
              <span className="block text-[15px] font-bold leading-[1.3]">{part.title}</span>
              <span className="bs-small flex flex-wrap gap-x-2">
                <span>{rich(tr("components.leerpad.Steps.hoofdstuk-2"), { m: part.range.replace('-', tr("components.leerpad.Steps.t-m")) })}</span>
                {i === step.current ? <span className="font-medium text-ink-body">{rich(tr("components.leerpad.Steps.je-bent-hier-hoofdstuk"), { chapter: chapter })}</span> : null}
              </span>
              {part.desc ? (
                <span aria-hidden={i !== open} className={`grid transition-[grid-template-rows] duration-[220ms] ease-[ease] ${i === open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <span className="min-h-0 overflow-hidden">
                    <span className={`block pt-1 ${SOFT}`}>{part.desc}</span>
                  </span>
                </span>
              ) : null}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function Read({ step, stage }: { step: Of<'read'>; stage?: string }) {
  return (
    <div>
      <Stage>{stage}</Stage>
      <div className="mb-3.5 mt-1">
        <h1 className={TITLE}>{tr("components.leerpad.Steps.lees-zelf")}</h1>
        {step.wise ? <p className={`mt-[3px] ${SOFT}`}>{step.wise}</p> : null}
      </div>
      <div className="space-y-3">
        {step.passages.map((p, i) => (
          <PassageCard key={i} passage={p} className="px-[22px] pb-[18px] pt-3.5" />
        ))}
      </div>
    </div>
  );
}

export function Reflect({ step, stage, value, onChange }: { step: Of<'reflect'>; stage?: string; value: string; onChange: (text: string) => void }) {
  return (
    <div>
      <Stage>{stage}</Stage>
      <h1 className={`mt-1 ${TITLE}`}>{step.q}</h1>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={5}
        maxLength={2000}
        aria-label={step.q}
        autoCapitalize="sentences"
        placeholder={tr("components.leerpad.Steps.schrijf-op-wat-je-bijblijft-mag")}
        className="mt-3.5 block w-full resize-y rounded-[14px] border border-line-strong bg-surface px-3.5 py-3 text-[15px] leading-[1.5] text-ink !outline-none placeholder:text-[14.5px] placeholder:text-ink-muted focus:border-teal focus:shadow-[0_0_0_3px_var(--teal-tint)] max-md:text-[16px]"
      />
      <p className={`mt-2 ${SOFT}`}>{tr("components.leerpad.Steps.wat-je-opschrijft-vind-je-terug")}</p>
    </div>
  );
}

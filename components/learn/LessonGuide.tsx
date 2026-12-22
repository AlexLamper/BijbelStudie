'use client';

import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { BookOpen, Check, Play, X } from 'lucide-react';
import type { LessonGuide as Guide } from '../../lib/leerpad/server';
import { PathArt } from './art/PathArt';
import { artForSubtitle } from './art/artFor';
import { Btn, Card, Eyebrow } from './ui';
import type { LearnNode, LearnState } from './types';

function Heading({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-2.5 mt-[22px] text-[18px] font-bold text-ink">{children}</h3>;
}

function Line({ leading, title, text }: { leading: React.ReactNode; title: string; text: string }) {
  return (
    <Card className="mb-2 flex items-center gap-2.5 !px-3 !py-[11px]">
      <span className="flex w-[26px] flex-none justify-center font-bold text-ink-muted">{leading}</span>
      <span className="min-w-0">
        <b className="block text-[15px] text-ink">{title}</b>
        <span className="block text-[13px] leading-[1.35] text-ink-muted">{text}</span>
      </span>
    </Card>
  );
}

/** Where in the book the lesson is, what it goes through and what helps to know. */
export default function LessonGuide({
  state,
  onClose,
  onStart,
}: {
  state: LearnState;
  onClose: () => void;
  onStart: (node: LearnNode) => void;
}) {
  const study = state.study!;
  const top = state.top!;
  const [guide, setGuide] = useState<Guide | null | undefined>(undefined);

  useEffect(() => {
    let live = true;
    fetch(`/api/v1/learn/guide?studie=${study.id}&day=${top.day ?? 0}`)
      .then((r) => (r.ok ? r.json() : { guide: null }))
      .then((data) => live && setGuide(data.guide))
      .catch(() => live && setGuide(null));
    return () => {
      live = false;
    };
  }, [study.id, top.day]);

  const lesson = state.nodes.find((n) => n.kind === 'lesson' && n.day === top.day);
  const current = state.nodes.find((n) => n.id === state.currentId);
  const art = artForSubtitle(lesson?.subtitle ?? top.eyebrow).names[0];

  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[110] bg-slate-900/45" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-[111] flex flex-col bg-background text-ink outline-none md:inset-auto md:left-1/2 md:top-1/2 md:h-[min(860px,calc(100dvh-2rem))] md:w-[480px] md:-translate-x-1/2 md:-translate-y-1/2 md:overflow-hidden md:rounded-[20px] md:shadow-xl"
        >
          <div className="flex-none p-2">
            <button type="button" onClick={onClose} aria-label="Sluiten" className="flex h-11 w-11 items-center justify-center rounded-btn text-ink-muted hover:bg-line-soft">
              <X size={24} />
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-6">
            <div className="flex justify-center">
              <PathArt name={art} awake size={168} />
            </div>
            <Eyebrow className="mt-3 text-center">{top.eyebrow}</Eyebrow>
            <Dialog.Title className="mt-1 text-center text-[24px] font-bold leading-tight">{top.title}</Dialog.Title>
            <div className="mt-5 h-0.5 bg-line" />
            {guide?.outline ? (
              <>
                <Heading>Waar je bent in het boek</Heading>
                {guide.outline.parts.map((part, i, all) => {
                  const now = i === guide.outline!.current;
                  const past = i < guide.outline!.current;
                  return (
                    <div key={part.title} className="flex gap-2.5">
                      <div className="flex w-[26px] flex-none flex-col items-center">
                        <span
                          className={`mb-[3px] flex flex-none items-center justify-center rounded-full text-white ${now ? 'mt-0.5 h-[18px] w-[18px]' : 'mt-[5px] h-3 w-3'} ${now || past ? 'bg-teal' : 'bg-line-strong'}`}
                        >
                          {past ? <Check size={9} strokeWidth={4} /> : null}
                        </span>
                        {i < all.length - 1 ? <span className={`w-0.5 flex-1 ${past ? 'bg-teal' : 'bg-line-strong'}`} /> : null}
                      </div>
                      <div className="pb-3.5">
                        <b className={`block text-[15px] ${now ? 'text-teal-dark dark:text-teal-400' : 'text-ink'}`}>{part.title}</b>
                        <span className="block text-[13px] text-ink-muted">Hoofdstuk {part.range.replace('-', ' tot en met ')}</span>
                        {now && part.desc ? <span className="mt-[3px] block text-[14px] text-ink-muted">{part.desc}</span> : null}
                      </div>
                    </div>
                  );
                })}
              </>
            ) : null}
            {guide?.scenes.length ? (
              <>
                <Heading>Dit ga je leren</Heading>
                {guide.scenes.map((s, i) => <Line key={s.ref} leading={i + 1} title={s.title} text={s.ref} />)}
              </>
            ) : null}
            {guide?.facts.length ? (
              <>
                <Heading>Goed om te weten</Heading>
                {guide.facts.map((f) => <Line key={f.label} leading={<BookOpen size={18} />} title={f.label} text={f.value} />)}
              </>
            ) : null}
            {guide === null ? (
              <>
                <Heading>Waar je bent</Heading>
                <Line leading={<BookOpen size={18} />} title={study.title} text={`${state.lessonsDone} van ${study.lessonCount} lessen klaar`} />
              </>
            ) : null}
          </div>
          {current && !(current.kind === 'chest' && current.state === 'done') ? (
            <div className="flex-none px-5 pb-4 pt-2">
              <Btn raised onClick={() => onStart(current)}>
                <Play size={17} fill="currentColor" /> {current.button}
              </Btn>
            </div>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

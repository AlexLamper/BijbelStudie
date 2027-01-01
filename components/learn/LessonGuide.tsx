'use client';

import { refLabel } from "../../lib/i18n/books";
import { tr, rich } from "../../lib/i18n";
import { useEffect, useState } from 'react';
import { Play } from 'lucide-react';
import type { LessonGuide as Guide } from '../../lib/leerpad/server';
import { Btn } from '../kit/Btn';
import { PathArt } from './art/PathArt';
import { artForSubtitle } from './art/artFor';
import LearnModal from './LearnModal';
import type { LearnNode, LearnState } from './types';

function Heading({ children }: { children: React.ReactNode }) {
  return <h3 className="bs-h3 mb-1 mt-[18px]">{children}</h3>;
}

function Num({ n, look }: { n: number; look: string }) {
  return (
    <span className={`bs-num flex h-6 w-6 flex-none items-center justify-center rounded-full text-[12px] font-bold ${look}`}>{n}</span>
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
    <LearnModal label={tr("components.learn.LessonGuide.over-deze-les")} onClose={onClose} className="flex flex-col !overflow-hidden !p-0">
      <div className="min-h-0 flex-1 overflow-y-auto px-6 pt-6 [scrollbar-width:thin]">
        <PathArt name={art} size={132} className="mx-auto" />
        <p className="bs-eyebrow mt-2 text-center">{top.eyebrow}</p>
        <h2 className="bs-h1 mb-4 mt-0.5 text-center">{refLabel(top.title)}</h2>
        {guide?.outline ? (
          <>
            <Heading>{tr("components.learn.LessonGuide.waar-je-bent-in-het-boek")}</Heading>
            <div className="bs-rows">
              {guide.outline.parts.map((part, i) => {
                const now = i === guide.outline!.current;
                const past = i < guide.outline!.current;
                return (
                  <div key={part.title} className="py-[9px]">
                    <div className={`bs-row ${now ? 'font-bold text-link' : ''}`} aria-current={now ? 'step' : undefined}>
                      <Num n={i + 1} look={now ? 'bg-teal text-white' : past ? 'bg-teal-tint text-link' : 'bg-line-soft text-ink-muted'} />
                      <span className="min-w-0 flex-1">{part.title}</span>
                      <span className="bs-small bs-num font-normal">{part.range.replace('-', tr("components.learn.LessonGuide.t-m"))}</span>
                    </div>
                    {now && part.desc ? <p className="bs-meta mt-0.5 pl-9">{part.desc}</p> : null}
                  </div>
                );
              })}
            </div>
          </>
        ) : null}
        {guide?.scenes.length ? (
          <>
            <Heading>{tr("components.learn.LessonGuide.dit-ga-je-leren")}</Heading>
            <div className="bs-rows">
              {guide.scenes.map((s, i) => (
                <div key={s.ref} className="bs-row py-[9px]">
                  <Num n={i + 1} look="bg-line-soft text-ink-muted" />
                  <span className="min-w-0 flex-1">{s.title}</span>
                  <span className="bs-small bs-num">{refLabel(s.ref)}</span>
                </div>
              ))}
            </div>
          </>
        ) : null}
        {guide?.facts.length ? (
          <>
            <Heading>{tr("components.learn.LessonGuide.goed-om-te-weten")}</Heading>
            <div className="bs-rows">
              {guide.facts.map((f) => (
                <div key={f.label} className="py-[9px]">
                  <span className="block font-bold">{f.label}</span>
                  <span className="bs-meta block">{f.value}</span>
                </div>
              ))}
            </div>
          </>
        ) : null}
        {guide === null ? (
          <>
            <Heading>{tr("components.learn.LessonGuide.waar-je-bent")}</Heading>
            <p className="bs-meta">{rich(tr("components.learn.LessonGuide.van-lessen-klaar"), { title: refLabel(study.title), lessonsDone: state.lessonsDone, lessonCount: study.lessonCount })}</p>
          </>
        ) : null}
      </div>
      <div className="flex-none px-6 pb-6 pt-3.5">
        {current && !(current.kind === 'chest' && current.state === 'done') ? (
          <Btn full onClick={() => onStart(current)}>
            {current.kind === 'chest' ? null : <Play size={16} fill="currentColor" aria-hidden />}
            {current.button}
          </Btn>
        ) : null}
      </div>
    </LearnModal>
  );
}

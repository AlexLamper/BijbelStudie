'use client';

import { tr, rich } from "../../lib/i18n";
import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Flame,
  Pause,
  Play,
  Trophy,
  Type,
  X,
  Zap,
} from 'lucide-react';

const TEAL = '#0D9488';
/* Neutrals as CSS variables so the demo follows dark mode. The `--lp-*` set
   comes from LP_THEME_VARS on the landing page root; the fallbacks are the
   light values these always had. */
const TEAL_TEXT = 'var(--lp-teal-text, #0F766E)';
const TEXT = 'var(--ink)';
const MUTED = 'var(--lp-muted, #4B5563)';
const FAINT = 'var(--ink-faint)';
const BORDER = 'var(--line)';

/** Everything the demo shows: one lesson of the app's "Mijn pad". */
export type DemoLesson = {
  book: string;
  chapter: number;
  title: string;
  context: { title: string; body: string; facts: { label: string; value: string }[] };
  story: { title: string; reference: string; beats: string[] };
  read: { cue: string; translation: string; reference: string; verses: { n: number; text: string }[] };
  quiz: { question: string; answers: string[]; correct: number; explanation: string };
  depth: { title: string; body: string; reference: string };
  reflection: { question: string; sample: string };
  xp: number;
  streak: number;
};

type FrameKey = 'context' | 'story' | 'read' | 'quiz' | 'depth' | 'reflect' | 'done';

/** The stages of a lesson in the order the app runs them, plus the reward. */
const FRAMES: FrameKey[] = ['context', 'story', 'read', 'quiz', 'depth', 'reflect', 'done'];

const STEP_LABEL: Record<FrameKey, string> = {
  context: tr("components.landing.StudyFlowDemo.context"),
  story: tr("components.landing.StudyFlowDemo.verhaallijn"),
  read: tr("components.landing.StudyFlowDemo.lezen"),
  quiz: tr("components.landing.StudyFlowDemo.begrip"),
  depth: tr("components.landing.StudyFlowDemo.verdieping"),
  reflect: tr("components.landing.StudyFlowDemo.toepassing"),
  done: tr("components.landing.StudyFlowDemo.afgerond"),
};

/** What each step is for, in the path beside the frame. */
const STEP_BLURB: Record<FrameKey, string> = {
  context: tr("components.landing.StudyFlowDemo.wie-waar-en-wanneer-voordat-je"),
  story: tr("components.landing.StudyFlowDemo.loop-in-korte-scenes-mee-door"),
  read: tr("components.landing.StudyFlowDemo.het-bijbelgedeelte-zelf"),
  quiz: tr("components.landing.StudyFlowDemo.korte-vragen-heb-je-het-begrepen"),
  depth: tr("components.landing.StudyFlowDemo.een-laag-dieper-met-verwijzingen"),
  reflect: tr("components.landing.StudyFlowDemo.een-vraag-voor-jou"),
  done: '',
};

/** How long each frame stays. The ones with something happening in them get longer. */
const DWELL: Record<FrameKey, number> = {
  context: 3200,
  story: 3800,
  read: 3200,
  quiz: 4200,
  depth: 3200,
  reflect: 3800,
  done: 3400,
};

/* Local keyframes: the landing page ships no animation library, and these are
   only ever used inside this frame. All behind the reduced-motion query. */
const CSS = `
@keyframes lp-demo-enter { from { opacity: 0; transform: translateX(56px); } to { opacity: 1; transform: none; } }
@keyframes lp-demo-bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes lp-demo-caret { 50% { opacity: 0; } }
@keyframes lp-demo-pop { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: no-preference) {
  .lp-demo-enter { animation: lp-demo-enter 420ms cubic-bezier(0.16, 1, 0.3, 1) both; }
  .lp-demo-bar { animation: lp-demo-bar linear both; transform-origin: left; }
  .lp-demo-caret { animation: lp-demo-caret 1s steps(1) infinite; }
  .lp-demo-pop { animation: lp-demo-pop 360ms cubic-bezier(0.16, 1, 0.3, 1) both; }
}
`;

/* ─── The frames ─────────────────────────────────────────────── */

function Stage({ eyebrow, title, children }: { eyebrow: string; title?: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-[32rem] px-5 pt-1">
      <p className="text-[10px] font-bold uppercase tracking-[0.14em]" style={{ color: TEAL_TEXT }}>
        {eyebrow}
      </p>
      {title && (
        <h3 className="mt-1.5 text-[16px] font-bold leading-snug sm:text-[18px]" style={{ color: TEXT }}>
          {title}
        </h3>
      )}
      {children}
    </div>
  );
}

const CARD = 'rounded-xl border bg-surface';

function ContextFrame({ lesson }: { lesson: DemoLesson }) {
  return (
    <Stage eyebrow={tr("components.landing.StudyFlowDemo.context")} title={lesson.context.title}>
      <p className="mt-2 text-[12.5px] leading-relaxed" style={{ color: MUTED }}>
        {lesson.context.body}
      </p>
      <dl className="mt-3 space-y-2">
        {lesson.context.facts.map((fact) => (
          <div key={fact.label} className={`${CARD} px-3 py-2`} style={{ borderColor: BORDER }}>
            <dt className="text-[10px] font-bold uppercase tracking-wider" style={{ color: TEAL_TEXT }}>
              {fact.label}
            </dt>
            <dd className="text-[12px] leading-snug" style={{ color: TEXT }}>
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    </Stage>
  );
}

function StoryFrame({ lesson }: { lesson: DemoLesson }) {
  return (
    <Stage eyebrow={tr("components.landing.StudyFlowDemo.verhaallijn")} title={lesson.story.title}>
      <p className="mt-0.5 text-[11px]" style={{ color: MUTED }}>
        {lesson.story.reference}
      </p>
      <ol className="mt-3">
        {lesson.story.beats.map((beat, i) => (
          <li key={beat} className="lp-demo-pop relative flex gap-3 pb-2.5" style={{ animationDelay: `${i * 650}ms` }}>
            {i < lesson.story.beats.length - 1 && (
              <span aria-hidden className="absolute bottom-0 left-[9px] top-6 w-0.5" style={{ backgroundColor: 'rgba(13,148,136,0.3)' }} />
            )}
            <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full text-[10px] font-bold text-white" style={{ backgroundColor: TEAL }}>
              {i + 1}
            </span>
            <span className={`${CARD} px-3 py-2 text-[12px] leading-relaxed`} style={{ borderColor: BORDER, color: TEXT }}>
              {beat}
            </span>
          </li>
        ))}
      </ol>
    </Stage>
  );
}

function ReadFrame({ lesson }: { lesson: DemoLesson }) {
  return (
    <Stage eyebrow={tr("components.landing.StudyFlowDemo.lezen")} title={lesson.read.reference}>
      <p className="mt-1 flex items-start gap-1.5 text-[12px]" style={{ color: MUTED }}>
        <BookOpen size={13} className="mt-0.5 flex-none" style={{ color: TEAL }} aria-hidden />
        {lesson.read.cue}
      </p>
      <div className={`${CARD} mt-3 space-y-2 px-4 py-3 font-serif text-[13.5px] leading-[1.7]`} style={{ borderColor: BORDER, color: TEXT }}>
        {lesson.read.verses.map((verse) => (
          <p key={verse.n}>
            <sup className="mr-1 font-sans text-[10px] font-bold" style={{ color: TEAL }}>
              {verse.n}
            </sup>
            {verse.text}
          </p>
        ))}
        <p className="font-sans text-[10px]" style={{ color: FAINT }}>{lesson.read.translation}</p>
      </div>
    </Stage>
  );
}

function QuizFrame({ lesson, reduce }: { lesson: DemoLesson; reduce: boolean }) {
  const [picked, setPicked] = useState(reduce);

  useEffect(() => {
    if (reduce) {
      setPicked(true);
      return;
    }
    const id = window.setTimeout(() => setPicked(true), 1400);
    return () => window.clearTimeout(id);
  }, [reduce]);

  return (
    <Stage eyebrow={tr("components.landing.StudyFlowDemo.begrip")} title={lesson.quiz.question}>
      <div className="mt-3 space-y-2.5" role="group" aria-label={tr("components.landing.StudyFlowDemo.antwoorden")}>
        {lesson.quiz.answers.map((answer, index) => {
          const right = picked && index === lesson.quiz.correct;
          return (
            <div
              key={answer}
              className="flex items-center justify-between gap-2 rounded-xl border-2 bg-surface px-3 py-2 text-[12.5px] font-semibold"
              style={{
                borderColor: right ? '#059669' : BORDER,
                boxShadow: `0 3px 0 ${right ? '#059669' : 'var(--line)'}`,
                color: TEXT,
              }}
            >
              {answer}
              {right && <Check size={15} strokeWidth={3.5} style={{ color: '#059669' }} aria-hidden />}
            </div>
          );
        })}
      </div>
      {picked && (
        <div className="lp-demo-pop mt-3 rounded-xl px-3 py-2" style={{ backgroundColor: 'rgba(5,150,105,0.10)' }}>
          <p className="text-[14px] font-extrabold" style={{ color: '#047857' }}>{tr("components.landing.StudyFlowDemo.mooi")}</p>
          <p className="text-[11.5px] leading-snug" style={{ color: TEXT }}>{lesson.quiz.explanation}</p>
        </div>
      )}
    </Stage>
  );
}

function DepthFrame({ lesson }: { lesson: DemoLesson }) {
  return (
    <Stage eyebrow={tr("components.landing.StudyFlowDemo.verdieping")} title={lesson.depth.title}>
      <p className="mt-2.5 text-[13px] leading-relaxed" style={{ color: MUTED }}>
        {lesson.depth.body}
      </p>
      <span className={`${CARD} mt-4 inline-flex items-center gap-2 px-3 py-2 text-[12px] font-bold`} style={{ borderColor: BORDER, color: TEAL_TEXT }}>
        <BookOpen size={14} aria-hidden /> {lesson.depth.reference}
      </span>
    </Stage>
  );
}

function ReflectFrame({ lesson, reduce }: { lesson: DemoLesson; reduce: boolean }) {
  const sample = lesson.reflection.sample;
  const [typed, setTyped] = useState(reduce ? sample.length : 0);

  useEffect(() => {
    if (reduce) {
      setTyped(sample.length);
      return;
    }
    let count = 0;
    const id = window.setInterval(() => {
      count += 1;
      setTyped(count);
      if (count >= sample.length) window.clearInterval(id);
    }, 34);
    return () => window.clearInterval(id);
  }, [sample, reduce]);

  const finished = typed >= sample.length;

  return (
    <Stage eyebrow={tr("components.landing.StudyFlowDemo.toepassing")} title={lesson.reflection.question}>
      <div className="mt-3 min-h-[5.5rem] rounded-xl border-2 bg-surface p-3 text-[12.5px] leading-relaxed" style={{ borderColor: finished ? BORDER : TEAL, color: TEXT }}>
        {sample.slice(0, typed)}
        {!finished && <span aria-hidden className="lp-demo-caret ml-px inline-block h-[1em] w-[2px] translate-y-[2px]" style={{ backgroundColor: TEAL }} />}
      </div>
      <p className="mt-2 text-[11px]" style={{ color: FAINT }}>{tr("components.landing.StudyFlowDemo.alleen-voor-jou-zichtbaar")}</p>
    </Stage>
  );
}

function DoneFrame({ lesson }: { lesson: DemoLesson }) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-5 text-center">
      <div className="lp-demo-pop flex h-[104px] w-[104px] items-center justify-center rounded-full border-[9px]" style={{ borderColor: TEAL }}>
        <Check size={46} strokeWidth={3.5} style={{ color: TEAL }} aria-hidden />
      </div>
      <h3 className="mt-3 text-[19px] font-extrabold" style={{ color: TEXT }}>
        {lesson.title}
      </h3>
      <p className="mt-0.5 text-[11.5px]" style={{ color: MUTED }}>
        {rich(tr("components.landing.StudyFlowDemo.afgerond-2"), { book: lesson.book, chapter: lesson.chapter })}</p>
      <div className="mt-3 flex gap-3">
        {[
          { icon: Zap, color: TEAL, text: `+${lesson.xp} XP` },
          { icon: Flame, color: '#EA580C', text: tr("components.landing.StudyFlowDemo.dagen", { streak: lesson.streak }) },
        ].map(({ icon: Icon, color, text }, i) => (
          <span key={text} className={`${CARD} lp-demo-pop flex items-center gap-2 px-4 py-2 text-[15px] font-extrabold`} style={{ borderColor: BORDER, color: TEXT, animationDelay: `${300 + i * 200}ms` }}>
            <Icon size={18} fill="currentColor" style={{ color }} aria-hidden /> {text}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── The frame and its controls ────────────────────────────── */

/**
 * A lesson, playing by itself.
 *
 * A laptop-shaped frame walks through the five steps of one real lesson (les 1
 * van "De opstanding van Jezus"), the way /studie does it: the same header,
 * the same step rail, the same footer, and then the reward screen with the XP
 * and the streak. It advances every few seconds, pauses
 * under the pointer or a finger, and hands over the moment someone presses
 * Vorige, Volgende or a step in the list beside it. Nothing here is a
 * screenshot: it is the lesson's own text, laid out in DOM.
 *
 * Autoplay only runs while the frame is on screen and the tab is visible, and
 * not at all under reduced motion - then the visitor pages through by hand.
 */
export default function StudyFlowDemo({ lesson }: { lesson: DemoLesson }) {
  const root = useRef<HTMLDivElement | null>(null);
  const [index, setIndex] = useState(0);
  const [moved, setMoved] = useState(false);
  const [live, setLive] = useState(false);
  const [hover, setHover] = useState(false);
  const [held, setHeld] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [resumes, setResumes] = useState(0);

  const frame = FRAMES[index];
  const paused = !live || hover || held || hidden;

  useEffect(() => {
    setReduce(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);
    const onVisibility = () => setHidden(document.visibilityState === 'hidden');
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    if (!('IntersectionObserver' in window)) {
      setLive(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => setLive(entries.some((entry) => entry.isIntersecting)),
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // The progress line under the footer restarts with the timer, so the two
  // never disagree about how long is left on this frame.
  useEffect(() => {
    if (!paused) setResumes((count) => count + 1);
  }, [paused]);

  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setTimeout(() => {
      setMoved(true);
      setIndex((current) => (current + 1) % FRAMES.length);
    }, DWELL[frame]);
    return () => window.clearTimeout(id);
  }, [frame, paused, reduce, resumes]);

  const go = (next: number) => {
    setMoved(true);
    setIndex(((next % FRAMES.length) + FRAMES.length) % FRAMES.length);
  };

  const body = (() => {
    switch (frame) {
      case 'context':
        return <ContextFrame lesson={lesson} />;
      case 'story':
        return <StoryFrame lesson={lesson} />;
      case 'read':
        return <ReadFrame lesson={lesson} />;
      case 'quiz':
        return <QuizFrame lesson={lesson} reduce={reduce} />;
      case 'depth':
        return <DepthFrame lesson={lesson} />;
      case 'reflect':
        return <ReflectFrame lesson={lesson} reduce={reduce} />;
      case 'done':
        return <DoneFrame lesson={lesson} />;
    }
  })();

  const nextLabel = frame === 'reflect' ? tr("components.landing.StudyFlowDemo.les-afronden") : frame === 'done' ? tr("components.landing.StudyFlowDemo.terug-naar-je-pad") : tr("components.landing.StudyFlowDemo.doorgaan");

  return (
    <div ref={root} className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-center">
      <style>{CSS}</style>

      <div>
        {/* The laptop: a lid with a thin black bezel and a camera, the screen inside
            it, and an aluminium base underneath. Drawn in CSS only. Below sm the
            base is left off and the bezel thins, so the lesson keeps its room. */}
        <div className="relative">
          <div className="relative z-[1] sm:px-[3%]">
            <div
              className="relative rounded-[1rem] p-[5px] sm:rounded-b-[6px] sm:rounded-t-[1.1rem] sm:px-[10px] sm:pb-[12px] sm:pt-[18px] lg:rounded-t-[1.35rem] lg:px-3 lg:pb-3.5 lg:pt-5"
              style={{
                background: 'linear-gradient(180deg, #1d2025 0%, #0c0d10 100%)',
                boxShadow: '0 0 0 1px #8b9098, 0 0 0 2px rgba(255,255,255,0.35), inset 0 0 0 1px rgba(255,255,255,0.07), 0 18px 40px -24px rgba(15,23,42,0.55)',
              }}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setHover(true);
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === 'mouse') setHover(false);
              }}
              onPointerDown={(event) => {
                if (event.pointerType === 'touch') setHeld((value) => !value);
              }}
            >
              {/* Camera, centred in the top bezel. */}
              <span
                aria-hidden
                className="absolute left-1/2 top-[6px] hidden h-[5px] w-[5px] -translate-x-1/2 rounded-full sm:block lg:top-[7px] lg:h-1.5 lg:w-1.5"
                style={{ background: 'radial-gradient(circle at 35% 35%, #3b4a63 0%, #12161d 55%, #050608 100%)', boxShadow: '0 0 0 1px rgba(255,255,255,0.06)' }}
              />
              <div
                role="group"
                aria-label={tr("components.landing.StudyFlowDemo.voorbeeld-van-een-les-stap-voor")}
                className="relative flex aspect-[2/3] flex-col overflow-hidden rounded-[0.75rem] bg-surface text-left sm:aspect-[16/10] sm:rounded-[5px]"
                style={{ color: TEXT }}
              >
                {/* Header, as the app's lesson draws it: stop, progress, text size. */}
                <header className="flex flex-none items-center gap-3 px-4 py-2.5">
                  <X size={17} style={{ color: MUTED }} aria-hidden />
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-line" aria-hidden>
                    <div
                      className="h-full rounded-full transition-[width] duration-500 ease-out"
                      style={{ width: `${((index + (frame === 'done' ? 1 : 0.6)) / FRAMES.length) * 100}%`, backgroundColor: TEAL }}
                    />
                  </div>
                  <Type size={16} style={{ color: MUTED }} aria-hidden />
                </header>

                {/* The step. Keyed on the frame so a change re-mounts it and it slides in. */}
                <div className="relative min-h-0 flex-1">
                  <div key={frame} className={`absolute inset-0 overflow-hidden ${moved ? 'lp-demo-enter' : ''}`}>
                    {body}
                  </div>
                  <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-surface to-transparent" />
                </div>

                {/* Footer: the app's one wide button. */}
                <footer className="relative flex-none px-4 pb-3.5 pt-1.5">
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      go(index + 1);
                    }}
                    className="btn-3d mx-auto flex w-full max-w-[30rem] items-center justify-center gap-2 rounded-xl py-2 text-[13px] font-bold max-md:min-h-10"
                  >
                    {nextLabel} <ArrowRight size={14} aria-hidden />
                  </button>
                  {!reduce && (
                    <span aria-hidden className="absolute inset-x-0 bottom-0 h-[2px] overflow-hidden">
                      <span
                        key={`${index}:${resumes}`}
                        className="lp-demo-bar block h-full"
                        style={{ backgroundColor: 'rgba(13,148,136,0.45)', animationDuration: `${DWELL[frame]}ms`, animationPlayState: paused ? 'paused' : 'running' }}
                      />
                    </span>
                  )}
                </footer>
              </div>
            </div>
          </div>

          {/* The base: a thin aluminium deck, a bit wider than the lid, with the
              opening groove at the front and a soft shadow on the table. */}
          <div aria-hidden className="relative hidden sm:block">
            <div className="absolute inset-x-[5%] -bottom-2.5 h-5 rounded-[50%] bg-black/30 blur-md dark:bg-black/60" />
            <div
              className="relative h-[13px] lg:h-[16px]"
              style={{
                background: 'linear-gradient(180deg, #f6f7f9 0%, #e1e3e7 22%, #c8cbd1 62%, #a3a7ae 88%, #7d828a 100%)',
                borderRadius: '3px 3px 22px 22px / 3px 3px 100% 100%',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -1px 1px rgba(0,0,0,0.22), inset 1px 0 1px rgba(255,255,255,0.5), inset -1px 0 1px rgba(255,255,255,0.5)',
              }}
            >
              {/* Hinge shadow where the lid meets the deck. */}
              <span className="absolute inset-x-[3%] top-0 h-[2px] rounded-b-sm" style={{ background: 'linear-gradient(180deg, rgba(15,17,21,0.55), rgba(15,17,21,0))' }} />
              {/* The groove you lift the lid with. */}
              <span
                className="absolute left-1/2 top-0 h-[45%] w-[15%] -translate-x-1/2 rounded-b-[10px]"
                style={{ background: 'linear-gradient(180deg, #9ea2a9 0%, #c3c6cc 70%, #d6d9dd 100%)', boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.28), 0 1px 0 rgba(255,255,255,0.6)' }}
              />
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-3.5 sm:mt-7">
          {!reduce && (
            <button
              type="button"
              onClick={() => setHeld((value) => !value)}
              aria-label={held ? tr("components.landing.StudyFlowDemo.afspelen") : tr("components.landing.StudyFlowDemo.pauzeren")}
              className="btn-3d flex h-11 w-11 flex-none items-center justify-center rounded-full"
            >
              {held
                ? <Play size={18} fill="currentColor" strokeWidth={0} className="translate-x-px" aria-hidden />
                : <Pause size={18} fill="currentColor" strokeWidth={0} aria-hidden />}
            </button>
          )}
          <p className="text-[12px]" style={{ color: MUTED }}>
            {reduce ? tr("components.landing.StudyFlowDemo.blader-met-vorige-en-volgende-door") : tr("components.landing.StudyFlowDemo.speelt-vanzelf-af-wijs-of-tik")}
          </p>
        </div>
      </div>

      {/* The steps, drawn like "Mijn pad": raised round nodes on one line. */}
      <ol className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0">
        {FRAMES.map((key, i) => {
          const active = i === index;
          const passed = i < index;
          const isReward = key === 'done';
          const lit = active || passed;
          return (
            <li key={key} className="relative flex-none lg:flex-auto">
              {!isReward && (
                <span
                  aria-hidden
                  className="absolute left-[30px] top-[52px] hidden h-[calc(100%-40px)] w-1 rounded-full lg:block"
                  style={{ backgroundColor: passed ? TEAL : 'var(--line)' }}
                />
              )}
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={active ? 'step' : undefined}
                className="flex w-full flex-col items-center gap-2 rounded-2xl px-2 py-1.5 text-center lg:flex-row lg:items-center lg:gap-3.5 lg:text-left"
                style={{ backgroundColor: active ? 'var(--surface)' : undefined, boxShadow: active ? '0 0 0 1px var(--line), 0 4px 0 var(--line)' : undefined }}
              >
                <span
                  className="relative flex h-11 w-12 flex-none items-center justify-center rounded-[50%] text-[15px] font-extrabold"
                  style={{
                    backgroundColor: lit ? TEAL : 'var(--line)',
                    color: lit ? '#FFFFFF' : MUTED,
                    boxShadow: `0 5px 0 ${lit ? '#0F766E' : 'var(--line-strong)'}`,
                    marginBottom: 5,
                  }}
                >
                  {isReward ? <Trophy size={18} aria-hidden /> : passed ? <Check size={20} strokeWidth={3.5} aria-hidden /> : i + 1}
                </span>
                <span className="min-w-0">
                  <span className="block whitespace-nowrap text-[13px] font-bold leading-5 lg:text-[14px]" style={{ color: active ? TEAL_TEXT : TEXT }}>
                    {isReward ? tr("components.landing.StudyFlowDemo.les-afgerond") : STEP_LABEL[key]}
                  </span>
                  <span className="hidden text-[12px] leading-snug lg:block" style={{ color: MUTED }}>
                    {isReward ? tr("components.landing.StudyFlowDemo.xp-je-leesreeks-en-de-volgende") : STEP_BLURB[key]}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

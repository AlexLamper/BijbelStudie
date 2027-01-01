'use client';

import { refLabel } from "../../lib/i18n/books";
import { INTL_LOCALE } from "../../lib/i18n/locale";
import { tr, rich } from "../../lib/i18n";
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, Reorder, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BookOpen, Brain, Check, Flag, GripHorizontal, Play, RefreshCw, RotateCcw, X } from 'lucide-react';
import { StreakFlame } from '../kit/StreakIcons';
import { btn } from '../kit/Btn';
import EnergyOffer from './EnergyOffer';
import QuestionReport from './QuestionReport';
import { CrownIcon } from './icons';
import type { FinishResult, PublicExercise, SessionKind, SessionView } from './types';

export interface RoundInfo {
  kind: SessionKind;
  studyId: string | null;
  ref: number | null;
  /** Shown in the bar above the round. */
  studyTitle: string;
  /** The intro screen; a review starts at once. */
  intro: { title: string; text: string; note?: string } | null;
}

interface Feedback {
  correct: boolean;
  answer: string[];
  explanation: string | null;
  reference: string | null;
}

interface Turn {
  exercise: PublicExercise;
  retry: boolean;
}

const BACK = '/studies';

const PRAISE = [tr("components.learn.RoundPlayer.goed-zo"), tr("components.learn.RoundPlayer.helemaal-goed"), tr("components.learn.RoundPlayer.mooi"), tr("components.learn.RoundPlayer.precies"), tr("components.learn.RoundPlayer.sterk"), tr("components.learn.RoundPlayer.uitstekend")];
const COMFORT = [tr("components.learn.RoundPlayer.net-niet"), tr("components.learn.RoundPlayer.nog-niet-goed"), tr("components.learn.RoundPlayer.bijna"), tr("components.learn.RoundPlayer.helaas")];

/** Past its size and back, for the marks. */
const SPRING = { type: 'spring', stiffness: 300, damping: 13 } as const;
/** A wrong answer shakes, the way a head says no. */
const SHAKE = { x: [0, 6, -5, 4, -3, 1.8, 0] };

/** The buttons of a round: 420 px at most, in the middle. */
const MAIN = 'mx-auto max-w-[420px]';
const primary = `${btn('p', 'lg', true)} ${MAIN}`;
const quiet = `${btn('t', 'md', true)} ${MAIN} mt-1`;

function readerHref(reference: string | null): string | null {
  const match = reference?.match(/^(.+?)\s(\d+)(?::(\d+))?/);
  if (!match) return null;
  const params = new URLSearchParams({ book: match[1], chapter: match[2] });
  if (match[3]) params.set('vers', match[3]);
  return `/lezen?${params.toString()}`;
}

export default function RoundPlayer({
  info,
  embedded,
}: {
  info: RoundInfo;
  /** Inside a lesson: no bar of its own, and the lesson's foot moves on. */
  embedded?: { onDone: (score: number, total: number) => void };
}) {
  const router = useRouter();
  const [session, setSession] = useState<SessionView | null>(null);
  const [queue, setQueue] = useState<Turn[]>([]);
  const [position, setPosition] = useState(0);
  const [choice, setChoice] = useState<string | null>(null);
  const [order, setOrder] = useState<{ id: string; text: string }[]>([]);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [result, setResult] = useState<FinishResult | null>(null);
  const [moreDue, setMoreDue] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [outOfEnergy, setOutOfEnergy] = useState(false);
  /** Right answers in a row. */
  const [combo, setCombo] = useState(0);
  const [loading, setLoading] = useState(false);
  const [reporting, setReporting] = useState(false);
  const still = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const onDoneRef = useRef(embedded?.onDone);
  onDoneRef.current = embedded?.onDone;

  const leave = useCallback(() => {
    router.push(BACK);
    router.refresh();
  }, [router]);

  const finish = useCallback(async (id: string) => {
    const res = await fetch(`/api/v1/learn/session/${id}/finish`, { method: 'POST' });
    if (!res.ok) {
      setError(tr("components.learn.RoundPlayer.je-resultaat-kon-niet-worden-opgeslagen"));
      return;
    }
    const data = (await res.json()) as FinishResult;
    if (data.kind === 'review') {
      const state = await fetch('/api/v1/learn').then((r) => (r.ok ? r.json() : null)).catch(() => null);
      setMoreDue(state?.review?.count ?? 0);
    }
    setResult(data);
    if (data.kind === 'lesson') onDoneRef.current?.(data.score, data.total);
  }, []);

  const start = useCallback(async () => {
    setBusy(true);
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/v1/learn/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: info.kind, studyId: info.studyId, ref: info.ref }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data?.error === 'ENERGY_EMPTY') setOutOfEnergy(true);
        else setError(data?.message ?? tr("components.learn.RoundPlayer.er-ging-iets-mis-probeer-het"));
        return;
      }
      const view = data as SessionView;
      const done = new Set(view.answered);
      const open = view.exercises.filter((e) => !done.has(e.id.replace(/[.$]/g, '_')));
      setSession(view);
      setResult(null);
      setFeedback(null);
      setChoice(null);
      setPosition(0);
      setCombo(0);
      setQueue(open.map((exercise) => ({ exercise, retry: false })));
      if (open.length === 0) await finish(view.id);
    } catch {
      setError(tr("components.learn.RoundPlayer.er-ging-iets-mis-probeer-het"));
    } finally {
      setBusy(false);
      setLoading(false);
    }
  }, [info, finish]);

  // A review has no intro screen.
  useEffect(() => {
    if (!info.intro && !started.current) {
      started.current = true;
      void start();
    }
  }, [info.intro, start]);

  const turn = queue[position];

  useEffect(() => {
    setOrder(turn?.exercise.type === 'order' ? turn.exercise.options : []);
    setChoice(null);
    setFeedback(null);
  }, [turn]);

  async function answer(value: string | string[]) {
    if (!session || !turn || busy || feedback) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/v1/learn/session/${session.id}/answer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ exerciseId: turn.exercise.id, answer: value }),
      });
      if (!res.ok) {
        setError(tr("components.learn.RoundPlayer.je-antwoord-kon-niet-worden-nagekeken"));
        return;
      }
      const data = (await res.json()) as Feedback;
      setFeedback(data);
      setCombo((n) => (data.correct ? n + 1 : 0));
      // In a quiz or practice round a wrong one comes back once, at the end.
      if (!data.correct && !turn.retry && (session.kind === 'practice' || session.kind === 'lesson')) {
        setQueue((q) => [...q, { exercise: turn.exercise, retry: true }]);
      }
    } finally {
      setBusy(false);
    }
  }

  async function next() {
    if (!session) return;
    if (position + 1 < queue.length) {
      setPosition(position + 1);
      return;
    }
    setBusy(true);
    await finish(session.id);
    setBusy(false);
  }

  const total = session?.exercises.length ?? 0;
  const eyebrow = useMemo(() => {
    if (!session || !turn) return '';
    const n = Math.min(total, total - (queue.filter((t) => !t.retry).length - position - 1));
    if (session.kind === 'review') return tr("components.learn.RoundPlayer.herhalen-van", { n: n, total: total });
    return tr("components.learn.RoundPlayer.vraag-van", { n: n, total: total, onjuist: turn.exercise.type === 'tf' ? tr("components.learn.RoundPlayer.juist-of-onjuist") : '' });
  }, [session, turn, total, queue, position]);

  // Digits pick an answer, Enter presses the button at the bottom.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat || reporting) return;
      const el = event.target as HTMLElement;
      if (el.closest('input, textarea, [role="dialog"]')) return;
      if (event.key === 'Enter') {
        if (el.closest('a, button') && !el.closest('[data-opt]')) return;
        const main = root.current?.querySelector<HTMLButtonElement>('[data-main]:not(:disabled)');
        // A focused answer that is not picked yet: Enter picks it.
        if (!main || el.closest('[data-opt][aria-pressed="false"]')) return;
        event.preventDefault();
        main.click();
      } else if (/^[1-9]$/.test(event.key)) {
        root.current?.querySelector<HTMLButtonElement>(`button[data-opt="${event.key}"]:not(:disabled)`)?.click();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [reporting]);

  if (outOfEnergy && !embedded) {
    return (
      <div className="fixed inset-0 z-[60]">
        <EnergyOffer onClose={leave} />
      </div>
    );
  }

  const asking = Boolean(session && turn && !result);
  const progress = asking ? Math.round(((position + (feedback ? 1 : 0.4)) / Math.max(1, queue.length)) * 100) : 0;
  const bar = asking ? (
    <div className="bs-bar !h-2.5 flex-1" role="progressbar" aria-label={tr("components.learn.RoundPlayer.voortgang-van-de-ronde")} aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
      <i style={{ width: `${progress}%`, transitionDuration: '.45s' }} />
    </div>
  ) : null;

  /** One screen of the round: the bar on top, a body that scrolls, and a foot. */
  const shell = (body: React.ReactNode, foot: React.ReactNode, centred = true) => (
    <div ref={root} role="group" aria-label={refLabel(info.studyTitle)} className={`bs h-full bg-ground ${embedded ? '' : 'md:pr-16'}`}>
      <div className="mx-auto flex h-full w-full max-w-[max(600px,50vw)] flex-col">
        {embedded ? (
          bar ? <div className="flex flex-none px-5 pt-5">{bar}</div> : null
        ) : (
          <header className="flex h-16 flex-none items-center gap-1 pl-2.5 pr-5">
            <button type="button" onClick={leave} aria-label={tr("components.learn.RoundPlayer.sluiten")} className="bs-icon-btn">
              <X size={24} />
            </button>
            {bar}
          </header>
        )}
        <div className={`min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-5 pb-4 [scrollbar-width:none] ${embedded ? 'pt-5' : 'pt-[max(8px,18vh)] max-md:pt-2'}`}>
          <div className={centred ? 'flex min-h-full flex-col justify-center gap-3.5 text-center' : ''}>{body}</div>
        </div>
        {error ? <p role="alert" className="bs-meta flex-none px-5 pb-1 text-center !text-danger-ink">{error}</p> : null}
        {foot}
      </div>
      {reporting && turn ? (
        <QuestionReport page={tr("components.learn.RoundPlayer.ronde", { studyTitle: refLabel(info.intro?.title ?? info.studyTitle) })} details={reportLines(info, turn.exercise, feedback, choice, order)} onClose={() => setReporting(false)} />
      ) : null}
    </div>
  );
  const footer = (children: React.ReactNode) => (
    <div className="flex-none px-5 pb-[max(26px,env(safe-area-inset-bottom))] pt-2">{children}</div>
  );

  if (result) {
    const [body, foot] = endScreen(result, info, moreDue, leave, () => void start(), busy);
    return shell(body, footer(foot));
  }

  if (!session) {
    if (loading || (!info.intro && !error)) return shell(<Skeleton />, null, false);
    if (!info.intro) return shell(null, embedded ? null : footer(<button type="button" onClick={leave} className={primary}>{tr("components.learn.RoundPlayer.terug-naar-mijn-pad")}</button>));
    return shell(
      <>
        <Emblem kind={info.kind} />
        <div>
          <h1 className="bs-h1">{info.intro.title}</h1>
          <p className="mx-auto mt-1.5 max-w-[310px] text-[15px] leading-[1.5] text-ink-muted">{info.intro.text}</p>
        </div>
        {info.intro.note ? <div className="bs-card text-left"><p className="bs-body">{info.intro.note}</p></div> : null}
      </>,
      footer(
        <>
          <button type="button" data-main onClick={() => void start()} disabled={busy} className={primary}>
            <Play size={16} fill="currentColor" aria-hidden />
            {info.kind === 'test' ? tr("components.learn.RoundPlayer.begin-30-xp") : tr("components.learn.RoundPlayer.start-10-xp")}
          </button>
          <button type="button" onClick={leave} className={quiet}>{info.kind === 'test' ? tr("components.learn.RoundPlayer.later") : tr("components.learn.RoundPlayer.nu-niet")}</button>
        </>,
      ),
    );
  }

  if (!turn) return shell(<Skeleton />, null, false);

  const ex = turn.exercise;
  const right = new Set(feedback?.answer ?? []);

  const option = (o: { id: string; text: string }, i: number) => {
    const picked = choice === o.id;
    const ok = Boolean(feedback) && right.has(o.id);
    const bad = Boolean(feedback) && picked && !ok;
    const note = ex.type !== 'tf' ? null : bad ? tr("components.learn.RoundPlayer.jouw-antwoord") : ok && !picked ? tr("components.learn.RoundPlayer.goede-antwoord") : null;
    return (
      <button
        key={o.id}
        type="button"
        data-opt={i + 1}
        disabled={Boolean(feedback)}
        onClick={() => setChoice(o.id)}
        aria-pressed={picked}
        className={`bs-tile !mb-[11px] !flex min-h-[50px] w-full items-center gap-3 text-left disabled:cursor-default ${tileLook(ok, bad, picked, Boolean(feedback))}`}
      >
        {ok || bad ? <Mark ok={ok} /> : ex.type === 'tf' ? null : (
          <span aria-hidden className={`${MARK} ${picked ? 'bg-teal text-white' : 'bg-line-soft text-ink-muted'}`}>{String.fromCharCode(65 + i)}</span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] font-semibold leading-[1.35]">{o.text}</span>
          {note ? <span className="bs-small block">{note}</span> : null}
        </span>
      </button>
    );
  };

  const statement = (
    <div className="bs-card !px-[15px] !py-3">
      <p className="text-[15px] font-semibold leading-[1.4]">{rich(tr("components.learn.RoundPlayer.antwoord"), { statement: ex.statement })}</p>
    </div>
  );

  let question: React.ReactNode;
  if (ex.type === 'tf') {
    question = feedback ? (
      <>
        {statement}
        <div className="mt-[11px]">{ex.options.map(option)}</div>
      </>
    ) : (
      <>
        {statement}
        <div className="mt-[11px] grid grid-cols-2 gap-2.5">
          {ex.options.map((o, i) => {
            const Icon = o.id === 'true' ? Check : X;
            return (
              <button
                key={o.id}
                type="button"
                data-opt={i + 1}
                disabled={busy}
                onClick={() => {
                  setChoice(o.id);
                  void answer(o.id);
                }}
                className="bs-tile !flex h-24 flex-col items-center justify-center gap-1.5 text-[16px] font-bold"
              >
                <Icon size={28} strokeWidth={2.6} className="text-link" aria-hidden />
                {o.text}
              </button>
            );
          })}
        </div>
      </>
    );
  } else if (ex.type === 'word') {
    const [before, after] = (ex.statement ?? '').split('_____');
    question = (
      <>
        <p className="bs-card bs-verse">
          {before}
          <span className="mx-1 inline-block min-w-[78px] border-b-2 border-teal text-center">{ex.options.find((o) => o.id === choice)?.text ?? ' '}</span>
          {after}
        </p>
        <div className="mt-3.5 flex flex-wrap gap-2.5">
          {ex.options.map((o, i) => {
            const picked = choice === o.id;
            const ok = Boolean(feedback) && right.has(o.id);
            const bad = Boolean(feedback) && picked && !ok;
            return (
              <button
                key={o.id}
                type="button"
                data-opt={i + 1}
                disabled={Boolean(feedback)}
                aria-pressed={picked}
                onClick={() => setChoice(o.id)}
                className={`bs-tile !flex min-h-[48px] items-center gap-2 font-serif text-[16px] font-semibold disabled:cursor-default ${tileLook(ok, bad, picked, Boolean(feedback))}`}
              >
                {ok || bad ? <Mark ok={ok} /> : null}
                {o.text}
              </button>
            );
          })}
        </div>
      </>
    );
  } else if (ex.type === 'order') {
    question = (
      <>
        {feedback ? null : <p className="bs-meta -mt-1.5 mb-2.5">{tr("components.learn.RoundPlayer.sleep-de-regels-op-hun-plek")}</p>}
        <Reorder.Group axis="y" values={order} onReorder={feedback ? () => {} : setOrder} className="flex flex-col gap-2.5">
          {order.map((item, i) => {
            const ok = Boolean(feedback) && feedback!.answer[i] === item.id;
            const bad = Boolean(feedback) && !ok;
            return (
              <Reorder.Item
                key={item.id}
                value={item}
                drag={feedback ? false : 'y'}
                role="listitem"
                tabIndex={feedback ? -1 : 0}
                aria-label={tr("components.learn.RoundPlayer.plaats", { i: i + 1, text: item.text })}
                onKeyDown={(e) => {
                  const step = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0;
                  const to = i + step;
                  if (feedback || !step || to < 0 || to >= order.length) return;
                  e.preventDefault();
                  const next = [...order];
                  [next[i], next[to]] = [next[to], next[i]];
                  setOrder(next);
                }}
                whileDrag={{ zIndex: 3, boxShadow: '0 10px 22px rgba(17,24,39,.18)' }}
                transition={{ duration: 0.25, ease: [0.33, 1, 0.68, 1] }}
                className={`relative flex min-h-[53px] touch-none select-none items-center gap-3 rounded-[16px] bg-surface px-[13px] py-2 outline-none focus-visible:ring-2 focus-visible:ring-teal ${
                  ok
                    ? 'border-2 border-success-fill shadow-[0_3px_0_#059669]'
                    : bad
                      ? 'border-2 border-danger-ink shadow-[0_3px_0_var(--danger)]'
                      : 'cursor-grab border border-line shadow-[0_3px_0_var(--line)] active:cursor-grabbing'
                }`}
              >
                <span className={`${MARK} bg-line text-ink`}>{i + 1}</span>
                <span className="flex-1 text-[14.5px] font-semibold leading-[1.3]">{item.text}</span>
                {feedback ? <Mark ok={ok} /> : <GripHorizontal size={18} className="flex-none text-ink-faint" aria-hidden />}
              </Reorder.Item>
            );
          })}
        </Reorder.Group>
      </>
    );
  } else {
    question = ex.options.map(option);
  }

  const body = (
    <>
      {turn.retry ? (
        <p className="bs-eyebrow flex items-center gap-1.5 !text-warn">
          <RefreshCw size={13} strokeWidth={2.6} aria-hidden />{tr("components.learn.RoundPlayer.nog-een-keer")}</p>
      ) : (
        <p className="bs-eyebrow">{eyebrow}</p>
      )}
      <h1 className="mb-3 mt-1 text-[19px] font-bold leading-[1.28] tracking-[-.3px]">{ex.prompt}</h1>
      <motion.div animate={feedback && !feedback.correct && !still ? SHAKE : { x: 0 }} transition={{ duration: 0.42 }}>
        {question}
      </motion.div>
    </>
  );

  if (!feedback) {
    const ready = ex.type === 'order' || choice !== null;
    return shell(
      body,
      ex.type === 'tf'
        ? null
        : footer(
            <button
              type="button"
              data-main
              disabled={busy || !ready}
              onClick={() => void answer(ex.type === 'order' ? order.map((o) => o.id) : (choice as string))}
              className={`${btn(ready ? 'p' : 'off', 'lg', true)} ${MAIN} disabled:!opacity-100`}
            >
              {ready ? tr("components.learn.RoundPlayer.controleer") : tr("components.learn.RoundPlayer.kies-een-antwoord")}
            </button>,
          ),
      false,
    );
  }

  const href = feedback.correct ? null : readerHref(feedback.reference);
  const comesBack = !feedback.correct && session.kind !== 'test' && (session.kind === 'review' || turn.retry);
  return shell(
    body,
    <motion.div
      key={position}
      role="status"
      initial={still ? false : { height: 0 }}
      animate={{ height: 'auto' }}
      transition={{ duration: 0.32, ease: [0.33, 1, 0.68, 1] }}
      className="relative z-10 flex-none overflow-hidden rounded-t-[22px] shadow-[0_-4px_24px_rgba(17,24,39,.12)]"
      style={{ background: feedback.correct ? 'linear-gradient(var(--success-wash), var(--success-wash)), var(--surface)' : 'var(--surface)' }}
    >
      <div className="px-5 pb-[max(26px,env(safe-area-inset-bottom))] pt-4">
        <div className="bs-row">
          <Verdict correct={feedback.correct} />
          <h2 className={`min-w-0 flex-1 text-[20px] font-bold leading-[1.25] tracking-[-.4px] ${feedback.correct ? 'text-success' : 'text-danger-ink'}`}>
            {(feedback.correct ? PRAISE : COMFORT)[position % (feedback.correct ? PRAISE.length : COMFORT.length)]}
          </h2>
          <AnimatePresence>
            {feedback.correct && combo >= 3 ? (
              <motion.span
                initial={still ? false : { scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ ...SPRING, delay: 0.225 }}
                className="inline-flex items-center gap-1 rounded-full bg-surface py-[5px] pl-[7px] pr-[11px] text-[14px] font-bold"
              >
                <StreakFlame size={19} /> {combo}{tr("components.learn.RoundPlayer.op-rij")}</motion.span>
            ) : null}
          </AnimatePresence>
          <button type="button" onClick={() => setReporting(true)} aria-label={tr("components.learn.RoundPlayer.fout-in-deze-vraag-melden")} className="bs-icon-btn -mr-2 flex-none">
            <Flag size={20} />
          </button>
        </div>
        <div className="max-h-[min(253px,30dvh)] overflow-y-auto">
          {!feedback.correct && ex.type !== 'order' ? (
            <>
              <p className="bs-small mt-2.5 font-bold">{tr("components.learn.RoundPlayer.goede-antwoord")}</p>
              <p className="mt-px text-[15px] font-bold leading-[1.35]">{ex.options.find((o) => right.has(o.id))?.text}</p>
            </>
          ) : null}
          {feedback.explanation || feedback.reference ? (
            <p className="mt-2 text-[15px] leading-[1.5]">{[feedback.explanation, feedback.reference && refLabel(feedback.reference)].filter(Boolean).join(' - ')}</p>
          ) : null}
          {href ? (
            <a href={href} target="_blank" rel="noreferrer" className={btn('s', 'sm', false, 'mt-2.5')}>
              <BookOpen size={16} aria-hidden />{tr("components.learn.RoundPlayer.lees-het-vers")}</a>
          ) : null}
          {comesBack ? (
            <p className="bs-small mt-2 flex items-center gap-1.5">
              <RotateCcw size={15} className="flex-none" aria-hidden />{tr("components.learn.RoundPlayer.deze-vraag-komt-morgen-terug")}</p>
          ) : null}
        </div>
        <button type="button" data-main onClick={() => void next()} disabled={busy} className={`${primary} mt-3.5`}>{tr("components.learn.RoundPlayer.doorgaan")}<ArrowRight size={18} aria-hidden />
        </button>
      </div>
    </motion.div>,
    false,
  );
}

// ── The parts ───────────────────────────────────────────────────────────

const MARK = 'flex h-[26px] w-[26px] flex-none items-center justify-center rounded-full text-[12px] font-bold';

function Mark({ ok }: { ok: boolean }) {
  const Icon = ok ? Check : X;
  return (
    <span className={`${MARK} text-white ${ok ? 'bg-success-fill' : 'bg-danger'}`}>
      <Icon size={15} strokeWidth={3.2} aria-hidden />
      <span className="sr-only">{ok ? tr("components.learn.RoundPlayer.goed") : tr("components.learn.RoundPlayer.fout")}</span>
    </span>
  );
}

/** The border, edge and fill of an answer. The padding gives way to the thicker border. */
function tileLook(ok: boolean, bad: boolean, picked: boolean, checked: boolean): string {
  const thick = '!border-2 !px-[13px] !py-[9px]';
  if (ok) return `${thick} !border-success-fill !bg-surface !shadow-[0_3px_0_#059669]`;
  if (bad) return '!border-danger-ink !bg-surface !px-3.5 !py-2.5 !shadow-[0_3px_0_var(--danger)]';
  if (picked) return `${thick} !border-teal !bg-[linear-gradient(var(--teal-faint),var(--teal-faint))] !shadow-[0_3px_0_#0D9488]`;
  return `!px-3.5 !py-2.5 ${checked ? '!bg-surface opacity-55' : ''}`;
}

/** The round button-like mark above an intro and an end screen. */
function Emblem({ kind, pop = false }: { kind: SessionKind; pop?: boolean }) {
  const still = useReducedMotion();
  return (
    <motion.span
      initial={pop && !still ? { scale: 0 } : false}
      animate={{ scale: 1 }}
      transition={SPRING}
      className="mx-auto mb-1.5 flex h-[66px] w-[72px] flex-none items-center justify-center rounded-[50%] bg-teal text-white shadow-[0_6px_0_var(--teal-edge)]"
    >
      {kind === 'test' ? <CrownIcon size={32} /> : kind === 'review' ? <RefreshCw size={30} aria-hidden /> : kind === 'lesson' ? <Check size={32} aria-hidden /> : <Brain size={32} aria-hidden />}
    </motion.span>
  );
}

function Skeleton() {
  const line = 'rounded-[10px] bg-line';
  return (
    <div role="status" aria-label={tr("components.learn.RoundPlayer.vragen-klaarzetten")} className="skeleton-pulse">
      <div className={`${line} h-3 w-[110px] !rounded-md`} />
      <div className={`${line} mt-2.5 h-5`} />
      <div className={`${line} mb-[18px] mt-2 h-5 w-[220px]`} />
      {[1, 2, 3, 4].map((i) => <div key={i} className={`${line} mb-2 h-[53px] !rounded-[16px]`} />)}
    </div>
  );
}

/** The round mark springs in; a right one throws a few sparks. */
function Verdict({ correct }: { correct: boolean }) {
  const still = useReducedMotion();
  const Icon = correct ? Check : X;
  return (
    <span className="relative h-[38px] w-[38px] flex-none">
      {correct && !still
        ? Array.from({ length: 9 }, (_, i) => {
            const angle = (i * 2 * Math.PI) / 9 - Math.PI / 2;
            const reach = i % 2 ? 34 : 41;
            return (
              <motion.span
                key={i}
                aria-hidden
                className="absolute left-4 top-4 h-1.5 w-1.5 rounded-full"
                style={{ background: ['#059669', '#0D9488', '#EA580C'][i % 3] }}
                initial={{ x: Math.cos(angle) * 21, y: Math.sin(angle) * 21, scale: 1 }}
                animate={{ x: Math.cos(angle) * reach, y: Math.sin(angle) * reach, scale: 0 }}
                transition={{ duration: 0.72, ease: [0.33, 1, 0.68, 1], scale: { duration: 0.72, ease: 'linear' } }}
              />
            );
          })
        : null}
      <motion.span
        initial={still ? false : { scale: 0 }}
        animate={{ scale: 1 }}
        transition={SPRING}
        className={`relative flex h-[38px] w-[38px] items-center justify-center rounded-full text-white ${correct ? 'bg-success-fill' : 'bg-danger'}`}
      >
        <Icon size={23} strokeWidth={3} aria-hidden />
      </motion.span>
    </span>
  );
}

/** The question in words, for a report about it. */
function reportLines(info: RoundInfo, ex: PublicExercise, feedback: Feedback | null, choice: string | null, order: { id: string; text: string }[]): string[] {
  const text = (id: string) => ex.options.find((o) => o.id === id)?.text ?? id;
  return [
    tr("components.learn.RoundPlayer.studie", { studyTitle: refLabel(info.studyTitle) }),
    tr("components.learn.RoundPlayer.ronde-2", { kind: info.kind, ref: info.ref != null ? ` ${info.ref}` : '' }),
    tr("components.learn.RoundPlayer.vraag-id", { id: ex.id }),
    '',
    tr("components.learn.RoundPlayer.vraag", { prompt: ex.prompt }),
    ...(ex.statement ? [tr("components.learn.RoundPlayer.stelling", { statement: ex.statement })] : []),
    tr("components.learn.RoundPlayer.opties"),
    ...ex.options.map((o) => `- ${o.text}`),
    ...(feedback ? [tr("components.learn.RoundPlayer.als-juist-gemarkeerd", { join: feedback.answer.map(text).join(' / ') })] : []),
    tr("components.learn.RoundPlayer.gekozen-door-gebruiker", { choice: ex.type === 'order' ? order.map((o) => o.text).join(' / ') : choice ? text(choice) : '-' }),
    ...(feedback?.explanation ? [tr("components.learn.RoundPlayer.uitleg", { explanation: feedback.explanation })] : []),
  ];
}

function Tiles({ items }: { items: { value: string; label: string; accent?: boolean }[] }) {
  return (
    <div className="flex gap-2.5">
      {items.map((item) => (
        <div key={item.label} className="bs-card bs-num min-w-0 flex-1 !px-2 !py-[13px]">
          <div className={`text-[21px] font-bold leading-[1.3] ${item.accent ? 'text-link' : ''}`}>{item.value}</div>
          <div className="bs-small">{item.label}</div>
        </div>
      ))}
    </div>
  );
}

const Note = ({ children }: { children: React.ReactNode }) => (
  <div className="bs-card text-left"><p className="bs-body">{children}</p></div>
);

function endScreen(
  result: FinishResult,
  info: RoundInfo,
  moreDue: number,
  leave: () => void,
  again: () => void,
  busy: boolean,
): [React.ReactNode, React.ReactNode] {
  const wrong = result.total - result.score;
  const score = { value: `${result.score}/${result.total}`, label: tr("components.learn.RoundPlayer.goed-2"), accent: true };
  const tomorrow = wrong > 0 ? (
    <Note>{rich(tr("components.learn.RoundPlayer.in-je-herhaling"), { terug: wrong === 1 ? tr("components.learn.RoundPlayer.1-vraag-komt-morgen-terug") : tr("components.learn.RoundPlayer.vragen-komen-morgen-terug", { wrong: wrong }) })}</Note>
  ) : null;
  const on = (label: string) => (
    <button type="button" data-main onClick={leave} className={primary}>
      {label} <ArrowRight size={18} aria-hidden />
    </button>
  );
  const head = (title: string) => (
    <>
      <Emblem kind={result.kind} pop />
      <h1 className="bs-h1">{title}</h1>
    </>
  );

  if (result.kind === 'lesson') {
    return [
      <>
        {head(wrong === 0 ? tr("components.learn.RoundPlayer.alles-goed") : tr("components.learn.RoundPlayer.quiz-klaar"))}
        <Tiles items={[score]} />
        {tomorrow}
      </>,
      <button key="again" type="button" onClick={again} disabled={busy} className={quiet}>{tr("components.learn.RoundPlayer.nog-een-keer-2")}</button>,
    ];
  }
  if (result.kind === 'review') {
    return [
      <>
        {head(tr("components.learn.RoundPlayer.herhaling-klaar"))}
        <p className="text-[15px] leading-[1.5] text-ink-muted">{tr("components.learn.RoundPlayer.wat-je-goed-had-zie-je")}</p>
      </>,
      <>
        {on(tr("components.learn.RoundPlayer.terug-naar-mijn-pad"))}
        {moreDue > 0 ? <button type="button" onClick={again} disabled={busy} className={quiet}>{tr("components.learn.RoundPlayer.nog-een-ronde")}</button> : null}
      </>,
    ];
  }
  if (result.kind === 'test' && !result.passed) {
    return [
      <>
        {head(tr("components.learn.RoundPlayer.nog-net-niet"))}
        <Tiles items={[score, { value: `${result.passMark}`, label: tr("components.learn.RoundPlayer.nodig") }]} />
        <Note>{tr("components.learn.RoundPlayer.je-fouten-komen-terug-in-je")}</Note>
      </>,
      <>
        <button type="button" data-main onClick={again} disabled={busy} className={primary}>
          <RotateCcw size={18} aria-hidden />{tr("components.learn.RoundPlayer.opnieuw-proberen")}</button>
        <button type="button" onClick={leave} className={quiet}>{tr("components.learn.RoundPlayer.terug-naar-mijn-pad")}</button>
      </>,
    ];
  }
  if (result.kind === 'test') {
    return [
      <>
        {head(info.ref != null ? tr("components.learn.RoundPlayer.deel-gehaald", { ref: info.ref }) : tr("components.learn.RoundPlayer.gehaald"))}
        <Tiles items={[score, { value: `+${result.xp}`, label: 'XP' }]} />
        {result.opened ? (
          <div className="bs-card text-left">
            <p className="bs-eyebrow">{tr("components.learn.RoundPlayer.nu-open")}</p>
            <h2 className="bs-h3 mt-0.5">{result.opened.title}</h2>
            <p className="bs-meta">{refLabel(result.opened.subtitle)}</p>
          </div>
        ) : null}
      </>,
      on(tr("components.learn.RoundPlayer.verder")),
    ];
  }
  return [
    <>
      {head(tr("components.learn.RoundPlayer.goed-geoefend"))}
      <Tiles
        items={[
          { value: `+${result.xp}`, label: 'XP' },
          score,
          { value: result.xpTotal.toLocaleString(INTL_LOCALE), label: tr("components.learn.RoundPlayer.xp-totaal") },
        ]}
      />
      {tomorrow}
    </>,
    on(tr("components.learn.RoundPlayer.verder")),
  ];
}

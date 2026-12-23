'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Reorder } from 'framer-motion';
import { BookOpen, Brain, Check, GripHorizontal, RefreshCw, X } from 'lucide-react';
import { CrownIcon } from './icons';
import EnergyOffer from './EnergyOffer';
import { COLUMN, RAIL_BALANCE } from '../leerpad/ui';
import { Btn, Card, Eyebrow, Medallion, Tile } from './ui';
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

/** The buttons under a question, in proportion to the wide column. */
const BUTTONS =
  'lg:[&>button]:mx-auto lg:[&>button]:h-[calc(48*var(--u,1px))] lg:[&>button]:max-w-[calc(480*var(--u,1px))] lg:[&>button]:text-[length:calc(15*var(--u,1px))]';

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
      setError('Je resultaat kon niet worden opgeslagen. Probeer het opnieuw.');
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
        else setError(data?.message ?? 'Er ging iets mis. Probeer het opnieuw.');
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
      setQueue(open.map((exercise) => ({ exercise, retry: false })));
      if (open.length === 0) await finish(view.id);
    } finally {
      setBusy(false);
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
        setError('Je antwoord kon niet worden nagekeken. Probeer het opnieuw.');
        return;
      }
      const data = (await res.json()) as Feedback;
      setFeedback(data);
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
    if (session.kind === 'review') return `HERHALEN - ${n} VAN ${total}`;
    return `VRAAG ${n} VAN ${total}${turn.exercise.type === 'tf' ? ' - JUIST OF ONJUIST' : ''}`;
  }, [session, turn, total, queue, position]);

  if (outOfEnergy && !embedded) return <EnergyOffer onClose={leave} />;

  const header = (
    <header className="relative flex h-[52px] flex-none items-center border-b border-line bg-surface px-2.5">
      <button type="button" onClick={leave} aria-label="Sluiten" className="flex h-9 w-9 items-center justify-center rounded-btn text-ink-muted hover:bg-line-soft">
        <X size={17} />
      </button>
      <div className="pointer-events-none absolute inset-x-16 text-center">
        <div className="truncate text-[14px] font-bold text-ink">{info.studyTitle}</div>
        <div className="text-[11.5px] text-ink-faint">Mijn pad</div>
      </div>
    </header>
  );

  // The questions take the lesson's column from lg; intro and end screens stay compact.
  const shell = (body: React.ReactNode, foot?: React.ReactNode, wide = false) => (
    <div className={`flex h-full min-h-0 flex-col text-ink ${embedded ? 'bg-les-bg' : 'bg-surface'}`}>
      {embedded ? null : header}
      <div className={`min-h-0 flex-1 overflow-auto ${embedded ? '' : RAIL_BALANCE}`}>
        <div className={`${wide ? `${COLUMN} max-lg:max-w-[420px]` : 'mx-auto w-full max-w-[420px]'} flex min-h-full flex-col justify-center gap-3.5 px-5 py-8`}>
          {body}
          {error ? <p role="alert" className="text-[13px] text-[#b91c1c]">{error}</p> : null}
          {foot ? <div className={`mt-1 flex flex-col gap-1.5 ${wide ? BUTTONS : ''}`}>{foot}</div> : null}
        </div>
      </div>
    </div>
  );

  if (result) return shell(...endScreen(result, moreDue, leave, () => void start()));

  if (!session) {
    if (!info.intro) {
      return shell(
        <p className="text-center text-[14px] text-ink-muted">{error ? '' : 'Vragen klaarzetten...'}</p>,
        error && !embedded ? <Btn onClick={leave}>Terug naar mijn pad</Btn> : null,
      );
    }
    return shell(
      <>
        <Medallion>{info.kind === 'test' ? <CrownIcon size={28} /> : <Brain size={28} />}</Medallion>
        <h1 className="text-center text-[26px] font-bold">{info.intro.title}</h1>
        <p className="text-center text-[15px] leading-[1.5] text-ink-body">{info.intro.text}</p>
        {info.intro.note ? <Card className="text-[13.5px] leading-[1.5] text-ink-body">{info.intro.note}</Card> : null}
      </>,
      <>
        <Btn onClick={() => void start()} disabled={busy}>
          {busy ? 'Vragen klaarzetten...' : info.kind === 'test' ? 'Start de toets' : 'Start  +10 XP'}
        </Btn>
        <Btn kind="text" onClick={leave}>{info.kind === 'test' ? 'Later' : 'Nu niet'}</Btn>
      </>,
    );
  }

  if (!turn) return shell(<p className="text-center text-[14px] text-ink-muted">Even geduld...</p>);

  const ex = turn.exercise;
  const right = new Set(feedback?.answer ?? []);
  const progress = Math.round(((position + (feedback ? 1 : 0.4)) / Math.max(1, queue.length)) * 100);

  const option = (o: { id: string; text: string }) => {
    const picked = choice === o.id;
    const ok = feedback && right.has(o.id);
    const bad = feedback && picked && !right.has(o.id);
    const look = ok
      ? 'border-2 border-[#059669] bg-[rgba(5,150,105,.08)]'
      : bad
        ? 'border-2 border-[#dc2626] bg-[rgba(220,38,38,.07)]'
        : picked
          ? 'border-2 border-teal bg-teal-faint'
          : 'border border-line bg-surface hover:bg-line-soft';
    return (
      <button
        key={o.id}
        type="button"
        disabled={Boolean(feedback)}
        onClick={() => setChoice(o.id)}
        aria-pressed={picked}
        className={`flex min-h-[calc(56*var(--u,1px))] items-center gap-2.5 rounded-[14px] px-4 py-2.5 text-left text-[length:calc(15*var(--u,1px))] font-semibold text-ink ${look}`}
      >
        <span className="flex-1">
          {o.text}
          {bad ? <span className="block text-[length:calc(13*var(--u,1px))] font-normal text-ink-muted">Jouw antwoord</span> : null}
          {ok && ex.type === 'tf' && !picked ? <span className="block text-[length:calc(13*var(--u,1px))] font-normal text-ink-muted">Goede antwoord</span> : null}
        </span>
        {bad ? <X size={20} className="text-[#dc2626]" /> : ok || picked ? <Check size={20} className="text-teal-dark" /> : null}
      </button>
    );
  };

  let body: React.ReactNode;
  if (ex.type === 'tf') {
    body = (
      <>
        <Card className="text-[length:calc(15*var(--u,1px))] font-semibold">Antwoord: {ex.statement}</Card>
        {feedback ? (
          ex.options.map(option)
        ) : (
          <div className="flex gap-2.5">
            {ex.options.map((o) => (
              <button
                key={o.id}
                type="button"
                disabled={busy}
                onClick={() => {
                  setChoice(o.id);
                  void answer(o.id);
                }}
                className="flex h-[calc(120*var(--u,1px))] flex-1 flex-col items-center justify-center gap-2 rounded-card border-2 border-b-[5px] border-line bg-surface text-[length:calc(17*var(--u,1px))] font-bold text-ink hover:bg-line-soft"
              >
                {o.id === 'true' ? <Check size={30} className="text-teal-dark" /> : <X size={30} className="text-teal-dark" />}
                {o.text}
              </button>
            ))}
          </div>
        )}
      </>
    );
  } else if (ex.type === 'word') {
    const [before, after] = (ex.statement ?? '').split('_____');
    body = (
      <>
        <Card className="p-[18px] font-serif text-[length:calc(18*var(--u,1px))] leading-[1.75]">
          {before}
          <span className="mx-1 inline-block min-w-[78px] border-b-2 border-teal text-center">{choice ?? ' '}</span>
          {after}
        </Card>
        <div className="flex flex-wrap gap-2.5">
          {ex.options.map((o) => {
            const ok = feedback && right.has(o.id);
            const bad = feedback && choice === o.id && !right.has(o.id);
            return (
              <button
                key={o.id}
                type="button"
                disabled={Boolean(feedback)}
                onClick={() => setChoice(o.id)}
                className={`h-12 rounded-[12px] px-5 font-serif text-[length:calc(16*var(--u,1px))] font-semibold text-ink ${ok ? 'border-2 border-[#059669]' : bad ? 'border-2 border-[#dc2626]' : choice === o.id ? 'border-2 border-teal bg-teal-faint' : 'border border-line-strong bg-surface'}`}
              >
                {o.text}
              </button>
            );
          })}
        </div>
      </>
    );
  } else if (ex.type === 'order') {
    body = (
      <>
        <p className="-mt-1.5 text-[length:calc(14*var(--u,1px))] text-ink-muted">Sleep de regels op hun plek.</p>
        <Reorder.Group axis="y" values={order} onReorder={feedback ? () => {} : setOrder} className="flex flex-col gap-2.5">
          {order.map((item, i) => {
            const ok = feedback && feedback.answer[i] === item.id;
            return (
              <Reorder.Item
                key={item.id}
                value={item}
                drag={feedback ? false : 'y'}
                className={`flex min-h-[calc(56*var(--u,1px))] touch-none cursor-grab items-center gap-3 rounded-[14px] bg-surface px-3.5 py-2.5 text-[length:calc(14*var(--u,1px))] font-semibold active:cursor-grabbing ${feedback ? (ok ? 'border-2 border-[#059669]' : 'border-2 border-[#dc2626]') : 'border border-line'}`}
              >
                <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-teal-soft text-[length:calc(13*var(--u,1px))] font-bold text-[#0F766E]">{i + 1}</span>
                <span className="flex-1">{item.text}</span>
                <GripHorizontal size={18} className="flex-none text-ink-faint" />
              </Reorder.Item>
            );
          })}
        </Reorder.Group>
      </>
    );
  } else {
    body = <>{ex.options.map(option)}</>;
  }

  const href = readerHref(feedback?.reference ?? null);
  const foot = feedback ? (
    <>
      <div className={`rounded-[14px] border border-line px-4 py-3 ${feedback.correct ? 'border-l-4 border-l-[#059669]' : 'border-l-4 border-l-[#dc2626]'}`} role="status">
        <div className={`flex items-center gap-2 text-[length:calc(18*var(--u,1px))] font-bold ${feedback.correct ? 'text-[#047857]' : 'text-[#b91c1c]'}`}>
          {feedback.correct ? <Check size={22} /> : null}
          {feedback.correct ? 'Goed!' : 'Nog niet goed'}
        </div>
        {feedback.explanation || feedback.reference ? (
          <p className="mt-1 text-[length:calc(14*var(--u,1px))] leading-[1.5]">
            {[feedback.explanation, feedback.reference].filter(Boolean).join(' - ')}
          </p>
        ) : null}
        {!feedback.correct && href ? (
          <a href={href} target="_blank" rel="noreferrer" className="mt-2 flex items-center gap-2 text-[length:calc(14*var(--u,1px))] font-bold text-teal-dark no-underline dark:text-teal-400">
            <BookOpen size={18} /> Lees het vers
          </a>
        ) : null}
        {!feedback.correct && session.kind !== 'test' ? (
          <p className="mt-1 text-[length:calc(13*var(--u,1px))] text-ink-muted">
            {(session.kind === 'practice' || session.kind === 'lesson') && !turn.retry ? 'Deze vraag komt straks terug.' : 'Deze vraag komt morgen terug.'}
          </p>
        ) : null}
      </div>
      <Btn kind={feedback.correct ? 'ok' : 'bad'} onClick={() => void next()} disabled={busy}>Verder</Btn>
    </>
  ) : ex.type === 'tf' ? null : ex.type === 'order' ? (
    <Btn onClick={() => void answer(order.map((o) => o.id))} disabled={busy}>Controleer</Btn>
  ) : (
    <Btn kind={choice ? 'primary' : 'off'} onClick={() => choice && void answer(choice)} disabled={busy || !choice}>
      {choice ? 'Controleer' : 'Kies een antwoord'}
    </Btn>
  );

  return shell(
    <>
      <div className="h-2 overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full bg-teal transition-[width]" style={{ width: `${progress}%` }} />
      </div>
      {turn.retry ? (
        <div className="flex items-center gap-1.5 text-[length:calc(11*var(--u,1px))] font-bold tracking-[0.08em] text-[#ea580c]">
          <RefreshCw size={14} /> NOG EEN KEER
        </div>
      ) : (
        <Eyebrow className="lg:text-[length:calc(11*var(--u,1px))]">{eyebrow}</Eyebrow>
      )}
      <h1 className="text-[length:calc(21*var(--u,1px))] font-bold leading-tight">{ex.prompt}</h1>
      {body}
    </>,
    foot,
    true,
  );
}

function endScreen(
  result: FinishResult,
  moreDue: number,
  leave: () => void,
  again: () => void,
): [React.ReactNode, React.ReactNode] {
  const wrong = result.total - result.score;
  if (result.kind === 'lesson') {
    return [
      <>
        <Medallion><Check size={28} /></Medallion>
        <h1 className="text-center text-[26px] font-bold">{wrong === 0 ? 'Alles goed!' : 'Quiz klaar'}</h1>
        <div className="flex gap-2.5">
          <Tile value={`${result.score}/${result.total}`} label="goed" accent />
        </div>
        {wrong > 0 ? (
          <Card className="text-[13.5px] text-ink-body">
            {wrong === 1 ? '1 vraag komt morgen terug' : `${wrong} vragen komen morgen terug`} in je herhaling.
          </Card>
        ) : null}
      </>,
      <Btn key="again" kind="text" onClick={again}>Nog een keer</Btn>,
    ];
  }
  if (result.kind === 'review') {
    return [
      <>
        <Medallion><RefreshCw size={28} /></Medallion>
        <h1 className="text-center text-[26px] font-bold">Herhaling klaar</h1>
        <p className="text-center text-[15px] leading-[1.5] text-ink-body">
          Wat je goed had, zie je over 3 dagen nog een keer. Daarna na 7 en 21 dagen.
        </p>
      </>,
      <>
        <Btn onClick={leave}>Terug naar mijn pad</Btn>
        {moreDue > 0 ? <Btn kind="secondary" onClick={again}>Nog een ronde</Btn> : null}
      </>,
    ];
  }
  if (result.kind === 'test' && !result.passed) {
    return [
      <>
        <Medallion><CrownIcon size={28} /></Medallion>
        <h1 className="text-center text-[26px] font-bold">Nog net niet</h1>
        <div className="flex gap-2.5">
          <Tile value={`${result.score}/${result.total}`} label="goed" accent />
          <Tile value={`${result.passMark}`} label="nodig" />
        </div>
        <Card className="text-[13.5px] leading-[1.5] text-ink-body">
          Je fouten komen terug in je herhaling. Probeer het gerust opnieuw, je verliest niets.
        </Card>
      </>,
      <>
        <Btn onClick={again}>Opnieuw proberen</Btn>
        <Btn kind="text" onClick={leave}>Terug naar mijn pad</Btn>
      </>,
    ];
  }
  if (result.kind === 'test') {
    return [
      <>
        <Medallion><CrownIcon size={28} /></Medallion>
        <h1 className="text-center text-[28px] font-bold">Toets gehaald</h1>
        <div className="flex gap-2.5">
          <Tile value={`${result.score}/${result.total}`} label="goed" accent />
          <Tile value={`+${result.xp}`} label="XP" />
        </div>
        {result.opened ? (
          <Card>
            <Eyebrow>Nu open</Eyebrow>
            <div className="mt-1 text-[16px] font-bold">{result.opened.title}</div>
            <div className="text-[13px] text-ink-muted">{result.opened.subtitle}</div>
          </Card>
        ) : null}
      </>,
      <Btn key="go" onClick={leave}>Verder</Btn>,
    ];
  }
  return [
    <>
      <Medallion><Check size={28} /></Medallion>
      <h1 className="text-center text-[26px] font-bold">Goed geoefend</h1>
      <div className="flex gap-2.5">
        <Tile value={`+${result.xp}`} label="XP" />
        <Tile value={`${result.score}/${result.total}`} label="goed" accent />
        <Tile value={`${result.xpTotal}`} label="XP totaal" />
      </div>
      {wrong > 0 ? (
        <Card className="text-[13.5px] text-ink-body">
          {wrong === 1 ? '1 vraag komt morgen terug' : `${wrong} vragen komen morgen terug`} in je herhaling.
        </Card>
      ) : null}
    </>,
    <Btn key="go" onClick={leave}>Verder</Btn>,
  ];
}

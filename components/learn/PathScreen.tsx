'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowLeftRight, Brain, ChevronRight, Flame, Play, RefreshCw, X, Zap } from 'lucide-react';
import { StreakFlame, StreakFrost } from '../kit/StreakIcons';
import { LOCAL_ANSWERS_KEY } from '../../lib/learn/client';
import { isBookStudy } from '../../lib/learn/books';
import { learnFetch } from '../../lib/learn/guestClient';
import ChooseStudy from './ChooseStudy';
import EnergyOffer from './EnergyOffer';
import LessonGuide from './LessonGuide';
import { PathBackdrop, moodOf } from './art/PathBackdrop';
import PathNodes from './PathNodes';
import StreakDialog from './StreakDialog';
import TopCard from './TopCard';
import { ChestIcon, CrownIcon } from './icons';
import { Btn, Card, Eyebrow, Medallion, Tile } from './ui';
import { localBibleLevel, type LearnNode, type LearnState, type StudyCard } from './types';

const CHIP = 'inline-flex h-[30px] flex-none items-center gap-[5px] rounded-full border border-line bg-surface px-2.5 text-[13px] font-bold tabular-nums text-ink';

function GoalRing({ value, goal }: { value: number; goal: number }) {
  const part = Math.min(1, goal ? value / goal : 0);
  return (
    <svg width="22" height="22" viewBox="0 0 36 36" aria-hidden>
      <circle cx="18" cy="18" r="15" fill="none" stroke="var(--line)" strokeWidth="4" />
      <circle cx="18" cy="18" r="15" fill="none" stroke="#0D9488" strokeWidth="4" strokeLinecap="round" strokeDasharray={`${part * 94.2} 95`} transform="rotate(-90 18 18)" />
    </svg>
  );
}

const HOW = [
  { icon: Play, title: 'Les afronden: +15 XP', text: 'De volgende stap gaat open' },
  { icon: Brain, title: 'Oefenen: +10 XP', text: 'Vragen over de les die je net deed' },
  { icon: CrownIcon, title: 'Tussentoets: +30 XP', text: '8 van de 10 goed om door te gaan' },
  { icon: ChestIcon, title: 'Beloning na 3 lessen', text: 'Extra XP en een reeks-bevriezer' },
  { icon: Flame, title: 'Reeks', text: 'Minstens 1 les of ronde per dag' },
  { icon: RefreshCw, title: 'Herhalen', text: 'Fouten komen terug na 1, 3, 7 en 21 dagen' },
];

function Overlay({ children, onClose, label }: { children: React.ReactNode; onClose: () => void; label: string }) {
  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[110] bg-slate-900/45" />
        <Dialog.Content aria-describedby={undefined} className="fixed inset-0 z-[111] overflow-auto bg-surface text-ink outline-none md:inset-auto md:left-1/2 md:top-1/2 md:max-h-[calc(100dvh-2rem)] md:w-[460px] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-[20px] md:shadow-xl">
          <Dialog.Title className="sr-only">{label}</Dialog.Title>
          <button type="button" onClick={onClose} aria-label="Sluiten" className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-btn text-ink-muted hover:bg-line-soft">
            <X size={18} />
          </button>
          <div className="flex min-h-full flex-col justify-center gap-3.5 px-6 pb-6 pt-14">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export default function PathScreen({
  initial,
  all,
  guest = false,
}: {
  initial: LearnState;
  all: StudyCard[];
  /** No account: progress lives in this browser. */
  guest?: boolean;
}) {
  const router = useRouter();
  const api = useMemo(() => learnFetch(guest), [guest]);
  // A guest's state is only known once this browser has been read.
  const [ready, setReady] = useState(!guest);
  const [state, setState] = useState(initial);
  const [choosing, setChoosing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sheet, setSheet] = useState<'reeks' | 'how' | 'energy' | 'chest' | 'guide' | null>(null);
  const [chest, setChest] = useState<LearnNode | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showPath, setShowPath] = useState(false);
  const pane = useRef<HTMLDivElement>(null);

  // The server's idea of a guest is empty; a refresh must not put it back.
  useEffect(() => {
    if (!guest) setState(initial);
  }, [initial, guest]);

  const refresh = useCallback(async (level?: string | null) => {
    const res = await api(`/api/v1/learn${level ? `?level=${level}` : ''}`);
    if (res.ok) setState((await res.json()) as LearnState);
    setReady(true);
  }, [api]);

  // The onboarding answer lives in this browser; the suggestions follow it.
  // Also picks up whatever changed since the page was rendered.
  useEffect(() => {
    void refresh(localBibleLevel(LOCAL_ANSWERS_KEY));
  }, [refresh]);

  async function choose(studyId: string) {
    setBusy(true);
    setError(null);
    try {
      const res = await api('/api/v1/learn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studyId }),
      });
      if (!res.ok) throw new Error();
      setState((await res.json()) as LearnState);
      setChoosing(false);
      // The shell scrolls on a phone; the list left it at the button.
      requestAnimationFrame(() => {
        for (let el: HTMLElement | null = pane.current; el; el = el.parentElement) el.scrollTop = 0;
      });
      setShowPath(false);
      if (!guest) router.refresh();
    } catch {
      setError('Kiezen is niet gelukt. Probeer het opnieuw.');
    } finally {
      setBusy(false);
    }
  }

  const { energy } = state;
  // A theme study chosen earlier is not on the path any more.
  const study = state.study && isBookStudy(state.study.id) ? state.study : null;
  const suggestions = state.suggestions.filter((s) => isBookStudy(s.id));
  const empty = !energy.unlimited && energy.left <= 0;

  if (!ready) return <div className="min-h-[60vh]" />;

  if (!study || choosing) {
    return (
      <div className="md:min-h-0 md:flex-1 md:overflow-y-auto">
        {error ? <p role="alert" className="mb-3 text-center text-[13px] text-[#b91c1c]">{error}</p> : null}
        <ChooseStudy
          suggestions={suggestions}
          all={all}
          busy={busy}
          onBegin={(id) => void choose(id)}
          onBack={study ? () => setChoosing(false) : undefined}
        />
      </div>
    );
  }

  const lessonHref = (day: number) => `/studie/${study.id}/${day}`;
  const roundHref = (kind: string, ref?: number) =>
    `/studie/ronde?kind=${kind}&studie=${study.id}${ref != null ? `&ref=${ref}` : ''}`;

  function start(node: LearnNode) {
    if (node.kind === 'chest') {
      setChest(node);
      setSheet('chest');
      return;
    }
    // Something new needs energy; a finished lesson can always be reread.
    if (empty && !(node.kind === 'lesson' && node.state === 'done') && !node.button.startsWith('Verder')) {
      setSheet('energy');
      return;
    }
    setBusy(true);
    if (node.kind === 'lesson') router.push(lessonHref(node.day as number));
    else if (node.kind === 'practice') router.push(roundHref('practice', node.day as number));
    else router.push(roundHref('test', node.part));
  }

  async function claim() {
    if (!chest) return;
    setBusy(true);
    const res = await api('/api/v1/learn/chest', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studyId: study!.id, part: chest.part }),
    });
    setBusy(false);
    if (res.ok) {
      setSheet(null);
      await refresh();
    }
  }

  const count = study.lessonCount;
  const pct = Math.round((state.lessonsDone / count) * 100);
  const nextNumber = Math.min(state.lessonsDone + 1, count);
  const hours = study.totalMinutes >= 60 ? `${(study.totalMinutes / 60).toFixed(1).replace('.', ',').replace(',0', '')} uur` : `${study.totalMinutes} min`;

  const overlays = (
    <>
      {sheet === 'guide' ? (
        <LessonGuide
          state={state}
          onClose={() => setSheet(null)}
          onStart={(node) => {
            setSheet(null);
            start(node);
          }}
        />
      ) : null}
      <StreakDialog state={state} open={sheet === 'reeks'} onClose={() => setSheet(null)} />
      {sheet === 'energy' ? (
        <Dialog.Root open onOpenChange={(open) => !open && setSheet(null)}>
          <Dialog.Portal>
            <Dialog.Content aria-describedby={undefined} className="fixed inset-0 z-[111] bg-surface outline-none">
              <Dialog.Title className="sr-only">Je energie is op</Dialog.Title>
              <EnergyOffer onClose={() => setSheet(null)} guest={guest} />
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      ) : null}
      {sheet === 'how' ? (
        <Overlay onClose={() => setSheet(null)} label="Zo maak je vooruitgang">
          <h2 className="text-[24px] font-bold">Zo maak je vooruitgang</h2>
          <Card>
            {HOW.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-center gap-3 py-2">
                <span className="flex h-[34px] w-[34px] flex-none items-center justify-center rounded-btn bg-teal-faint text-teal-dark">
                  <Icon size={17} />
                </span>
                <span>
                  <b className="block text-[14px]">{title}</b>
                  <span className="text-[13px] text-ink-muted">{text}</span>
                </span>
              </div>
            ))}
          </Card>
          <p className="text-[13px] text-ink-muted">Geen hartjes en geen competitie: een fout is iets om te herhalen.</p>
          <Btn onClick={() => setSheet(null)}>Begrepen</Btn>
        </Overlay>
      ) : null}
      {sheet === 'chest' && chest ? (
        <Overlay onClose={() => setSheet(null)} label="Beloning">
          <Medallion><ChestIcon size={28} /></Medallion>
          <h2 className="text-center text-[28px] font-bold">Beloning!</h2>
          <p className="text-center text-[15px] text-ink-body">{chest.subtitle}.</p>
          <div className="flex gap-2.5">
            <Tile value="+20" label="extra XP" />
            <Tile value="1" label="reeks-bevriezer" accent />
          </div>
          <Btn onClick={() => void claim()} disabled={busy}>Pak je beloning</Btn>
        </Overlay>
      ) : null}
    </>
  );

  if (state.finished && !showPath) {
    const next = state.finished.next && isBookStudy(state.finished.next.id) ? state.finished.next : null;
    return (
      <div className="md:min-h-0 md:flex-1 md:overflow-y-auto">
      <div className="mx-auto flex w-full max-w-[460px] flex-col gap-3.5">
        {study.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={study.image} alt="" className="h-[170px] w-full rounded-card object-cover" />
        ) : null}
        <Eyebrow>Na les {count}</Eyebrow>
        <h1 className="text-[26px] font-bold leading-tight">{study.title} afgerond</h1>
        <div className="flex gap-2.5">
          <Tile value={`${count}`} label={count === 1 ? 'les' : 'lessen'} accent />
          <Tile value={`${state.xp}`} label="XP" />
          {state.finished.percentCorrect != null ? <Tile value={`${state.finished.percentCorrect}%`} label="goed" /> : null}
        </div>
        {next ? (
          <Card>
            <Eyebrow>Volgende op je pad</Eyebrow>
            <div className="mt-1 text-[16px] font-bold">{next.title}</div>
            <div className="text-[13px] text-ink-muted">Je kunt ook zelf iets anders kiezen</div>
          </Card>
        ) : null}
        <div className="mt-3 flex flex-col gap-1.5">
          {next ? <Btn onClick={() => void choose(next.id)} disabled={busy}>Begin met {next.title}</Btn> : null}
          <Btn kind="secondary" onClick={() => setChoosing(true)}>Ander bijbelboek kiezen</Btn>
          <Btn kind="text" onClick={() => setShowPath(true)}>Bekijk je pad</Btn>
        </div>
      </div>
      </div>
    );
  }

  const top = state.top!;
  return (
    // md and up the two columns fill the screen and the path scrolls on its own.
    <>
    {/* The hills lie at the foot of the whole page, from edge to edge: this one
        is placed in the shell's body. On a phone that body scrolls, so there it
        stands still above the tab bar. */}
    <div className="pointer-events-none absolute inset-0 max-md:fixed max-md:inset-x-0 max-md:bottom-[var(--mobile-tabbar-h)] max-md:top-auto max-md:h-40">
      <PathBackdrop mood={moodOf(study.title)} scrollRef={pane} />
    </div>
    {/* Down to the edge, so the path runs over the hills instead of stopping above it. */}
    <div className="relative z-[1] flex min-h-0 flex-1 flex-col gap-3.5 md:-mb-[26px]">
      <div className="flex flex-none items-center gap-2 max-md:gap-1.5">
        <button
          type="button"
          onClick={() => setChoosing(true)}
          className="flex h-11 min-w-0 items-center gap-2.5 rounded-[12px] border border-line bg-surface pl-1.5 pr-3.5 text-left max-md:gap-2 max-md:pr-2.5 hover:bg-line-soft"
          aria-label={`Studie: ${study.title}. Wissel van studie`}
        >
          {study.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={study.image} alt="" className="h-8 w-8 flex-none rounded-[8px] object-cover" />
          ) : (
            <span className="h-8 w-8 flex-none rounded-[8px] bg-banner" />
          )}
          <b className="truncate text-[14.5px] text-ink">{study.title.split(' - ')[0]}</b>
          <ArrowLeftRight size={15} className="flex-none text-ink-muted" />
        </button>
        <span className="flex-1" />
        <button type="button" onClick={() => setSheet('how')} className={`${CHIP} !pl-1`} aria-label={`Dagdoel: ${state.xpToday} van ${state.xpGoal} XP`}>
          <GoalRing value={state.xpToday} goal={state.xpGoal} />
          {state.xpToday}/{state.xpGoal}
        </button>
        <button type="button" onClick={() => setSheet('reeks')} className={CHIP} aria-label={`Leesreeks: ${state.streak}`}>
          {state.reeks.freezeHolding ? <StreakFrost size={15} className="text-[#0284c7]" /> : <StreakFlame size={15} className={state.streak > 0 ? 'text-[#ea580c]' : 'text-ink-faint'} />}
          {state.streak}
        </button>
        <button
          type="button"
          onClick={() => !energy.unlimited && setSheet('energy')}
          className={CHIP}
          aria-label={energy.unlimited ? 'Onbeperkte energie' : `Energie: ${energy.left} van ${energy.max}`}
        >
          <Zap size={14} strokeWidth={2.4} className="text-teal" />
          {energy.unlimited ? '∞' : energy.left}
        </button>
      </div>

      <div className="flex min-h-0 flex-1 gap-[22px] max-lg:flex-col md:max-lg:overflow-y-auto">
        <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-3.5 max-lg:flex-none">
          <TopCard
            eyebrow={top.eyebrow}
            title={top.title}
            image={study.image}
            onGuide={() => setSheet('guide')}
          />
          {state.review.count > 0 ? (
            <Link
              href={roundHref('review')}
              onClick={(e) => {
                if (empty) {
                  e.preventDefault();
                  setSheet('energy');
                }
              }}
              className="mt-0.5 flex flex-none items-center gap-3 rounded-[14px] border border-line bg-surface px-3.5 py-2.5 text-ink no-underline hover:bg-line-soft"
            >
              <RefreshCw size={22} className="flex-none text-teal-dark" />
              <span className="flex-1">
                <b className="block text-[14px]">
                  {state.review.count} {state.review.count === 1 ? 'vraag' : 'vragen'} om te herhalen
                </b>
                <span className="text-[12px] text-ink-muted">
                  Van eerder{energy.unlimited ? '' : ` - ${state.review.cost} energie`}
                </span>
              </span>
              <ChevronRight size={18} className="text-ink-muted" />
            </Link>
          ) : null}
          <div ref={pane} className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden pt-2 max-lg:flex-none max-lg:overflow-visible">
            <PathNodes nodes={state.nodes} currentId={state.currentId} busy={busy} onStart={start} />
          </div>
        </div>

        <aside className="flex w-[340px] flex-none flex-col gap-3.5 overflow-y-auto pb-[26px] max-lg:w-full">
          {state.nextLesson ? (
            <Card>
              <Eyebrow>Verder waar je was</Eyebrow>
              <div className="mb-2.5 mt-1.5 text-[18px] font-bold">Les {nextNumber} van {count}</div>
              <div className="flex items-center gap-2.5">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-line">
                  <div className="h-full rounded-full bg-teal" style={{ width: `${pct}%` }} />
                </div>
                <span className="text-[12px] text-ink-muted">{pct} %</span>
              </div>
              <div className="mt-3">
                <Btn
                  onClick={() => {
                    const node = state.nodes.find((n) => n.kind === 'lesson' && n.day === state.nextLesson!.day);
                    // A test or chest in between comes first.
                    const current = state.nodes.find((n) => n.id === state.currentId);
                    if (current && (current.kind === 'test' || current.kind === 'chest')) start(current);
                    else if (node) start(node);
                  }}
                >
                  Verder met les {nextNumber}
                </Btn>
              </div>
            </Card>
          ) : null}
          <button type="button" onClick={() => setSheet('how')} className="text-left">
            <Card>
              <div className="flex justify-between text-[14px] font-bold">
                <span>Dagdoel</span>
                <span className="text-ink-muted">{state.xpToday} van {state.xpGoal} XP</span>
              </div>
              <div className="mb-2 mt-2.5 h-2 overflow-hidden rounded-full bg-line">
                <div className="h-full rounded-full bg-teal" style={{ width: `${Math.min(100, (state.xpToday / state.xpGoal) * 100)}%` }} />
              </div>
              <div className="text-[12.5px] text-ink-muted">{state.xp} XP in totaal</div>
            </Card>
          </button>
          <Link href={`/studies/${study.id}`} className="block text-ink no-underline">
            <Card>
              <div className="mb-1.5 text-[15px] font-bold">Over deze studie</div>
              {[
                ['Soort', study.type],
                ['Lessen', String(count)],
                ['Tijd', hours],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between border-t border-line py-2 text-[13px]">
                  <span className="text-ink-faint">{label}</span>
                  <b>{value}</b>
                </div>
              ))}
            </Card>
          </Link>
        </aside>
      </div>
      {overlays}
    </div>
    </>
  );
}

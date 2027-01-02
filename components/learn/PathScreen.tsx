'use client';

import { refLabel } from "../../lib/i18n/books";
import { INTL_LOCALE } from "../../lib/i18n/locale";
import { tr, rich } from "../../lib/i18n";
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import * as Dialog from '@radix-ui/react-dialog';
import { StreakFlame, StreakFrost } from '../kit/StreakIcons';
import RankingCard from '../ranking/RankingCard';
import { LOCAL_ANSWERS_KEY } from '../../lib/learn/client';
import { isBookStudy } from '../../lib/learn/books';
import ChooseStudy from './ChooseStudy';
import EnergyOffer from './EnergyOffer';
import LearnModal from './LearnModal';
import LessonGuide from './LessonGuide';
import { PathArt } from './art/PathArt';
import PathNodes from './PathNodes';
import SandGround from './SandGround';
import { ContinueCard, DailyGoalCard, StudyFactsCard } from './SideCards';
import StreakDialog from './StreakDialog';
import TopCard from './TopCard';
import { Btn, Card, Eyebrow, Tile } from './ui';
import { localBibleLevel, type LearnNode, type LearnState, type StudyCard } from './types';

/** The daily goal as a ring that fills; the same one as in the top bar. */
function GoalRing({ value, goal }: { value: number; goal: number }) {
  const part = goal > 0 ? Math.min(1, value / goal) : 0;
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" className="flex-none" aria-hidden>
      <circle cx="12" cy="12" r="9" fill="none" stroke="var(--line)" strokeWidth="4.2" />
      {part > 0 ? (
        <circle cx="12" cy="12" r="9" fill="none" stroke="#0D9488" strokeWidth="4.2" strokeLinecap="round" strokeDasharray={`${(part * 56.6).toFixed(1)} 56.6`} transform="rotate(-90 12 12)" />
      ) : null}
    </svg>
  );
}

const HOW = [
  { art: 'bookOpen', title: tr("components.learn.PathScreen.les-afronden-15-xp"), text: tr("components.learn.PathScreen.de-volgende-stap-gaat-open") },
  { art: 'lamp', title: tr("components.learn.PathScreen.oefenen-10-xp"), text: tr("components.learn.PathScreen.vragen-over-de-les-die-je") },
  { art: 'trail', title: tr("components.learn.PathScreen.test-je-bijbelkennis-30-xp"), text: tr("components.learn.PathScreen.8-van-de-10-goed-om") },
  { art: 'chestClosed', title: tr("components.learn.PathScreen.beloning-na-3-lessen"), text: tr("components.learn.PathScreen.extra-xp-en-een-reeks-bevriezer") },
  { art: null, title: tr("components.learn.PathScreen.reeks"), text: tr("components.learn.PathScreen.minstens-1-les-of-ronde-per") },
];

export default function PathScreen({
  initial,
  all,
  progress,
  offer = null,
}: {
  initial: LearnState;
  all: StudyCard[];
  /** Finished lessons per study id. */
  progress: Record<string, number>;
  /** A link named this book and it is not the one being followed: ask about it first. */
  offer?: string | null;
}) {
  const router = useRouter();
  const [state, setState] = useState(initial);
  const [choosing, setChoosing] = useState(Boolean(offer));
  const [busy, setBusy] = useState(false);
  const [sheet, setSheet] = useState<'reeks' | 'how' | 'energy' | 'chest' | 'guide' | null>(null);
  const [chest, setChest] = useState<LearnNode | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showPath, setShowPath] = useState(false);

  useEffect(() => setState(initial), [initial]);

  const refresh = useCallback(async (level?: string | null) => {
    const res = await fetch(`/api/v1/learn${level ? `?level=${level}` : ''}`);
    if (res.ok) setState((await res.json()) as LearnState);
  }, []);

  // The onboarding answer lives in this browser; the suggestions follow it.
  // Also picks up whatever changed since the page was rendered.
  useEffect(() => {
    void refresh(localBibleLevel(LOCAL_ANSWERS_KEY));
  }, [refresh]);

  async function choose(studyId: string) {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch('/api/v1/learn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studyId }),
      });
      if (!res.ok) throw new Error();
      setState((await res.json()) as LearnState);
      setChoosing(false);
      setShowPath(false);
      router.refresh();
    } catch {
      setError(tr("components.learn.PathScreen.kiezen-is-niet-gelukt-probeer-het"));
    } finally {
      setBusy(false);
    }
  }

  const { energy } = state;
  // A theme study chosen earlier is not on the path any more.
  const study = state.study && isBookStudy(state.study.id) ? state.study : null;
  const empty = !energy.unlimited && energy.left <= 0;

  // With a study the shell does not scroll (`fit`), so these screens do that
  // themselves, over the whole body. Without one the shell scrolls.
  const scroller = initial.study
    ? 'md:-mx-[28px] md:-my-[26px] md:min-h-0 md:flex-1 md:overflow-y-auto md:overflow-x-hidden md:px-[28px] md:py-[26px]'
    : '';

  if (!study || choosing) {
    return (
      <div className={scroller}>
        <ChooseStudy
          all={all}
          progress={progress}
          busy={busy}
          error={error}
          offer={offer}
          following={study ? { id: study.id, done: state.lessonsDone } : null}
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
    if (empty && !(node.kind === 'lesson' && node.state === 'done') && node.button !== tr("lib.learn.state.verder-met-de-les-15-xp")) {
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
    const res = await fetch('/api/v1/learn/chest', {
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
  const hours = study.totalMinutes >= 60 ? tr("components.learn.PathScreen.uur", { uren: Number((study.totalMinutes / 60).toFixed(1)).toLocaleString(INTL_LOCALE) }) : `${study.totalMinutes} min`;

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
            <Dialog.Content aria-describedby={undefined} className="bs fixed inset-0 z-[111] bg-surface outline-none">
              <Dialog.Title className="sr-only">{tr("components.learn.PathScreen.je-energie-is-op")}</Dialog.Title>
              <EnergyOffer onClose={() => setSheet(null)} />
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      ) : null}
      {sheet === 'how' ? (
        <LearnModal label={tr("components.learn.PathScreen.zo-maak-je-vooruitgang")} side="right" onClose={() => setSheet(null)}>
          <h2 className="bs-h1 mb-3 pr-10">{tr("components.learn.PathScreen.zo-maak-je-vooruitgang")}</h2>
          <div className="bs-rows">
            {HOW.map(({ art, title, text }) => (
              <div key={title} className="bs-row py-2.5">
                <span className="flex h-10 w-10 flex-none items-center justify-center">
                  {art ? <PathArt name={art} size={40} ground={false} still /> : <StreakFlame size={30} />}
                </span>
                <span className="min-w-0">
                  <b className="block font-bold">{title}</b>
                  <span className="bs-meta block">{text}</span>
                </span>
              </div>
            ))}
          </div>
          <p className="bs-meta mb-4 mt-2.5">{tr("components.learn.PathScreen.geen-hartjes-van-een-fout-leer")}</p>
          <Btn onClick={() => setSheet(null)}>{tr("components.learn.PathScreen.begrepen")}</Btn>
        </LearnModal>
      ) : null}
      {sheet === 'chest' && chest ? (
        <LearnModal label={tr("components.learn.PathScreen.beloning")} width={420} onClose={() => setSheet(null)}>
          <PathArt name="chestOpen" size={132} className="mx-auto" />
          <h2 className="bs-h1 mt-2 text-center">{tr("components.learn.PathScreen.beloning-2")}</h2>
          <p className="bs-body mt-0.5 text-center">{chest.subtitle}.</p>
          <div className="my-4 flex gap-2.5">
            <Tile value="+20" label={tr("components.learn.PathScreen.extra-xp")} />
            <Tile value="1" label="reeks-bevriezer" accent />
          </div>
          <Btn onClick={() => void claim()} disabled={busy}>{tr("components.learn.PathScreen.pak-je-beloning")}</Btn>
        </LearnModal>
      ) : null}
    </>
  );

  if (state.finished && !showPath) {
    const next = state.finished.next && isBookStudy(state.finished.next.id) ? state.finished.next : null;
    return (
      <div className={scroller}>
        <div className="mx-auto flex w-full max-w-[460px] flex-col gap-3.5">
          {study.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={study.image} alt="" className="h-[170px] w-full rounded-card object-cover" />
          ) : null}
          <div>
            <Eyebrow>{rich(tr("components.learn.PathScreen.na-les"), { count: count })}</Eyebrow>
            <h1 className="bs-h1">{rich(tr("components.learn.PathScreen.afgerond"), { title: refLabel(study.title) })}</h1>
          </div>
          <div className="flex gap-2.5">
            <Tile value={`${count}`} label={count === 1 ? tr("components.learn.PathScreen.les") : tr("components.learn.PathScreen.lessen")} accent />
            <Tile value={state.xp.toLocaleString(INTL_LOCALE)} label="XP" />
            {state.finished.percentCorrect != null ? <Tile value={`${state.finished.percentCorrect}%`} label={tr("components.learn.PathScreen.goed")} /> : null}
          </div>
          {next ? (
            <Card>
              <Eyebrow>{tr("components.learn.PathScreen.volgende-op-je-pad")}</Eyebrow>
              <div className="bs-h3 mt-0.5">{next.title}</div>
              <div className="bs-meta">{tr("components.learn.PathScreen.je-kunt-ook-zelf-iets-anders")}</div>
            </Card>
          ) : null}
          {error ? <p role="alert" className="bs-meta text-center !text-danger-ink">{error}</p> : null}
          <div className="mt-3 flex flex-col gap-1.5">
            {next ? <Btn onClick={() => void choose(next.id)} disabled={busy}>{rich(tr("components.learn.PathScreen.begin-met"), { title: next.title })}</Btn> : null}
            <Btn kind="secondary" onClick={() => setChoosing(true)}>{tr("components.learn.PathScreen.ander-bijbelboek-kiezen")}</Btn>
            <Btn kind="text" onClick={() => setShowPath(true)}>{tr("components.learn.PathScreen.bekijk-je-pad")}</Btn>
          </div>
        </div>
      </div>
    );
  }

  const top = state.top!;
  return (
    // md and up the two columns fill the screen and the path scrolls on its own.
    <>
      {/* The sand lies at the foot of the whole page, from edge to edge, and stands
          still while the path runs over it. On a phone the body scrolls, so there
          it is fixed above the tab bar. */}
      <div className="pointer-events-none absolute inset-0 max-md:fixed max-md:inset-x-0 max-md:bottom-[var(--mobile-tabbar-h)] max-md:top-auto max-md:h-[150px]">
        <SandGround />
      </div>
      {/* Down to the edge, so the path runs over the sand instead of stopping above it. */}
      <div className="relative z-[1] flex min-h-0 flex-1 flex-col gap-3.5 md:-mb-[26px]">
        {/* From md the top bar has these. */}
        <div className="-mt-2 flex flex-none items-center justify-end gap-1 md:hidden">
          <button type="button" onClick={() => setSheet('how')} className="bs-stat" aria-label={tr("components.learn.PathScreen.dagdoel-van-xp", { xpToday: state.xpToday, xpGoal: state.xpGoal })}>
            <GoalRing value={state.xpToday} goal={state.xpGoal} />
            <span className="bs-num">
              {state.xpToday}
              <span className="font-semibold text-ink-muted">{rich(tr("components.learn.PathScreen.xp"), { xpGoal: state.xpGoal })}</span>
            </span>
          </button>
          <button type="button" onClick={() => setSheet('reeks')} className="bs-stat" aria-label={tr("components.learn.PathScreen.leesreeks", { streak: state.streak })}>
            {state.reeks.freezeHolding && state.streak > 0 ? (
              <StreakFrost size={22} style={{ color: 'var(--frost)' }} />
            ) : (
              <StreakFlame size={24} quiet={state.streak <= 0} className="text-ink-faint" />
            )}
            <span className="bs-num">{state.streak}</span>
          </button>
          <button
            type="button"
            onClick={() => !energy.unlimited && setSheet('energy')}
            className="bs-stat"
            aria-label={energy.unlimited ? tr("components.learn.PathScreen.onbeperkte-energie") : tr("components.learn.PathScreen.energie-van", { left: energy.left, max: energy.max })}
          >
            <PathArt name="bolt" size={20} ground={false} still />
            <span className="bs-num">{energy.unlimited ? '∞' : energy.left}</span>
          </button>
        </div>

        <div className="flex min-h-0 flex-1 gap-[22px] max-lg:flex-col md:max-lg:-mt-[26px] md:max-lg:overflow-y-auto md:max-lg:pt-[26px]">
          <div className="flex min-h-0 min-w-0 flex-1 flex-col max-lg:flex-none">
            <TopCard
              eyebrow={top.eyebrow}
              title={refLabel(top.title)}
              image={study.image}
              onChoose={() => setChoosing(true)}
              onGuide={() => setSheet('guide')}
            />
            <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden pt-[17px] [scrollbar-width:thin] max-lg:flex-none max-lg:overflow-visible lg:pb-[45vh]">
              <PathNodes nodes={state.nodes} currentId={state.currentId} busy={busy} onStart={start} />
            </div>
          </div>

          <aside className="flex w-[360px] flex-none flex-col gap-3.5 overflow-y-auto pb-[26px] [scrollbar-width:none] max-lg:w-full max-lg:overflow-visible">
            {state.nextLesson ? (
              <ContinueCard
                number={nextNumber}
                count={count}
                pct={pct}
                onContinue={() => {
                  const node = state.nodes.find((n) => n.kind === 'lesson' && n.day === state.nextLesson!.day);
                  // A test or chest in between comes first.
                  const current = state.nodes.find((n) => n.id === state.currentId);
                  if (current && (current.kind === 'test' || current.kind === 'chest')) start(current);
                  else if (node) start(node);
                }}
              />
            ) : null}
            <DailyGoalCard xpToday={state.xpToday} xpGoal={state.xpGoal} xpTotal={state.xp} onClick={() => setSheet('how')} />
            <RankingCard xp={state.xp} />
            <StudyFactsCard onClick={() => setSheet('guide')} type={study.type} count={count} hours={hours} done={state.lessonsDone} />
          </aside>
        </div>
        {overlays}
      </div>
    </>
  );
}

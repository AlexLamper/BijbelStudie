'use client';

/**
 * One interactive lesson of "Mijn pad", the web twin of the app's
 * LeerpadRunner. A question that was missed comes back once after the last one.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import * as Dialog from '@radix-ui/react-dialog';
import { motion, useReducedMotion } from 'framer-motion';
import { Type, X } from 'lucide-react';
import { Eyebrow } from '../learn/ui';
import StudySettingsMenu from '../study/flow/StudySettingsMenu';
import { useReadingPreferences } from '../../hooks/useReadingPreferences';
import { useProgressTree } from '../../hooks/useProgressTree';
import { guestLessonKey, readGuestLesson } from '../../lib/guestLessons';
import { readReaderVersion, rememberReaderVersion } from '../../lib/dailyVerseStore';
import type { Lesson, Step } from '../../lib/leerpad/types';
import type { StepKey } from '../../lib/studyFlow';
import AnswerPanel from './AnswerPanel';
import { completeLesson, patchLesson, type Result, type Target } from './completion';
import Finish from './Finish';
import Journey from './Journey';
import { MapStep } from './MapView';
import { Choice, Match, Order } from './Questions';
import { answerFeel, play, SOUND_KEY, soundEnabled, tapFeel } from './sound';
import { Info, Outline, Read, Reflect } from './Steps';
import { PassageChip, ReaderContext, type Reader } from './Verses';
import { FOCUS, MainButton } from './ui';

export interface LessonPlayerProps {
  lesson: Lesson;
  studyId: string;
  day: number;
  guest?: boolean;
  /** The server's lesson steps; the completing write names the last one. */
  steps: StepKey[];
  translation: string;
  translations: { id: string; name: string; language?: string }[];
  /** The translation was asked for in the URL, so nothing remembered overrides it. */
  fixedTranslation?: boolean;
}

const isQuestion = (step: Step): step is Extract<Step, { t: 'mc' | 'order' | 'match' }> =>
  step.t === 'mc' || step.t === 'order' || step.t === 'match';

/** The part of the lesson a step belongs to when the data does not say. */
const STAGE: Partial<Record<Step['t'], string>> = { order: 'Verhaallijn', read: 'Lezen', match: 'Begrip', reflect: 'Verdieping' };

export default function LessonPlayer({
  lesson,
  studyId,
  day,
  guest = false,
  steps,
  translation,
  translations,
  fixedTranslation = false,
}: LessonPlayerProps) {
  const router = useRouter();
  const still = useReducedMotion();
  const { preferences, updatePreferences } = useReadingPreferences();
  const { applyXp } = useProgressTree();
  const target = useMemo<Target>(() => ({ studyId, day, guest }), [studyId, day, guest]);

  const [queue, setQueue] = useState<Step[]>(lesson.steps);
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState<boolean | null>(null);
  const [willReturn, setWillReturn] = useState(false);
  const [mapDone, setMapDone] = useState(false);
  const [combo, setCombo] = useState(0);
  const [check, setCheck] = useState<(() => boolean) | null>(null);
  const [reflection, setReflection] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<Result | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [version, setVersionState] = useState(translation);
  const [shown, setShown] = useState(false);
  const missed = useRef(new Set<string>());
  const scroll = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);

  const questions = useMemo(() => lesson.steps.filter(isQuestion).length, [lesson.steps]);
  const step = queue[index];

  const onReady = useCallback((next: (() => boolean) | null) => setCheck(() => next), []);
  const onMapDone = useCallback(() => setMapDone(true), []);

  useEffect(() => {
    setSoundOn(soundEnabled());
    setShown(true);
    const sync = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', sync);
    return () => document.removeEventListener('fullscreenchange', sync);
  }, []);

  // A guest's translation lives in this browser.
  useEffect(() => {
    if (!guest || fixedTranslation) return;
    const saved = readGuestLesson(guestLessonKey(studyId, day))?.viewTranslation ?? readReaderVersion()?.id;
    if (saved && translations.some((t) => t.id === saved)) setVersionState(saved);
  }, [guest, fixedTranslation, studyId, day, translations]);

  // Opening a lesson is "where was I", and the dashboard's reading strip counts it.
  const opened = useRef(false);
  useEffect(() => {
    if (guest || opened.current) return;
    opened.current = true;
    void patchLesson(target, { currentStep: steps[0] }).catch(() => {});
    fetch('/api/user/log-reading', { method: 'POST' }).catch(() => {});
  }, [guest, target, steps]);

  const setVersion = useCallback(
    (next: string) => {
      setVersionState(next);
      rememberReaderVersion(next);
      void patchLesson(target, { viewTranslation: next }).catch(() => {});
    },
    [target],
  );

  const reader = useMemo<Reader>(
    () => ({ book: lesson.book, version, versions: translations, setVersion, preferences, openSettings: () => setSettingsOpen(true) }),
    [lesson.book, version, translations, setVersion, preferences],
  );

  const leave = useCallback(() => {
    router.push('/studies');
    router.refresh();
  }, [router]);

  function checked() {
    if (!check || !isQuestion(step)) return;
    const correct = check();
    const streak = correct ? combo + 1 : 0;
    setCombo(streak);
    answerFeel(correct, streak);
    setResult(correct);
    const again = !correct && !missed.current.has(step.id);
    setWillReturn(again);
    if (again) {
      missed.current.add(step.id);
      // After the last question, so the others come in between and Verdieping still closes.
      const last = queue.reduce((found, s, i) => (isQuestion(s) ? i : found), -1);
      const at = Math.max(last, index) + 1;
      setQueue([...queue.slice(0, at), step, ...queue.slice(at)]);
    }
  }

  async function finish() {
    if (saving) return;
    setSaving(true);
    setError(null);
    try {
      const outcome = await completeLesson(target, steps[steps.length - 1], reflection.trim());
      applyXp(outcome.grant as Parameters<typeof applyXp>[0]);
      setDone(outcome);
      router.refresh();
    } catch (e) {
      setError(e instanceof Error && e.message !== 'Failed to fetch' ? e.message : 'Opslaan is niet gelukt.');
    } finally {
      setSaving(false);
    }
  }

  function next() {
    if (index + 1 >= queue.length) {
      void finish();
      return;
    }
    play('next');
    // A guest's lesson counts as begun once the first step is behind them.
    if (guest && index === 0) void patchLesson(target, { currentStep: steps[0] });
    setIndex(index + 1);
    setResult(null);
    setWillReturn(false);
    setMapDone(false);
    setCheck(null);
    scroll.current?.scrollTo(0, 0);
  }

  // Enter presses the main button, 1-4 chooses an option.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
      if (leaving || settingsOpen) return;
      const el = event.target as HTMLElement;
      // An open sheet holds the focus; the cookie bar is a dialog too but does not.
      if (/^(input|textarea|select)$/i.test(el.tagName) || el.closest('[role="dialog"]')) return;
      if (event.key === 'Enter') {
        // A focused button or link keeps its own Enter; an option already picked
        // (where a mouse click leaves the focus) hands it to the main button.
        if (el.closest('a, button') && !el.closest('[data-option][aria-pressed="true"], [data-match][aria-pressed="true"], [data-pin]')) return;
        const main = root.current?.querySelector<HTMLButtonElement>('[data-main]:not(:disabled)');
        if (!main) return;
        event.preventDefault();
        main.click();
        return;
      }
      if (/^[1-9]$/.test(event.key)) {
        const options = root.current?.querySelectorAll<HTMLButtonElement>(`[data-option="${event.key}"]`);
        // In a story the newest question is the open one.
        options?.[options.length - 1]?.click();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [leaving, settingsOpen]);

  const label = saving ? 'Opslaan...' : index + 1 >= queue.length ? 'Les afronden' : 'Doorgaan';
  const progress = (index + (result === null ? 0.4 : 1)) / queue.length;
  const ready = step.t !== 'map' || mapDone || !step.tasks?.length;
  const failed = error ? (
    <div role="alert" className="mb-2 flex items-center gap-3 rounded-[12px] bg-ink px-4 py-2.5 text-[14px] text-surface">
      <span className="min-w-0 flex-1">{error}</span>
      <button type="button" onClick={() => void finish()} className={`rounded font-bold underline ${FOCUS}`}>
        Opnieuw
      </button>
    </div>
  ) : null;

  const column = 'mx-auto flex h-full w-full max-w-[560px] flex-col';

  if (done) {
    return (
      <div ref={root} className="h-full bg-background text-ink">
        <div className={column}>
          <Finish
            title={lesson.title}
            xp={done.xp}
            correct={questions - missed.current.size}
            total={questions}
            streak={done.streak}
            saveHref={guest ? '/registreren?next=%2Fstudies' : undefined}
            onDone={leave}
          />
        </div>
      </div>
    );
  }

  return (
    <ReaderContext.Provider value={reader}>
      {/* `data-ready` tells the tests the player listens. */}
      <div ref={root} data-ready={shown || undefined} data-step={step.t} data-index={index} className="h-full bg-background text-ink">
        <div className={column}>
          <header className="relative flex flex-none items-center gap-1 px-1.5 pb-1.5 pt-1 md:pt-3">
            <button
              type="button"
              aria-label="Les stoppen"
              onClick={() => {
                tapFeel();
                if (index === 0) leave();
                else setLeaving(true);
              }}
              className={`flex h-12 w-12 flex-none items-center justify-center rounded-full text-ink-muted hover:bg-line-soft ${FOCUS}`}
            >
              <X size={23} aria-hidden />
            </button>
            <div
              role="progressbar"
              aria-label="Voortgang van de les"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress * 100)}
              className="h-2.5 min-w-0 flex-1 overflow-hidden rounded-full bg-line"
            >
              <motion.div
                className="h-full bg-teal"
                initial={false}
                animate={{ width: `${progress * 100}%` }}
                transition={{ duration: still ? 0 : 0.45, ease: [0.33, 1, 0.68, 1] }}
              />
            </div>
            <button
              type="button"
              aria-label="Lettertype en grootte"
              aria-expanded={settingsOpen}
              onClick={() => {
                tapFeel();
                setSettingsOpen((open) => !open);
              }}
              className={`flex h-12 w-12 flex-none items-center justify-center rounded-full text-ink-muted hover:bg-line-soft ${FOCUS}`}
            >
              <Type size={22} aria-hidden />
            </button>
            <StudySettingsMenu
              open={settingsOpen}
              onOpenChange={setSettingsOpen}
              preferences={preferences}
              onUpdatePreferences={updatePreferences}
              version={version}
              versions={translations}
              onVersionChange={setVersion}
              soundOn={soundOn}
              onToggleSound={() => {
                const on = !soundOn;
                setSoundOn(on);
                try {
                  localStorage.setItem(SOUND_KEY, on ? 'on' : 'off');
                } catch {
                  /* private mode */
                }
                if (on) play('tap');
              }}
              fullscreen={fullscreen}
              onToggleFullscreen={() => {
                if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
                else void document.documentElement.requestFullscreen?.().catch(() => {});
              }}
              reduceMotion={still}
            />
          </header>

          {step.t === 'journey' ? (
            <Journey key={index} step={step} chapter={lesson.chapter} onDone={next} />
          ) : (
            <>
              <div ref={scroll} className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-5 pb-6 pt-2.5">
                {step.t !== 'map' ? <Eyebrow className="mb-2">{step.stage || STAGE[step.t]}</Eyebrow> : null}
                <motion.div
                  key={index}
                  // A wrong answer shakes, the way a head says no.
                  animate={result === false && !still ? { x: [0, 6, -5, 4, -3, 1, 0] } : { x: 0 }}
                  transition={{ duration: 0.42 }}
                >
                  {step.t === 'info' ? (
                    <Info step={step} />
                  ) : step.t === 'outline' ? (
                    <Outline step={step} chapter={lesson.chapter} />
                  ) : step.t === 'read' ? (
                    <Read step={step} />
                  ) : step.t === 'reflect' ? (
                    <Reflect step={step} value={reflection} onChange={setReflection} />
                  ) : step.t === 'map' ? (
                    <MapStep step={step} onDone={onMapDone} />
                  ) : step.t === 'mc' ? (
                    <Choice step={step} locked={result !== null} onReady={onReady} />
                  ) : step.t === 'order' ? (
                    <Order step={step} locked={result !== null} onReady={onReady} />
                  ) : (
                    <Match step={step} locked={result !== null} onReady={onReady} />
                  )}
                </motion.div>
              </div>

              {result !== null && isQuestion(step) ? (
                <AnswerPanel
                  key={index}
                  correct={result}
                  seed={index}
                  combo={combo}
                  rightAnswer={step.t === 'mc' ? step.options[step.answer] : undefined}
                  explanation={step.exp}
                  link={<PassageChip passage={step.passage} />}
                  note={willReturn ? 'Deze vraag komt straks terug.' : undefined}
                  buttonLabel={label}
                  busy={saving}
                  onNext={next}
                  footer={failed}
                />
              ) : isQuestion(step) ? (
                <div className="flex-none px-5 pb-4 pt-2">
                  <MainButton key="check" label="Controleer" off={!check} arrow={false} onClick={checked} />
                </div>
              ) : ready ? (
                <div className="flex-none px-5 pb-4 pt-2">
                  {failed}
                  <MainButton key="next" label={label} busy={saving} onClick={next} />
                </div>
              ) : null}
            </>
          )}
        </div>
      </div>

      <Dialog.Root open={leaving} onOpenChange={setLeaving}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[110] bg-black/50" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[111] w-[min(calc(100vw-48px),360px)] -translate-x-1/2 -translate-y-1/2 rounded-[24px] bg-surface p-6 text-ink shadow-xl outline-none">
            <Dialog.Title className="text-[20px] font-bold">Les stoppen?</Dialog.Title>
            <Dialog.Description className="mt-2 text-[14px] leading-[1.55] text-ink-muted">
              Je begint de volgende keer weer vooraan.
            </Dialog.Description>
            <div className="mt-5 flex justify-end gap-1">
              <button type="button" onClick={leave} className={`rounded-[10px] px-3 py-2 text-[14px] font-bold text-teal-dark hover:bg-line-soft dark:text-teal-400 ${FOCUS}`}>
                Stoppen
              </button>
              <Dialog.Close className={`rounded-[10px] px-3 py-2 text-[14px] font-bold text-teal-dark hover:bg-line-soft dark:text-teal-400 ${FOCUS}`}>
                Verder leren
              </Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </ReaderContext.Provider>
  );
}

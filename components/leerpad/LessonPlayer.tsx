'use client';

/**
 * One interactive lesson of "Mijn pad", the web twin of the app's
 * LeerpadRunner. A question that was missed comes back once after the last one.
 */
import { tr } from "../../lib/i18n";
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import { Type, X } from 'lucide-react';
import { useReadingPreferences } from '../../hooks/useReadingPreferences';
import { useProgressTree } from '../../hooks/useProgressTree';
import { rememberReaderVersion } from '../../lib/dailyVerseStore';
import type { Lesson, Step } from '../../lib/leerpad/types';
import type { StepKey } from '../../lib/studyFlow';
import AnswerPanel from './AnswerPanel';
import { completeLesson, patchLesson, type Result, type Target } from './completion';
import Finish from './Finish';
import Journey from './Journey';
import { MapStep } from './MapView';
import { Choice, Match, Order } from './Questions';
import { StopLessonDialog } from './StopLessonDialog';
import { answerFeel, play, SOUND_KEY, soundEnabled, tapFeel } from './sound';
import { Info, Outline, Read, Reflect } from './Steps';
import { PANEL, ReaderPanel, useDismiss } from './ReaderPanel';
import { PassageChip, ReaderContext, type Reader } from './Verses';
import { BODY, COLUMN, Foot, MainButton, RAIL_BALANCE, SHAKE, SHAKE_TIME } from './ui';

export interface LessonPlayerProps {
  lesson: Lesson;
  studyId: string;
  day: number;
  /** The server's lesson steps; the completing write names the last one. */
  steps: StepKey[];
  translation: string;
  translations: { id: string; name: string; language?: string }[];
  /** Opened as one chapter on its own: where leaving goes, instead of the path. */
  chapterExit?: string;
}

const isQuestion = (step: Step): step is Extract<Step, { t: 'mc' | 'order' | 'match' }> =>
  step.t === 'mc' || step.t === 'order' || step.t === 'match';

/** The part of the lesson a step belongs to when the data does not say. */
const STAGE: Partial<Record<Step['t'], string>> = { order: tr("components.leerpad.LessonPlayer.verhaallijn"), read: tr("components.leerpad.LessonPlayer.lezen"), match: tr("components.leerpad.LessonPlayer.begrip"), reflect: tr("components.leerpad.LessonPlayer.verdieping") };

/** Lessons store the part by its Dutch name, in every language. */
const STAGE_NAMES: Record<string, string> = { Context: tr("components.leerpad.LessonPlayer.context"), Verhaallijn: tr("components.leerpad.LessonPlayer.verhaallijn"), Gedachtegang: tr("components.leerpad.LessonPlayer.gedachtegang"), Lezen: tr("components.leerpad.LessonPlayer.lezen"), Begrip: tr("components.leerpad.LessonPlayer.begrip"), Verdieping: tr("components.leerpad.LessonPlayer.verdieping") };

export default function LessonPlayer({
  lesson,
  studyId,
  day,
  steps,
  translation,
  translations,
  chapterExit,
}: LessonPlayerProps) {
  const router = useRouter();
  const still = useReducedMotion();
  const { preferences, updatePreferences } = useReadingPreferences();
  const { applyXp } = useProgressTree();
  const target = useMemo<Target>(
    () => ({ studyId, day, ...(chapterExit ? { entry: 'chapter' as const } : {}) }),
    [studyId, day, chapterExit],
  );

  const [queue, setQueue] = useState<Step[]>(lesson.steps);
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState<boolean | null>(null);
  const [willReturn, setWillReturn] = useState(false);
  const [mapDone, setMapDone] = useState(false);
  const [nextPlace, setNextPlace] = useState<(() => void) | null>(null);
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
  const onNextPlace = useCallback((next: (() => void) | null) => setNextPlace(() => next), []);

  useEffect(() => {
    setSoundOn(soundEnabled());
    setShown(true);
    const sync = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', sync);
    return () => document.removeEventListener('fullscreenchange', sync);
  }, []);

  // Opening a lesson is "where was I", and the dashboard's reading strip counts it.
  const opened = useRef(false);
  useEffect(() => {
    if (opened.current) return;
    opened.current = true;
    void patchLesson(target, { currentStep: steps[0] }).catch(() => {});
    fetch('/api/user/log-reading', { method: 'POST' }).catch(() => {});
  }, [target, steps]);

  const setVersion = useCallback(
    (next: string) => {
      setVersionState(next);
      rememberReaderVersion(next);
      void patchLesson(target, { viewTranslation: next }).catch(() => {});
    },
    [target],
  );

  const reader = useMemo<Reader>(
    () => ({ book: lesson.book, version, versions: translations, setVersion, preferences, updatePreferences }),
    [lesson.book, version, translations, setVersion, preferences, updatePreferences],
  );

  const settings = useRef<HTMLDivElement>(null);
  const settingsButton = useRef<HTMLButtonElement>(null);
  const closeSettings = useCallback(() => {
    if (settings.current?.contains(document.activeElement)) settingsButton.current?.focus();
    setSettingsOpen(false);
  }, []);
  useDismiss(settingsOpen, [settings, settingsButton], closeSettings);

  const leave = useCallback(() => {
    router.push(chapterExit ?? '/studies');
    router.refresh();
  }, [router, chapterExit]);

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
      setError(e instanceof Error && e.message !== 'Failed to fetch' ? e.message : tr("components.leerpad.LessonPlayer.opslaan-is-niet-gelukt"));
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
    setIndex(index + 1);
    setResult(null);
    setWillReturn(false);
    setMapDone(false);
    setNextPlace(null);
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

  const label = saving ? tr("components.leerpad.LessonPlayer.opslaan") : index + 1 >= queue.length ? tr("components.leerpad.LessonPlayer.les-afronden") : tr("components.leerpad.LessonPlayer.doorgaan");
  const progress = (index + (result === null ? 0.4 : 1)) / queue.length;
  const stage = step.stage ? STAGE_NAMES[step.stage] ?? step.stage : STAGE[step.t];
  const ready = step.t !== 'map' || mapDone || !step.tasks?.length;
  const failed = error ? (
    <div role="alert" className="mb-2 flex w-full max-w-[420px] items-center gap-3 rounded-[12px] bg-ink px-4 py-2.5 text-[14px] text-surface">
      <span className="min-w-0 flex-1">{error}</span>
      <button type="button" onClick={() => void finish()} className="rounded font-bold underline">{tr("components.leerpad.LessonPlayer.opnieuw")}</button>
    </div>
  ) : null;

  const column = `${COLUMN} relative flex h-full flex-col`;

  if (done) {
    return (
      <div ref={root} className={`bs h-full bg-ground ${RAIL_BALANCE}`}>
        <div className={column}>
          <Finish
            title={lesson.title}
            xp={done.xp}
            correct={questions - missed.current.size}
            total={questions}
            streak={done.streak}
            onDone={leave}
          />
        </div>
      </div>
    );
  }

  return (
    <ReaderContext.Provider value={reader}>
      {/* `data-ready` tells the tests the player listens. */}
      <div ref={root} data-ready={shown || undefined} data-step={step.t} data-index={index} className={`bs h-full bg-ground ${RAIL_BALANCE}`}>
        <div className={column}>
          <header className="relative flex h-16 flex-none items-center gap-2.5 px-2.5">
            <button
              type="button"
              aria-label={tr("components.leerpad.LessonPlayer.les-stoppen")}
              onClick={() => {
                tapFeel();
                if (index === 0) leave();
                else setLeaving(true);
              }}
              className="bs-icon-btn flex-none"
            >
              <X size={22} aria-hidden />
            </button>
            <div
              role="progressbar"
              aria-label={tr("components.leerpad.LessonPlayer.voortgang-van-de-les")}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress * 100)}
              className="bs-bar min-w-0 flex-1"
            >
              <i style={{ width: `${progress * 100}%`, transition: 'width .45s cubic-bezier(.33,1,.68,1)' }} />
            </div>
            <button
              ref={settingsButton}
              type="button"
              aria-label={tr("components.leerpad.LessonPlayer.leesinstellingen")}
              aria-expanded={settingsOpen}
              onClick={() => {
                tapFeel();
                setSettingsOpen((open) => !open);
              }}
              className="bs-icon-btn flex-none"
            >
              <Type size={20} aria-hidden />
            </button>
            {settingsOpen ? (
              <div
                ref={settings}
                role="dialog"
                aria-label={tr("components.leerpad.LessonPlayer.leesinstellingen")}
                data-reader-panel
                className={`bs-a-rise absolute right-2.5 top-[58px] z-[41] max-h-[calc(100dvh-80px)] w-[min(calc(100vw-20px),312px)] overflow-y-auto ${PANEL}`}
              >
                <ReaderPanel
                  onClose={closeSettings}
                  session={{
                    soundOn,
                    onToggleSound: () => {
                      const on = !soundOn;
                      setSoundOn(on);
                      try {
                        localStorage.setItem(SOUND_KEY, on ? 'on' : 'off');
                      } catch {
                        /* private mode */
                      }
                      if (on) play('tap');
                    },
                    fullscreen,
                    onToggleFullscreen: () => {
                      if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
                      else void document.documentElement.requestFullscreen?.().catch(() => {});
                    },
                  }}
                />
              </div>
            ) : null}
          </header>

          {step.t === 'journey' ? (
            <Journey key={index} step={step} chapter={lesson.chapter} onDone={next} />
          ) : (
            <>
              <div ref={scroll} className={`${BODY} pt-[max(8px,calc((100dvh-640px)*.26))]`}>
                <motion.div
                  key={index}
                  animate={result === false && !still ? SHAKE : { x: 0 }}
                  transition={SHAKE_TIME}
                >
                  {step.t === 'info' ? (
                    <Info step={step} stage={stage} chapter={lesson.chapter} first={index === 0} />
                  ) : step.t === 'outline' ? (
                    <Outline step={step} stage={stage} chapter={lesson.chapter} />
                  ) : step.t === 'read' ? (
                    <Read step={step} stage={stage} />
                  ) : step.t === 'reflect' ? (
                    <Reflect step={step} stage={stage} value={reflection} onChange={setReflection} />
                  ) : step.t === 'map' ? (
                    <MapStep step={step} stage={stage ?? tr("components.leerpad.LessonPlayer.verhaallijn")} chapter={lesson.chapter} onDone={onMapDone} onNextPlace={onNextPlace} />
                  ) : step.t === 'mc' ? (
                    <Choice step={step} stage={stage} locked={result !== null} onReady={onReady} />
                  ) : step.t === 'order' ? (
                    <Order step={step} stage={stage} locked={result !== null} onReady={onReady} />
                  ) : (
                    <Match step={step} stage={stage} locked={result !== null} onReady={onReady} />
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
                  note={willReturn ? tr("components.leerpad.LessonPlayer.deze-vraag-komt-straks-terug") : undefined}
                  buttonLabel={label}
                  busy={saving}
                  onNext={next}
                  footer={failed}
                />
              ) : (
                <Foot>
                  {failed}
                  {isQuestion(step) ? (
                    <MainButton key="check" label={tr("components.leerpad.LessonPlayer.controleer")} off={!check} arrow={false} onClick={checked} />
                  ) : nextPlace ? (
                    <MainButton key="next" label={tr("components.leerpad.LessonPlayer.volgende-plaats")} onClick={nextPlace} />
                  ) : (
                    <MainButton key="next" label={label} off={!ready} busy={saving} onClick={next} />
                  )}
                </Foot>
              )}
            </>
          )}
        </div>
      </div>

      <StopLessonDialog open={leaving} onOpenChange={setLeaving} onStop={leave} />
    </ReaderContext.Provider>
  );
}

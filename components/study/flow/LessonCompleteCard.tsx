'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import StreakDialog from '../../learn/StreakDialog';
import { learnFetch } from '../../../lib/learn/guestClient';
import type { LearnState } from '../../learn/types';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight, Award, Check, NotebookPen, Trophy } from 'lucide-react';
import { badgeDescription, badgeLabel } from '../../../lib/badgeCatalog';
import LessonTreeMoment from '../../progressTree/LessonTreeMoment';
import { INK, INK_FAINT, INK_MUTED, SURFACE } from './lesson-layout';
import PromptCard from '../../feedback/PromptCard';
import LessonThumbs from '../../feedback/LessonThumbs';
import type { SerialisedPrompt } from '../../../lib/feedbackPrompts';

/**
 * The reward palette.
 *
 * A COLOUR alignment and nothing else: the sequence, the timings and the copy on
 * this screen are the reward-moments plan's and are untouched.
 *
 * Teal AS TYPE is `les-accent`, which is #0F766E on the light lesson and
 * #2DD4BF on the dark one; teal as a FILL under white type is #0D9488 in both.
 * Amber as a FILL or stroke is the deep end (#B45309, 4.8:1 on white); amber
 * as TYPE goes through AMBER_ON_DARK, which lifts to amber-400 on the night one.
 */
// As TYPE, amber reads through a scoped custom property set on the card's root
// (AMBER_SCOPE): #B45309 on the white lesson, amber-400 on the night one, where
// #B45309 measures only ~3.5:1.
const AMBER_ON_DARK = 'var(--les-amber-ink)';
const AMBER_SCOPE = '[--les-amber-ink:#B45309] dark:[--les-amber-ink:#FBBF24]';
const FOCUS_RING = 'outline-none focus-visible:ring-2 focus-visible:ring-teal';

export interface CompletionSummary {
  xpAwarded: number;
  levelledUp: boolean;
  newBadges: string[];
  studyCompleted: boolean;
  noteId: string | null;
  nextLessonDay: number | null;
  /** From opening to finishing; absent on a repeat or a long break. */
  minutesSpent?: number | null;
}

/** A single-chapter study's end screen. See ChapterCompletion. */
export interface ChapterCompletionInfo {
  bookName: string;
  chapter: number;
  /** Chapters in the book; 1 means this chapter IS the whole book study. */
  bookChapters: number;
  /** The next chapter across book boundaries; null after Openbaring 22. */
  next: { href: string; label: string } | null;
  /** `/studies/<id>` of the book study. */
  followStudyHref: string;
  enrolled: boolean;
  /** Back to the reader at this chapter. */
  exitHref: string;
}

/** How a score reads back to the reader. Never a failing grade - this is devotional. */
function scoreLabel(score: number, total: number): string {
  if (total === 0) return '';
  const ratio = score / total;
  if (ratio === 1) return 'Alles goed';
  if (ratio >= 0.8) return 'Sterk gedaan';
  if (ratio >= 0.6) return 'Goed bezig';
  if (ratio >= 0.4) return 'Op de helft';
  return 'Nog even teruglezen';
}

/**
 * Counts up to `target` once, on mount.
 *
 * The XP figure is the reward, and a number that lands already at rest reads
 * like a receipt. A short climb reads like something being awarded. It runs
 * once and stops - nothing here re-animates on a re-render, and with reduced
 * motion the value is simply there.
 */
function useCountUp(target: number, enabled: boolean): number {
  const [value, setValue] = useState(enabled ? 0 : target);

  useEffect(() => {
    if (!enabled || target <= 0) {
      setValue(target);
      return;
    }
    const duration = 900;
    const started = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const t = Math.min((now - started) / duration, 1);
      // Ease-out cubic: fast first, so the figure is legible almost at once.
      setValue(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [target, enabled]);

  return value;
}


/** One figure and its label. No icon tile - see the note on density below. */
function Stat({
  value,
  label,
  accentInk,
}: {
  value: string;
  label: string;
  /** The figure's ink, when it is one of the reward accents. */
  accentInk?: string;
}) {
  return (
    <div className={`${SURFACE} px-3 py-3 text-center`}>
      <p
        className={`text-[18px] font-bold leading-none tabular-nums truncate ${accentInk ? '' : INK}`}
        style={accentInk ? { color: accentInk } : undefined}
      >
        {value}
      </p>
      <p className={`mt-1.5 text-[11px] leading-snug truncate ${INK_FAINT}`}>
        {label}
      </p>
    </div>
  );
}

/** A level-up or a newly earned badge. Named, never rendered as its id. */
function RewardChip({
  icon: Icon,
  label,
  detail,
}: {
  icon: typeof Trophy;
  label: string;
  detail: string;
}) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5"
      style={{ borderColor: 'rgba(251,191,36,0.40)', backgroundColor: 'rgba(217,119,6,0.14)' }}
    >
      <Icon size={13} className="flex-none" style={{ color: AMBER_ON_DARK }} />
      <span className="text-[12px] font-bold" style={{ color: AMBER_ON_DARK }}>
        {label}
      </span>
      <span className={`text-[11.5px] ${INK_FAINT}`}>{detail}</span>
    </span>
  );
}

/**
 * The end of a lesson: one screen, no scrolling.
 *
 * Shown after the last step rather than as a modal over it - finishing is the
 * destination, and a dialog that has to be dismissed makes an accomplishment
 * feel like an interruption.
 *
 * It USED to be a stack of five bordered sections - a score card with an 86px
 * ring, four icon-tiled stats, a progress card, a checklist of the five steps
 * you had just done, and a "hierna" card - roughly 1100px of page. Every one of
 * them was defensible on its own and together they meant the reader had to
 * scroll past their own reward to reach "Verder met les 4". Reading a
 * congratulation in instalments is not a congratulation.
 *
 * What survives is what someone actually wants to know at that moment: that they
 * finished, what it earned, how far along they now are, and where the next
 * lesson is.
 *
 * Two later corrections. Badges arrive from the API as ids and were printed
 * raw, so a tenth completed study congratulated the reader with the word
 * "completed10"; they now go through lib/badgeCatalog. And the header's icon
 * medallion plus the separate progress bar were two pieces of furniture saying
 * less than one ring does, so they became the ring - the only animated thing on
 * the screen, alongside the XP figure counting up to what was awarded.
 *
 * `justify-center` with `overflow-y-auto` underneath: the content is sized to
 * fit a laptop window with room to spare, and the scroll is only a safety valve
 * so nothing becomes unreachable in a very short window (a phone in landscape).
 */
export default function LessonCompleteCard({
  studyId,
  studyTitle,
  lessonTitle,
  lessonDay,
  lessonsTotal,
  lessonsCompleted,
  passageReference,
  minutes,
  summary,
  quizScore,
  quizTotal,
  onContinue,
  guest = false,
  lessonHref,
  feedbackPrompt,
  chapter,
}: {
  studyId: string;
  studyTitle: string;
  lessonTitle: string;
  lessonDay: number;
  lessonsTotal: number;
  lessonsCompleted: number;
  passageReference: string;
  minutes: number;
  summary: CompletionSummary;
  quizScore: number | null;
  quizTotal: number | null;
  onContinue: () => void;
  /**
   * No session. Nothing was awarded and nothing was written, so the reward
   * figures would all read zero; the card shows the save gate instead - the
   * one moment a guest is asked for an account.
   */
  guest?: boolean;
  /** This lesson's URL, carried as `next` so signing in lands back here. */
  lessonHref?: string;
  /**
   * One short question, decided server-side and carried on the completion
   * response (app/api/v1/study-lesson-state). Null on all but a small
   * fraction of completions - see lib/feedbackEligibility.ts.
   */
  feedbackPrompt?: SerialisedPrompt | null;
  /** Set for a single-chapter study ("Losse studie"): its own end screen. */
  chapter?: ChapterCompletionInfo;
}) {
  const reduceMotion = useReducedMotion();

  if (chapter) {
    return (
      <ChapterCompletion
        studyId={studyId}
        lessonDay={lessonDay}
        chapter={chapter}
        summary={summary}
        passageReference={passageReference}
        minutes={minutes}
        quizScore={quizScore}
        quizTotal={quizTotal}
        guest={guest}
        lessonHref={lessonHref ?? `/studie/${studyId}/${lessonDay}`}
        onContinue={onContinue}
        reduceMotion={!!reduceMotion}
      />
    );
  }

  return (
    <SignedInCompletion
      guest={guest}
      lessonHref={lessonHref ?? `/studie/${studyId}/${lessonDay}`}
      studyId={studyId}
      studyTitle={studyTitle}
      lessonTitle={lessonTitle}
      lessonDay={lessonDay}
      lessonsTotal={lessonsTotal}
      lessonsCompleted={lessonsCompleted}
      passageReference={passageReference}
      summary={summary}
      quizScore={quizScore}
      quizTotal={quizTotal}
      reduceMotion={!!reduceMotion}
      feedbackPrompt={feedbackPrompt ?? null}
    />
  );
}

function SignedInCompletion({
  guest,
  lessonHref,
  studyId,
  studyTitle,
  lessonTitle,
  lessonDay,
  lessonsTotal,
  lessonsCompleted,
  passageReference,
  summary,
  quizScore,
  quizTotal,
  feedbackPrompt,
  reduceMotion,
}: {
  guest: boolean;
  lessonHref: string;
  studyId: string;
  studyTitle: string;
  lessonTitle: string;
  lessonDay: number;
  lessonsTotal: number;
  lessonsCompleted: number;
  passageReference: string;
  summary: CompletionSummary;
  quizScore: number | null;
  quizTotal: number | null;
  reduceMotion: boolean;
  feedbackPrompt: SerialisedPrompt | null;
}) {
  const router = useRouter();
  const finished = summary.studyCompleted;
  const hasQuiz = quizScore !== null && quizTotal !== null && quizTotal > 0;
  // The reeks, for its tile and for the sheet after "Verder". The completion
  // has already moved it server-side.
  const [learn, setLearn] = useState<LearnState | null>(null);
  const [reeksOpen, setReeksOpen] = useState(false);
  // A guest's count and XP come from this browser, the server recorded nothing.
  const done = Math.min(guest ? (learn?.lessonsDone ?? 1) : lessonsCompleted, lessonsTotal);
  const awarded = guest ? 15 : summary.xpAwarded;
  const xp = useCountUp(guest ? 15 : summary.xpAwarded, !reduceMotion);
  const pct = lessonsTotal > 0 ? Math.round((done / lessonsTotal) * 100) : 0;

  useEffect(() => {
    let cancelled = false;
    learnFetch(guest)(`/api/v1/learn?studyId=${encodeURIComponent(studyId)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data) setLearn(data as LearnState);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [studyId, guest]);

  const toPath = () => {
    router.push('/studies');
    router.refresh();
  };

  const tiles = [
    { value: awarded > 0 ? `+${xp}` : '0', label: 'XP verdiend' },
    hasQuiz
      ? { value: `${quizScore}/${quizTotal}`, label: 'goed beantwoord' }
      : { value: `${done}/${lessonsTotal}`, label: 'lessen af' },
    { value: learn ? String(learn.streak) : '-', label: learn?.streak === 1 ? 'dag op rij' : 'dagen op rij' },
    { value: `${pct}%`, label: 'van de studie' },
  ];

  return (
    <div className={`h-full overflow-y-auto flex flex-col ${AMBER_SCOPE}`}>
      <div className="mx-auto my-auto w-full max-w-[860px] px-5 py-8">
        <header className="text-center">
          <span className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-teal text-white shadow-[0_0_0_12px_#ccfbf1] dark:shadow-[0_0_0_12px_rgba(45,212,191,0.18)]">
            <Check size={48} strokeWidth={3} />
          </span>
          <p className="mt-8 text-[11px] font-bold uppercase tracking-[1.1px] text-les-accent">
            {finished ? 'Studie afgerond' : `Les ${lessonDay} van ${lessonsTotal} afgerond`}
          </p>
          <h1 className={`mt-1 text-[30px] md:text-[36px] font-bold leading-tight tracking-[-0.4px] text-balance ${INK}`}>
            {lessonTitle}
          </h1>
          <p className={`mt-2 text-[15px] ${INK_MUTED}`}>
            {passageReference} gelezen
            {summary.minutesSpent
              ? ` in ${summary.minutesSpent} ${summary.minutesSpent === 1 ? 'minuut' : 'minuten'}`
              : ''}
            .
          </p>
          {(summary.levelledUp || summary.newBadges.length > 0) && (
            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
              {summary.levelledUp && <RewardChip icon={Trophy} label="Nieuw level" detail="bereikt" />}
              {summary.newBadges.map((badge) => (
                <RewardChip key={badge} icon={Award} label={badgeLabel(badge)} detail={badgeDescription(badge)} />
              ))}
            </div>
          )}
        </header>

        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {tiles.map((tile) => (
            <Stat key={tile.label} value={tile.value} label={tile.label} />
          ))}
        </div>

        <div className="mt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className={`text-[14px] font-bold ${INK}`}>{studyTitle}</span>
            <span className={`text-[13px] ${INK_MUTED}`}>
              {done} van {lessonsTotal} lessen
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-les-line" aria-hidden>
            <div className="h-full rounded-full bg-teal" style={{ width: `${pct}%` }} />
          </div>
        </div>

        {summary.noteId && (
          <Link
            href="/notities"
            className={`mt-4 flex items-center justify-center gap-2 rounded-md text-[12.5px] no-underline ${INK_MUTED} transition-colors hover:text-les-ink ${FOCUS_RING}`}
          >
            <NotebookPen size={14} className="flex-none text-les-accent" />
            Je antwoord staat bij je notities
            <ArrowRight size={13} className="flex-none" />
          </Link>
        )}

        {guest ? (
          <p className={`mt-4 text-center text-[13px] ${INK_MUTED}`}>
            Je voortgang staat alleen in deze browser.{' '}
            <Link
              href={`/registreren?next=${encodeURIComponent(lessonHref)}`}
              data-track="guest_save_register"
              className="font-semibold text-les-accent"
            >
              Maak een gratis account
            </Link>{' '}
            om hem te bewaren.
          </p>
        ) : (
          <div className="mt-5 flex justify-center">
            <LessonThumbs studyId={studyId} lessonDay={lessonDay} />
          </div>
        )}

        {feedbackPrompt && (
          <PromptCard
            prompt={feedbackPrompt}
            context={{ studyId, lessonDay, path: `/studie/${studyId}/${lessonDay}` }}
          />
        )}

        <div className="mx-auto mt-6 flex max-w-[360px] flex-col gap-2">
          <button
            type="button"
            // Without the reeks (still loading, or it failed) Verder just goes on.
            onClick={() => (learn && learn.streak > 0 ? setReeksOpen(true) : toPath())}
            className={`press inline-flex h-12 items-center justify-center gap-2 rounded-btn bg-teal text-[15px] font-semibold text-white transition-opacity hover:opacity-90 ${FOCUS_RING}`}
          >
            Verder <ArrowRight size={16} />
          </button>
          <button
            type="button"
            onClick={toPath}
            className={`press inline-flex h-11 items-center justify-center rounded-btn text-[14px] font-semibold text-les-accent hover:bg-les-card ${FOCUS_RING}`}
          >
            Terug naar mijn pad
          </button>
        </div>
      </div>
      {learn ? <StreakDialog state={learn} open={reeksOpen} onClose={toPath} /> : null}
    </div>
  );
}

/**
 * The end of a single-chapter study.
 *
 * Not the study card: there is no "les 4 van 12" to report and no "verder met
 * les 5" to offer, because the reader picked one chapter. What they want to
 * know is that it counted, and where to go next - the following chapter first,
 * then the whole book as a study, then back to where they were reading.
 *
 * A book of one chapter (Obadja, Filémon, Judas, 2 en 3 Johannes) says so
 * honestly: this chapter was the whole book study, so there is nothing left to
 * follow. A guest gets the same save ask as at the end of any lesson.
 */
function ChapterCompletion({
  studyId,
  lessonDay,
  chapter,
  summary,
  passageReference,
  minutes,
  quizScore,
  quizTotal,
  guest,
  lessonHref,
  onContinue,
  reduceMotion,
}: {
  studyId: string;
  lessonDay: number;
  chapter: ChapterCompletionInfo;
  summary: CompletionSummary;
  passageReference: string;
  minutes: number;
  quizScore: number | null;
  quizTotal: number | null;
  guest: boolean;
  lessonHref: string;
  onContinue: () => void;
  reduceMotion: boolean;
}) {
  const xp = useCountUp(summary.xpAwarded, !reduceMotion && !guest);
  const hasQuiz = quizScore !== null && quizTotal !== null && quizTotal > 0;
  const wholeBook = chapter.bookChapters === 1;
  const saveNext = encodeURIComponent(lessonHref);

  return (
    <div className={`h-full overflow-y-auto flex flex-col justify-center ${AMBER_SCOPE}`}>
      <div className="mx-auto w-full max-w-[470px] px-5 py-6">
        <header className="text-center">
          {!guest && (
            <LessonTreeMoment
              xpAwarded={summary.xpAwarded}
              levelledUp={summary.levelledUp}
              fallback={null}
            />
          )}
          <p className="mt-4 text-[11px] font-bold uppercase tracking-[1.1px] text-les-accent">
            Hoofdstuk bestudeerd
          </p>
          <h1 className={`mt-1 text-[26px] font-bold leading-tight tracking-[-0.4px] text-balance ${INK}`}>
            {chapter.bookName} {chapter.chapter}
          </h1>
          <p className={`mt-1.5 text-[13px] ${INK_MUTED}`}>
            {wholeBook
              ? `${chapter.bookName} heeft één hoofdstuk, dus hiermee heb je het hele boek bestudeerd.`
              : `Losse studie · telt mee voor de studie ${chapter.bookName}`}
          </p>

          {!guest && (summary.levelledUp || summary.newBadges.length > 0) && (
            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
              {summary.levelledUp && <RewardChip icon={Trophy} label="Nieuw level" detail="bereikt" />}
              {summary.newBadges.map((badge) => (
                <RewardChip
                  key={badge}
                  icon={Award}
                  label={badgeLabel(badge)}
                  detail={badgeDescription(badge)}
                />
              ))}
            </div>
          )}
        </header>

        {guest ? (
          <section aria-labelledby="bewaar-hoofdstuk" className={`${SURFACE} mt-6 px-5 py-5 sm:px-6`}>
            <h2 id="bewaar-hoofdstuk" className={`text-[15px] font-bold ${INK}`}>
              Bewaar je voortgang
            </h2>
            <p className={`mt-1.5 text-[13.5px] leading-relaxed ${INK_MUTED}`}>
              Je hebt dit hoofdstuk zonder account bestudeerd, dus er is nog niets bewaard. Met een
              gratis account telt het mee en blijft je antwoord staan.
            </p>
            <div className="mt-4 flex flex-col sm:flex-row gap-2">
              <Link
                href={`/registreren?next=${saveNext}`}
                data-track="guest_save_register"
                className={`press inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-btn bg-teal text-[14px] font-semibold text-white no-underline transition-opacity hover:opacity-90 ${FOCUS_RING}`}
              >
                Gratis account maken <ArrowRight size={15} />
              </Link>
              <Link
                href={`/inloggen?next=${saveNext}`}
                data-track="guest_save_signin"
                className={`press inline-flex h-11 items-center justify-center rounded-btn border border-les-card-line px-4 text-[14px] font-medium ${INK} no-underline hover:bg-les-card ${FOCUS_RING}`}
              >
                Inloggen
              </Link>
            </div>
          </section>
        ) : (
          <div className="mt-6 grid grid-cols-3 gap-[11px]">
            <Stat
              value={summary.xpAwarded > 0 ? `+${xp}` : '0'}
              label="XP verdiend"
              accentInk="var(--les-accent)"
            />
            {hasQuiz ? (
              <Stat value={`${quizScore}/${quizTotal}`} label={scoreLabel(quizScore, quizTotal)} />
            ) : (
              <Stat value={passageReference} label="Gelezen" />
            )}
            <Stat value={`${minutes} min`} label="Leestijd" />
          </div>
        )}

        {!guest && (
          <div className="mt-4 flex justify-center">
            <LessonThumbs studyId={studyId} lessonDay={lessonDay} />
          </div>
        )}

        {!guest && summary.noteId && (
          <Link
            href="/notities"
            className={`mt-4 flex items-center gap-2 rounded-md text-[12.5px] no-underline ${INK_MUTED} transition-colors hover:text-les-ink ${FOCUS_RING}`}
          >
            <NotebookPen size={14} className="flex-none text-les-accent" />
            Je antwoord staat bij je notities
            <ArrowRight size={13} className="flex-none" />
          </Link>
        )}

        <div className="mt-4 flex flex-col gap-2">
          {chapter.next && (
            <button
              type="button"
              onClick={onContinue}
              className={`press inline-flex h-11 w-full items-center justify-center gap-2 rounded-btn bg-teal text-[14px] font-semibold text-white transition-opacity hover:opacity-90 ${FOCUS_RING}`}
            >
              Volgend hoofdstuk bestuderen <ArrowRight size={15} />
            </button>
          )}
          <div className="flex flex-col sm:flex-row gap-2">
            {!wholeBook && (
              <Link
                href={chapter.followStudyHref}
                className={`press inline-flex h-11 flex-1 items-center justify-center rounded-btn border border-les-card-line px-4 text-[14px] font-medium ${INK} no-underline hover:bg-les-card ${FOCUS_RING}`}
              >
                {chapter.enrolled ? `Naar de studie ${chapter.bookName}` : `Heel ${chapter.bookName} als studie volgen`}
              </Link>
            )}
            <Link
              href={chapter.exitHref}
              className={`press inline-flex h-11 flex-1 items-center justify-center rounded-btn border border-les-card-line px-4 text-[14px] font-medium ${INK} no-underline hover:bg-les-card ${FOCUS_RING}`}
            >
              Terug naar lezen
            </Link>
          </div>
          {chapter.next && (
            <p className={`text-center text-[12px] ${INK_FAINT}`}>Hierna: {chapter.next.label}</p>
          )}
        </div>
      </div>
    </div>
  );
}

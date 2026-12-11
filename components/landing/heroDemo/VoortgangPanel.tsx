'use client';

import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { HD, HERO_DEMO, type VoortgangPanelProps } from './shared';

/** Steps already ticked when the scene opens (Inleiding, Bijbelse context). The
    rest - what the visitor has just watched - tick themselves off. */
const DONE_AT_START = 2;
const FIRST_TICK_MS = 400;
const TICK_EVERY_MS = 500;
/** Today's streak day lights up, and the XP lands, this long after the last
    step is ticked. With six steps: ticks at 400, 900, 1400 and 1900 ms, the
    reward at 2300 ms - settled by about 2.6 s, well inside the scene's 4000 ms
    dwell. */
const REWARD_AFTER_MS = 400;

/* The keyframes this panel adds to the shared set: a check landing in its
   circle, and a streak day popping in the way the app's `_WeekDot` does
   (scale 0.6 to 1 on an ease-out-back, opacity clamped). Behind the
   reduced-motion query like the rest. */
const CSS = `
@keyframes hd-voortgang-tick { from { opacity: 0; transform: scale(0.5); } 60% { opacity: 1; transform: scale(1.18); } to { opacity: 1; transform: none; } }
@keyframes hd-voortgang-dot { from { opacity: 0; transform: scale(0.6); } 40% { opacity: 1; } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: no-preference) {
  .hd-voortgang-tick { animation: hd-voortgang-tick 380ms cubic-bezier(0.16, 1, 0.3, 1) both; }
  .hd-voortgang-dot { animation: hd-voortgang-dot 520ms cubic-bezier(0.34, 1.56, 0.64, 1) both; }
}
`;

type StepStatus = 'done' | 'current' | 'todo';

function StepRow({ label, status, tick }: { label: string; status: StepStatus; tick: boolean }) {
  return (
    <li
      className="flex min-w-0 items-center gap-2 sm:flex-1 sm:gap-2.5 sm:border-t sm:first:border-t-0"
      style={{ borderColor: HD.border }}
    >
      {status === 'done' ? (
        <span
          key="done"
          className={`flex h-[18px] w-[18px] flex-none items-center justify-center rounded-full text-white ${tick ? 'hd-voortgang-tick' : ''}`}
          style={{ backgroundColor: HD.teal }}
        >
          <Check size={11} strokeWidth={3.5} aria-hidden />
        </span>
      ) : (
        <span
          key="open"
          className="h-[18px] w-[18px] flex-none rounded-full"
          style={{ border: status === 'current' ? `3px solid ${HD.teal}` : `2px solid ${HD.border}` }}
        />
      )}
      <span
        className={`min-w-0 truncate text-[12px] leading-tight sm:text-[13px] ${status === 'current' ? 'font-bold' : 'font-medium'}`}
        style={{ color: status === 'todo' ? HD.muted : HD.text }}
      >
        {label}
      </span>
    </li>
  );
}

/* The app's streak marks, drawn with the same glyphs Flutter uses: Material
   Icons `local_fire_department` (the flame of `StreakFlamePill` and of the
   streak sheet) and `check` (a done day in `_WeekDot`). Paths copied from
   google/material-design-icons, 24px, filled. */
function MaterialFlame({ size, color }: { size: number; color: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={color} className="flex-none" aria-hidden>
      <path d="M12 12.9l-2.13 2.09C9.31 15.55 9 16.28 9 17.06 9 18.68 10.35 20 12 20s3-1.32 3-2.94c0-.78-.31-1.52-.87-2.07L12 12.9z" />
      <path d="M16 6l-.44.55C14.38 8.02 12 7.19 12 5.3V2s-8 4-8 11c0 2.92 1.56 5.47 3.89 6.86C7.33 19.07 7 18.1 7 17.06c0-1.32.52-2.56 1.47-3.5L12 10.1l3.53 3.47c.95.93 1.47 2.17 1.47 3.5 0 1.02-.31 1.96-.85 2.75 1.89-1.15 3.29-3.06 3.71-5.3C20.52 10.97 18.79 7.62 16 6z" />
    </svg>
  );
}

function MaterialCheck({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="#fff" aria-hidden>
      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
    </svg>
  );
}

/**
 * One day of the week strip, as the app draws it in the streak sheet
 * (`_WeekDot` in features/dashboard/present/streak_detail_sheet.dart): a 28px
 * circle, teal with a white check for a day with reading, the sunken surface
 * for one without, and a 2px teal ring around today. The label under it is the
 * app's overline at letter-spacing 0 - teal for today, faint otherwise.
 *
 * Done days pop in left to right when the scene opens, as they do when the
 * sheet opens; today pops when the lesson completes.
 */
function StreakDay({
  label,
  done,
  today,
  order,
  animate,
}: {
  label: string;
  done: boolean;
  today: boolean;
  order: number;
  animate: boolean;
}) {
  return (
    <li className="flex min-w-0 flex-col items-center gap-1.5">
      <span
        key={done ? 'done' : 'open'}
        className={`flex h-[28px] w-[28px] items-center justify-center rounded-full ${done && animate ? 'hd-voortgang-dot' : ''}`}
        style={{
          backgroundColor: done ? HD.teal : HD.sunken,
          border: today ? `2px solid ${HD.teal}` : undefined,
          animationDelay: done && animate && !today ? `${order * 100}ms` : undefined,
        }}
      >
        {done && <MaterialCheck size={14} />}
      </span>
      <span
        className="text-[10px] font-semibold leading-none"
        style={{ color: today ? HD.tealText : HD.faint }}
      >
        {label}
      </span>
    </li>
  );
}

/**
 * The last scene, `voortgang`, with the whole frame to itself: where the reader
 * stands after this lesson. The six steps tick themselves off (two are done on
 * arrival; the four the demo has just shown follow); then today's day in the
 * reading streak gets its check, the count goes up by one and the XP lands. Under
 * it, how far the book is read. A miniature of what the lesson's closing
 * screen and the profile show, in the product's own words.
 *
 * Under reduced motion it starts no timers and renders the finished state.
 */
export default function VoortgangPanel({ reduce }: VoortgangPanelProps) {
  const { book, chapter, voortgang } = HERO_DEMO;
  const { steps, xp, weekdays } = voortgang;
  const total = steps.length;
  // Widened from the literal types of HERO_DEMO, so the singular forms compile.
  const streakDays: number = voortgang.streakDays;
  const chaptersRead: number = voortgang.chaptersRead;
  const chaptersInBook: number = HERO_DEMO.chaptersInBook;
  const percent = Math.round((chaptersRead / chaptersInBook) * 100);

  const [done, setDone] = useState(reduce ? total : DONE_AT_START);
  const [rewarded, setRewarded] = useState(reduce);

  useEffect(() => {
    if (reduce) {
      setDone(total);
      setRewarded(true);
      return;
    }
    const timers: number[] = [];
    for (let step = DONE_AT_START; step < total; step += 1) {
      const at = FIRST_TICK_MS + (step - DONE_AT_START) * TICK_EVERY_MS;
      timers.push(window.setTimeout(() => setDone(step + 1), at));
    }
    const lastTick = FIRST_TICK_MS + Math.max(0, total - DONE_AT_START - 1) * TICK_EVERY_MS;
    timers.push(window.setTimeout(() => setRewarded(true), lastTick + REWARD_AFTER_MS));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [reduce, total]);

  const finished = done >= total;
  // Today counts once the lesson is done: the run goes from one short to full.
  const streakShown = rewarded ? streakDays : Math.max(0, streakDays - 1);
  const rise = reduce ? '' : 'hd-rise';
  const delay = (ms: number) => (reduce ? null : { animationDelay: `${ms}ms` });

  return (
    <div className="flex h-full w-full flex-col gap-2.5 overflow-hidden p-4 sm:gap-3.5 sm:p-5">
      <style>{CSS}</style>

      <div className="flex flex-none items-center justify-between gap-3">
        <div className="flex min-w-0 items-baseline gap-2 sm:block">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em]" style={{ color: HD.tealText }}>
            Voortgang
          </p>
          <p className="text-[13px] font-bold leading-snug sm:mt-0.5 sm:text-[14px]" style={{ color: HD.text }}>
            {book} {chapter}
          </p>
        </div>
        <p
          key={finished ? 'afgerond' : 'bezig'}
          className={`inline-flex flex-none items-center gap-1 rounded-full border px-2 py-[3px] text-[10.5px] font-semibold tabular-nums ${finished && !reduce ? 'hd-pop' : ''}`}
          style={
            finished
              ? { backgroundColor: HD.tealLight, borderColor: 'transparent', color: HD.tealDeep }
              : { borderColor: HD.border, color: HD.muted }
          }
        >
          {finished ? (
            <>
              <Check size={11} strokeWidth={3} aria-hidden /> Les afgerond
            </>
          ) : (
            `Stap ${done + 1} van ${total}`
          )}
        </p>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-2.5 sm:flex-row sm:gap-4">
        <div
          className={`flex-none rounded-xl border p-2.5 sm:flex sm:w-[200px] sm:flex-col sm:px-3.5 sm:py-1.5 ${rise}`}
          style={{ borderColor: HD.border, backgroundColor: HD.surface }}
        >
          {/* Below sm: two columns filled top to bottom. The first takes its
              content width ("Bijbelse context"), the second the rest. */}
          <ol className="grid grid-flow-col grid-cols-[auto_minmax(0,1fr)] grid-rows-3 gap-x-3 gap-y-2 sm:flex sm:flex-1 sm:flex-col sm:gap-0">
            {steps.map((label, index) => (
              <StepRow
                key={label}
                label={label}
                status={index < done ? 'done' : index === done ? 'current' : 'todo'}
                tick={!reduce && index >= DONE_AT_START}
              />
            ))}
          </ol>
        </div>

        <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-2.5 sm:gap-3">
          {/* The reading streak, as the app's streak sheet shows it
              (streak_detail_sheet.dart): the orange Material flame, "Je
              leesreeks" with the count in teal under it, and the Ma-Zo strip. */}
          <div
            className={`flex min-h-0 flex-1 flex-col justify-center gap-3 rounded-xl border px-3 py-2.5 sm:gap-4 sm:px-4 ${rise}`}
            style={{ borderColor: HD.border, backgroundColor: HD.surface, ...delay(80) }}
          >
            <div className="flex items-center gap-2.5 sm:gap-3">
              <MaterialFlame size={30} color={HD.warn} />
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-bold leading-tight sm:text-[15px]" style={{ color: HD.text }}>
                  Je leesreeks
                </p>
                <p
                  key={streakShown}
                  className={`mt-0.5 whitespace-nowrap text-[12px] font-semibold leading-tight tabular-nums sm:text-[13px] ${rewarded && !reduce ? 'hd-pop' : ''}`}
                  style={{ color: HD.tealText }}
                >
                  {streakShown} {streakShown === 1 ? 'dag' : 'dagen'} op rij
                </p>
              </div>
              {/* Always in the layout, only visible once earned, so the
                  streak line never shifts when the badge lands. */}
              <span
                className={`flex-none rounded-full px-2 py-[4px] text-[11px] font-bold leading-none tabular-nums text-white sm:text-[12px] ${rewarded ? (reduce ? '' : 'hd-pop') : 'invisible'}`}
                style={{ backgroundColor: HD.teal }}
                aria-hidden={!rewarded}
              >
                +{xp} XP
              </span>
            </div>

            <ol className="grid grid-cols-7 gap-1 sm:gap-2" aria-label="Deze week">
              {weekdays.map((label, index) => (
                <StreakDay
                  key={label}
                  label={label}
                  done={index < streakDays - 1 || (index === streakDays - 1 && rewarded)}
                  today={index === streakDays - 1}
                  order={index}
                  animate={!reduce}
                />
              ))}
            </ol>
          </div>

          <div
            className={`flex-none rounded-xl border p-2.5 sm:p-3 ${rise}`}
            style={{ borderColor: HD.border, backgroundColor: HD.surface, ...delay(160) }}
          >
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-[13px] font-semibold leading-tight" style={{ color: HD.text }}>
                {book}
              </p>
              <p className="text-[11.5px] leading-tight tabular-nums" style={{ color: HD.muted }}>
                {percent}%
              </p>
            </div>
            <div
              className="mt-1.5 h-1.5 overflow-hidden rounded-full sm:mt-2"
              style={{ backgroundColor: HD.sunken }}
              aria-hidden
            >
              <div
                className={`h-full rounded-full ${reduce ? '' : 'hd-bar'}`}
                style={{ width: `${percent}%`, backgroundColor: HD.teal, ...delay(400) }}
              />
            </div>
            <p className="mt-1.5 text-[11.5px] leading-tight sm:mt-2" style={{ color: HD.muted }}>
              {chaptersRead} van {chaptersInBook} {chaptersInBook === 1 ? 'hoofdstuk' : 'hoofdstukken'} gelezen
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

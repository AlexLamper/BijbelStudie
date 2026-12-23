'use client';

import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Search } from 'lucide-react';
import ChapterStudyPicker from '../study/ChapterStudyPicker';
import { Btn } from './ui';
import { isBookStudy, LEADING_BOOKS } from '../../lib/learn/books';
import type { StudyCard } from './types';

const PAGE = 9;

const shortName = (title: string) => title.replace('Het geloof van ', '').replace('Het leven van ', '').split(' - ')[0];

function Card({ study, on, fits, onPick }: { study: StudyCard; on: boolean; fits: boolean; onPick: () => void }) {
  return (
    <button
      type="button"
      onClick={onPick}
      aria-pressed={on}
      className={`flex min-w-0 flex-col overflow-hidden rounded-[18px] max-md:flex-row max-md:items-center max-md:gap-3 max-md:rounded-card max-md:p-2 bg-surface text-left outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 ${on ? 'border-2 border-teal' : 'border border-line'}`}
    >
      <span className="relative block w-full max-md:w-24 max-md:flex-none">
        {study.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={study.image} alt="" loading="lazy" className="block h-[200px] w-full object-cover max-md:h-[74px] max-md:rounded-[10px]" />
        ) : (
          <span className="block h-[200px] w-full bg-banner max-md:h-[74px] max-md:rounded-[10px]" />
        )}
        {fits ? (
          <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-[5px] text-[11px] font-bold text-[#0F766E] max-md:hidden">
            Goed om mee te beginnen
          </span>
        ) : null}
      </span>
      <span className="block p-4 max-md:min-w-0 max-md:flex-1 max-md:p-0 max-md:pr-2">
        {fits ? <span className="block text-[11px] font-bold text-teal-dark md:hidden dark:text-teal-400">Goed om mee te beginnen</span> : null}
        <span className="flex items-center gap-2.5">
          <span className="min-w-0 flex-1 text-[18px] font-bold text-ink">{study.title}</span>
          <span className={`flex h-6 w-6 flex-none items-center justify-center rounded-full ${on ? 'bg-teal text-white' : 'border-2 border-line-strong bg-surface'}`}>
            {on ? <Check size={14} strokeWidth={3} /> : null}
          </span>
        </span>
        <span className="mb-2.5 mt-[3px] block text-[13px] max-md:mb-0 text-ink-muted">
          {study.lessonCount} {study.lessonCount === 1 ? 'les' : 'lessen'} · ±{study.avgMinutes} min per les
        </span>
        <span className="mb-3 block text-[14px] leading-[1.5] text-ink-body max-md:hidden">{study.description}</span>
        <span className="block max-md:hidden">
          <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.08em] text-teal-dark dark:text-teal-400">De eerste lessen</span>
          {study.firstLessons.map((title, i) => (
            <span key={`${i}-${title}`} className="block truncate py-[3px] text-[13.5px] text-ink">
              {i + 1}. {title}
            </span>
          ))}
        </span>
      </span>
    </button>
  );
}

/** "Waarmee wil je beginnen?": three suggestions, the rest below on request. */
export default function ChooseStudy({
  suggestions: fitting,
  all: every,
  busy,
  offer = null,
  onBegin,
  onBack,
}: {
  suggestions: StudyCard[];
  all: StudyCard[];
  busy: boolean;
  /** The book a link asked for: first in the list and already picked. */
  offer?: string | null;
  onBegin: (studyId: string) => void;
  /** Back to the path, when one is already being followed. */
  onBack?: () => void;
}) {
  const all = useMemo(() => every.filter((s) => isBookStudy(s.id)), [every]);
  // A few books to start with lead the list, as in the app.
  const suggestions = useMemo(() => {
    const leading = LEADING_BOOKS.flatMap((id) => all.find((s) => s.id === id) ?? []);
    const list = [...leading, ...fitting.filter((s) => !LEADING_BOOKS.includes(s.id))];
    const asked = all.find((s) => s.id === offer);
    return (asked ? [asked, ...list.filter((s) => s.id !== asked.id)] : list).slice(0, 6);
  }, [all, fitting, offer]);
  const [picked, setPicked] = useState<string>(suggestions[0]?.id ?? '');
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState(PAGE);

  const rest = useMemo(() => {
    const q = query.trim().toLowerCase();
    const suggested = new Set(suggestions.map((s) => s.id));
    // While searching, a suggested study is found as well.
    return all.filter((s) => (q ? s.search.includes(q) : !suggested.has(s.id)));
  }, [all, query, suggestions]);

  const chosen = all.find((s) => s.id === picked) ?? suggestions.find((s) => s.id === picked);
  const begin = (
    <div className="mx-auto w-full max-w-[320px] max-md:max-w-none">
      <Btn onClick={() => chosen && onBegin(chosen.id)} disabled={busy || !chosen}>
        Begin met {chosen ? shortName(chosen.title) : 'een studie'}
        <ArrowRight size={16} />
      </Btn>
    </div>
  );
  const grid = (list: StudyCard[]) => (
    <div className="grid grid-cols-3 gap-[18px] max-lg:grid-cols-2 max-md:grid-cols-1 max-md:gap-2.5">
      {list.map((study) => (
        <Card key={study.id} study={study} on={picked === study.id} fits={study.id === LEADING_BOOKS[0]} onPick={() => setPicked(study.id)} />
      ))}
    </div>
  );

  return (
    <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-5">
      <div className="text-center max-md:text-left">
        {onBack ? (
          <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-teal-dark dark:text-teal-400">
            <ArrowLeft size={16} /> Mijn pad
          </button>
        ) : null}
        <h1 className="text-[32px] font-bold tracking-[-0.4px] text-ink max-md:text-[24px]">
          {onBack ? 'Kies een bijbelboek' : 'Met welk bijbelboek wil je beginnen?'}
        </h1>
        <p className="mt-1 text-[16px] text-ink-body max-md:text-[14px]">Wisselen kan altijd. Je voortgang blijft bewaard.</p>
      </div>

      {grid(suggestions)}
      {expanded ? null : begin}

      <button
        type="button"
        onClick={() => {
          setExpanded(!expanded);
          setShown(PAGE);
          setQuery('');
        }}
        aria-expanded={expanded}
        className="flex items-center justify-center gap-1.5 p-3.5 text-[14px] font-semibold text-ink-muted hover:text-ink"
      >
        {expanded ? 'Verberg alle bijbelboeken' : 'Laat alle bijbelboeken zien'}
        <ChevronDown size={18} className={expanded ? 'rotate-180' : ''} />
      </button>

      {expanded ? (
        <>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <label className="flex h-11 w-[380px] items-center gap-2.5 rounded-[12px] border border-line-strong bg-surface px-[15px] max-md:w-full">
              <Search size={18} className="text-ink-muted" />
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShown(PAGE);
                }}
                placeholder="Zoek een bijbelboek"
                aria-label="Zoek een bijbelboek"
                className="min-w-0 flex-1 border-0 bg-transparent text-[14px] text-ink outline-none"
              />
            </label>
            <ChapterStudyPicker />
          </div>
          {rest.length === 0 ? (
            <p className="py-8 text-center text-[14px] text-ink-muted">
              Niets gevonden. Probeer de naam van een bijbelboek.
            </p>
          ) : (
            grid(rest.slice(0, shown))
          )}
          {rest.length > shown ? (
            <div className="text-center">
              <button
                type="button"
                onClick={() => setShown(shown + PAGE)}
                className="h-[42px] rounded-[12px] border border-line bg-surface px-[22px] text-[14px] font-semibold text-teal-dark hover:bg-line-soft dark:text-teal-400"
              >
                Meer tonen
              </button>
              <p className="mt-1.5 text-[12px] text-ink-faint">
                {shown} van {rest.length}
              </p>
            </div>
          ) : null}
          {/*
            Desktop: the list scrolls inside PathScreen's own pane (no padding), so the bar
            sticks at bottom-0 as a floating panel. Mobile: the AppShell itself scrolls with
            py-5/px-4, so the bar bleeds out to the screen edges.
          */}
          <div className="sticky bottom-0 z-10 rounded-[16px] border border-line bg-surface p-3 shadow-[0_-6px_24px_rgba(15,23,42,0.08)] max-md:bottom-[-20px] max-md:-mx-4 max-md:rounded-none max-md:border-x-0 max-md:border-b-0">
            {begin}
          </div>
        </>
      ) : null}
    </div>
  );
}

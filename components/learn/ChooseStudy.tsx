'use client';

import { refLabel } from "../../lib/i18n/books";
import { tr } from "../../lib/i18n";
import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { Btn } from '../kit/Btn';
import { isBookStudy, LEADING_BOOKS } from '../../lib/learn/books';
import { PathArt } from './art/PathArt';
import { BannerPhoto } from './BannerSurface';
import { BOOK_GROUPS, BOOK_SLUGS, BookLeadGrid, BookSection, bookArt } from './BookGrid';
import ChapterDialog from './ChapterDialog';
import LearnModal from './LearnModal';
import type { StudyCard } from './types';

type Testament = 'oude-testament' | 'nieuwe-testament';
const NAME: Record<Testament, string> = { 'oude-testament': tr("components.learn.ChooseStudy.oude-testament"), 'nieuwe-testament': tr("components.learn.ChooseStudy.nieuwe-testament") };
const FILTERS: { id: Testament | null; label: string }[] = [
  { id: null, label: tr("components.learn.ChooseStudy.alle-boeken") },
  { id: 'oude-testament', label: tr("components.learn.ChooseStudy.oude-testament") },
  { id: 'nieuwe-testament', label: tr("components.learn.ChooseStudy.nieuwe-testament") },
];

const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const booksText = (n: number) => `${n} ${n === 1 ? tr("components.learn.ChooseStudy.boek") : tr("components.learn.ChooseStudy.boeken")}`;

interface Book {
  study: StudyCard;
  slug: string;
  position: number;
  testament: Testament;
  group: string;
  done: number;
  /** "11 van 50 klaar" */
  ready: string;
  /** "50 lessen" */
  lessons: string;
  facts: string;
  findName: string;
  findText: string;
}

function toBook(study: StudyCard, progress: Record<string, number>): Book | null {
  const slug = study.id.replace(/^boek-/, '');
  const position = BOOK_SLUGS.indexOf(slug) + 1;
  const group = BOOK_GROUPS.find((g) => position >= g.from && position <= g.to);
  if (!group) return null;
  const count = study.lessonCount;
  const done = Math.min(count, progress[study.id] ?? 0);
  const lessons = `${count} ${count === 1 ? tr("components.learn.ChooseStudy.les") : tr("components.learn.ChooseStudy.lessen")}`;
  return {
    study,
    slug,
    position,
    testament: group.testament,
    group: group.name,
    done,
    ready: tr("components.learn.ChooseStudy.van-klaar", { done: done, count: count }),
    lessons,
    facts: tr("components.learn.ChooseStudy.min-per-les", { lessons: lessons, avgMinutes: study.avgMinutes }),
    findName: plain(refLabel(study.title)),
    findText: plain(`${refLabel(study.title)} ${study.description}`),
  };
}

/** "Kies een bijbelboek": the book being followed, four to begin with, and all 66. */
export default function ChooseStudy({
  all: every,
  progress,
  busy,
  error = null,
  offer = null,
  following = null,
  onBegin,
  onBack,
}: {
  all: StudyCard[];
  /** Finished lessons per study id. */
  progress: Record<string, number>;
  busy: boolean;
  error?: string | null;
  /** The book a link asked for: its card opens at once. */
  offer?: string | null;
  /** The book on the path now. */
  following?: { id: string; done: number } | null;
  onBegin: (studyId: string) => void;
  /** Back to the path, when one is already being followed. */
  onBack?: () => void;
}) {
  const books = useMemo(
    () =>
      every
        .filter((s) => isBookStudy(s.id))
        // The path itself knows best how far its own book is.
        .flatMap((s) => toBook(s, following?.id === s.id ? { ...progress, [s.id]: following.done } : progress) ?? [])
        .sort((a, b) => a.position - b.position),
    [every, progress, following?.id, following?.done],
  );
  const [picked, setPicked] = useState<string | null>(offer);
  const [modal, setModal] = useState<'book' | 'chapters' | null>(offer ? 'book' : null);
  /** The chapters open on the picked book, or on the list of books. */
  const [chapterSlug, setChapterSlug] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [testament, setTestament] = useState<Testament | null>(null);

  const q = plain(query.trim());
  // A book by its name first; without one, the description counts.
  const named = books.filter((b) => b.findName.includes(q));
  const hits = (q ? (named.length ? named : books.filter((b) => b.findText.includes(q))) : books).filter(
    (b) => !testament || b.testament === testament,
  );

  const pick = (id: string) => {
    setPicked(id);
    setModal('book');
  };
  const clear = () => {
    setQuery('');
    setTestament(null);
  };

  const now = books.find((b) => b.study.id === following?.id) ?? null;
  const chosen = books.find((b) => b.study.id === picked) ?? null;
  const tile = (b: Book) => {
    const current = b === now;
    const complete = b.done === b.study.lessonCount;
    const started = b.done > 0;
    return {
      id: b.study.id,
      title: refLabel(b.study.title),
      art: bookArt(b.slug),
      line: complete ? tr("components.learn.ChooseStudy.klaar", { lessons: b.lessons }) : started ? b.ready : b.lessons,
      part: b.done / b.study.lessonCount,
      label: `${refLabel(b.study.title)}, ${started ? b.ready : b.lessons}${current ? tr("components.learn.ChooseStudy.dit-boek-volg-je-nu") : ''}`,
      selected: b.study.id === picked,
    };
  };

  return (
    <div>
      <div className="mb-[18px] flex items-end gap-[22px] max-md:flex-col max-md:items-stretch max-md:gap-3.5">
        <div className="min-w-0 flex-1">
          {onBack ? (
            <button type="button" onClick={onBack} className="bs-link mb-1.5 inline-flex items-center gap-1.5">
              <ArrowLeft size={16} strokeWidth={2.4} aria-hidden />{tr("components.learn.ChooseStudy.mijn-pad")}</button>
          ) : null}
          <h1 className="bs-h1">{onBack ? tr("components.learn.ChooseStudy.kies-een-bijbelboek") : tr("components.learn.ChooseStudy.met-welk-bijbelboek-wil-je-beginnen")}</h1>
          <p className="bs-body mt-0.5">{tr("components.learn.ChooseStudy.wisselen-kan-altijd-je-voortgang-blijft")}</p>
        </div>
        <Btn
          kind="s"
          data-track="chapter_study_picker_open"
          onClick={() => {
            setChapterSlug(null);
            setModal('chapters');
          }}
        >
          <BookOpen size={18} aria-hidden />{tr("components.learn.ChooseStudy.kies-een-hoofdstuk")}</Btn>
      </div>

      {now && onBack ? (
        <section aria-label={tr("components.learn.ChooseStudy.het-boek-dat-je-volgt")} className="bs-banner mb-[23px] h-[124px] max-md:h-auto">
          <BannerPhoto image={now.study.image} />
          <div className="relative flex min-w-0 flex-1 items-center gap-6 px-6 max-md:flex-col max-md:items-stretch max-md:gap-3.5 max-md:p-4">
            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-bold uppercase tracking-[.08em]">{tr("components.learn.ChooseStudy.dit-boek-volg-je-nu-2")}</div>
              <h2 className="mt-0.5 text-[24px] font-bold leading-[1.25]">{refLabel(now.study.title)}</h2>
              <div className="mt-2 flex items-center gap-3.5">
                <div className="h-2.5 max-w-[380px] flex-1 overflow-hidden rounded-full bg-white/[.28]">
                  <span className="block h-full rounded-full bg-white" style={{ width: `${Math.round((now.done / now.study.lessonCount) * 100)}%` }} />
                </div>
                <span className="bs-num whitespace-nowrap text-[13px] font-bold">{now.ready}</span>
              </div>
            </div>
            <Btn kind="s" onClick={onBack}>
              {now.done < now.study.lessonCount ? tr("components.learn.ChooseStudy.verder-met-les", { done: now.done + 1 }) : tr("components.learn.ChooseStudy.bekijk-je-pad")}
            </Btn>
          </div>
        </section>
      ) : null}

      {/* The offsets are the scroller's own top padding: without them the bar stops
          below it and the books show above the bar. */}
      <div className="sticky top-[-26px] z-10 -mx-7 flex flex-wrap items-center gap-3.5 bg-ground px-7 py-2.5 max-md:top-[-20px] max-md:-mx-4 max-md:gap-2.5 max-md:px-4">
        <label className="bs-field !w-auto flex-[0_1_380px] max-md:flex-[1_0_100%]">
          <Search size={18} className="flex-none text-ink-muted" aria-hidden />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && q && hits.length) pick(hits[0].study.id);
              if (e.key === 'Escape') setQuery('');
            }}
            placeholder={tr("components.learn.ChooseStudy.zoek-een-bijbelboek")}
            aria-label={tr("components.learn.ChooseStudy.zoek-een-bijbelboek")}
          />
          {query ? (
            <button type="button" onClick={() => setQuery('')} aria-label={tr("components.learn.ChooseStudy.zoekveld-leegmaken")} className="flex text-ink-muted">
              <X size={18} />
            </button>
          ) : null}
        </label>
        <div className="bs-seg max-md:w-full" role="group" aria-label={tr("components.learn.ChooseStudy.testament")}>
          {FILTERS.map(({ id, label }) => (
            <button
              key={label}
              type="button"
              aria-pressed={testament === id}
              onClick={() => setTestament(id)}
              className={`!h-9 max-md:flex-1 max-md:!px-1.5 max-md:!text-[12.5px] ${testament === id ? 'bs-on' : ''}`}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="bs-meta bs-num ml-auto max-md:hidden" role="status">{booksText(hits.length)}</span>
      </div>

      {!q && !testament ? (
        <section className="mt-3">
          <h2 className="bs-h2 mb-2.5">{tr("components.learn.ChooseStudy.goed-om-mee-te-beginnen")}</h2>
          <BookLeadGrid
            onPick={pick}
            books={LEADING_BOOKS.flatMap((id) => {
              const b = books.find((x) => x.study.id === id);
              return b
                ? [{ ...tile(b), line: b.facts, description: b.study.description, tag: b === now ? tr("components.learn.ChooseStudy.volg-je-nu") : undefined }]
                : [];
            })}
          />
        </section>
      ) : null}

      {(['oude-testament', 'nieuwe-testament'] as const).map((id) => {
        const inside = hits.filter((b) => b.testament === id);
        if (!inside.length) return null;
        return (
          <BookSection
            key={id}
            title={NAME[id]}
            count={booksText(inside.length)}
            onPick={pick}
            groups={BOOK_GROUPS.filter((g) => g.testament === id)
              .map((g) => ({ name: g.name, books: inside.filter((b) => b.group === g.name).map(tile) }))
              .filter((g) => g.books.length)}
          />
        );
      })}

      {hits.length ? null : (
        <div className="flex flex-col items-center gap-3 pb-[60px] pt-10 text-center">
          <PathArt name="lamp" size={112} />
          <p className="bs-body">{tr("components.learn.ChooseStudy.niets-gevonden-probeer-de-naam-van")}</p>
          <Btn kind="s" size="sm" onClick={clear}>{tr("components.learn.ChooseStudy.laat-alle-bijbelboeken-zien")}</Btn>
        </div>
      )}

      {modal === 'book' && chosen ? (
        <LearnModal label={refLabel(chosen.study.title)} onClose={() => setModal(null)}>
          <PathArt name={bookArt(chosen.slug)} size={132} className="mx-auto" />
          <p className="bs-eyebrow mt-2 text-center">{NAME[chosen.testament]} - {chosen.group}</p>
          <h2 className="bs-h1 mt-0.5 text-center">{refLabel(chosen.study.title)}</h2>
          <p className="bs-meta bs-num mt-0.5 text-center">{chosen.facts}</p>
          <p className="bs-body mb-4 mt-2.5 text-center">{chosen.study.description}</p>
          {chosen.done > 0 && chosen.done < chosen.study.lessonCount ? (
            <div className="mb-4 flex items-center gap-3">
              <div className="bs-bar flex-1">
                <i style={{ width: `${Math.round((chosen.done / chosen.study.lessonCount) * 100)}%` }} />
              </div>
              <span className="bs-meta bs-num font-bold">{chosen.ready}</span>
            </div>
          ) : null}
          <h3 className="bs-h3 mb-1">
            {chosen.study.lessonCount > 3 ? tr("components.learn.ChooseStudy.de-eerste-lessen") : chosen.study.lessonCount === 1 ? tr("components.learn.ChooseStudy.de-les") : tr("components.learn.ChooseStudy.de-lessen")}
          </h3>
          <div className="bs-rows">
            {chosen.study.firstLessons.map((title, i) => (
              <div key={`${i}-${title}`} className="bs-row py-[9px]">
                <span className="bs-num flex h-6 w-6 flex-none items-center justify-center rounded-full bg-teal-tint text-[12px] font-bold text-link">{i + 1}</span>
                <span className="min-w-0 flex-1">{title}</span>
                <span className="bs-small bs-num">{refLabel(`${chosen.study.title} ${i + 1}`)}</span>
              </div>
            ))}
          </div>
          {error ? <p role="alert" className="bs-meta mt-3 text-center !text-danger-ink">{error}</p> : null}
          <Btn
            full
            className="mt-3.5"
            disabled={busy}
            onClick={() => (chosen === now && onBack ? onBack() : onBegin(chosen.study.id))}
          >
            {chosen.done > 0 && chosen.done < chosen.study.lessonCount ? tr("components.learn.ChooseStudy.verder-met") : tr("components.learn.ChooseStudy.begin-met")} {refLabel(chosen.study.title)}
            <ArrowRight size={16} strokeWidth={2.4} aria-hidden />
          </Btn>
          <Btn
            kind="t"
            full
            onClick={() => {
              setChapterSlug(chosen.slug);
              setModal('chapters');
            }}
          >{tr("components.learn.ChooseStudy.kies-een-hoofdstuk-2")}</Btn>
          <p className="bs-small mt-1 text-center">
            {chosen === now
              ? tr("components.learn.ChooseStudy.dit-boek-volg-je-nu-3")
              : tr("components.learn.ChooseStudy.wisselen-kan-altijd-je-voortgang-blijft-2", { title: now ? tr("components.learn.ChooseStudy.je-volgt-nu", { title: refLabel(now.study.title) }) : '' })}
          </p>
        </LearnModal>
      ) : null}

      {modal === 'chapters' ? (
        <ChapterDialog
          initialSlug={chapterSlug}
          onClose={() => setModal(null)}
          books={books.map((b) => ({ slug: b.slug, title: b.study.title, chapters: b.study.lessonCount, testament: b.testament }))}
        />
      ) : null}
    </div>
  );
}

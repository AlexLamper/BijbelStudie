'use client';

import { refLabel } from "../../lib/i18n/books";
import { tr } from "../../lib/i18n";
import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ChevronLeft, ChevronRight, GraduationCap, NotebookPen, Pause, Type, Volume2 } from 'lucide-react';
import ChapterViewer, { type SpokenChapter } from './ChapterViewer';
import BibleSelector from './BibleSelector';
import { VersionList } from './VersionPicker';
import EmptyState from './EmptyState';
import { ReaderSpeechBar, useReaderSpeech } from './ReaderSpeech';
import { ReadingPreferencesPanel } from './ReadingPreferencesMenu';
import { ReadingPreferences } from '../../hooks/useReadingPreferences';
import { useVerseAnnotations } from '../../hooks/useVerseAnnotations';
import { chapterStudyHref } from '../../lib/chapterStudyRef';
import { cn } from '../../lib/utils';
import { btn } from '../kit/Btn';
import type { CrossRefNavigateTarget } from './crossrefs/CrossRefList';
import s from './reader.module.css';

interface BibleViewerSectionProps {
  selectedBook: string;
  selectedChapter: number;
  selectedVersion: string | null;
  maxChapter: number;
  loadingBooks: boolean;
  loadingChapters: boolean;
  loadingVersions: boolean;
  versions: { id: string; name: string; language?: string }[];
  books: string[];
  chapters: number[];
  onVersionChange: (v: string) => void;
  onBookChange: (b: string) => void;
  onChapterChange: (c: number) => void;
  onPreviousChapter: () => void;
  onNextChapter: () => void;
  t: (key: string) => string;
  preferences: ReadingPreferences;
  onUpdatePreferences: (prefs: Partial<ReadingPreferences>) => void;
  highlightRange?: { start: number; end: number };
  bottomBar?: React.ReactNode;
  /**
   * Scroll to and mark one verse - where a followed cross-reference lands.
   * Handed straight to `ChapterViewer`, which reuses its highlight scroll.
   */
  focusVerse?: number | null;
  /** A cross-reference was followed; the page moves the reader. */
  onCrossRefNavigate?: (target: CrossRefNavigateTarget) => void;
  /**
   * A chip beside the chapter line - today only "Terug naar Psalmen 51:3"
   * after a cross-reference jump. A node rather than a string, because the page
   * owns the one-level back stack and this pane only finds it a place to sit.
   */
  headerChip?: React.ReactNode;
  /** The note mark behind a verse opens "Mijn notities" beside the text. */
  onOpenNotes?: () => void;
}

/** Which of the toolbar's panels is open. One at a time. */
type Panel = 'prefs' | 'book' | 'chapter' | 'version';

/** On a phone a panel takes the width of the text; from md it hangs under its button. */
const POP = 'bs-a-rise z-[3] top-[58px] max-md:top-[calc(100%+6px)] max-md:left-3 max-md:right-3 max-md:w-auto max-md:max-w-none outline-none';

export default function BibleViewerSection({
  selectedBook,
  selectedChapter,
  selectedVersion,
  maxChapter,
  loadingBooks,
  loadingChapters,
  loadingVersions,
  versions,
  books,
  chapters,
  onVersionChange,
  onBookChange,
  onChapterChange,
  onPreviousChapter,
  onNextChapter,
  t,
  preferences,
  onUpdatePreferences,
  highlightRange,
  bottomBar,
  focusVerse,
  onCrossRefNavigate,
  headerChip,
  onOpenNotes,
}: BibleViewerSectionProps) {
  /**
   * What the reader has already marked in THIS chapter.
   *
   * The hook used to be called inside ChapterViewer. It is called here instead
   * and the map is handed down, because the chapter line above the scroller
   * needs the same answer and two callers would mean two requests for one
   * question. This is the second of the two read-only derived values
   * design_handoff_web/RULES.md §3 asks for: a count of notes and of
   * highlights on the open chapter, derived from what /api/notes already
   * returns. Nothing new is stored.
   */
  const { annotations, reload: reloadAnnotations, highlight } = useVerseAnnotations(selectedBook, selectedChapter);

  const marks = useMemo(() => {
    let notes = 0;
    let highlights = 0;
    for (const annotation of annotations.values()) {
      if (annotation.notes > 0) notes += 1;
      if (annotation.highlight) highlights += 1;
    }
    return { notes, highlights };
  }, [annotations]);

  /**
   * The chapter's text, published upward by the viewer that fetched it, so the
   * toolbar's read-aloud button has something to hand the voice. The voice and
   * its bar live in ReaderSpeech.
   */
  const [chapterText, setChapterText] = useState<SpokenChapter | null>(null);
  const speech = useReaderSpeech();
  const speaking = speech?.kind === 'chapter' || speech?.kind === 'verse';
  const playing = speaking && speech?.status === 'playing';
  const speakLabel = playing ? tr("components.study.BibleViewerSection.pauzeer-voorlezen") : speaking ? tr("components.study.BibleViewerSection.hervat-voorlezen") : tr("components.study.BibleViewerSection.lees-hoofdstuk-voor");
  const speak = () => {
    if (!speech) return;
    if (speaking) return speech.toggle();
    speech.read({
      kind: 'chapter',
      title: refLabel(`${selectedBook} ${selectedChapter}`),
      text: chapterText?.text ?? '',
      verses: chapterText?.verses ?? [],
      total: chapterText?.verses.at(-1)?.n,
    });
  };

  // Turning the page ends the reading of the one before it.
  const stopSpeech = speech?.stop;
  const page = `${selectedBook} ${selectedChapter} ${selectedVersion}`;
  const pageRef = useRef(page);
  useEffect(() => {
    if (pageRef.current === page) return;
    pageRef.current = page;
    stopSpeech?.();
  }, [page, stopSpeech]);

  const [panel, setPanel] = useState<Panel | null>(null);
  const triggers = useRef<Partial<Record<Panel, HTMLButtonElement | null>>>({});
  const panelRef = useRef<HTMLDivElement>(null);
  const toggle = (next: Panel) => setPanel(current => (current === next ? null : next));
  const closePanel = (returnFocus = false) => {
    if (returnFocus && panel) triggers.current[panel]?.focus();
    setPanel(null);
  };
  useEffect(() => {
    if (panel) panelRef.current?.focus({ preventScroll: true });
  }, [panel]);
  /** What the four buttons with a panel share. */
  const trigger = (name: Panel) => ({
    type: 'button' as const,
    ref: (el: HTMLButtonElement | null) => { triggers.current[name] = el; },
    onClick: () => toggle(name),
    'aria-expanded': panel === name,
    'aria-haspopup': 'dialog' as const,
  });

  /**
   * "Bestudeer dit hoofdstuk": the open chapter as a single-chapter study
   * (lib/chapterStudy.ts). Null for a book name outside the canon - an English
   * or German translation's own spelling, say - and then no entry point shows.
   * The translation rides along; the study page only accepts a real one.
   */
  const studyHref = useMemo(() => {
    const base = selectedBook && selectedChapter ? chapterStudyHref(selectedBook, selectedChapter) : null;
    if (!base) return null;
    return selectedVersion ? `${base}?vertaling=${encodeURIComponent(selectedVersion)}` : base;
  }, [selectedBook, selectedChapter, selectedVersion]);

  return (
    <section aria-label={tr("components.study.BibleViewerSection.bijbeltekst")} className="flex h-full min-w-0 flex-col bg-surface">
      {/* The toolbar. Below md the one row becomes two, with `order`: book,
          chapter and the arrows on top, translation and the rest underneath.
          The DOM order, and with it the tab order, is untouched. */}
      <div
        className="relative z-[15] flex h-16 flex-none items-center gap-2 border-b border-line bg-surface px-4 pt-[3px] max-md:h-auto max-md:flex-wrap max-md:gap-y-1.5 max-md:px-3 max-md:py-2"
        onKeyDown={event => {
          if (event.key !== 'Escape' || !panel) return;
          event.stopPropagation();
          closePanel(true);
        }}
      >
        <button {...trigger('prefs')} aria-label={tr("components.study.BibleViewerSection.leesvoorkeuren")} title={tr("components.study.BibleViewerSection.leesvoorkeuren")} className={btn('s', 'sm', false, cn(s.icon, 'max-md:order-7'))}>
          <Type size={17} aria-hidden />
        </button>
        <button
          type="button"
          onClick={onPreviousChapter}
          disabled={selectedChapter <= 1}
          title={t('previous_chapter')}
          aria-label={t('previous_chapter')}
          className={btn('s', 'sm', false, cn(s.icon, 'max-md:order-1'))}
        >
          <ChevronLeft size={18} strokeWidth={2.4} aria-hidden />
        </button>
        <button
          {...trigger('book')}
          disabled={books.length === 0}
          title={tr("components.study.BibleViewerSection.bijbelboek")}
          className={btn('s', 'sm', false, cn(s.sel, 'flex-[0_1_146px] max-md:order-2 max-md:flex-1'))}
        >
          <span className="bs-trunc">{selectedBook ? refLabel(selectedBook) : tr("components.study.BibleViewerSection.laden")}</span>
          <ChevronDown size={15} strokeWidth={2.4} className="flex-none" aria-hidden />
        </button>
        <button
          {...trigger('chapter')}
          disabled={chapters.length === 0 && !loadingChapters}
          title={tr("components.study.BibleViewerSection.hoofdstuk")}
          aria-label={tr("components.study.BibleViewerSection.hoofdstuk-2", { selectedChapter: selectedChapter })}
          className={btn('s', 'sm', false, cn(s.sel, 'flex-[0_0_66px] max-md:order-3'))}
        >
          <span className="bs-num">{selectedChapter}</span>
          <ChevronDown size={15} strokeWidth={2.4} className="flex-none" aria-hidden />
        </button>
        <button
          type="button"
          onClick={onNextChapter}
          disabled={selectedChapter >= maxChapter}
          title={t('next_chapter')}
          aria-label={t('next_chapter')}
          className={btn('s', 'sm', false, cn(s.icon, 'max-md:order-4'))}
        >
          <ChevronRight size={18} strokeWidth={2.4} aria-hidden />
        </button>
        <span className="hidden basis-full max-md:order-5 max-md:block" />
        <button
          {...trigger('version')}
          disabled={loadingVersions || versions.length === 0}
          title={tr("components.study.BibleViewerSection.bijbelvertaling")}
          className={btn('s', 'sm', false, cn(s.sel, 'flex-[0_1_176px] max-md:order-6 max-md:flex-1'))}
        >
          <span className="bs-trunc">{versions.find(v => v.id === selectedVersion)?.name ?? tr("components.study.BibleViewerSection.laden")}</span>
          <ChevronDown size={15} strokeWidth={2.4} className="flex-none" aria-hidden />
        </button>
        <span className="flex-1 max-md:hidden" />
        {speech && speech.status !== 'unsupported' && (
          <button
            type="button"
            onClick={speak}
            disabled={!chapterText || (speaking && speech.status === 'loading')}
            aria-label={speakLabel}
            title={speakLabel}
            className={btn('s', 'sm', false, cn(s.icon, 'max-md:order-8'))}
          >
            {playing ? <Pause size={17} fill="currentColor" aria-hidden /> : <Volume2 size={18} aria-hidden />}
          </button>
        )}
        {studyHref && (
          <Link
            href={studyHref}
            data-track="chapter_study_reader_toolbar"
            aria-label={tr("components.study.BibleViewerSection.bestudeer-dit-hoofdstuk")}
            title={tr("components.study.BibleViewerSection.bestudeer-dit-hoofdstuk")}
            className={btn('s', 'sm', false, cn(s.icon, 'max-md:order-9'))}
          >
            <GraduationCap size={19} aria-hidden />
          </Link>
        )}

        {panel && (
          <button type="button" tabIndex={-1} aria-label={tr("components.study.BibleViewerSection.sluiten")} onClick={() => closePanel()} className="fixed inset-0 z-[1] cursor-default" />
        )}
        {panel === 'prefs' && (
          <div ref={panelRef} tabIndex={-1} role="dialog" aria-label={tr("components.study.BibleViewerSection.leesvoorkeuren")} className={cn(s.pop, POP, 'left-4 w-[312px] px-4 pb-4 pt-3.5')}>
            <ReadingPreferencesPanel preferences={preferences} onUpdate={onUpdatePreferences} />
          </div>
        )}
        {(panel === 'book' || panel === 'chapter') && (
          <div ref={panelRef} tabIndex={-1} role="dialog" aria-label={tr("components.study.BibleViewerSection.kies-een-boek-en-hoofdstuk")} className={cn(s.pop, POP, 'left-[60px] w-[500px] max-w-[calc(100%-76px)] px-4 pb-4 pt-3.5')}>
            <BibleSelector
              step={panel}
              onStep={setPanel}
              books={books}
              chapters={chapters}
              selectedBook={selectedBook}
              selectedChapter={selectedChapter}
              loading={loadingChapters}
              onBookChange={onBookChange}
              onChapterChange={onChapterChange}
              onDone={() => closePanel(true)}
            />
          </div>
        )}
        {panel === 'version' && (
          <div ref={panelRef} tabIndex={-1} role="dialog" aria-label={tr("components.study.BibleViewerSection.vertalingen")} className={cn(s.pop, POP, 'right-4 w-[400px] max-w-[calc(100%-32px)] px-2 pb-2.5 pt-3')}>
            <VersionList
              versions={versions}
              current={selectedVersion}
              onPick={id => { onVersionChange(id); closePanel(true); }}
              onClose={() => closePanel(true)}
              title={<h2 className="bs-h3 text-ink">{tr("components.study.BibleViewerSection.vertalingen")}</h2>}
              listClassName="max-h-[min(456px,calc(100dvh-240px))]"
            />
          </div>
        )}
      </div>

      {/* The chapter line. It sits ABOVE the scroller, so it stays put while
          the passage moves under it. */}
      {selectedBook && selectedChapter ? (
        <div className="flex min-h-[50px] flex-none items-center gap-2.5 px-[30px] pb-1 pt-3 max-md:px-4">
          <h1 className="bs-h2 whitespace-nowrap text-ink">{refLabel(`${selectedBook} ${selectedChapter}`)}</h1>
          {headerChip}
          <span className="flex-1" />
          {(marks.notes > 0 || marks.highlights > 0) && (
            <div className="bs-small bs-num flex flex-none items-center gap-1.5 font-semibold">
              <NotebookPen size={15} className="text-teal" aria-hidden />
              <span className="text-[var(--accent-ink)]"><span className="sr-only">{tr("components.study.BibleViewerSection.notities")}</span>{marks.notes}</span>
              <span className="h-[3px] w-[3px] rounded-full bg-line-strong" aria-hidden />
              <span>{marks.highlights} {marks.highlights === 1 ? tr("components.study.BibleViewerSection.markering") : tr("components.study.BibleViewerSection.markeringen")}</span>
            </div>
          )}
        </div>
      ) : null}

      <div className="relative flex min-h-0 flex-1 flex-col">
        <div data-reader-scroll className={cn(s.scroll, 'px-[30px] pb-[72px] pt-2 max-md:px-4')}>
          {selectedBook && selectedChapter && selectedVersion ? (
            <ChapterViewer
              version={selectedVersion}
              book={selectedBook}
              chapter={selectedChapter}
              maxChapter={maxChapter}
              preferences={preferences}
              highlightRange={highlightRange}
              annotations={annotations}
              onAnnotationsChanged={reloadAnnotations}
              onHighlight={highlight}
              onChapterText={setChapterText}
              onOpenNotes={onOpenNotes}
              studyHref={studyHref}
              books={books}
              focusVerse={focusVerse}
              onCrossRefNavigate={onCrossRefNavigate}
            />
          ) : (
            <EmptyState
              selectedBook={selectedBook}
              selectedVersion={selectedVersion}
              loading={loadingVersions || loadingBooks || loadingChapters}
            />
          )}
        </div>
        <div className={s.fade} />
      </div>

      <ReaderSpeechBar />
      {bottomBar}
    </section>
  );
}

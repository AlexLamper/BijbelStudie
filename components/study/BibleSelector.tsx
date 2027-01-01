import { bookLabel } from "../../lib/i18n/books";
import { tr } from "../../lib/i18n";
import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { normalizeBookName, BIBLE_BOOKS_ORDER } from '../../lib/book-mapping';
import { cn } from '../../lib/utils';
import s from './reader.module.css';

const isNew = (book: string) => BIBLE_BOOKS_ORDER.indexOf(normalizeBookName(book)) >= 39;

/**
 * "Bijbelboek" and then the chapter: the two steps behind the book button and
 * the chapter button of the reader's toolbar.
 */
export default function BibleSelector({
  step,
  onStep,
  books,
  chapters,
  selectedBook,
  selectedChapter,
  loading,
  onBookChange,
  onChapterChange,
  onDone,
}: {
  step: 'book' | 'chapter';
  onStep: (step: 'book' | 'chapter') => void;
  books: string[];
  chapters: number[];
  selectedBook: string;
  selectedChapter: number;
  /** The chapters of a book that was just picked are still on their way. */
  loading: boolean;
  onBookChange: (book: string) => void;
  onChapterChange: (chapter: number) => void;
  /** A chapter was picked. */
  onDone: () => void;
}) {
  const [testament, setTestament] = useState<0 | 1>(() => (isNew(selectedBook) ? 1 : 0));
  const list = books.filter(book => isNew(book) === (testament === 1));
  const chosen = useRef<HTMLButtonElement>(null);

  // A long book opens with its own chapter in sight.
  useEffect(() => {
    if (step === 'chapter' && !loading) chosen.current?.scrollIntoView({ block: 'nearest' });
  }, [step, loading]);

  if (step === 'book') {
    return (
      <>
        <div className="bs-row mb-3 flex-wrap gap-y-2">
          <h2 className="bs-h3 flex-1 text-ink">{tr("components.study.BibleSelector.bijbelboek")}</h2>
          <div className={cn('bs-seg max-md:w-full', s.seg)} role="group" aria-label={tr("components.study.BibleSelector.testament")}>
            {([tr("components.study.BibleSelector.oude-testament"), tr("components.study.BibleSelector.nieuwe-testament")] as const).map((label, index) => (
              <button key={label} type="button" aria-pressed={testament === index} onClick={() => setTestament(index as 0 | 1)} className={testament === index ? 'bs-on' : undefined}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div
          key={testament}
          className={cn(
            s.in,
            'grid max-h-[min(520px,calc(100dvh-240px))] grid-flow-col grid-cols-3 gap-x-2 gap-y-0.5 overflow-y-auto [grid-template-rows:repeat(var(--r3),34px)] [scrollbar-width:thin] max-md:grid-cols-2 max-md:[grid-template-rows:repeat(var(--r2),40px)]',
          )}
          style={{ '--r3': Math.max(1, Math.ceil(list.length / 3)), '--r2': Math.max(1, Math.ceil(list.length / 2)) } as React.CSSProperties}
        >
          {list.map(book => (
            <button
              key={book}
              type="button"
              aria-pressed={book === selectedBook}
              onClick={() => {
                if (book !== selectedBook) onBookChange(book);
                onStep('chapter');
              }}
              className={cn(s.book, book === selectedBook && s.bookOn)}
            >
              {bookLabel(book)}
            </button>
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <div className="bs-row mb-3">
        <button type="button" onClick={() => onStep('book')} aria-label={tr("components.study.BibleSelector.terug-naar-de-bijbelboeken")} className="bs-icon-btn -ml-1.5 h-8 w-8">
          <ArrowLeft size={18} aria-hidden />
        </button>
        <h2 className="bs-h3 flex-1 text-ink">{bookLabel(selectedBook)}</h2>
      </div>
      <div className={cn(s.in, 'grid max-h-[min(420px,calc(100dvh-240px))] grid-cols-8 gap-x-[7px] gap-y-2 overflow-y-auto px-px pb-[3px] pt-px [scrollbar-width:thin] max-md:grid-cols-6')}>
        {loading
          ? Array.from({ length: 16 }, (_, i) => <span key={i} className={cn(s.sk, 'h-10 rounded-[10px]')} />)
          : chapters.map(chapter => (
              <button
                key={chapter}
                ref={chapter === selectedChapter ? chosen : undefined}
                type="button"
                aria-label={tr("components.study.BibleSelector.hoofdstuk", { chapter: chapter })}
                aria-current={chapter === selectedChapter ? 'true' : undefined}
                onClick={() => {
                  if (chapter !== selectedChapter) onChapterChange(chapter);
                  onDone();
                }}
                className={cn(s.chapter, 'bs-num', chapter === selectedChapter && s.chapterOn)}
              >
                {chapter}
              </button>
            ))}
      </div>
    </>
  );
}

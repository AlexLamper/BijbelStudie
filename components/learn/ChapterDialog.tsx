'use client';

import { bookLabel, refLabel } from "../../lib/i18n/books";
import { tr } from "../../lib/i18n";
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import { toBookCode } from '../../lib/bookCanon';
import LearnModal from './LearnModal';

/** Book code -> chapters, for the read and studied marks. */
type Marks = Map<string, Set<number>>;

export interface ChapterBook {
  slug: string;
  title: string;
  chapters: number;
  testament: 'oude-testament' | 'nieuwe-testament';
}

const codeOf = (title: string) => toBookCode(title) ?? title;

function add(marks: Marks, book: string, chapter: unknown) {
  if (typeof chapter !== 'number') return;
  const code = codeOf(book);
  marks.set(code, (marks.get(code) ?? new Set<number>()).add(chapter));
}

/** What has been read and studied. Without an answer there are simply no marks. */
function useChapterMarks() {
  const [read, setRead] = useState<Marks>(new Map());
  const [studied, setStudied] = useState<Marks>(new Map());

  useEffect(() => {
    let live = true;
    const load = async <T,>(url: string, fill: (data: T, marks: Marks) => void, set: (marks: Marks) => void) => {
      try {
        const res = await fetch(url);
        if (!res.ok) return;
        const marks: Marks = new Map();
        fill((await res.json()) as T, marks);
        if (live) set(marks);
      } catch {
        /* no marks */
      }
    };
    void load<{ readChapters?: Record<string, number[]> }>(
      '/api/user/reading-progress',
      (data, marks) => {
        for (const [book, chapters] of Object.entries(data.readChapters ?? {})) {
          for (const chapter of chapters ?? []) add(marks, book, chapter);
        }
      },
      setRead,
    );
    void load<{ entries?: { book: string; chapter: number }[] }>(
      '/api/v1/study-progress',
      (data, marks) => {
        for (const entry of data.entries ?? []) add(marks, entry.book, entry.chapter);
      },
      setStudied,
    );
    return () => {
      live = false;
    };
  }, []);

  return { read, studied };
}

const TESTAMENTS = [
  { id: 'oude-testament', label: tr("components.learn.ChapterDialog.oude-testament") },
  { id: 'nieuwe-testament', label: tr("components.learn.ChapterDialog.nieuwe-testament") },
] as const;

/** "Kies een hoofdstuk": a book, a chapter, and straight into that one lesson. */
export default function ChapterDialog({
  books,
  initialSlug = null,
  onClose,
}: {
  books: ChapterBook[];
  /** Opens on this book's chapters. */
  initialSlug?: string | null;
  onClose: () => void;
}) {
  const router = useRouter();
  const [slug, setSlug] = useState(initialSlug);
  const { read, studied } = useChapterMarks();
  const book = useMemo(() => books.find((b) => b.slug === slug) ?? null, [books, slug]);

  return (
    <LearnModal label={tr("components.learn.ChapterDialog.kies-een-hoofdstuk")} onClose={onClose} width={576} side="right" className="flex !max-h-[85vh] flex-col !overflow-hidden !p-0">
      <div className="flex-none border-b border-line py-5 pb-3.5 pl-6 pr-16">
        <h2 className="bs-h2">{book ? bookLabel(book.title) : tr("components.learn.ChapterDialog.kies-een-hoofdstuk")}</h2>
        <p className="bs-meta">
          {book ? tr("components.learn.ChapterDialog.bestudeer-een-hoofdstuk-zonder-een-hele") : tr("components.learn.ChapterDialog.kies-eerst-een-bijbelboek")}
        </p>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-6 pt-3.5">
        {book ? (
          <>
            <button type="button" onClick={() => setSlug(null)} className="bs-link mb-3 inline-flex items-center gap-1.5">
              <ArrowLeft size={16} strokeWidth={2.4} aria-hidden />{tr("components.learn.ChapterDialog.alle-boeken")}</button>
            <div className="grid grid-cols-8 gap-2 max-sm:grid-cols-5">
              {Array.from({ length: book.chapters }, (_, i) => i + 1).map((chapter) => {
                const isStudied = studied.get(codeOf(book.title))?.has(chapter) ?? false;
                const isRead = read.get(codeOf(book.title))?.has(chapter) ?? false;
                return (
                  <button
                    key={chapter}
                    type="button"
                    data-track="chapter_study_picker_choose"
                    aria-label={`${refLabel(`${book.title} ${chapter}`)}${isStudied ? tr("components.learn.ChapterDialog.bestudeerd") : isRead ? tr("components.learn.ChapterDialog.gelezen") : ''}`}
                    onClick={() => {
                      onClose();
                      router.push(`/studie/hoofdstuk/${book.slug}/${chapter}`);
                    }}
                    className={`bs-num flex h-10 items-center justify-center rounded-[11px] text-[13.5px] font-bold outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 ${
                      isStudied
                        ? 'border border-teal bg-teal text-white'
                        : isRead
                          ? 'border-2 border-teal text-link hover:bg-line-soft'
                          : 'border border-line text-ink-body hover:bg-line-soft'
                    }`}
                  >
                    {isStudied ? <Check size={16} strokeWidth={3} aria-hidden /> : chapter}
                  </button>
                );
              })}
            </div>
            <div className="bs-small mt-3.5 flex gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden className="h-3.5 w-3.5 rounded-[5px] border-2 border-teal" />{tr("components.learn.ChapterDialog.gelezen-2")}</span>
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden className="h-3.5 w-3.5 rounded-[5px] bg-teal" />{tr("components.learn.ChapterDialog.bestudeerd-2")}</span>
            </div>
          </>
        ) : (
          TESTAMENTS.map((testament) => (
            <section key={testament.id} className="mb-[18px]">
              <h3 className="bs-eyebrow mb-2">{testament.label}</h3>
              <div className="grid grid-cols-3 gap-x-2 gap-y-[7px] max-sm:grid-cols-2">
                {books
                  .filter((b) => b.testament === testament.id)
                  .map((b) => {
                    const count = studied.get(codeOf(b.title))?.size ?? 0;
                    return (
                      <button
                        key={b.slug}
                        type="button"
                        onClick={() => setSlug(b.slug)}
                        className="bs-tile !flex min-w-0 items-center gap-2 !rounded-[12px] !px-3 !py-2 text-left text-[13.5px] font-semibold"
                      >
                        <span className="bs-trunc min-w-0 flex-1">{bookLabel(b.title)}</span>
                        <span className="bs-small bs-num font-normal">{count > 0 ? `${count}/${b.chapters}` : b.chapters}</span>
                      </button>
                    );
                  })}
              </div>
            </section>
          ))
        )}
      </div>
    </LearnModal>
  );
}

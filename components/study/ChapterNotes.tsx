"use client";

import { bookLabel, refLabel } from "../../lib/i18n/books";
import { INTL_LOCALE } from "../../lib/i18n/locale";
import { tr, rich } from "../../lib/i18n";
import React, { useState, useEffect, useCallback, useContext } from "react";
import { SessionContext } from "next-auth/react";
import { Plus } from "lucide-react";
import { cn } from "../../lib/utils";
import { btn } from "../kit/Btn";
import { PathArt } from "../learn/art/PathArt";
import { SkeletonList } from "../ui/skeletons";
import { CreateNoteModal } from "./CreateNoteModal";
import s from "./reader.module.css";

interface Note {
  _id: string;
  noteText: string;
  verseReference?: string;
  book?: string;
  chapter?: number;
  verse?: number;
  tags: string[];
  createdAt: string;
}

/** How many notes from elsewhere in the book are worth showing as context. */
const BOOK_FALLBACK_LIMIT = 8;

interface ChapterNotesProps {
  book: string;
  chapter: number;
  className?: string;
  /**
   * Drop the panel chrome: no header bar, no card frame around each note, no
   * padding of its own.
   *
   * The study flow's Verdieping step already labels this column ("Notities", and
   * a line saying what it shows) and already provides the padding, so the
   * standard panel repeated all of it inside a second border - a box in a box in
   * a box for two lines of text.
   */
  bare?: boolean;
  /** Brings a verse of the open chapter into view; makes the reference a link. */
  onFocusVerse?: (verse: number) => void;
}

/** A highlight without words shows in the text itself, not in the list of notes. */
const written = (notes: Note[]) => notes.filter(note => note.noteText?.trim());

export function ChapterNotes({ book, chapter, bare = false, onFocusVerse }: ChapterNotesProps) {
  // Read from context, not `useSession`: like AiAssistant, this is also mounted
  // in the /studie flow (StepDepth), and the hook throws on a route without a
  // SessionProvider. No provider means the status is unknown - render nothing.
  const sessionCtx = useContext(SessionContext);
  const session = sessionCtx?.data ?? null;

  const [notes, setNotes]         = useState<Note[]>([]);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  /**
   * Whether what is on screen belongs to this chapter or to the book.
   *
   * An empty panel is the common case early on - you have written in Genesis,
   * just not in the chapter you happen to be reading - and it told the reader
   * nothing except that they had failed to write something. Showing what they
   * DID write in this book turns the dead state into their own thinking about
   * the book they are in. Chapter notes always win when there are any.
   */
  const [scope, setScope]         = useState<'chapter' | 'book'>('chapter');

  const fetchNotes = useCallback(async () => {
    if (!session?.user?.email) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/notes?book=${encodeURIComponent(book)}&chapter=${chapter}`);
      if (!res.ok) {
        setError(tr("components.study.ChapterNotes.notities-konden-niet-worden-geladen"));
        return;
      }
      const data = await res.json();
      const chapterNotes = written(data.notes || []);
      if (chapterNotes.length > 0) {
        setNotes(chapterNotes);
        setScope('chapter');
        return;
      }

      // Nothing here: widen to the book. A failure of this second request is
      // not an error the reader needs to see - they simply get the empty state
      // they would have got anyway.
      const bookRes = await fetch(`/api/notes?book=${encodeURIComponent(book)}`);
      const bookNotes = bookRes.ok ? written((await bookRes.json()).notes || []).slice(0, BOOK_FALLBACK_LIMIT) : [];
      setNotes(bookNotes);
      setScope(bookNotes.length > 0 ? 'book' : 'chapter');
    } catch {
      setError(tr("components.study.ChapterNotes.fout-bij-het-laden-van-notities"));
    } finally {
      setLoading(false);
    }
  }, [book, chapter, session?.user?.email]);

  useEffect(() => { fetchNotes(); }, [fetchNotes]);

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString(INTL_LOCALE, { day: 'numeric', month: 'long', year: 'numeric' });

  if (!session) return null;

  const modal = (
    <CreateNoteModal
      isOpen={showModal}
      onClose={() => setShowModal(false)}
      verseReference={`${book} ${chapter}`}
      book={book}
      chapter={chapter}
      verseText=""
      defaultScope="hoofdstuk"
      onSave={() => { setShowModal(false); fetchNotes(); }}
    />
  );

  const elsewhere = scope === 'book' && (
    <p className="bs-meta">{rich(tr("components.study.ChapterNotes.nog-geen-notities-voor-dit-schreef"), { book: book, chapter: chapter, book2: book })}</p>
  );

  const list = (
    <div className="bs-rows">
      {notes.map(note => {
        const verse = note.verse;
        return (
          <article key={note._id} className={bare ? 'py-3 first:pt-0' : 'py-4'}>
            <div className="bs-row mb-2">
              {note.verseReference && (
                onFocusVerse && verse && note.chapter === chapter ? (
                  <button type="button" onClick={() => onFocusVerse(verse)} className="bs-link">{refLabel(note.verseReference)}</button>
                ) : (
                  <span className="text-[14px] font-semibold text-[var(--accent-ink)]">{refLabel(note.verseReference)}</span>
                )
              )}
              <span className="flex-1" />
              <span className="bs-small flex-none">{formatDate(note.createdAt)}</span>
            </div>
            <p className="bs-body whitespace-pre-line break-words">{note.noteText}</p>
            {note.tags?.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {note.tags.map(tag => <span key={tag} className="bs-tag">#{tag}</span>)}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );

  if (bare) {
    return (
      <>
        {loading && <SkeletonList count={2} />}
        {error && <p className="bs-body text-danger-ink">{error}</p>}

        {!loading && !error && notes.length === 0 && (
          <div className="content-in">
            <p className="bs-body mb-3">{rich(tr("components.study.ChapterNotes.je-hebt-nog-geen-notities-bij"), { book: book, chapter: chapter })}</p>
            <button type="button" onClick={() => setShowModal(true)} className={btn('p', 'sm')}>
              <Plus size={16} strokeWidth={2.6} aria-hidden />{tr("components.study.ChapterNotes.notitie-maken")}</button>
          </div>
        )}

        {!loading && !error && notes.length > 0 && (
          <div className="content-in">
            {elsewhere && <div className="mb-3">{elsewhere}</div>}
            {list}
            <button type="button" onClick={() => setShowModal(true)} className={btn('t', 'sm', false, 'mt-2')}>
              <Plus size={16} strokeWidth={2.6} aria-hidden />{tr("components.study.ChapterNotes.notitie-toevoegen")}</button>
          </div>
        )}

        {modal}
      </>
    );
  }

  return (
    <>
      <div className="flex h-full min-h-0 flex-col">
        <div className={cn(s.head, 'max-md:px-4')}>
          <h2 className="bs-h3 bs-trunc min-w-0 text-ink">{scope === 'book' ? bookLabel(book) : refLabel(`${book} ${chapter}`)}</h2>
          {notes.length > 0 && <span className="bs-tag bs-teal bs-num">{notes.length}</span>}
          <span className="flex-1" />
          <button type="button" onClick={() => setShowModal(true)} className={btn('p', 'sm')}>
            <Plus size={16} strokeWidth={2.6} aria-hidden />{tr("components.study.ChapterNotes.nieuwe-notitie")}</button>
        </div>

        <div className={cn(s.scroll, 'px-5 pb-[90px] pt-1.5 max-md:px-4')}>
          {loading ? (
            <SkeletonList count={3} className="py-2" />
          ) : error ? (
            <p className="bs-body py-10 text-center">{error}</p>
          ) : notes.length === 0 ? (
            <div className={cn(s.in, 'flex flex-col items-center gap-3 px-5 py-11 text-center')}>
              <PathArt name="letter" size={104} />
              <p className="bs-body">{rich(tr("components.study.ChapterNotes.nog-geen-notities-voor"), { book: book, chapter: chapter })}</p>
              <button type="button" onClick={() => setShowModal(true)} className={btn('p')}>{tr("components.study.ChapterNotes.schrijf-je-eerste-notitie")}</button>
            </div>
          ) : (
            <div className={s.in}>
              {elsewhere && <div className="pt-3">{elsewhere}</div>}
              {list}
            </div>
          )}
        </div>
      </div>

      {modal}
    </>
  );
}

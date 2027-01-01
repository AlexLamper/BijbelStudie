import { refLabel } from "../../lib/i18n/books";
import { tr } from "../../lib/i18n";
import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, StickyNote } from 'lucide-react';
import { CreateNoteModal } from './CreateNoteModal';
import { ReadingPreferences } from '../../hooks/useReadingPreferences';
import type { AnnotationMap, HighlightColor } from '../../hooks/useVerseAnnotations';
import { useCrossRefs } from '../../hooks/useCrossRefs';
import { useIsPro } from '../../hooks/useIsPro';
import { toast } from '../../hooks/use-toast';
import { cn } from '../../lib/utils';
import { getBibleAttribution } from '../../lib/bible-attribution';
import {
  COPY_RESTRICTED_NOTICE,
  copyGuardProps,
  isCopyRestricted,
} from '../../lib/bibleCopyPolicy';
import { toBookIndex } from '../../lib/readChaptersCanon';
import { buildReaderSearch } from '../../lib/readerUrl';
import { btn } from '../kit/Btn';
import { PathArt } from '../learn/art/PathArt';
import { SpokenText } from './SpokenText';
import { useReaderSpeech } from './ReaderSpeech';
import VerseMenu, { highlightClass } from './VerseMenu';
import CrossRefPanel from './crossrefs/CrossRefPanel';
import type { CrossRefNavigateTarget } from './crossrefs/CrossRefList';
import { useCrossRefCopy } from './crossrefs/copy';
import OriginalVersePanel from './flow/OriginalVersePanel';
import s from './reader.module.css';
import { DEFAULT_BIBLE } from '../../lib/i18n/content';

type Props = {
  version: string | null;
  book: string;
  chapter: number;
  maxChapter: number;
  preferences?: ReadingPreferences;
  highlightRange?: { start: number; end: number };
  /**
   * What the reader has marked in this chapter. Owned by BibleViewerSection,
   * which also needs the counts for the chapter line - one caller, one request.
   */
  annotations: AnnotationMap;
  /** Called after a note is saved, so the pane can refresh those marks. */
  onAnnotationsChanged?: () => void;
  /** Colours one verse, or takes its colour away (null). False: it did not work. */
  onHighlight?: (
    verse: { number: number; text: string; reference: string; translation: string },
    color: HighlightColor | null,
  ) => Promise<boolean>;
  /** Publishes the chapter as one string, for the toolbar's read-aloud button. */
  onChapterText?: (chapter: SpokenChapter | null) => void;
  /** Opens "Mijn notities" beside the text. */
  onOpenNotes?: () => void;
  /** The single-chapter study for this chapter; a link under the last verse when set. */
  studyHref?: string | null;
  /**
   * This translation's own book list. Only cross-references use it: a target is
   * labelled with the spelling the reader has on screen ("1 Corinthiërs" in the
   * Statenvertaling, "1 Corinthians" in the KJV) rather than a canonical one.
   */
  books?: readonly string[];
  /**
   * Scroll to, and mark, one verse - how a cross-reference lands the reader on
   * the verse it pointed at. Rides the same scroll effect as `highlightRange`.
   */
  focusVerse?: number | null;
  /** A cross-reference was followed; the page moves the reader and offers a way back. */
  onCrossRefNavigate?: (target: CrossRefNavigateTarget) => void;
};

type VerseData = { [key: string]: string };

/** The chapter as the voice reads it, and where each verse starts in it. */
export interface SpokenChapter {
  text: string;
  verses: { n: number; at: number }[];
}

function buildChapterText(verses: VerseData): SpokenChapter {
  const starts: SpokenChapter['verses'] = [];
  let text = '';
  for (const [n, raw] of Object.entries(verses)) {
    const words = raw.trim();
    if (!words) continue;
    if (text) text += ' ';
    starts.push({ n: Number(n), at: text.length });
    text += words;
  }
  return { text, verses: starts };
}

/** The words of a chapter that is still on its way. */
export function VerseSkeleton() {
  return (
    <div role="status" aria-label={tr("components.study.ChapterViewer.laden")} className="pt-2">
      {[60, 85, 70, 90, 55, 78].map(width => (
        <div key={width} className="mb-[22px] flex gap-3">
          <span className={s.sk} style={{ width: 16, height: 14 }} />
          <span className="flex-1">
            <span className={s.sk} style={{ height: 14 }} />
            <span className={s.sk} style={{ height: 14, marginTop: 9, width: `${width}%` }} />
          </span>
        </div>
      ))}
    </div>
  );
}

interface SelectedVerse {
  verseNumber: string;
  text: string;
  reference: string;
}

export default function ChapterViewer({
  version,
  book,
  chapter,
  preferences,
  highlightRange,
  annotations,
  onAnnotationsChanged,
  onHighlight,
  onChapterText,
  onOpenNotes,
  studyHref,
  books,
  focusVerse,
  onCrossRefNavigate,
}: Props) {
  const [verses, setVerses] = useState<VerseData>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  /** Counts the times "Probeer opnieuw" was pressed. */
  const [attempt, setAttempt] = useState(0);
  const [selectedVerse, setSelectedVerse] = useState<SelectedVerse | null>(null);
  const [showCreateNoteModal, setShowCreateNoteModal] = useState(false);
  /** The verse whose cross-reference panel is open, or null. One at a time. */
  const [crossRefVerse, setCrossRefVerse] = useState<number | null>(null);
  /** The verse whose menu is open, or null. */
  const [menuVerse, setMenuVerse] = useState<number | null>(null);
  /** The number in front of each verse: where the keyboard goes back to. */
  const verseButtons = useRef(new Map<number, HTMLButtonElement | null>());
  const speech = useReaderSpeech();
  const crossRefCopy = useCrossRefCopy();
  /**
   * The verse whose grondtekst is open under it, or null. One at a time. Pro
   * only: a free reader who taps the control goes straight to /abonnement -
   * see PassageReader.tsx's own toggleOriginal for why this is a redirect and
   * not the ProOfferDialog.
   */
  const [originalVerse, setOriginalVerse] = useState<number | null>(null);
  const isPro = useIsPro();
  const router = useRouter();
  const toggleOriginal = (verse: number) => {
    if (!isPro) {
      router.push('/abonnement?source=original_tap');
      return;
    }
    setOriginalVerse((current) => (current === verse ? null : verse));
  };

  /**
   * The chapter's cross-references. `enabled` keeps the shard fetch lazy: it is
   * a static CDN file, but nobody should pay for it before they ask.
   */
  const crossRefs = useCrossRefs({
    version,
    book,
    chapter,
    books,
    enabled: crossRefVerse !== null,
  });
  const sourceBookIndex = useMemo(() => toBookIndex(book), [book]);

  const closeCrossRefs = (returnFocus = true) => {
    const verse = crossRefVerse;
    setCrossRefVerse(null);
    if (returnFocus && verse !== null) {
      verseButtons.current.get(verse)?.focus();
    }
  };

  const API_BASE_URL = '/api/bible';

  // Default preferences if not provided. Serif, because scripture is Lora in
  // this design and Inter is the UI face; a reader who picks another family in
  // the reading-preferences menu still wins.
  const prefs = preferences || {
    fontSize: 'base',
    fontFamily: 'serif',
    lineHeight: 'relaxed',
    letterSpacing: 'normal',
    highContrast: false,
    showVerseNumbers: true,
  };

  // The design sets scripture at 17px / 1.8 (design_handoff_web/TOKENS.md), so
  // "Normaal" is 17 and the other steps move around it. Tailwind's own scale
  // has no 17, and `text-base` at 16 read a step small beside the commentary.
  const fontSizeClass = {
    sm: 'text-[15px]',
    base: 'text-[17px]',
    lg: 'text-[19px]',
    xl: 'text-[21px]',
  }[prefs.fontSize] || 'text-[17px]';

  const fontFamilyClass = {
    sans: 'font-sans',
    serif: 'font-serif',
    mono: 'font-mono',
  }[prefs.fontFamily] || 'font-serif';

  const lineHeightClass = {
    normal: 'leading-[1.55]',
    relaxed: 'leading-[1.8]',
    loose: 'leading-[2.05]',
  }[prefs.lineHeight] || 'leading-[1.8]';

  const letterSpacingClass = {
    tight: 'tracking-[-.02em]',
    normal: 'tracking-normal',
    wide: 'tracking-[.025em]',
  }[prefs.letterSpacing] || 'tracking-normal';

  useEffect(() => {
    // A quick reader turns the page before the previous one arrived.
    let cancelled = false;
    const fetchChapter = async () => {
      setLoading(true);
      setError(null);
      setVerses({});

      try {
        const params = new URLSearchParams({
          book,
          chapter: chapter.toString(),
        });

        if (version) {
          params.append('version', version);
        }

        const url = `${API_BASE_URL}/chapter?${params.toString()}`;

        const res = await fetch(url);

        // No such chapter in this translation is an empty page, not a failure.
        if (res.status === 404) return;

        if (!res.ok) {
          const errorText = await res.text();
          throw new Error(tr("components.study.ChapterViewer.api-gaf-een-fout-terug", { status: res.status, statusText: res.statusText, errorText: errorText }));
        }

        const data = await res.json();
        if (cancelled) return;

        setVerses(data.verses ?? {});
      } catch (err: unknown) {
        if (cancelled) return;
        setError(tr("components.study.ChapterViewer.de-bijbeltekst-kon-niet-worden-geladen"));
        console.error('Chapter fetch error:', err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    if (book && chapter > 0 && version) {
      fetchChapter();
    } else {
      setVerses({});
      setLoading(false);
      setError(null);
    }
    return () => { cancelled = true; };
  }, [book, chapter, version, attempt]);

  // Hand the chapter up as one string, so the toolbar's read-aloud button has
  // something to speak. It is the same join the button used to do for itself
  // when it lived in this component's header.
  useEffect(() => {
    if (!onChapterText) return;
    onChapterText(Object.keys(verses).length > 0 ? buildChapterText(verses) : null);
  }, [verses, onChapterText]);

  // A new passage closes whatever was open on the old one, panel and reveal
  // both - they are anchored to a verse number that now means something else.
  useEffect(() => {
    setCrossRefVerse(null);
    setOriginalVerse(null);
    setMenuVerse(null);
    verseButtons.current.clear();
  }, [book, chapter, version]);

  // Auto-scroll to the first highlighted verse when highlightRange or verses
  // change - and to `focusVerse`, which is the same journey with a different
  // reason (a cross-reference was followed), so it reuses this effect. The
  // followed verse wins: it is the thing the reader just asked for.
  const scrollTarget = focusVerse ?? highlightRange?.start ?? null;
  useEffect(() => {
    if (scrollTarget === null || loading || Object.keys(verses).length === 0) return;
    const el = document.getElementById(`verse-${scrollTarget}`);
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 120);
    }
  }, [scrollTarget, verses, loading]);

  // The page follows the voice, but only once it has left the screen.
  const spoken = speech?.kind === 'chapter' ? speech.verse : null;
  useEffect(() => {
    if (spoken === null) return;
    const el = document.getElementById(`verse-${spoken}`);
    const view = el?.closest('[data-reader-scroll]');
    if (!el || !view) return;
    const [verse, frame] = [el.getBoundingClientRect(), view.getBoundingClientRect()];
    if (verse.top >= frame.top && verse.bottom <= frame.bottom - 56) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' });
  }, [spoken]);

  /** A tap on the words or the number. Dragging over them selects text instead. */
  const toggleMenu = (verse: number) => {
    if (window.getSelection()?.toString()) return;
    setMenuVerse(current => (current === verse ? null : verse));
  };

  const closeMenu = (verse: number, returnFocus = false) => {
    setMenuVerse(null);
    if (returnFocus) verseButtons.current.get(verse)?.focus();
  };

  const paint = async (verse: number, text: string, color: HighlightColor | null) => {
    setMenuVerse(null);
    const ok = await onHighlight?.(
      { number: verse, text, reference: `${book} ${chapter}:${verse}`, translation: version || DEFAULT_BIBLE },
      color,
    );
    if (ok === false) toast({ title: tr("components.study.ChapterViewer.markering-niet-opgeslagen"), description: tr("components.study.ChapterViewer.probeer-het-nog-een-keer") });
  };

  const verseLink = (verse: number) =>
    `${window.location.origin}/lezen${buildReaderSearch('', { book, chapter, verse }, version)}`;

  const handleVerseClick = (verseNumber: string, text: string) => {
    const reference = `${book} ${chapter}:${verseNumber}`;
    setSelectedVerse({
      verseNumber,
      text,
      reference
    });
    setShowCreateNoteModal(true);
  };

  const handleNoteSaved = () => {
    setShowCreateNoteModal(false);
    setSelectedVerse(null);
    // The marker has to appear straight away, or saving a note looks like it
    // did nothing until the next chapter change.
    onAnnotationsChanged?.();
  };

  const handleCancelNote = () => {
    setShowCreateNoteModal(false);
    setSelectedVerse(null);
  };

  /**
   * A licensed translation may be read here but not carried out by the chapter
   * (lib/bibleCopyPolicy.ts): cursor selection over the scripture column is
   * off and the copy button beside each verse is the way out. Public-domain
   * translations - everything the product ships today - are untouched by this
   * and stay selectable.
   */
  const copyRestricted = isCopyRestricted(version);
  const guard = copyGuardProps(copyRestricted);
  const attribution = getBibleAttribution(version);

  const numbers = Object.keys(verses).map(Number);

  if (loading) return <VerseSkeleton />;

  if (error || numbers.length === 0) {
    return (
      <div className={cn(s.in, 'flex flex-col items-center gap-3 px-5 py-[60px] text-center')}>
        <PathArt name="bookOpen" size={104} />
        <p className="bs-body max-w-[340px]">
          {error ?? tr("components.study.ChapterViewer.geen-bijbeltekst-gevonden-voor-dit-hoofdstuk")}
        </p>
        {error && (
          <button type="button" onClick={() => setAttempt(n => n + 1)} className={btn('s')}>{tr("components.study.ChapterViewer.probeer-opnieuw")}</button>
        )}
      </div>
    );
  }

  return (
    <div className={s.in}>
      <div {...guard} className={guard.className}>
        {Object.entries(verses).map(([verseNumber, text]) => {
          const vNum = parseInt(verseNumber, 10);
          const inLesson = highlightRange
            ? vNum >= highlightRange.start && vNum <= highlightRange.end
            : false;
          const marks = annotations.get(vNum);
          const crossRefsOpen = crossRefVerse === vNum;
          const originalOpen = originalVerse === vNum;
          const menuOpen = menuVerse === vNum;
          const reference = `${book} ${chapter}:${verseNumber}`;
          const menuLabel = crossRefCopy('verse_actions_label', { n: verseNumber });
          // An IDREF, so no spaces: the book name never goes in here.
          const crossRefPanelId = `crossrefs-verse-${verseNumber}`;
          const originalPanelId = `lezen-grondtekst-verse-${verseNumber}`;
          return (
            <div key={verseNumber} id={`verse-${verseNumber}`} className={cn(s.verse, menuOpen && 'z-[5]')}>
              <p className={cn('bs-verse', fontSizeClass, fontFamilyClass, lineHeightClass, letterSpacingClass)}>
                {/* Without verse numbers the button is still there for the
                    keyboard; the words themselves are only a larger target. */}
                <button
                  type="button"
                  ref={element => { verseButtons.current.set(vNum, element); }}
                  data-verse-open
                  onClick={() => toggleMenu(vNum)}
                  aria-label={menuLabel}
                  aria-haspopup="dialog"
                  aria-expanded={menuOpen}
                  className={cn(s.num, !prefs.showVerseNumbers && 'sr-only focus-visible:not-sr-only')}
                >
                  {verseNumber}
                </button>
                {/* The reader's own colour wins over the lesson's: one is
                    something they chose, the other is context. */}
                <span
                  data-verse-open
                  onClick={() => toggleMenu(vNum)}
                  className={cn(
                    'bs-hl',
                    s.words,
                    marks?.highlight
                      ? highlightClass(marks.highlight)
                      : menuOpen || focusVerse === vNum
                        ? s.here
                        : inLesson
                          ? s.lesson
                          : s.free,
                  )}
                >
                  <SpokenText text={text} />
                </span>
                {!!marks?.notes && (
                  <button
                    type="button"
                    onClick={onOpenNotes}
                    aria-label={tr("components.study.ChapterViewer.bij-vers", { notities: marks.notes === 1 ? tr("components.study.ChapterViewer.notitie") : tr("components.study.ChapterViewer.notities", { notes: marks.notes }), verseNumber: verseNumber })}
                    title={tr("components.study.ChapterViewer.bij-vers", { notities: marks.notes === 1 ? tr("components.study.ChapterViewer.notitie") : tr("components.study.ChapterViewer.notities", { notes: marks.notes }), verseNumber: verseNumber })}
                    className="ml-[7px] align-[-2px] text-[var(--accent-ink)]"
                  >
                    <StickyNote size={15} aria-hidden />
                  </button>
                )}
              </p>

              {menuOpen && (
                <VerseMenu
                  label={menuLabel}
                  reference={reference}
                  text={text}
                  attribution={attribution}
                  link={() => verseLink(vNum)}
                  color={marks?.highlight ?? null}
                  isPro={isPro}
                  onColor={color => void paint(vNum, text, color)}
                  onNote={() => { closeMenu(vNum); handleVerseClick(verseNumber, text); }}
                  onSpeak={speech && speech.status !== 'unsupported' ? () => {
                    closeMenu(vNum);
                    speech.read({ kind: 'verse', title: refLabel(`${book} ${chapter}`), text: text.trim(), verses: [{ n: vNum, at: 0 }], total: numbers[numbers.length - 1] });
                  } : undefined}
                  onRefs={() => { closeMenu(vNum); setOriginalVerse(null); setCrossRefVerse(vNum); }}
                  onOriginal={() => { closeMenu(vNum); setCrossRefVerse(null); toggleOriginal(vNum); }}
                  onClose={returnFocus => closeMenu(vNum, returnFocus)}
                />
              )}

              {/* Inline, under the verse it belongs to - not a popover.
                  See CrossRefPanel for why. */}
              {originalOpen && (
                <OriginalVersePanel
                  id={originalPanelId}
                  book={book}
                  chapter={chapter}
                  verse={vNum}
                  onClose={() => { setOriginalVerse(null); verseButtons.current.get(vNum)?.focus(); }}
                  className="rounded-2xl"
                />
              )}

              {crossRefsOpen && (
                <CrossRefPanel
                  id={crossRefPanelId}
                  verse={verseNumber}
                  sourceLabel={reference}
                  sourceBookIndex={sourceBookIndex}
                  refs={crossRefs.forVerse(vNum)}
                  loading={crossRefs.loading}
                  error={crossRefs.error}
                  numberingMayDiffer={crossRefs.numberingMayDiffer}
                  version={version}
                  onClose={() => closeCrossRefs()}
                  onNavigate={onCrossRefNavigate}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* End of the chapter: the natural moment to go deeper into it. */}
      {studyHref && (
        <div className="flex justify-center pt-[18px]">
          <Link href={studyHref} data-track="chapter_study_reader_end" className={btn('s')}>{tr("components.study.ChapterViewer.bestudeer-dit-hoofdstuk")}<ArrowRight size={17} aria-hidden />
          </Link>
        </div>
      )}

      {/* The licensing line. `getBibleAttribution` returns it verbatim and
          nothing here may reword, truncate or wrap it - the NBG51 licence is an
          exact string. The second line is said once, where a reader who tried
          to select the text will look. */}
      {(attribution || copyRestricted) && (
        <div className="mt-[18px] flex flex-col gap-1 border-t border-line pt-3">
          {attribution && <p className="bs-small">{attribution}</p>}
          {copyRestricted && <p className="bs-small">{COPY_RESTRICTED_NOTICE}</p>}
        </div>
      )}

      {selectedVerse && (
        <CreateNoteModal
          isOpen={showCreateNoteModal}
          onClose={handleCancelNote}
          verseReference={selectedVerse.reference}
          book={book}
          chapter={chapter}
          verse={parseInt(selectedVerse.verseNumber)}
          verseText={selectedVerse.text}
          translation={version || DEFAULT_BIBLE}
          onSave={handleNoteSaved}
          availableVerses={[...numbers].sort((a, b) => a - b)}
        />
      )}
    </div>
  );
}

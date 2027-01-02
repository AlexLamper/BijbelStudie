'use client';

import { bookLabel } from "../../lib/i18n/books";
import { tr, rich } from "../../lib/i18n";
import React, { useEffect, useMemo, useState } from 'react';
import { AlertCircle, ExternalLink } from 'lucide-react';
import { SkeletonBlock } from '../ui/skeletons';
import { useSession } from 'next-auth/react';
import { personalLimitReason } from '../../lib/entitlements';
import { reportProUse } from '../../lib/proUse';
import { bookNameMap } from '../../lib/book-mapping';
import UpgradePrompt from "../pricing/UpgradePrompt";

export interface OriginalWord {
  h: string; // Hebrew or Greek surface form
  t: string; // Transliteration
  e: string; // English gloss
  s: string; // Strong's number, e.g. "H0430" or "G2424"
}

export type ChapterData = Record<string, OriginalWord[]>; // verseNumber → words

interface OriginalTextProps {
  book: string;          // Dutch book name from selector
  chapter: number;
  highlightVerses?: { start: number; end: number };
  /**
   * Rendered inside a panel that already supplies the card, padding and scroll
   * (the study flow's step 3). Drops this component's own outer chrome so it
   * sits flush like the neighbouring panels instead of a nested, tinted box.
   */
  embedded?: boolean;
}

// Per-book metadata: which testament/language
type IndexEntry = { code: string; slug?: string; chapters: number[]; lang?: string };
let indexCache: Record<string, IndexEntry> | null = null;
let indexPromise: Promise<Record<string, IndexEntry> | null> | null = null;

async function fetchIndex(): Promise<Record<string, IndexEntry> | null> {
  if (indexCache) return indexCache;
  if (!indexPromise) {
    indexPromise = fetch('/data/original/index.json', { cache: 'force-cache' })
      .then(r => r.ok ? r.json() : null)
      .then(data => { if (data) indexCache = data; return data; })
      .catch(() => null);
  }
  return indexPromise;
}

const chapterCache = new Map<string, ChapterData>();

async function fetchChapter(slug: string, chapter: number): Promise<ChapterData | null> {
  const key = `${slug}/${chapter}`;
  if (chapterCache.has(key)) return chapterCache.get(key)!;
  try {
    const url = `/data/original/${slug}/${chapter}.json`;
    const res = await fetch(url, { cache: 'force-cache' });
    if (!res.ok) return null;
    const data: ChapterData = await res.json();
    chapterCache.set(key, data);
    return data;
  } catch {
    return null;
  }
}

/** Either `data` or `error` is set. A flat shape rather than a union: this
 *  project compiles without strictNullChecks, where a boolean discriminant does
 *  not narrow. */
export type OriginalChapterResult = { data: ChapterData | null; isHebrew: boolean; error: string | null };

const failed = (error: string): OriginalChapterResult => ({ data: null, isHebrew: false, error });

/**
 * One chapter of grondtekst, resolved from a Dutch book name. Shared by this
 * panel and the per-verse grondtekst in the lesson's reading step
 * (components/study/flow/OriginalVersePanel.tsx), so both say the same thing
 * when a book or chapter is missing. Cached per page load.
 */
export async function loadOriginalChapter(book: string, chapter: number): Promise<OriginalChapterResult> {
  const englishBook = bookNameMap[book] || book;
  const index = await fetchIndex();
  if (!index) return failed(tr("components.study.OriginalText.kon-de-grondtekst-index-niet-laden"));

  const entry = index[englishBook];
  if (!entry) {
    return failed(
      tr("components.study.OriginalText.geen-grondtekst-beschikbaar-voor-originele-tekst", { book: bookLabel(book) }),
    );
  }
  if (!entry.chapters.includes(chapter)) {
    return failed(tr("components.study.OriginalText.hoofdstuk-is-niet-beschikbaar-in-de", { chapter: chapter, book: bookLabel(book) }));
  }

  const slug = entry.slug || englishBook.replace(/ /g, '_');
  const data = await fetchChapter(slug, chapter);
  if (!data) return failed(tr("components.study.OriginalText.kon-de-grondtekst-voor-dit-hoofdstuk"));
  return { data, isHebrew: entry.lang === 'heb', error: null };
}

/** Strong's number → biblehub.com lexicon URL (strip leading zeros after H/G). */
function strongsUrl(s: string): string | null {
  if (!s) return null;
  const m = s.match(/^([HG])(\d+)$/);
  if (!m) return null;
  const [, prefix, digits] = m;
  const stripped = String(parseInt(digits, 10));
  return prefix === 'H'
    ? `https://biblehub.com/hebrew/${stripped}.htm`
    : `https://biblehub.com/greek/${stripped}.htm`;
}

/** Strip the leading zeros for display: "H0430" → "H430" */
function displayStrong(s: string): string {
  const m = s.match(/^([HG])(\d+)$/);
  if (!m) return s;
  return `${m[1]}${parseInt(m[2], 10)}`;
}

/** Pick a font stack for Hebrew or Greek text. */
const HEBREW_STACK =
  "'SBL Hebrew','Ezra SIL','David CLM','Frank Ruhl CLM','Times New Roman','Noto Serif Hebrew',serif";
const GREEK_STACK =
  "'SBL Greek','GFS Didot','Cardo','Gentium Plus','Times New Roman','Noto Serif',serif";

interface WordCardProps {
  word: OriginalWord;
  isHebrew: boolean;
}

function WordCard({ word, isHebrew }: WordCardProps) {
  const url = strongsUrl(word.s);
  const gloss = word.e || '-';

  return (
    <div
      className="flex flex-col items-center text-center min-w-[64px] px-2 py-1.5 rounded-lg hover:bg-line-soft dark:hover:bg-secondary transition-colors"
      dir="ltr"
    >
      <div
        className="text-2xl leading-snug text-ink dark:text-foreground font-medium"
        dir={isHebrew ? 'rtl' : 'ltr'}
        lang={isHebrew ? 'he' : 'el'}
        style={{ fontFamily: isHebrew ? HEBREW_STACK : GREEK_STACK }}
      >
        {word.h}
      </div>
      <div className="text-[11px] italic text-ink-muted dark:text-muted-foreground mt-0.5 max-w-[140px] truncate" title={word.t}>
        {word.t || ' '}
      </div>
      <div
        className="text-[12px] text-ink-body dark:text-foreground leading-tight mt-0.5 max-w-[140px] line-clamp-2"
        title={gloss}
      >
        {gloss}
      </div>
      {url ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 text-[10.5px] tabular-nums tracking-wide px-1.5 py-0.5 rounded font-semibold hover:underline underline-offset-2 inline-flex items-center gap-0.5"
          style={{ color: 'var(--les-mark, var(--accent-ink))', backgroundColor: 'var(--teal-wash-2)' }}
          title={tr("components.study.OriginalText.bekijk-in-strong-s-lexicon-biblehub")}
        >
          {displayStrong(word.s)}
          <ExternalLink size={8} className="opacity-60" />
        </a>
      ) : (
        <span className="mt-1 text-[10.5px] text-ink-faint dark:text-muted-foreground">-</span>
      )}
    </div>
  );
}

interface VerseRowProps {
  verseNum: number;
  words: OriginalWord[];
  isHebrew: boolean;
  highlighted: boolean;
}

export function VerseRow({ verseNum, words, isHebrew, highlighted }: VerseRowProps) {
  return (
    <div
      className={[
        'border-b last:border-b-0 border-line dark:border-border py-3',
        highlighted ? '-mx-3 px-3 rounded-md' : 'px-1',
      ].join(' ')}
      style={
        highlighted
          ? { backgroundColor: 'var(--teal-faint)' }
          : undefined
      }
    >
      <div className="flex items-baseline gap-2 mb-2">
        <span
          className="min-w-[20px] text-[13px] font-bold tabular-nums"
          style={{ color: 'var(--les-mark, var(--accent-ink))' }}
        >
          {verseNum}
        </span>
        <span className="text-[11px] uppercase tracking-[1.2px] text-ink-faint dark:text-muted-foreground">
          {words.length} {words.length === 1 ? tr("components.study.OriginalText.woord") : tr("components.study.OriginalText.woorden")}
        </span>
      </div>
      <div
        className={[
          'flex flex-wrap gap-x-1 gap-y-2',
          isHebrew ? 'justify-end' : 'justify-start',
        ].join(' ')}
        dir={isHebrew ? 'rtl' : 'ltr'}
      >
        {words.map((w, i) => <WordCard key={i} word={w} isHebrew={isHebrew} />)}
      </div>
    </div>
  );
}

export default function OriginalText({ book, chapter, highlightVerses, embedded = false }: OriginalTextProps) {
  const [data, setData] = useState<ChapterData | null>(null);
  const [isHebrew, setIsHebrew] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { data: session } = useSession();
  const isSubscribed = session?.user?.isSubscribed;
  // Study material as this reader's personal limit (lib/entitlements.ts
  // TINY_STUDY_CHAPTERS_PER_DAY): one chapter a day in full, website and app
  // together - the server keeps the count (POST /api/v1/allowance) - and no
  // preview on any other chapter that day.
  const studyCap = session?.user?.limits?.studyChaptersPerDay ?? null;
  const personalLimit = !isSubscribed && studyCap !== null;
  const inTrial = session?.user?.trial?.state === 'active';
  const [allowance, setAllowance] = useState<'unknown' | 'open' | 'closed'>('unknown');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setData(null);

    loadOriginalChapter(book, chapter).then((result) => {
      if (cancelled) return;
      if (result.data) {
        setData(result.data);
        setIsHebrew(result.isHebrew);
      } else {
        setError(result.error);
      }
      setLoading(false);
    });

    return () => { cancelled = true; };
  }, [book, chapter]);

  useEffect(() => {
    if (!data) return;
    let cancelled = false;
    if (isSubscribed) {
      // During the reverse trial this counts toward "study material".
      if (inTrial) void reportProUse('grondtekst', `${book}:${chapter}`);
      return;
    }
    if (!personalLimit) return;
    setAllowance('unknown');
    void reportProUse('grondtekst', `${book}:${chapter}`).then((answer) => {
      if (!cancelled) setAllowance(answer?.allowed ? 'open' : 'closed');
    });
    return () => { cancelled = true; };
  }, [data, book, chapter, isSubscribed, personalLimit, inTrial]);

  const langLabel = isHebrew ? tr("components.study.OriginalText.hebreeuws") : tr("components.study.OriginalText.grieks");
  const testamentLabel = isHebrew ? tr("components.study.OriginalText.oude-testament") : tr("components.study.OriginalText.nieuwe-testament");

  const verses = useMemo(() => {
    if (!data) return [] as Array<[number, OriginalWord[]]>;
    return Object.keys(data)
      .map(Number)
      .sort((a, b) => a - b)
      .map(n => [n, data[String(n)]] as [number, OriginalWord[]]);
  }, [data]);

  return (
    <div className={embedded ? '' : 'h-full flex flex-col min-w-0'}>
      {/* Standalone (/lezen tab): the same header bar as the commentary tab -
          hairline rule, uppercase muted label - instead of a tinted intro card. */}
      {!embedded && (
        <div className="flex flex-none items-center gap-[10px] border-b border-line-soft px-5 py-[11px] dark:border-border max-md:px-4 max-md:py-2">
          <span className="flex-1 text-[12px] font-semibold uppercase tracking-[1.2px] text-ink-muted dark:text-muted-foreground">{rich(tr("components.study.OriginalText.grondtekst"), { langLabel: langLabel })}
          </span>
          <span className="flex-none rounded-md border border-line px-2 py-0.5 text-[11px] font-medium text-ink-muted dark:border-border dark:text-muted-foreground">
            {testamentLabel}
          </span>
        </div>
      )}

      <div className={embedded ? '' : 'flex-1 min-h-0 overflow-y-auto px-5 pb-28 pt-[18px] max-md:px-4'}>
      {/* Intro. Embedded: a plain heading so it matches the other step-3 panels. */}
      {embedded ? (
        <div className="mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-[13px] font-semibold text-ink dark:text-foreground">{rich(tr("components.study.OriginalText.grondtekst"), { langLabel: langLabel })}
            </h3>
            <span className="rounded-md border border-line px-1.5 py-0.5 text-[10.5px] font-medium text-ink-muted dark:border-border dark:text-muted-foreground">
              {testamentLabel}
            </span>
          </div>
          <p className="text-[12px] text-ink-muted dark:text-muted-foreground mt-1 leading-relaxed">{rich(tr("components.study.OriginalText.de-originele-woorden-van-in-het"), { book: book, chapter: chapter, langLabel: langLabel })}</p>
        </div>
      ) : (
        <p className="mb-2 text-[13px] leading-relaxed text-ink-muted dark:text-muted-foreground">{rich(tr("components.study.OriginalText.de-originele-woorden-van-in-het-2"), { book: book, chapter: chapter, langLabel: langLabel })}</p>
      )}

      {/* Loading */}
      {loading && (
        <div className="py-8 space-y-5" role="status" aria-label={tr("components.study.OriginalText.grondtekst-laden")}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex gap-3">
              <SkeletonBlock className="h-3.5 w-5 flex-shrink-0 mt-0.5" />
              <div className="flex-1 space-y-2">
                <SkeletonBlock className="h-4" />
                <SkeletonBlock className={i % 2 === 0 ? "h-3 w-3/4" : "h-3 w-2/3"} />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="flex items-start gap-2.5 p-4 rounded-sm border border-line bg-sunken">
          <AlertCircle size={16} className="text-ink-muted dark:text-muted-foreground flex-shrink-0 mt-0.5" />
          <div className="text-[13px] leading-relaxed text-ink-body dark:text-foreground">{error}</div>
        </div>
      )}

      {/* Verses */}
      {!loading && !error && verses.length > 0 && (() => {
        if (personalLimit && allowance === 'unknown') return null;
        const fullAccess = isSubscribed || (personalLimit && allowance === 'open');
        const displayVerses = fullAccess ? verses : personalLimit ? [] : verses.slice(0, 1);
        const showPaywall = !fullAccess && verses.length > 0;
        return (
          <div className="content-in space-y-0">
            <div
              style={showPaywall ? {
                WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
                maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
              } : undefined}
            >
              {displayVerses.map(([num, words]) => {
                const highlighted = !!(highlightVerses && num >= highlightVerses.start && num <= highlightVerses.end);
                return (
                  <VerseRow
                    key={num}
                    verseNum={num}
                    words={words}
                    isHebrew={isHebrew}
                    highlighted={highlighted}
                  />
                );
              })}
            </div>

            {showPaywall && (
              <div className="mt-6">
                {personalLimit ? (
                  <UpgradePrompt
                    surface="original_text"
                    title={tr("components.study.OriginalText.je-studiehoofdstuk-voor-vandaag-is-gebruikt")}
                    body={personalLimitReason('study')}
                    cta={tr("components.study.OriginalText.grondtekst-ontgrendelen")}
                  />
                ) : (
                  <UpgradePrompt
                    surface="original_text"
                    title={tr("components.study.OriginalText.bekijk-de-volledige-grondtekst")}
                    body={tr("components.study.OriginalText.lees-alle-verzen-in-de-originele", { langLabel: langLabel })}
                    cta={tr("components.study.OriginalText.grondtekst-ontgrendelen")}
                  />
                )}
              </div>
            )}

            {fullAccess && (
              <div className="mt-8 pt-4 border-t border-line dark:border-border text-[11px] text-ink-muted dark:text-muted-foreground leading-relaxed">
                <p>{rich(tr("components.study.OriginalText.brontekst-translators-amalgamated-tyndale-house-"), { a: <a
                    href="https://github.com/STEPBible/STEPBible-Data"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-ink dark:hover:text-foreground"
                  >{tr("components.study.OriginalText.stepbible")}</a>, tAGNT: isHebrew ? tr("components.study.OriginalText.hebrew-ot-tahot") : tr("components.study.OriginalText.greek-nt-tagnt"), span: <span className="font-medium">{tr("components.study.OriginalText.cc-by-4-0")}</span>, a2: <a
                    href="https://biblehub.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-ink dark:hover:text-foreground"
                  >{tr("components.study.OriginalText.biblehub-com")}</a> })}</p>
              </div>
            )}
          </div>
        );
      })()}
      </div>
    </div>
  );
}

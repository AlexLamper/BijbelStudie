'use client';

import React, { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { AlertCircle, ChevronDown, Lock, Volume2 } from 'lucide-react';
import { SkeletonBlock, SkeletonText } from '../ui/skeletons';
import { Card, CardContent } from '../ui/card';
import { useTranslation } from '../../app/i18n/client';
import { ReadingPreferences } from '../../hooks/useReadingPreferences';
import { getPreferenceClasses, getPreferenceStyles } from '../../lib/preferenceClasses';
import SpeakButton from './SpeakButton';
import { SpokenTextScope, useSpokenLocalRange } from './SpokenText';
import UpgradePrompt from "../pricing/UpgradePrompt";
import { personalLimitReason } from "../../lib/entitlements";
import CalvinCoverageNotice from './CalvinCoverageNotice';
import { calvinCoverageNotice, isCalvinSource } from '../../lib/calvinCoverage';

function stripHtml(html: string): string {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/(p|div|li|h[1-6])>/gi, '. ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function buildCommentaryText(commentary: Record<string, string>): string {
  return Object.entries(commentary)
    .map(([key, text]) => {
      const label = key === 'intro' || key === '0' ? 'Inleiding' : `Vers ${key}`;
      return `${label}. ${stripHtml(text)}`;
    })
    .join(' ');
}

interface CommentaryComponentProps {
  book: string;
  chapter: number;
  source?: string;
  onSourceChange?: (source: string) => void;
  height?: number;
  preferences?: ReadingPreferences;
}

interface CommentarySource {
  id: string;
  name: string;
  language: string;
}

interface CommentaryData {
  [key: string]: string;
}

// ✅ Map Dutch → English book names for the commentary API
const bookNameMap: Record<string, string> = {
  // OT
  'Genesis': 'Genesis',
  'Exodus': 'Exodus',
  'Leviticus': 'Leviticus',
  'Numeri': 'Numbers',
  'Deuteronomium': 'Deuteronomy',
  'Jozua': 'Joshua',
  'Richteren': 'Judges',
  // Statenvertaling has 'Richtere' for some reason
  'Richtere': 'Judges',
  'Ruth': 'Ruth',
  '1 Samuel': '1 Samuel',
  '2 Samuel': '2 Samuel',
  '1 Koningen': '1 Kings',
  '2 Koningen': '2 Kings',
  '1 Kronieken': '1 Chronicles',
  '2 Kronieken': '2 Chronicles',
  'Ezra': 'Ezra',
  'Nehemia': 'Nehemiah',
  'Ester': 'Esther',
  'Job': 'Job',
  'Psalmen': 'Psalms',
  'Spreuken': 'Proverbs',
  'Prediker': 'Ecclesiastes',
  'Hooglied': 'Song of Solomon',
  'Jesaja': 'Isaiah',
  'Jeremia': 'Jeremiah',
  'Klaagliederen': 'Lamentations',
  'Ezechiël': 'Ezekiel',
  'Daniël': 'Daniel',
  'Hosea': 'Hosea',
  'Joël': 'Joel',
  'Amos': 'Amos',
  'Obadja': 'Obadiah',
  'Jona': 'Jonah',
  'Micha': 'Micah',
  'Nahum': 'Nahum',
  'Habakuk': 'Habakkuk',
  'Zefanja': 'Zephaniah',
  'Haggai': 'Haggai',
  'Zacharia': 'Zechariah',
  'Maleachi': 'Malachi',

  // NT
  'Mattheüs': 'Matthew',
  'Markus': 'Mark',
  'Lukas': 'Luke',
  'Johannes': 'John',
  'Handelingen': 'Acts',
  'Romeinen': 'Romans',
  '1 Korintiërs': '1 Corinthians',
  '2 Korintiërs': '2 Corinthians',
  '1 Corinthiërs': '1 Corinthians',
  '2 Corinthiërs': '2 Corinthians',
  'Galaten': 'Galatians',
  'Efeziërs': 'Ephesians',
  'Filippenzen': 'Philippians',
  'Kolossenzen': 'Colossians',
  '1 Tessalonicenzen': '1 Thessalonians',
  '2 Tessalonicenzen': '2 Thessalonians',
  '1 Timotheüs': '1 Timothy',
  '2 Timotheüs': '2 Timothy',
  'Titus': 'Titus',
  'Filemon': 'Philemon',
  'Hebreeën': 'Hebrews',
  'Jakobus': 'James',
  '1 Petrus': '1 Peter',
  '2 Petrus': '2 Peter',
  '1 Johannes': '1 John',
  '2 Johannes': '2 John',
  '3 Johannes': '3 John',
  'Judas': 'Jude',
  'Openbaring': 'Revelation',
};

// ── Dachsel formatter ─────────────────────────────────────────────
// Handles ***Bible text 1) ref...*** blocks + numbered footnotes
function formatDachselText(raw: string): string {
  const P  = 'style="margin-top:0.85em;line-height:1.8"';
  const blocks = raw.split(/\n{2,}/);

  type Footnote = { num: string; lines: string[] };
  let verseHtml = '';
  const bodyParts: string[] = [];
  const footnotes: Footnote[] = [];
  let currentFn: Footnote | null = null;

  for (const block of blocks) {
    const trimmed = block.trim();
    if (!trimmed) continue;
    const line = trimmed.replace(/\n+/g, ' ');

    // Bible verse citation block: ***N. text***
    const verseMatch = line.match(/^\*{1,3}([\s\S]+?)\*{1,3}$/);
    if (verseMatch) {
      currentFn = null;
      // Replace inline footnote markers "N)" preceded by a space/comma
      const inner = verseMatch[1]
        .replace(/^\d+\.\s*/, '')          // strip leading "1. "
        .replace(/(?<=[\s,])(\d{1,2})\)(?=[\s,])/g,
          '<sup style="color:var(--les-mark,#0D9488);font-weight:600;margin-left:1px">$1</sup>');
      verseHtml = `<blockquote style="border-left:3px solid #0D9488;padding:0.6em 1em;margin:0.75em 0;background:rgba(13,148,136,0.05);border-radius:0 6px 6px 0;font-style:italic;line-height:1.75">${inner}</blockquote>`;
      continue;
    }

    // Footnote start: "N) text..."
    const fnMatch = line.match(/^(\d{1,2})\)\s+(.+)$/);
    if (fnMatch) {
      currentFn = { num: fnMatch[1], lines: [fnMatch[2]] };
      footnotes.push(currentFn);
      continue;
    }

    // Continuation of current footnote or regular paragraph
    if (currentFn) {
      currentFn.lines.push(line);
    } else {
      bodyParts.push(`<p ${P}>${line}</p>`);
    }
  }

  let html = verseHtml + bodyParts.join('');

  if (footnotes.length > 0) {
    const fnItems = footnotes.map(fn => {
      const text = fn.lines
        .map((l, i) => i === 0 ? l : `<p ${P} style="margin-top:0.5em;line-height:1.75">${l}</p>`)
        .join('');
      return `<div style="margin-top:0.6em;padding-left:1.5em;position:relative">
        <sup style="position:absolute;left:0;top:0.2em;color:var(--les-mark,#0D9488);font-weight:700">${fn.num}</sup>
        <p style="margin:0;line-height:1.75">${text}</p>
      </div>`;
    }).join('');
    html += `<div style="margin-top:1.5em;padding-top:1em;border-top:1px solid rgba(107,114,128,0.2);font-size:0.88em;color:inherit;opacity:0.85">${fnItems}</div>`;
  }

  return html;
}

// ── HTML commentary formatter (KingComments etc.) ─────────────────
// Cleans up HTML from MySword and adds proper spacing
function formatHtmlCommentary(raw: string): string {
  return raw
    .replace(/([A-Za-z0-9])\\\./g, '$1.')
    // <br/> directly after closing h3 tag → remove (h3 already creates block)
    .replace(/<\/h3>\s*<br\s*\/?>/gi, '</h3>')
    .replace(/<br\s*\/?>\s*<\/h3>/gi, '</h3>')
    // Internal MyBible links (#bBOOK.CH.V) → styled span (not navigable)
    .replace(
      /<a\s[^>]*href="#b[^"]*"[^>]*>(.*?)<\/a>/gi,
      '<span style="color:var(--les-mark,#0D9488);font-style:italic;font-weight:500">$1</span>'
    )
    // h3 headings: add spacing + weight
    .replace(
      /<h3>/gi,
      '<h3 style="font-size:1.05rem;font-weight:700;margin-top:1.75rem;margin-bottom:0.4rem;line-height:1.4">'
    )
    // h4 subheadings
    .replace(
      /<h4>/gi,
      '<h4 style="font-size:0.95rem;font-weight:600;margin-top:1.25rem;margin-bottom:0.3rem;line-height:1.4">'
    )
    // Paragraphs: proper spacing + line height
    .replace(/<p>/gi, '<p style="margin-top:0.85em;line-height:1.8">')
    // Bold text
    .replace(/<b>/gi, '<strong>')
    .replace(/<\/b>/gi, '</strong>');
}

// ── Generic plain-text formatter (Matthew Henry etc.) ────────────
function formatPlainText(raw: string): string {
  const text = raw.replace(/([A-Za-z0-9])\\\./g, '$1.');
  const blocks = text.split(/\n{2,}/);

  return blocks.map(block => {
    const trimmed = block.trim();
    if (!trimmed) return '';
    const line = trimmed.replace(/\n+/g, ' ');

    // Roman numeral section heading: I., II., III., IV. etc.
    if (/^(I{1,3}|IV|VI{0,3}|IX|X{1,3})\.\s/.test(line))
      return `<p style="font-weight:700;font-size:0.95rem;margin-top:1.6em;margin-bottom:0.15em;line-height:1.5;border-left:3px solid #0D9488;padding-left:0.75em">${line}</p>`;
    // Numbered point: 1., 2., 3.
    if (/^\d+\.\s/.test(line))
      return `<p style="padding-left:1.5em;margin-top:0.8em;line-height:1.8">${line}</p>`;
    // Capital-letter point: A., B., C.
    if (/^[A-Z]\.\s/.test(line))
      return `<p style="padding-left:1.5em;margin-top:0.8em;line-height:1.8">${line}</p>`;
    // Lowercase sub-point: a., b., c.
    if (/^[a-z]\.\s/.test(line))
      return `<p style="padding-left:2.75em;margin-top:0.5em;line-height:1.8">${line}</p>`;
    // Parenthetical: (1)
    if (/^\(\d+\)[.)\s]/.test(line))
      return `<p style="padding-left:3.75em;margin-top:0.5em;line-height:1.8">${line}</p>`;

    return `<p style="margin-top:0.85em;line-height:1.8">${line}</p>`;
  }).filter(Boolean).join('');
}

// ── Main dispatcher ───────────────────────────────────────────────
function formatCommentaryText(raw: string): string {
  if (/<[a-zA-Z][^>]*>/.test(raw)) return formatHtmlCommentary(raw);
  if (/\*{3}/.test(raw))           return formatDachselText(raw);
  return formatPlainText(raw);
}

/**
 * One commentary entry, washed teal while it is the one being read aloud.
 *
 * The bible text is highlighted word by word because it is rendered as text. A
 * commentary entry is rendered as `dangerouslySetInnerHTML` - blockquotes,
 * footnote superscripts, headings - and moving a word-level mark through markup
 * React does not own means editing the DOM behind React's back. So the unit here
 * is the entry, which is also the unit `buildCommentaryText` reads them in:
 * whichever entry the voice is currently inside is the one that lights up.
 */
function CommentaryEntry({
  label,
  text,
  prefClasses,
  prefStyles,
}: {
  label: string;
  text: string;
  prefClasses: string;
  prefStyles: CSSProperties;
}) {
  const isHtml = /<[a-zA-Z][^>]*>/.test(text);
  // Character for character what `buildCommentaryText` puts in the spoken
  // string, which is the only reason this entry can find itself in there.
  const spoken = useMemo(() => stripHtml(text), [text]);
  const html = useMemo(() => formatCommentaryText(text), [text]);
  const beingRead = useSpokenLocalRange(spoken) !== null;

  return (
    <div
      className="-ml-3 mb-[18px] rounded-md border-b border-line pb-[18px] pl-3 pr-2 last:mb-0 last:border-0 motion-safe:transition-colors dark:border-border"
      style={
        beingRead
          ? { backgroundColor: 'var(--teal-wash-2)', boxShadow: 'inset 3px 0 0 0 var(--teal)' }
          : undefined
      }
    >
      {/* One heading shape for both kinds of entry: "Inleiding" and "Vers 4"
          are the same rank in the design (Inter 700, 15.5-17 px), so the pill
          the HTML branch used to wear is gone. */}
      <h3 className={`mb-[9px] font-bold text-ink dark:text-foreground ${isHtml ? 'text-[15.5px]' : 'text-[17px]'}`}>
        {label}
      </h3>
      <div
        className={`max-w-none text-[14.5px] leading-[1.75] text-ink-body dark:text-foreground ${prefClasses}`}
        style={prefStyles}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

const CommentaryComponent: React.FC<CommentaryComponentProps> = ({
  book,
  chapter,
  source: initialSource = 'matthew-henry',
  onSourceChange,
  height,
  preferences,
}) => {
  const prefClasses = getPreferenceClasses(preferences);
  const prefStyles  = getPreferenceStyles(preferences);
  const [commentary, setCommentary] = useState<CommentaryData | null>(null);
  // Whether the server withheld part of this chapter. Decided there, not here:
  // the client can no longer tell a short chapter from a truncated one, because
  // the withheld text is not in the response to measure.
  const [locked, setLocked] = useState(false);
  // Study material is this reader's personal limit (after the reverse trial)
  // and today's chapter was already used: the server sent no text at all.
  const [personalLocked, setPersonalLocked] = useState(false);
  // Start in loading when a fetch is about to fire; false here flashed the
  // "no commentary" empty state on the first render, before the effect ran.
  const [loading, setLoading] = useState(Boolean(book && chapter));
  const [error, setError] = useState<string | null>(null);
  const [availableSources, setAvailableSources] = useState<CommentarySource[]>([]);
  const [selectedSource, setSelectedSource] = useState(initialSource);
  const { t } = useTranslation('study');
  const [notFound, setNotFound] = useState(false);

  // Calvijn did not comment on every book or chapter, and calvijn_nl ships a
  // placeholder for chapters not yet translated. Explain which case it is
  // instead of an empty panel (lib/calvinCoverage.ts).
  const calvinNotice = useMemo(() => {
    if (loading || error || !isCalvinSource(selectedSource)) return null;
    const settled = Boolean(commentary) || notFound;
    const notice = calvinCoverageNotice({
      sourceId: selectedSource,
      book,
      chapter,
      texts: commentary ? Object.values(commentary) : null,
    });
    // Before the first fetch settles only the historical cases are known.
    return notice && (settled || notice.kind !== 'not-yet-available') ? notice : null;
  }, [loading, error, selectedSource, book, chapter, commentary, notFound]);

  const API_BASE_URL = '/api';

  useEffect(() => {
    setSelectedSource(initialSource);
  }, [initialSource]);

  // Fetch available commentaries
  useEffect(() => {
    const fetchSources = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/commentaries`);
        if (res.ok) {
          const sources = await res.json();
          setAvailableSources(sources);
        }
      } catch (e) {
        console.error("Failed to fetch commentary sources", e);
      }
    };
    fetchSources();
  }, []);

  useEffect(() => {
    const fetchCommentary = async () => {
      if (!book || !chapter) return;

      setLoading(true);
      setError(null);
      setCommentary(null);
      setLocked(false);
      setPersonalLocked(false);
      setNotFound(false);

      try {
        const englishBook = bookNameMap[book] || book;

        const params = new URLSearchParams({
          source: selectedSource,
          book: englishBook,
          chapter: chapter.toString(),
        });

        const url = `${API_BASE_URL}/commentary?${params.toString()}`;

        const res = await fetch(url);

        if (!res.ok) {
          if (res.status === 404) {
            setNotFound(true);
            return;
          }
          const errText = await res.text();
          throw new Error(
            `API error: ${res.status} ${res.statusText} - ${errText}`
          );
        }

        const data = await res.json();
        const verses = data?.verses;

        if (data?.locked && data?.personalLimit && data.personalLimit.allowed === false) {
          setLocked(true);
          setPersonalLocked(true);
          return;
        }

        if (!verses || Object.keys(verses).length === 0) {
          setNotFound(true);
          return;
        }

        setCommentary(verses);
        setLocked(Boolean(data.locked));
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('Unknown error while fetching commentary.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCommentary();
  }, [book, chapter, selectedSource]);

  // Fallback label for when the sources list has not loaded yet, so the id is
  // all we have. `_nl` is a data-file suffix, not something to show a reader,
  // and KingComments is one word.
  const formatSourceLabel = (src: string) => {
      return src
        .replace(/_nl$/i, '')
        .replace(/[-_]/g, ' ')
        .replace(/\b\w/g, l => l.toUpperCase())
        .replace(/\bKing\s+Comments\b/gi, 'KingComments');
  };

  const isLocked = () => false;

  const languageNames: Record<string, string> = {
    en: 'English',
    nl: 'Nederlands',
    de: 'Deutsch',
    af: 'Afrikaans',
  };

  // Group sources by language
  const groupedSources = availableSources.reduce((acc, source) => {
    const lang = source.language || 'en';
    if (!acc[lang]) {
      acc[lang] = [];
    }
    acc[lang].push(source);
    return acc;
  }, {} as Record<string, CommentarySource[]>);

  const sortedLanguages = Object.keys(groupedSources).sort((a, b) => {
      if (a === 'nl') return -1;
      if (b === 'nl') return 1;
      if (a === 'en') return -1;
      if (b === 'en') return 1;
      return a.localeCompare(b);
  });

  return (
    // The button that reads the commentary sits in this header and the entries
    // it reads are further down the same card, so the scope goes around both.
    <SpokenTextScope>
      <Card className={`rounded-none border-0 bg-transparent shadow-none ${height ? 'flex h-full flex-col' : ''}`}>
        {/* Source row - a caps label on the left, then read-aloud as a 32 px
            icon button and the source itself as a 186 px select
            (design_handoff_web/PAGES.md §3). */}
        {/* Below md the 186 px select gives way and takes what the label and
            the speak button leave, so the row stops running past the edge. */}
        <div className="flex flex-none items-center gap-[10px] border-b border-line-soft px-5 py-[11px] dark:border-border max-md:px-4 max-md:py-2">
          <span className="flex-1 max-md:flex-none text-[12px] font-semibold uppercase tracking-[1.2px] text-ink-muted dark:text-muted-foreground">
            Commentaarbron
          </span>
          {commentary && Object.keys(commentary).length > 0 && !calvinNotice && (
            <SpeakButton
              compact
              showSettings={false}
              getText={() => buildCommentaryText(commentary)}
              label="Lees commentaar voor"
              className="h-8 w-8 flex-none rounded-lg text-teal hover:bg-line-soft max-md:ml-auto max-md:h-10 max-md:w-10"
              icon={<Volume2 size={17} strokeWidth={1.9} />}
            />
          )}
          <div className="relative flex h-9 w-[186px] flex-none items-center rounded-[9px] max-md:h-10 max-md:w-auto max-md:min-w-0 max-md:flex-1 border border-line bg-white dark:border-border dark:bg-secondary">
            <select
              value={selectedSource}
              onChange={(e) => {
                const newSource = e.target.value;
                setSelectedSource(newSource);
                if (onSourceChange) {
                  onSourceChange(newSource);
                }
              }}
              aria-label="Commentaarbron"
              className="h-full w-full cursor-pointer appearance-none truncate rounded-[9px] bg-transparent pl-[11px] pr-7 text-[13px] font-medium text-ink-body outline-none dark:text-foreground dark:[color-scheme:dark] max-md:text-[16px]"
            >
              {availableSources.length > 0 ? (
                sortedLanguages.map(lang => (
                  <optgroup key={lang} label={languageNames[lang] || lang.toUpperCase()}>
                    {groupedSources[lang].map(src => (
                      <option key={src.id} value={src.id}>
                        {src.name}
                      </option>
                    ))}
                  </optgroup>
                ))
              ) : (
                <option value={selectedSource}>{formatSourceLabel(selectedSource)}</option>
              )}
            </select>
            <ChevronDown
              size={15}
              strokeWidth={2}
              className="pointer-events-none absolute right-[9px] text-ink-muted dark:text-muted-foreground"
            />
          </div>
        </div>

        {/* Content Area */}
        <CardContent className={`overflow-y-auto px-5 pb-28 pt-[18px] max-md:px-4 ${height ? 'min-h-0 flex-1' : 'max-h-[600px] lg:max-h-[calc(100vh-300px)]'}`}>
          {isLocked() ? (
            <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
              <div className="bg-amber-100 dark:bg-amber-900/20 p-4 rounded-full">
                <Lock className="h-8 w-8 text-amber-600 dark:text-amber-500" />
              </div>
              <div className="max-w-md space-y-2">
                <h3 className="font-merriweather font-bold text-xl text-gray-900 dark:text-gray-100">
                  Pro-commentaar
                </h3>
                <p className="text-muted-foreground text-sm">
                  Matthew Henry, Johannes Calvijn, Karl August Dachsel en de kanttekeningen van de Statenvertaling horen bij Pro. KingComments blijft voor iedereen gratis.
                </p>
              </div>
              <UpgradePrompt
                surface="commentary"
                title="Pro-commentaar"
                body="Matthew Henry, Calvijn, Dachsel en de kanttekeningen zijn onderdeel van Pro. KingComments leest u gratis, volledig."
                cta="Commentaren ontgrendelen"
                compact
              />
            </div>
          ) : loading ? (
              <div className="py-6 space-y-8" role="status" aria-label="Commentaar laden">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="space-y-3">
                      <SkeletonBlock className="h-4 w-32" />
                      <SkeletonText lines={4} />
                    </div>
                  ))}
              </div>
          ) : error ? (
              <div className="py-12 text-center">
                  <AlertCircle className="h-8 w-8 text-red-500 mx-auto mb-4" />
                  <p className="font-merriweather text-red-600 font-semibold mb-2 text-base dark:text-red-400">
                      Error loading commentary
                  </p>
                  <p className="font-inter text-gray-700 dark:text-muted-foreground text-sm">{error}</p>
              </div>
          ) : calvinNotice ? (
              <div className="py-2">
                <CalvinCoverageNotice
                  notice={calvinNotice}
                  alternatives={availableSources
                    .filter((s) => !isCalvinSource(s.id))
                    .sort((a, b) => Number(a.language !== 'nl') - Number(b.language !== 'nl'))}
                  onSwitch={(newSource) => {
                    setSelectedSource(newSource);
                    if (onSourceChange) onSourceChange(newSource);
                  }}
                />
              </div>
          ) : personalLocked ? (
              <div className="flex flex-col items-center justify-center py-10 text-center space-y-4">
                <div className="bg-amber-100 dark:bg-amber-900/20 p-4 rounded-full">
                  <Lock className="h-8 w-8 text-amber-600 dark:text-amber-500" />
                </div>
                <p className="max-w-md text-muted-foreground text-sm">{personalLimitReason('study')}</p>
                <UpgradePrompt
                  surface="commentary"
                  title="Elk hoofdstuk, elk commentaar"
                  body="Met Pro lees je Matthew Henry, Calvijn, Dachsel, de kanttekeningen en de grondtekst bij elk hoofdstuk volledig. KingComments blijft gratis."
                  cta="Verder lezen met Pro"
                  compact
                />
              </div>
          ) : notFound ? (
              <div className="py-12 text-center text-gray-500 dark:text-muted-foreground text-sm">
                  <p className="font-inter">{t('no_commentary_for_chapter', { source: formatSourceLabel(selectedSource) })}</p>
              </div>
          ) : !commentary ? (
              <div className="py-12 text-center text-gray-500 dark:text-muted-foreground text-sm">
                  <p className="font-inter">Geen commentaar beschikbaar voor dit hoofdstuk.</p>
              </div>
          ) : (() => {
              const allEntries = Object.entries(commentary);
              // The server decides. It applies the same rules this component used
              // to apply itself - KingComments always free, short chapters never
              // paywalled - but it applies them before sending the text rather
              // than after, so the mask below is now cosmetic rather than the
              // only thing standing between a visitor and the full chapter.
              const showPaywall = locked;
              return (
                <div className="content-in">
                  <div
                    style={showPaywall ? {
                      maxHeight: 1100,
                      overflow: 'hidden',
                      WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                      maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                    } : undefined}
                  >
                    {allEntries.map(([key, text]) => (
                      <CommentaryEntry
                        key={key}
                        label={key === 'intro' || key === '0' ? 'Inleiding' : `Vers ${key}`}
                        text={text}
                        prefClasses={prefClasses}
                        prefStyles={prefStyles}
                      />
                    ))}
                  </div>
                  {showPaywall && (
                    <div className="mt-6">
                      <UpgradePrompt
                        surface="commentary"
                        title="Lees het volledige commentaar"
                        body="Je leest nu het begin. Met Pro lees je elk commentaar bij elk hoofdstuk volledig."
                        cta="Verder lezen met Pro"
                      />
                    </div>
                  )}
                </div>
              );
            })()
          }
        </CardContent>
      </Card>
    </SpokenTextScope>
  );
};

export default CommentaryComponent;


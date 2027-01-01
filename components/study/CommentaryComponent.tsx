'use client';

import { tr } from "../../lib/i18n";
import React, { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { Check, ChevronDown, Pause, Volume2 } from 'lucide-react';
import { useTranslation } from '../../app/i18n/client';
import { ReadingPreferences } from '../../hooks/useReadingPreferences';
import { useIsPro } from '../../hooks/useIsPro';
import { isAlwaysFreeCommentary } from '../../lib/proContent';
import { cn } from '../../lib/utils';
import { btn } from '../kit/Btn';
import { PathArt } from '../learn/art/PathArt';
import SpeakButton from './SpeakButton';
import { useReaderSpeech } from './ReaderSpeech';
import { SpokenTextScope, useSpokenLocalRange } from './SpokenText';
import { studyTextClass, studyTextStyle } from './studyText';
import UpgradePrompt from "../pricing/UpgradePrompt";
import { personalLimitReason } from "../../lib/entitlements";
import CalvinCoverageNotice from './CalvinCoverageNotice';
import { calvinCoverageNotice, isCalvinSource } from '../../lib/calvinCoverage';
import s from './reader.module.css';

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
      const label = key === 'intro' || key === '0' ? tr("components.study.CommentaryComponent.inleiding") : tr("components.study.CommentaryComponent.vers", { key: key });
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
  const P  = 'style="margin:0 0 12px"';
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
          '<sup style="color:var(--accent-ink);font-weight:700;margin-left:1px">$1</sup>');
      verseHtml = `<blockquote style="padding:12px 16px;margin:0 0 12px;background:var(--surface-sunken);border-radius:12px">${inner}</blockquote>`;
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
        .map((l, i) => i === 0 ? l : `<p style="margin:8px 0 0">${l}</p>`)
        .join('');
      return `<div style="margin-top:0.6em;padding-left:1.5em;position:relative">
        <sup style="position:absolute;left:0;top:0.2em;color:var(--accent-ink);font-weight:700">${fn.num}</sup>
        <p style="margin:0">${text}</p>
      </div>`;
    }).join('');
    html += `<div style="margin-top:18px;padding-top:12px;border-top:1px solid var(--line-soft);font-size:0.9em;color:var(--ink-muted)">${fnItems}</div>`;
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
      '<span style="color:var(--accent-ink);font-weight:600">$1</span>'
    )
    // h3 headings: add spacing + weight
    .replace(
      /<h3>/gi,
      '<h3 style="font-size:1em;font-weight:700;color:var(--ink);margin:4px 0 6px">'
    )
    // h4 subheadings
    .replace(
      /<h4>/gi,
      '<h4 style="font-size:1em;font-weight:600;color:var(--ink);margin:4px 0 6px">'
    )
    // Paragraphs: proper spacing + line height
    .replace(/<p>/gi, '<p style="margin:0 0 12px">')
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
      return `<p style="font-weight:700;color:var(--ink);margin:4px 0 6px">${line}</p>`;
    // Numbered point: 1., 2., 3.
    if (/^\d+\.\s/.test(line))
      return `<p style="padding-left:1.5em;margin:0 0 12px">${line}</p>`;
    // Capital-letter point: A., B., C.
    if (/^[A-Z]\.\s/.test(line))
      return `<p style="padding-left:1.5em;margin:0 0 12px">${line}</p>`;
    // Lowercase sub-point: a., b., c.
    if (/^[a-z]\.\s/.test(line))
      return `<p style="padding-left:2.75em;margin:0 0 12px">${line}</p>`;
    // Parenthetical: (1)
    if (/^\(\d+\)[.)\s]/.test(line))
      return `<p style="padding-left:3.75em;margin:0 0 12px">${line}</p>`;

    return `<p style="margin:0 0 12px">${line}</p>`;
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
  // Character for character what `buildCommentaryText` puts in the spoken
  // string, which is the only reason this entry can find itself in there.
  const spoken = useMemo(() => stripHtml(text), [text]);
  const html = useMemo(() => formatCommentaryText(text), [text]);
  const beingRead = useSpokenLocalRange(spoken) !== null;

  return (
    <article className="mt-6 border-t border-line pt-5 first:mt-0 first:border-0 first:pt-0">
      <div className={cn('rounded-sm motion-safe:transition-shadow', beingRead && 'bg-teal-faint shadow-[0_0_0_8px_var(--teal-faint)]')}>
        <h3 className="bs-h2 mb-2 text-ink">{label}</h3>
        <div
          className={cn('max-w-none [&>:last-child]:!mb-0', prefClasses)}
          style={prefStyles}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </article>
  );
}

/** Which commentary, grouped by language; the ones that need Pro say so. */
function SourcePicker({
  sources,
  value,
  label,
  onPick,
}: {
  sources: [string, CommentarySource[]][];
  value: string;
  label: string;
  onPick: (id: string) => void;
}) {
  const isPro = useIsPro();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const close = () => {
    setOpen(false);
    button.current?.focus();
  };
  useEffect(() => {
    if (open) (list.current?.querySelector<HTMLElement>('[aria-selected="true"]') ?? list.current)?.focus();
  }, [open]);

  return (
    <div
      className="min-w-0 flex-[0_1_232px]"
      onKeyDown={event => {
        if (!open) return;
        // The arrows walk the list here; outside it they turn the page.
        event.stopPropagation();
        if (event.key === 'Escape') return close();
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
        event.preventDefault();
        const options = Array.from(list.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? []);
        const at = options.indexOf(document.activeElement as HTMLElement);
        options[(at + (event.key === 'ArrowDown' ? 1 : options.length - 1)) % options.length]?.focus();
      }}
    >
      <button
        ref={button}
        type="button"
        onClick={() => setOpen(o => !o)}
        disabled={sources.length === 0}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={tr("components.study.CommentaryComponent.commentaarbron", { label: label })}
        className={btn('s', 'sm', true, s.sel)}
      >
        <span className="bs-trunc">{label}</span>
        <ChevronDown size={15} strokeWidth={2.4} className="flex-none" aria-hidden />
      </button>
      {open && (
        <>
          <button type="button" tabIndex={-1} aria-label={tr("components.study.CommentaryComponent.sluiten")} onClick={() => setOpen(false)} className="fixed inset-0 z-[1] cursor-default" />
          <div ref={list} role="listbox" tabIndex={-1} aria-label={tr("components.study.CommentaryComponent.commentaarbron-2")} className={cn(s.pop, 'bs-a-rise right-5 top-[52px] z-[2] max-h-[min(420px,60vh)] w-[300px] max-w-[calc(100%-40px)] overflow-y-auto p-2 outline-none')}>
            {sources.map(([language, items]) => (
              <div key={language} role="group" aria-label={language}>
                <div className="bs-small px-[11px] pb-1.5 pt-1 font-semibold">{language}</div>
                {items.map(item => {
                  const on = item.id === value;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={on}
                      onClick={() => { onPick(item.id); close(); }}
                      className={cn('bs-nav-row w-full text-left', on && 'bs-on')}
                    >
                      <span className="bs-trunc min-w-0 flex-1">{item.name}</span>
                      {!isPro && !isAlwaysFreeCommentary(item.id) && <span className="bs-tag bs-pro h-[19px] px-1.5 text-[11px]">{tr("components.study.CommentaryComponent.pro")}</span>}
                      {on && <Check size={17} strokeWidth={2.8} className="flex-none" aria-hidden />}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </>
      )}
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
  const prefClasses = studyTextClass(preferences);
  const prefStyles  = studyTextStyle(preferences);
  const speech = useReaderSpeech();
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
        console.error('Commentary fetch error:', err);
        setError(tr("components.study.CommentaryComponent.het-commentaar-kon-niet-worden-geladen"));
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

  const languageNames: Record<string, string> = {
    en: tr("components.study.CommentaryComponent.english"),
    nl: tr("components.study.CommentaryComponent.nederlands"),
    de: tr("components.study.CommentaryComponent.deutsch"),
    af: tr("components.study.CommentaryComponent.afrikaans"),
  };

  const pickSource = (id: string) => {
    if (id === selectedSource) return;
    if (speech?.kind === 'commentary') speech.stop();
    setSelectedSource(id);
    onSourceChange?.(id);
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

  const sourceLabel = availableSources.find(item => item.id === selectedSource)?.name ?? formatSourceLabel(selectedSource);
  const readable = !!commentary && Object.keys(commentary).length > 0 && !calvinNotice;
  const reading = speech?.kind === 'commentary';
  const playing = reading && speech?.status === 'playing';
  const speakLabel = playing ? tr("components.study.CommentaryComponent.pauzeer-voorlezen") : reading ? tr("components.study.CommentaryComponent.hervat-voorlezen") : tr("components.study.CommentaryComponent.commentaar-voorlezen");
  const message = 'flex flex-col items-center gap-3 px-5 py-12 text-center';

  return (
    // The button that reads the commentary sits in this header and the entries
    // it reads are further down, so the scope goes around both. In the reader
    // the page's own scope is already there and this one steps aside.
    <SpokenTextScope>
      <div className={height ? 'flex h-full min-h-0 flex-col' : undefined}>
        <div className={cn(s.head, 'relative z-[11] max-md:px-4')}>
          <h2 className="bs-h3 flex-1 text-ink">{tr("components.study.CommentaryComponent.commentaarbron-2")}</h2>
          {readable && (speech ? speech.status !== 'unsupported' && (
            <button
              type="button"
              onClick={() => reading
                ? speech.toggle()
                : speech.read({ kind: 'commentary', title: sourceLabel, text: buildCommentaryText(commentary) })}
              disabled={reading && speech.status === 'loading'}
              aria-label={speakLabel}
              title={speakLabel}
              className={btn('s', 'sm', false, s.icon)}
            >
              {playing ? <Pause size={17} fill="currentColor" aria-hidden /> : <Volume2 size={18} aria-hidden />}
            </button>
          ) : (
            <SpeakButton
              compact
              showSettings={false}
              getText={() => buildCommentaryText(commentary)}
              label={tr("components.study.CommentaryComponent.lees-commentaar-voor")}
              className={btn('s', 'sm', false, s.icon)}
              icon={<Volume2 size={18} />}
            />
          ))}
          <SourcePicker
            sources={sortedLanguages.map(lang => [languageNames[lang] || lang.toUpperCase(), groupedSources[lang]])}
            value={selectedSource}
            label={sourceLabel}
            onPick={pickSource}
          />
        </div>

        <div className={cn(height ? s.scroll : 'max-h-[600px] overflow-y-auto lg:max-h-[calc(100vh-300px)]', 'px-5 pb-[90px] pt-[18px] max-md:px-4')}>
          {loading ? (
            <div role="status" aria-label={tr("components.study.CommentaryComponent.commentaar-laden")}>
              {[60, 85, 70, 90].map(width => (
                <div key={width} className="mb-[26px]">
                  <span className={s.sk} style={{ height: 16, width: 120 }} />
                  <span className={s.sk} style={{ height: 12, marginTop: 12 }} />
                  <span className={s.sk} style={{ height: 12, marginTop: 8 }} />
                  <span className={s.sk} style={{ height: 14, marginTop: 9, width: `${width}%` }} />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className={cn(s.in, message)}>
              <PathArt name="lamp" size={96} />
              <p className="bs-body max-w-[320px]">{error}</p>
            </div>
          ) : calvinNotice ? (
            <CalvinCoverageNotice
              notice={calvinNotice}
              alternatives={availableSources
                .filter((item) => !isCalvinSource(item.id))
                .sort((a, b) => Number(a.language !== 'nl') - Number(b.language !== 'nl'))}
              onSwitch={pickSource}
            />
          ) : personalLocked ? (
            <div className={message}>
              <p className="bs-body max-w-[380px]">{personalLimitReason('study')}</p>
              <UpgradePrompt
                surface="commentary"
                title={tr("components.study.CommentaryComponent.elk-hoofdstuk-elk-commentaar")}
                body={tr("components.study.CommentaryComponent.met-pro-lees-je-matthew-henry")}
                cta={tr("components.study.CommentaryComponent.verder-lezen-met-pro")}
                compact
              />
            </div>
          ) : notFound || !commentary ? (
            <div className={cn(s.in, message)}>
              <PathArt name="lamp" size={96} />
              <p className="bs-body max-w-[320px]">{t('no_commentary_for_chapter', { source: sourceLabel })}</p>
            </div>
          ) : (
            <div className={s.in}>
              {/* The server decides what a free reader gets and sends no more
                  than that; the mask only lets the text end softly. */}
              <div
                style={locked ? {
                  maxHeight: 1100,
                  overflow: 'hidden',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                  maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                } : undefined}
              >
                {Object.entries(commentary).map(([key, text]) => (
                  <CommentaryEntry
                    key={key}
                    label={key === 'intro' || key === '0' ? tr("components.study.CommentaryComponent.inleiding") : tr("components.study.CommentaryComponent.vers", { key: key })}
                    text={text}
                    prefClasses={prefClasses}
                    prefStyles={prefStyles}
                  />
                ))}
              </div>
              {locked && (
                <div className="mt-[18px]">
                  <UpgradePrompt
                    surface="commentary"
                    title={tr("components.study.CommentaryComponent.lees-het-volledige-commentaar")}
                    body={tr("components.study.CommentaryComponent.je-leest-nu-het-begin-met")}
                    cta={tr("components.study.CommentaryComponent.verder-lezen-met-pro")}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </SpokenTextScope>
  );
};

export default CommentaryComponent;

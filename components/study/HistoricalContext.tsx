'use client';

import { bookLabel } from "../../lib/i18n/books";
import { tr } from "../../lib/i18n";
import React, { useState, useEffect } from 'react';
import { Images } from 'lucide-react';
import { useTranslation } from '../../app/i18n/client';
import GeoImages from './GeoImages';
import { ReadingPreferences } from '../../hooks/useReadingPreferences';
import { cn } from '../../lib/utils';
import { btn } from '../kit/Btn';
import { artForChapter } from '../learn/art/artFor';
import { PathArt } from '../learn/art/PathArt';
import { studyTextClass, studyTextStyle } from './studyText';
import s from './reader.module.css';

function highlightRefs(text: string): string {
  // Highlight Bible references like (Num 1:1-54) or (Gen 3:15)
  return text.replace(
    /\(([A-Z][a-z]{0,5}\.?\s*\d+:\d+[\d:,\s\-\u2013]*)\)/g,
    '(<span style="color:var(--accent-ink);font-size:0.9em;font-weight:600;white-space:nowrap">$1</span>)'
  );
}

/** Also used by the study flow's "context van dit boek" dialog. */
export function formatSummaryText(raw: string): string {
  if (!raw) return '';

  let paragraphs: string[];

  if (/\n{2,}/.test(raw)) {
    // Explicit double-newline paragraph breaks
    paragraphs = raw.split(/\n{2,}/).map(p => p.replace(/\n/g, ' ').trim()).filter(Boolean);
  } else {
    // Single block: split into sentences, then group into paragraphs
    const flat = raw.replace(/\n/g, ' ').trim();

    // Mark sentence boundaries: ". " followed by a capital letter
    const marked = flat.replace(/\.\s+(?=[A-ZÁÉÍÓÚÀÈÌÒÙ])/g, '.|SPLIT|');
    const sentences = marked.split('|SPLIT|').map(s => s.trim()).filter(Boolean);

    const paras: string[] = [];
    let current: string[] = [];

    for (const sentence of sentences) {
      current.push(sentence);
      // End paragraph after a sentence that closes with a Bible reference
      const endsWithRef = /\([\w\s.:,\-–]+\)\.?\s*$/.test(sentence);
      if (endsWithRef && current.length >= 2) {
        paras.push(current.join(' '));
        current = [];
      } else if (current.length >= 4) {
        paras.push(current.join(' '));
        current = [];
      }
    }
    if (current.length > 0) paras.push(current.join(' '));
    paragraphs = paras.filter(Boolean);
  }

  return paragraphs.map(para => {
    const trimmed = para.trim();
    if (!trimmed) return '';

    // ALL CAPS section heading
    if (/^[A-Z\s]{6,}$/.test(trimmed))
      return `<p style="font-weight:700;color:var(--ink);margin:0 0 6px">${trimmed}</p>`;

    // Numbered point: 1., 2., ...
    if (/^\d+\.\s/.test(trimmed))
      return `<p style="padding-left:1.4em;margin:0 0 14px">${highlightRefs(trimmed)}</p>`;

    return `<p style="margin:0 0 14px">${highlightRefs(trimmed)}</p>`;
  }).filter(Boolean).join('');
}

interface HistoricalContextProps {
  book: string;
  chapter: number;
  t: (key: string) => string;
  preferences?: ReadingPreferences;
}

export default function HistoricalContext({ book, chapter, preferences }: HistoricalContextProps) {
  const { i18n } = useTranslation('study');
  const lng = i18n.resolvedLanguage;
  const [isLoading, setIsLoading] = useState(true);
  const [summary, setSummary]     = useState<string | null>(null);
  const [error, setError]         = useState<string | null>(null);
  const [showImages, setShowImages] = useState(true);
  const art = artForChapter(book, chapter)?.names[0] ?? 'bookOpen';

  useEffect(() => {
    if (!book) return;
    setIsLoading(true);
    setError(null);
    setSummary(null);

    fetch(`/api/summary?book=${encodeURIComponent(book)}&lang=${lng}`)
      .then(r => r.ok ? r.json() : null)
      .then(data => setSummary(data?.summary ?? null))
      .catch(() => setError(tr("components.study.HistoricalContext.informatie-kon-niet-worden-geladen")))
      .finally(() => setIsLoading(false));
  }, [book, lng]);

  return (
    <div className="flex h-full min-w-0 flex-col overflow-hidden">
      <div className={cn(s.head, 'max-md:px-4')}>
        <PathArt name={art} size={40} ground={false} />
        <h2 className="bs-h3 bs-trunc min-w-0 flex-1 text-ink">{bookLabel(book)}</h2>
        <button type="button" onClick={() => setShowImages(v => !v)} aria-expanded={showImages} className={btn('t', 'sm')}>
          <Images size={16} aria-hidden />
          {showImages ? tr("components.study.HistoricalContext.verberg-afbeeldingen") : tr("components.study.HistoricalContext.toon-afbeeldingen")}
        </button>
      </div>

      <div className={cn(s.scroll, 'px-5 pb-[90px] pt-4 max-md:px-4')}>
        {showImages && <GeoImages book={book} chapter={chapter} variant="strip" />}
        {isLoading ? (
          <div role="status" aria-label={tr("components.study.HistoricalContext.informatie-laden")}>
            {[100, 90, 95, 80, 92, 75, 88, 60, 100, 85, 95, 70].map((width, i) => (
              <span key={i} className={s.sk} style={{ height: 12, marginBottom: 12, width: `${width}%` }} />
            ))}
          </div>
        ) : error ? (
          <p className="bs-body py-10 text-center">{error}</p>
        ) : summary ? (
          <div
            className={cn(s.in, 'max-w-none', studyTextClass(preferences))}
            style={studyTextStyle(preferences)}
            dangerouslySetInnerHTML={{ __html: formatSummaryText(summary) }}
          />
        ) : (
          <p className="bs-body">{tr("components.study.HistoricalContext.geen-algemene-informatie-beschikbaar-voor-dit")}</p>
        )}
      </div>
    </div>
  );
}

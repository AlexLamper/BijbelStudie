'use client';

import { refLabel } from "../../../lib/i18n/books";
import { tr } from "../../../lib/i18n";
import React, { useEffect } from 'react';
import { X } from 'lucide-react';

import { track } from '../../../lib/analytics';
import { cn } from '../../../lib/utils';
import type { CrossRefTarget } from '../../../hooks/useCrossRefs';
import CrossRefAttribution from './CrossRefAttribution';
import CrossRefList, {
  type CrossRefNavigateTarget,
  type CrossRefSurface,
} from './CrossRefList';
import { useCrossRefCopy } from './copy';
import s from '../reader.module.css';

/**
 * The references for one verse, opened INLINE UNDER THAT VERSE.
 *
 * Not a floating popover, and that is a decision rather than a shortcut
 * (CROSS_LINKS_PLAN.md §4.1): a popover would mean a new Radix dependency, a
 * z-index argument inside the immersive `/studie` window, a different layout at
 * phone width, and a focus order that has to be managed by hand. An inline
 * block is the same thing at every width, reads in document order, and pushes
 * the rest of the chapter down - which is exactly what a reader expects from
 * something they opened on a line of text.
 *
 * Escape closes it and hands focus back to the button that opened it; the
 * button carries `aria-expanded` and `aria-controls` pointing at this region.
 */
export default function CrossRefPanel({
  id,
  verse,
  sourceLabel,
  sourceBookIndex,
  refs,
  loading,
  error,
  numberingMayDiffer,
  version,
  surface = 'verse_panel',
  onClose,
  onNavigate,
  className,
}: {
  id: string;
  verse: number | string;
  /** `Psalmen 51:3` - this verse, as the title and the back chip spell it. */
  sourceLabel: string;
  sourceBookIndex: number | null;
  refs: CrossRefTarget[];
  loading: boolean;
  error: boolean;
  /** This translation has no versification profile - say so before they jump. */
  numberingMayDiffer: boolean;
  version: string | null;
  /**
   * Which reader this panel was opened in, for the funnel. `/lezen` is the
   * default so no existing call site had to change; `/studie`'s own reader
   * passes `study_flow`.
   */
  surface?: CrossRefSurface;
  onClose: () => void;
  onNavigate?: (target: CrossRefNavigateTarget) => void;
  className?: string;
}) {
  const c = useCrossRefCopy();

  useEffect(() => {
    track('crossref_opened', { surface, platform: 'web' });
  }, [surface]);

  return (
    <section
      id={id}
      role="region"
      aria-label={c('panel_label', { n: verse })}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return;
        event.stopPropagation();
        onClose();
      }}
      className={cn(
        s.in,
        'mb-1.5 mt-2 rounded-[14px] border border-line bg-surface px-3.5 pb-2.5 pt-2 font-sans',
        className,
      )}
    >
      <div className="bs-row gap-3">
        <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <h3 className="bs-h3 text-ink">{c('panel_title', { ref: refLabel(sourceLabel) })}</h3>
          {refs.length > 0 && <span className="bs-small">{c('sort_hint')}</span>}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={tr("components.study.crossrefs.CrossRefPanel.kruisverwijzingen-sluiten")}
          className="bs-icon-btn -mr-2 h-8 w-8 flex-none"
        >
          <X size={17} aria-hidden />
        </button>
      </div>

      {numberingMayDiffer && (
        <p className="bs-small mt-1">
          {c('numbering_fallback')}
        </p>
      )}

      {loading && (
        <div className="space-y-2 py-2" role="status" aria-label={c('loading')}>
          {[0, 1, 2].map((row) => (
            <div key={row} className="space-y-1">
              <span className={s.sk} style={{ height: 11, width: '33%' }} />
              <span className={s.sk} style={{ height: 11 }} />
            </div>
          ))}
        </div>
      )}

      {!loading && error && (
        <p className="bs-meta py-2">{c('error')}</p>
      )}

      {!loading && !error && (
        <CrossRefList
          refs={refs}
          version={version}
          surface={surface}
          sourceLabel={sourceLabel}
          sourceVerse={Number(verse)}
          sourceBookIndex={sourceBookIndex}
          onNavigate={onNavigate}
        />
      )}

      <CrossRefAttribution version={version} form="short" />
    </section>
  );
}

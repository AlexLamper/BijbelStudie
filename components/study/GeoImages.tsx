"use client"

import { bookLabel } from "../../lib/i18n/books";
import { tr, rich } from "../../lib/i18n";
import { placeLabel } from "../../lib/i18n/places";
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { MapPin, ExternalLink, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useTranslation } from '../../app/i18n/client'
import { cn } from '../../lib/utils'
import s from './reader.module.css'

interface GeoImage {
  id: string;
  url: string;
  fileUrl: string;
  thumbnailUrl: string;
  description: string;
  credit: string;
  creditUrl: string;
  license: string;
  placeName: string;
  verses: string[];
  modernId: string;
}

interface GeoImagesProps {
  book: string;
  chapter: number;
  className?: string;
  variant?: 'grid' | 'strip' | 'panel';
  /**
   * Ask the API for the whole book when this chapter has no places of its own.
   * The guided study flow sets this: an empty media panel next to the
   * commentary reads as broken rather than as "no locations here".
   */
  fallbackToBook?: boolean;
}

/** Full-resolution original. Lightbox only - see thumbSrc for everything else. */
function imgSrc(img: GeoImage): string {
  return img.fileUrl || img.thumbnailUrl;
}

/**
 * A small, already-resized URL for a thumbnail, via this app's image optimizer.
 *
 * Every grid, strip and panel used to render `imgSrc`, which is the ORIGINAL
 * upload.wikimedia.org file - routinely 4-10 MB of 5000px photograph decoded
 * into an 88px box. Half a dozen of those on one step is what made the
 * verdieping step crawl: the cost is not the download, it is the browser
 * decoding and rescaling several enormous bitmaps on the main thread.
 *
 * The obvious fix - rewriting the width in Wikimedia's own thumbnail URL -
 * does NOT work: upload.wikimedia.org answers arbitrary widths with
 * "400 Use thumbnail sizes listed on https://w.wiki/GHai", which is exactly why
 * the original code reached for the full-size file in the first place. So the
 * resize happens here instead. `/_next/image` fetches the source once, caches
 * the result, and serves AVIF/WebP at the size actually drawn.
 *
 * `width` must be one of Next's configured sizes (imageSizes + deviceSizes) and
 * `q` one of `images.qualities` in next.config.ts, or the optimizer 400s. Every
 * caller keeps an `onError` back to the untouched original, so a failure here
 * degrades to the old behaviour rather than a broken image.
 */
function thumbSrc(img: GeoImage, width: number): string {
  const source = img.fileUrl || img.thumbnailUrl;
  if (!source) return '';
  return `/_next/image?url=${encodeURIComponent(source)}&w=${width}&q=75`;
}

const STRIP = 'mb-4 flex flex-wrap gap-2 border-b border-line pb-4';

/** Shared lightbox - rendered via createPortal in both strip and grid variants */
function LightboxContent({
  images, index, onClose, onPrev, onNext, onSelect,
}: {
  images: GeoImage[]
  index: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
  onSelect: (i: number) => void
}) {
  const selected = images[index]
  const hasMultiple = images.length > 1
  const closeRef = useRef<HTMLButtonElement>(null)

  // The picture opens over the page: the focus goes with it and comes back.
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    return () => before?.focus?.()
  }, [])

  return (
    <div className="bs-scrim fixed z-[9999] p-5" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={placeLabel(selected.placeName)}
        className="bs-modal max-h-full w-full max-w-[640px] overflow-y-auto p-5"
        onClick={e => e.stopPropagation()}
      >
        <div className="bs-row mb-3">
          <h2 className="bs-h2 min-w-0 flex-1 text-ink">{placeLabel(selected.placeName)}</h2>
          {hasMultiple && <span className="bs-small bs-num flex-none">{rich(tr("components.study.GeoImages.van"), { index: index + 1, images: images.length })}</span>}
          <button ref={closeRef} type="button" onClick={onClose} aria-label={tr("components.study.GeoImages.sluiten")} className="bs-icon-btn flex-none">
            <X size={20} aria-hidden />
          </button>
        </div>

        <div className="relative h-[340px] overflow-hidden rounded-[14px] bg-line-soft max-md:h-[240px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={selected.id + '-' + index}
            /* 1080px into a 600px modal: sharp on a retina screen, without
               decoding the 5000px original the way this used to. */
            src={thumbSrc(selected, 1080)}
            alt={placeLabel(selected.placeName)}
            loading="eager"
            decoding="async"
            className="block h-full w-full object-cover"
            onError={e => { (e.currentTarget as HTMLImageElement).src = imgSrc(selected); }}
          />
          {hasMultiple && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-3">
              <button type="button" onClick={onPrev} aria-label={tr("components.study.GeoImages.vorige-afbeelding")} className="bs-icon-btn pointer-events-auto bg-surface">
                <ChevronLeft size={20} strokeWidth={2.4} aria-hidden />
              </button>
              <button type="button" onClick={onNext} aria-label={tr("components.study.GeoImages.volgende-afbeelding")} className="bs-icon-btn pointer-events-auto bg-surface">
                <ChevronRight size={20} strokeWidth={2.4} aria-hidden />
              </button>
            </div>
          )}
        </div>

        {selected.verses.length > 0 && (
          <p className="bs-body mt-3">{rich(tr("components.study.GeoImages.genoemd-in"), { b: <b className="text-ink">{selected.verses.join(', ')}</b> })}</p>
        )}
        {selected.description && <p className="bs-body mt-2">{selected.description}</p>}

        <div className="bs-small mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
          {(selected.credit || selected.license) && (
            <span>{rich(tr("components.study.GeoImages.credit"), { join: [selected.credit, selected.license].filter(Boolean).join(', ') })}</span>
          )}
          {selected.creditUrl && (
            <a href={selected.creditUrl} target="_blank" rel="noopener noreferrer" className="bs-link inline-flex items-center gap-1 text-[12.5px]">{tr("components.study.GeoImages.bekijk-bron")}<ExternalLink size={12} aria-hidden />
            </a>
          )}
        </div>

        {/* Thumbnail strip for quick jumping */}
        {hasMultiple && (
          <div className="mt-4 flex gap-1.5 overflow-x-auto border-t border-line pt-3.5">
            {images.map((img, i) => (
              <button
                key={`${img.id}-${i}`}
                type="button"
                onClick={() => onSelect(i)}
                aria-label={tr("components.study.GeoImages.toon", { placeName: placeLabel(img.placeName) })}
                aria-current={i === index}
                className={cn('h-[42px] w-14 flex-none overflow-hidden rounded-[8px] border-2 bg-line-soft', i === index ? 'border-teal' : 'border-transparent hover:border-line-strong')}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={thumbSrc(img, 128)}
                  alt=""
                  width={56}
                  height={42}
                  loading="lazy"
                  decoding="async"
                  className="block h-full w-full object-cover"
                  onError={e => { (e.currentTarget as HTMLImageElement).src = imgSrc(img); }}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function GeoImages({ book, chapter, className, variant = 'grid', fallbackToBook = false }: GeoImagesProps) {
  const { t } = useTranslation('study');
  const [images, setImages]   = useState<GeoImage[]>([]);
  const [scope, setScope]     = useState<'chapter' | 'book'>('chapter');
  const [loading, setLoading] = useState(Boolean(book && chapter));
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [mounted, setMounted]   = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!book || !chapter) return;
    setLoading(true);
    setImages([]);

    fetch(`/api/geo/images?book=${encodeURIComponent(book)}&chapter=${chapter}${fallbackToBook ? '&fallback=book' : ''}`)
      .then(r => r.ok ? r.json() : { images: [] })
      .then(data => {
        const list: GeoImage[] = data.images || [];
        // The panel (study flow, step 3) caps at 5. More than that and the
        // grid of thumbnails plus their lightbox makes the whole page lag;
        // 5 is scannable and stays smooth.
        setImages(variant === 'panel' ? list.slice(0, 5) : list);
        setScope(data.scope === 'book' ? 'book' : 'chapter');
      })
      .catch(() => setImages([]))
      .finally(() => setLoading(false));
  }, [book, chapter, fallbackToBook, variant]);

  const goPrev = useCallback(() => {
    setActiveIndex(i => {
      if (i === null || images.length === 0) return i;
      return (i - 1 + images.length) % images.length;
    });
  }, [images.length]);

  const goNext = useCallback(() => {
    setActiveIndex(i => {
      if (i === null || images.length === 0) return i;
      return (i + 1) % images.length;
    });
  }, [images.length]);

  // Keyboard handlers: Escape closes, arrows navigate
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, goPrev, goNext]);

  if (loading) {
    if (variant === 'panel') {
      return (
        <div className="grid grid-cols-2 gap-2">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="rounded-lg border border-gray-100 dark:border-border overflow-hidden">
              <div className="animate-pulse bg-gray-100 dark:bg-secondary" style={{ height: 78 }} />
              <div className="p-2">
                <div className="h-2 rounded animate-pulse bg-gray-100 dark:bg-secondary w-3/4" />
              </div>
            </div>
          ))}
        </div>
      );
    }
    if (variant === 'strip') {
      return (
        <div className={STRIP}>
          {[1, 2, 3, 4].map(i => (
            <div key={i} className={s.pic}>
              <span className={s.sk} style={{ height: 58, borderRadius: 0 }} />
              <div className="px-2 pb-1.5 pt-[5px]"><span className={s.sk} style={{ height: 10, margin: '4px 0', width: '70%' }} /></div>
            </div>
          ))}
        </div>
      );
    }
    return (
      <div className={className}>
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-4 h-4" style={{ color: '#0D9488' }} />
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{tr("components.study.GeoImages.locaties-in-dit-hoofdstuk")}</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="rounded-xl border border-gray-100 dark:border-border overflow-hidden">
              <div className="bg-gray-100 dark:bg-secondary animate-pulse" style={{ height: 110 }} />
              <div className="p-3 space-y-1.5">
                <div className="h-2.5 bg-gray-100 dark:bg-secondary rounded animate-pulse w-3/4" />
                <div className="h-2 bg-gray-100 dark:bg-secondary rounded animate-pulse w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (images.length === 0 && !loading) {
    if (variant === 'panel') {
      return (
        <p className="text-[12px] text-gray-400 dark:text-muted-foreground italic">{rich(tr("components.study.GeoImages.geen-locatieafbeeldingen-bij"), { book: bookLabel(book) })}</p>
      );
    }
    if (variant === 'strip') {
      return <p className={cn('bs-small', STRIP)}>{tr("components.study.GeoImages.geen-locatieafbeeldingen-gevonden-voor-dit-hoofd")}</p>;
    }
    return null;
  }

  /* ── Panel variant - the study flow's right column ─────────── */
  if (variant === 'panel') {
    return (
      <>
        <p className="mb-2 text-[12px] text-les-faint">
          {scope === 'book'
            ? tr("components.study.GeoImages.geen-locaties-in-dit-hoofdstuk-dit", { book: bookLabel(book) })
            : tr("components.study.GeoImages.plaatsen-die-in-voorkomen", { book: bookLabel(book), chapter: chapter })}
        </p>
        <div className="grid grid-cols-2 gap-[11px]">
          {images.map((image, index) => (
            <button
              key={`${image.id}-${index}`}
              onClick={() => setActiveIndex(index)}
              className="group overflow-hidden rounded-[12px] border border-les-card-line bg-les-card text-left transition-colors hover:border-teal"
            >
              <div className="overflow-hidden bg-les-input" style={{ height: 132 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={thumbSrc(image, 384)}
                  alt={placeLabel(image.placeName)}
                  width={320}
                  height={156}
                  loading="lazy"
                  decoding="async"
                  className="group-hover:scale-105"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.3s' }}
                  onError={e => { (e.currentTarget as HTMLImageElement).src = imgSrc(image); }}
                />
              </div>
              <div className="px-[13px] py-[10px]">
                <p className="truncate text-[13px] font-bold text-les-ink">{placeLabel(image.placeName)}</p>
                {image.verses?.[0] && (
                  <p className="truncate text-[11.5px] text-les-faint">{image.verses[0]}</p>
                )}
              </div>
            </button>
          ))}
        </div>

        {activeIndex !== null && mounted && createPortal(
          <LightboxContent
            images={images}
            index={activeIndex}
            onClose={() => setActiveIndex(null)}
            onPrev={goPrev}
            onNext={goNext}
            onSelect={setActiveIndex}
          />,
          document.body
        )}
      </>
    );
  }

  /* ── Strip variant ─────────────────────────────────────────── */
  if (variant === 'strip') {
    return (
      <>
        <div className={cn(STRIP, s.in)}>
          {images.map((image, index) => (
            <button key={`${image.id}-${index}`} type="button" onClick={() => setActiveIndex(index)} aria-label={placeLabel(image.placeName)} className={s.pic}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={thumbSrc(image, 256)}
                alt=""
                width={88}
                height={58}
                loading="lazy"
                decoding="async"
                className="block h-[58px] w-full bg-line-soft object-cover"
                onError={e => { (e.currentTarget as HTMLImageElement).src = imgSrc(image); }}
              />
              <span className="bs-trunc block px-2 pb-1.5 pt-[5px] text-[12px] font-semibold text-ink">{placeLabel(image.placeName)}</span>
            </button>
          ))}
        </div>

        {activeIndex !== null && mounted && createPortal(
          <LightboxContent
            images={images}
            index={activeIndex}
            onClose={() => setActiveIndex(null)}
            onPrev={goPrev}
            onNext={goNext}
            onSelect={setActiveIndex}
          />,
          document.body
        )}
      </>
    );
  }

  /* ── Grid variant (default) ────────────────────────────────── */
  const lightbox = activeIndex !== null && mounted
    ? createPortal(
        <LightboxContent
          images={images}
          index={activeIndex}
          onClose={() => setActiveIndex(null)}
          onPrev={goPrev}
          onNext={goNext}
          onSelect={setActiveIndex}
        />,
        document.body,
      )
    : null;

  return (
    <>
      <div className={className}>
        {/* Section header */}
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-4 h-4 flex-shrink-0" style={{ color: '#0D9488' }} />
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            {t('geo_images.locations_in_book_chapter', { book, chapter })}
          </span>
        </div>

        {/* Image grid */}
        <div className="grid grid-cols-2 gap-3">
          {images.map((image, index) => (
            <button
              key={`${image.id}-${index}`}
              onClick={() => setActiveIndex(index)}
              className="group text-left rounded-xl overflow-hidden border border-gray-100 bg-white dark:border-border dark:bg-card shadow-sm hover:shadow-md transition-shadow focus:outline-none"
            >
              <div className="bg-[#F3F4F6] dark:bg-secondary" style={{ height: 110, overflow: 'hidden' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={thumbSrc(image, 384)}
                  alt={placeLabel(image.placeName)}
                  width={480}
                  height={220}
                  loading="lazy"
                  decoding="async"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    transition: 'transform 0.3s',
                  }}
                  className="group-hover:scale-105"
                  onError={e => { (e.currentTarget as HTMLImageElement).src = imgSrc(image); }}
                />
              </div>
              {/* Caption */}
              <div style={{ padding: '8px 12px 10px' }}>
                <p className="text-[#111827] dark:text-foreground" style={{ fontSize: 12, fontWeight: 600, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis', margin: 0 }}>
                  {placeLabel(image.placeName)}
                </p>
                {image.description && (
                  <p className="text-[#9CA3AF] dark:text-muted-foreground" style={{ fontSize: 11, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis', marginTop: 2 }}>
                    {image.description}
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightbox}
    </>
  );
}

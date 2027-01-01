'use client';

import { tr } from "../../lib/i18n";
import { BookOpen, ChevronDown } from 'lucide-react';
import { BANNER, BANNER_CLIP, BannerPhoto } from './BannerSurface';

const FOCUS = 'outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white';

/** The banner above the path: it opens the choice of a book, the book on the right the guide. */
export default function TopCard({
  eyebrow,
  title,
  image,
  onChoose,
  onGuide,
}: {
  eyebrow: string;
  title: string;
  image: string;
  onChoose: () => void;
  onGuide: () => void;
}) {
  return (
    // Below lg the whole page scrolls; there the banner stays in view above the path.
    <div data-path-banner className={`${BANNER} !flex max-lg:!sticky max-lg:top-[-26px] max-lg:z-10 max-md:top-[-20px] md:h-[116px]`} style={BANNER_CLIP}>
      <BannerPhoto image={image} />
      <button
        type="button"
        onClick={onChoose}
        aria-label={tr("components.learn.TopCard.ander-bijbelboek-kiezen", { eyebrow: eyebrow, title: title })}
        className={`relative flex min-w-0 flex-1 items-center gap-3.5 rounded-l-[18px] px-4 py-4 text-left hover:bg-white/5 md:py-0 md:pl-6 md:pr-5 ${FOCUS}`}
      >
        <span className="min-w-0 flex-1">
          <span className="block text-[11px] font-bold uppercase leading-[1.5] tracking-[.08em] opacity-90 md:text-[12px]">{eyebrow}</span>
          <span className="mt-[3px] block truncate text-[18px] font-bold leading-[1.2] md:mt-1 md:text-[24px]">{title}</span>
        </span>
        <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-white/20 md:h-8 md:w-8">
          <ChevronDown size={18} strokeWidth={2.6} />
        </span>
      </button>
      <button
        type="button"
        onClick={onGuide}
        aria-label={tr("components.learn.TopCard.over-deze-les")}
        className={`relative flex w-[58px] flex-none items-center justify-center rounded-r-[18px] border-l-2 border-[rgba(8,63,58,.5)] hover:bg-white/10 md:w-[76px] ${FOCUS}`}
      >
        <BookOpen className="h-[23px] w-[23px] md:h-7 md:w-7" strokeWidth={2.2} />
      </button>
    </div>
  );
}

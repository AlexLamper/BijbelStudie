'use client';

import { BookOpen } from 'lucide-react';
import { BANNER, BANNER_CLIP, BannerPhoto } from './BannerSurface';

/** The low banner above the path; the book on the right opens the guide. */
export default function TopCard({
  eyebrow,
  title,
  image,
  onGuide,
}: {
  eyebrow: string;
  title: string;
  image: string;
  onGuide: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onGuide}
      aria-label={`${eyebrow}, ${title}. Over deze les`}
      className={`${BANNER} !flex`}
      style={BANNER_CLIP}
    >
      <BannerPhoto image={image} />
      <span className="relative min-w-0 flex-1 px-4 py-4">
        <span className="block text-[11px] font-bold uppercase tracking-[0.08em] opacity-90">{eyebrow}</span>
        <span className="mt-[3px] block truncate text-[18px] font-bold">{title}</span>
      </span>
      <span className="relative flex w-[58px] flex-none items-center justify-center border-l-2 border-[rgba(8,63,58,.5)]">
        <BookOpen size={23} strokeWidth={2.2} />
      </span>
    </button>
  );
}

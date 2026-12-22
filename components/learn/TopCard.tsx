'use client';

import { BookOpen } from 'lucide-react';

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
      className="relative mb-[5px] flex w-full flex-none overflow-hidden rounded-[18px] bg-[#0F766E] text-left text-white shadow-[0_5px_0_#0a4f49] outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
      // The shadow is the edge below the card, so it may not be clipped off.
      style={{ clipPath: 'inset(0 0 -5px 0 round 18px)' }}
    >
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="" className="absolute right-0 top-0 h-full w-[60%] object-cover" />
      ) : null}
      <span className="absolute inset-0 bg-[linear-gradient(90deg,#0F766E_42%,rgba(15,118,110,.55)_75%,rgba(15,118,110,.2))]" />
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

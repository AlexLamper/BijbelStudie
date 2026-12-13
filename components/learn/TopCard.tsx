'use client';

import Link from 'next/link';
import { BookOpen } from 'lucide-react';

/** The banner above the path: which lesson, over the study's own photo. */
export default function TopCard({
  eyebrow,
  title,
  image,
  done,
  total,
  explainHref,
}: {
  eyebrow: string;
  title: string;
  image: string;
  done: number;
  total: number;
  explainHref: string;
}) {
  return (
    <div className="relative flex-none overflow-hidden rounded-[18px] bg-[#0F766E] text-white shadow-[0_5px_0_#0a4f49]">
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="" className="absolute right-0 top-0 h-full w-[60%] object-cover" />
      ) : null}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#0F766E_42%,rgba(15,118,110,.55)_75%,rgba(15,118,110,.2))]" />
      <div className="relative px-4 pb-4 pt-3.5">
        <div className="text-[11px] font-bold uppercase tracking-[0.08em] opacity-90">{eyebrow}</div>
        <div className="mb-3 mt-0.5 text-[19px] font-bold">{title}</div>
        <div className="flex items-center gap-2.5">
          {total <= 14 ? (
            <div className="flex flex-1 gap-1" role="img" aria-label={`${done} van ${total} lessen klaar`}>
              {Array.from({ length: total }, (_, i) => (
                <div key={i} className={`h-1.5 flex-1 rounded-full ${i < done ? 'bg-white' : i === done ? 'bg-[#99f6e4]' : 'bg-white/30'}`} />
              ))}
            </div>
          ) : (
            // Long studies (a bible book): one bar, fifty segments say nothing.
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/30" role="img" aria-label={`${done} van ${total} lessen klaar`}>
              <div className="h-full rounded-full bg-white" style={{ width: `${Math.round((done / total) * 100)}%` }} />
            </div>
          )}
          <Link href={explainHref} className="flex h-[34px] flex-none items-center gap-1.5 rounded-[10px] bg-white px-3 text-[13px] font-bold text-[#0F766E] no-underline">
            <BookOpen size={15} />
            Uitleg
          </Link>
        </div>
      </div>
    </div>
  );
}

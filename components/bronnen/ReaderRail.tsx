"use client";

import { tr, rich } from "../../lib/i18n";
import Link from "next/link";
import { sectionPath } from "../../lib/content/bronnen/catalog";
import { readCount } from "../../lib/content/bronnen/progress";
import { useBronProgress } from "./useBronProgress";

/**
 * The reader's right rail: every section as a number (read ones dimmed, the
 * current one filled), the titles around the current section, and the
 * source line.
 */
export function ReaderRail({
  slug,
  sections,
  current,
  credit,
}: {
  slug: string;
  sections: { id: string; kicker: string; title: string | null }[];
  current: number;
  credit: string;
}) {
  const progress = useBronProgress();
  const ids = sections.map(s => s.id);
  const read = new Set(progress.read[slug] ?? []);
  const count = readCount(progress, slug, ids);

  // Two before, one after: "4–7" around 6, shifted inward at either end.
  const start = Math.max(0, Math.min(current - 2, sections.length - 4));
  const near = sections.slice(start, start + 4);

  return (
    <aside aria-label={tr("components.bronnen.ReaderRail.inhoud")} className="flex flex-col gap-3.5 lg:sticky lg:top-0 lg:self-start">
      {sections.length > 1 && (
        <nav aria-labelledby="rail-inhoud" className="bs-card !p-4">
          <div className="mb-2.5 flex items-baseline justify-between gap-2">
            <p id="rail-inhoud" className="bs-h3">{tr("components.bronnen.ReaderRail.inhoud")}</p>
            <span className="bs-small bs-num">
              {rich(tr("components.bronnen.ReaderRail.gelezen"), { count: count, sections: sections.length })}</span>
          </div>
          <ol className="grid grid-cols-6 gap-[5px]">
            {sections.map((s, i) => {
              const isCurrent = i === current;
              const isDone = read.has(s.id);
              return (
                <li key={s.id}>
                  <Link
                    href={sectionPath(slug, s.id)}
                    aria-current={isCurrent ? "page" : undefined}
                    aria-label={`${s.title ? `${s.kicker} · ${s.title}` : s.kicker}${isDone ? tr("components.bronnen.ReaderRail.gelezen-2") : ""}`}
                    title={s.title ? `${s.kicker} · ${s.title}` : s.kicker}
                    className={`bs-num flex items-center justify-center rounded-[10px] text-[13px] font-bold no-underline transition-colors ${
                      isCurrent
                        ? "mb-0.5 h-8 bg-[#0D9488] text-white shadow-[0_3px_0_var(--teal-edge)]"
                        : isDone
                          ? "h-[34px] bg-[var(--teal-tint)] text-[color:var(--accent-ink)]"
                          : "h-[34px] text-ink-body hover:bg-[var(--line-soft)]"
                    }`}
                  >
                    {i + 1}
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>
      )}

      {near.length > 1 && (
        <nav aria-labelledby="rail-dit-deel" className="bs-card !p-2">
          <p id="rail-dit-deel" className="bs-h3 px-2.5 pb-1.5 pt-2">{tr("components.bronnen.ReaderRail.dit-deel")}</p>
          <ol className="flex flex-col gap-0.5">
            {near.map((s, j) => {
              const isCurrent = start + j === current;
              return (
                <li key={s.id}>
                  <Link
                    href={sectionPath(slug, s.id)}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`block rounded-[11px] px-2.5 py-2 no-underline transition-colors ${
                      isCurrent ? "bg-[var(--teal-tint)]" : "hover:bg-[var(--line-soft)]"
                    }`}
                  >
                    <span
                      className={`block text-[12px] font-bold ${isCurrent ? "text-[color:var(--accent-ink)]" : "text-ink-muted"}`}
                    >
                      {s.kicker}
                    </span>
                    {s.title && (
                      <span
                        className={`mt-0.5 line-clamp-2 block text-[13px] leading-snug ${
                          isCurrent ? "font-bold text-[color:var(--accent-ink)]" : "font-medium text-ink-body"
                        }`}
                      >
                        {s.title}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>
      )}

      <p className="bs-small px-1">{credit}</p>
    </aside>
  );
}

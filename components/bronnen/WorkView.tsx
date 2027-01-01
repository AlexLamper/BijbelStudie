"use client";

import { tr, rich } from "../../lib/i18n";
import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { PathArt } from "../learn/art/PathArt";
import { sectionPath } from "../../lib/content/bronnen/catalog";
import { pluralNoun } from "../../lib/content/bronnen/labels";
import { continueTarget, isRead, readCount } from "../../lib/content/bronnen/progress";
import { nounTitle, type ThemeRange } from "../../lib/content/bronnen/themes";
import type { WorkCard } from "../../lib/content/bronnen/view";
import { ProgressBar, artForWork, pct } from "./parts";
import { useBronProgress } from "./useBronProgress";

/**
 * /bronnen/<werk>: a compact header card (the work, its progress and the
 * "Verder" button), the theme navigation and a card per section. The theme
 * filter and the reader's progress apply in the browser; the static HTML
 * holds every section card under "Alle".
 */
export function WorkView({ work, themes }: { work: WorkCard; themes: ThemeRange[] }) {
  const progress = useBronProgress();
  const [themeIndex, setThemeIndex] = useState<number | null>(null);

  const ids = work.sections.map(s => s.id);
  const total = ids.length;
  const read = readCount(progress, work.slug, ids);
  const target = continueTarget(progress, work.slug, ids);
  const targetSection = target ? work.sections.find(s => s.id === target.id) : undefined;
  const currentId = target?.started ? target.id : null;

  const plural = pluralNoun(work.sectionNoun);
  const theme = themeIndex == null ? null : themes[themeIndex];
  const visible = theme ? work.sections.slice(theme.from, theme.to + 1) : work.sections;
  const visibleRead = visible.filter(s => isRead(progress, work.slug, s.id)).length;

  const button = !target
    ? { href: sectionPath(work.slug, ids[0]), label: tr("components.bronnen.WorkView.opnieuw-lezen") }
    : !target.started || !targetSection
      ? { href: sectionPath(work.slug, target.id), label: tr("components.bronnen.WorkView.begin-met-lezen") }
      : { href: sectionPath(work.slug, target.id), label: tr("components.bronnen.WorkView.verder-bij", { lowerCase: targetSection.kicker.toLowerCase() }) };

  const themeNav = themes.length > 0;
  const allLabel = tr("components.bronnen.WorkView.alle", { plural: plural });

  return (
    <>
      <header className="bs-card flex flex-wrap items-center gap-5 !px-5 !py-[18px]">
        <PathArt name={artForWork(work.slug)} size={136} />
        <div className="min-w-0 flex-[1_1_380px] max-sm:basis-full">
          <h1 className="bs-h1">{work.title}</h1>
          <p className="bs-meta mt-px">{[work.author, work.year, work.countLabel].filter(Boolean).join(" · ").replace(/–/g, "-")}</p>
          <p className="bs-body mt-1.5 max-w-[620px]">{work.description}</p>
        </div>
        <div className="w-full flex-none sm:w-[210px]">
          <div className="mb-1.5 flex justify-between gap-3">
            <span className="bs-meta">{tr("components.bronnen.WorkView.gelezen")}</span>
            <span className="bs-meta bs-num font-bold" aria-label={tr("components.bronnen.WorkView.van-gelezen", { read: read, total: total })}>
              {read} / {total}
            </span>
          </div>
          <ProgressBar value={pct(read, total)} className="mb-3" />
          <Link href={button.href} className="bs-btn bs-btn-p bs-btn-full no-underline">
            {button.label}
          </Link>
        </div>
      </header>

      <div className={`mt-[22px] grid items-start gap-[22px] ${themeNav ? "lg:grid-cols-[230px_minmax(0,1fr)]" : ""}`}>
        {themeNav && (
          <nav aria-label={tr("components.bronnen.WorkView.thema-s")} className="min-w-0 lg:sticky lg:top-0">
            {/* Phones and tablets: one scrolling row of chips. */}
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:hidden">
              {[{ label: allLabel }, ...themes].map((t, i) => {
                const active = themeIndex === (i === 0 ? null : i - 1);
                return (
                  <button
                    key={t.label}
                    type="button"
                    aria-pressed={active}
                    className={active ? "bs-chip bs-on flex-none" : "bs-chip flex-none"}
                    onClick={() => setThemeIndex(i === 0 ? null : i - 1)}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
            <ul className="bs-card hidden !p-2 lg:block">
              <ThemeRow label={allLabel} range={`${total}`} active={themeIndex == null} onClick={() => setThemeIndex(null)} />
              {themes.map((t, i) => (
                <ThemeRow key={t.label} label={t.label} range={t.range.replace(/–/g, "-")} active={themeIndex === i} onClick={() => setThemeIndex(i)} />
              ))}
            </ul>
          </nav>
        )}

        <section aria-labelledby="onderdelen" className="min-w-0">
          <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <h2 id="onderdelen" className="bs-h2">
              {theme ? theme.label : allLabel}
            </h2>
            <span className="bs-meta bs-num">
              {rich(tr("components.bronnen.WorkView.van-gelezen-2"), { plural: theme ? `${nounTitle(work.sectionNoun)} ${theme.range.replace(/–/g, "-")}` : `${total} ${plural}`, visibleRead: visibleRead, visible: visible.length })}</span>
          </div>
          <ol className="grid gap-3.5 [grid-template-columns:repeat(auto-fill,minmax(260px,1fr))]">
            {visible.map(section => {
              const done = isRead(progress, work.slug, section.id);
              const current = section.id === currentId;
              return (
                <li key={section.id} className="flex min-w-0">
                  <Link
                    href={sectionPath(work.slug, section.id)}
                    aria-current={current ? "step" : undefined}
                    className={`bs-tile group !flex w-full flex-col no-underline ${current ? "bs-on" : ""}`}
                  >
                    <span className="flex min-h-[22px] items-center justify-between gap-2">
                      <span className={`bs-eyebrow bs-trunc min-w-0 ${current ? "" : "!text-ink-muted"}`}>
                        {section.kicker}
                      </span>
                      {current ? (
                        <span className="bs-tag bs-teal flex-none">{tr("components.bronnen.WorkView.verder-lezen")}</span>
                      ) : done ? (
                        <span className="inline-flex flex-none items-center gap-1 text-[12px] font-bold text-[color:var(--accent-ink)]">
                          <Check size={14} strokeWidth={3} aria-hidden />{tr("components.bronnen.WorkView.gelezen")}</span>
                      ) : null}
                    </span>
                    {section.title && (
                      <span className="bs-h3 mt-1 line-clamp-2 text-ink group-hover:text-[color:var(--accent-ink)]">
                        {section.title}
                      </span>
                    )}
                    {section.opening && (
                      <span className="bs-meta mt-[5px] line-clamp-2 font-lora !leading-[1.55]">{section.opening}</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </>
  );
}

function ThemeRow({
  label,
  range,
  active,
  onClick,
}: {
  label: string;
  range: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        className={active ? "bs-nav-row bs-on w-full text-left" : "bs-nav-row w-full text-left"}
      >
        <span className="min-w-0 flex-1">{label}</span>
        <span className="bs-small bs-num flex-none !text-inherit opacity-85">{range}</span>
      </button>
    </li>
  );
}

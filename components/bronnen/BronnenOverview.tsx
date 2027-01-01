"use client";

import { tr } from "../../lib/i18n";
import { useState } from "react";
import Link from "next/link";
import { LayoutGrid, List } from "lucide-react";
import { PathArt } from "../learn/art/PathArt";
import { workPath } from "../../lib/content/bronnen/catalog";
import { readCount } from "../../lib/content/bronnen/progress";
import type { BronGroup } from "../../lib/content/bronnen/types";
import type { WorkCard } from "../../lib/content/bronnen/view";
import { DoneTag, ProgressBar, WorkProgressMark, artForWork, pct } from "./parts";
import { useBronPref, useBronProgress } from "./useBronProgress";

/**
 * /bronnen main column: filter chips, the grid/list switch and the works per
 * group. Server-rendered with "Alles" and the grid, so the full catalogue is
 * in the static HTML; the filter and the reader's progress apply in the browser.
 */

export interface OverviewGroup {
  id: BronGroup;
  label: string;
  /** The chip's shorter name. */
  chip: string;
  description: string;
}

type Filter = "alles" | BronGroup;

export function BronnenOverview({ groups, works }: { groups: OverviewGroup[]; works: WorkCard[] }) {
  const progress = useBronProgress();
  const [filter, setFilter] = useState<Filter>("alles");
  const [view, setView] = useBronPref("view", "grid");
  const list = view === "list";

  const present = groups
    .map(group => ({ ...group, works: works.filter(w => w.group === group.id) }))
    .filter(group => group.works.length > 0);
  const shown = present.filter(group => filter === "alles" || group.id === filter);

  const readOf = (work: WorkCard) =>
    readCount(
      progress,
      work.slug,
      work.sections.map(s => s.id),
    );

  const chips: { id: Filter; label: string; count: number }[] = [
    { id: "alles", label: tr("components.bronnen.BronnenOverview.alles"), count: works.length },
    ...present.map(g => ({ id: g.id, label: g.chip, count: g.works.length })),
  ];

  return (
    <div className="min-w-0">
      <div className="mb-[22px] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label={tr("components.bronnen.BronnenOverview.filter-op-soort")}>
          {chips.map(chip => (
            <button
              key={chip.id}
              type="button"
              className={filter === chip.id ? "bs-chip bs-on" : "bs-chip"}
              aria-pressed={filter === chip.id}
              onClick={() => setFilter(chip.id)}
            >
              {chip.label}
              <span className="bs-num opacity-75">{chip.count}</span>
            </button>
          ))}
        </div>
        <div role="group" aria-label={tr("components.bronnen.BronnenOverview.weergave")} className="bs-seg">
          {(
            [
              { value: "grid", label: tr("components.bronnen.BronnenOverview.rasterweergave"), Icon: LayoutGrid },
              { value: "list", label: tr("components.bronnen.BronnenOverview.lijstweergave"), Icon: List },
            ] as const
          ).map(({ value, label, Icon }) => {
            const active = (value === "list") === list;
            return (
              <button
                key={value}
                type="button"
                className={active ? "bs-on" : ""}
                aria-pressed={active}
                aria-label={label}
                title={label}
                onClick={() => setView(value)}
              >
                <Icon size={16} aria-hidden />
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-7">
        {shown.map(group => (
          <section key={group.id} aria-labelledby={`groep-${group.id}`}>
            <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
              <h2 id={`groep-${group.id}`} className="bs-h2">
                {group.label}
              </h2>
              <p className="bs-meta">{group.description}</p>
            </div>

            {list ? (
              <ul className="bs-card bs-rows bs-a-rise overflow-hidden !p-0">
                {group.works.map(work => (
                  <li key={work.slug}>
                    <Link
                      href={workPath(work.slug)}
                      className="group flex items-center gap-4 py-[9px] pl-3.5 pr-[18px] no-underline transition-colors hover:bg-[var(--surface-sunken)]"
                    >
                      <PathArt name={artForWork(work.slug)} size={50} ground={false} still />
                      <span className="min-w-0 flex-1">
                        <span className="bs-h3 bs-trunc block text-ink group-hover:text-[color:var(--accent-ink)]">
                          {work.title}
                        </span>
                        <span className="bs-small bs-trunc block">{byline(work)}</span>
                      </span>
                      <span className="bs-small hidden flex-none sm:block">{work.countLabel}</span>
                      <span className="flex w-[104px] flex-none justify-end">
                        <WorkProgressMark read={readOf(work)} total={work.sections.length} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="grid gap-3.5 [grid-template-columns:repeat(auto-fill,minmax(250px,1fr))]">
                {group.works.map(work => {
                  const read = readOf(work);
                  const total = work.sections.length;
                  const busy = read > 0 && read < total;
                  return (
                    <Link
                      key={work.slug}
                      href={workPath(work.slug)}
                      className="bs-tile bs-a-rise group !flex min-w-0 flex-col no-underline"
                    >
                      <PathArt name={artForWork(work.slug)} size={136} className="mx-auto mb-2.5" />
                      <span className="bs-h2 block text-ink group-hover:text-[color:var(--accent-ink)]">{work.title}</span>
                      <span className="bs-meta mt-0.5 block">{byline(work)}</span>
                      <span className="bs-body mb-3 mt-1.5 line-clamp-2">{work.description}</span>
                      <span className="mt-auto flex min-h-[22px] items-center justify-between gap-2.5">
                        <span className="bs-small bs-trunc bs-num">{work.countLabel}</span>
                        {busy && (
                          <span className="bs-small bs-num font-bold" aria-label={tr("components.bronnen.BronnenOverview.gelezen", { total: pct(read, total) })}>
                            {pct(read, total)}%
                          </span>
                        )}
                        {total > 0 && read >= total && <DoneTag />}
                      </span>
                      {busy && <ProgressBar value={pct(read, total)} className="mt-1.5" />}
                    </Link>
                  );
                })}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}

function byline(work: WorkCard): string {
  return [work.author, work.year].filter(Boolean).join(" · ").replace(/–/g, "-");
}

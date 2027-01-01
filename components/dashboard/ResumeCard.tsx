"use client"

import { refLabel } from "../../lib/i18n/books";
import { tr } from "../../lib/i18n";
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import type { DashboardResume, ResumeItem } from "../../lib/resumeTypes"

/**
 * "Waar je gebleven was": the banner first on the dashboard. The app's
 * continue_study_card.dart.
 *
 * The whole banner continues; "Verder" is the label on it that says so. The
 * data is the server's `DashboardResume.primary` (lib/dashboardResume.ts), so
 * web and app agree on the lesson or chapter. Nothing when there is nothing to
 * carry on with.
 */

export function ResumeCardSkeleton() {
  return <div aria-busy="true" className="skeleton-pulse h-[205px] flex-none rounded-[18px] bg-line" />
}

function parts(item: ResumeItem): { title: string; line: string } {
  if (item.kind === "chapter") {
    // "Genesis 4" -> "Genesis" and "Hoofdstuk 4".
    const m = /^(.*) (\d+)$/.exec(item.title)
    if (m) return { title: m[1], line: tr("components.dashboard.ResumeCard.hoofdstuk", { m: m[2] }) }
  }
  return { title: item.title, line: item.subtitle?.split(" · ").join(" - ") ?? "" }
}

export default function ResumeCard({ resume }: { resume: DashboardResume | null }) {
  const item = resume?.primary
  if (!item || item.kind === "start") return null
  const { title: rawTitle, line } = parts(item)
  const title = refLabel(rawTitle)
  const percent =
    item.kind === "study" && item.progress && item.progress.total > 0
      ? Math.round((item.progress.done / item.progress.total) * 100)
      : null

  return (
    <Link
      href={item.href}
      data-track={item.kind === "study" ? "study_resume" : "reading_resume"}
      aria-label={[tr("components.dashboard.ResumeCard.waar-je-gebleven-was"), title, line, tr("components.dashboard.ResumeCard.verder")].filter(Boolean).join(", ")}
      className="bs-banner h-[200px] flex-none no-underline outline-none transition-transform focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 active:translate-y-[3px] motion-reduce:transition-none"
    >
      {item.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={item.imageUrl} alt="" className="bs-ph w-[72%] object-[50%_36%]" />
      ) : null}
      <span className="bs-fade bg-[linear-gradient(90deg,#0F766E_29%,rgba(15,118,110,.62)_56%,rgba(15,118,110,.2)_82%,rgba(15,118,110,.06))]" />
      <span className="relative flex min-w-0 flex-1 flex-col pb-5 pl-6 pr-[22px] pt-5 max-md:px-4">
        <span className="text-[13px] font-semibold text-[#CCFBF1]">{tr("components.dashboard.ResumeCard.waar-je-gebleven-was")}</span>
        <span className="bs-h1 bs-trunc mt-0.5">{title}</span>
        {line ? <span className="bs-trunc text-[14.5px] font-semibold">{line}</span> : null}
        <span className="flex-1" />
        <span className="flex items-center gap-[18px]">
          <span className="flex min-w-0 flex-1 items-center gap-2.5">
            {percent !== null && (
              <>
                <span className="h-2.5 max-w-[420px] flex-1 overflow-hidden rounded-full bg-white/30">
                  <span className="block h-full rounded-full bg-white" style={{ width: `${percent}%` }} />
                </span>
                <span className="bs-num text-[13px] font-bold">{percent}%</span>
              </>
            )}
          </span>
          <span className="bs-btn flex-none bg-white text-[#0F766E] shadow-[0_4px_0_rgba(8,63,58,.6)]">{tr("components.dashboard.ResumeCard.verder-2")}<ChevronRight size={19} strokeWidth={2.6} aria-hidden />
          </span>
        </span>
      </span>
    </Link>
  )
}

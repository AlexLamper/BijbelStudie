"use client"

import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { BANNER, BANNER_CLIP, BannerPhoto } from "../learn/BannerSurface"
import type { DashboardResume, ResumeItem } from "../../lib/resumeTypes"

/**
 * "Waar je gebleven was": the banner that says where the reader is, first on
 * the dashboard, in the look of the banner above the learning path. The app's
 * continue_study_card.dart.
 *
 * The whole banner continues; "Verder" is the label on it that says so. The
 * data is the server's `DashboardResume.primary` (lib/dashboardResume.ts), so
 * web and app agree on the lesson or chapter. Nothing when there is nothing to
 * carry on with.
 */

export function ResumeCardSkeleton() {
  return <div aria-busy="true" className="skeleton-pulse mb-[5px] h-[112px] flex-none rounded-[18px] bg-line" />
}

/** A segment per lesson, or one bar for a long study, where fifty segments say nothing. */
function LessonBar({ done, total }: { done: number; total: number }) {
  if (total > 14) {
    return (
      <span className="block h-1.5 overflow-hidden rounded-full bg-white/30">
        <span className="block h-full rounded-full bg-white" style={{ width: `${(done / total) * 100}%` }} />
      </span>
    )
  }
  return (
    <span className="flex gap-1">
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={`h-1.5 flex-1 rounded-full ${i < done ? "bg-white" : i === done ? "bg-[#99F6E4]" : "bg-white/30"}`} />
      ))}
    </span>
  )
}

function parts(item: ResumeItem): { title: string; line: string } {
  if (item.kind === "chapter") {
    // "Genesis 4" -> "Genesis" and "Hoofdstuk 4".
    const m = /^(.*) (\d+)$/.exec(item.title)
    if (m) return { title: m[1], line: `Hoofdstuk ${m[2]}` }
  }
  // "Les 6 van 50 · Gerechtvaardigd door geloof" -> "Les 6 van 50".
  return { title: item.title, line: item.subtitle?.split(" · ")[0].trim() ?? "" }
}

export default function ResumeCard({ resume }: { resume: DashboardResume | null }) {
  const item = resume?.primary
  if (!item || item.kind === "start") return null
  const { title, line } = parts(item)
  const progress = item.kind === "study" && item.progress && item.progress.total > 0 ? item.progress : null

  return (
    <Link
      href={item.href}
      data-track={item.kind === "study" ? "study_resume" : "reading_resume"}
      aria-label={["Waar je gebleven was", title, line, "Verder"].filter(Boolean).join(", ")}
      className={`${BANNER} transition-transform active:scale-[0.99] motion-reduce:transition-none`}
      style={BANNER_CLIP}
    >
      <BannerPhoto image={item.imageUrl ?? ""} />
      <span className="relative block px-4 py-3.5 md:px-5 md:py-4">
        <span className="block text-[12.5px] font-semibold text-[#CCFBF1]">Waar je gebleven was</span>
        <span className="mt-0.5 line-clamp-2 pr-9 text-[19px] font-bold leading-[1.25] md:text-[21px]">{title}</span>
        <span className="mt-2.5 flex items-center gap-4">
          <span className="min-w-0 flex-1">
            {line ? <span className="block truncate text-[13px] font-semibold">{line}</span> : null}
            {progress ? <span className="mt-2 block max-w-[420px]"><LessonBar {...progress} /></span> : null}
          </span>
          <span className="flex min-h-[42px] flex-none items-center gap-1 rounded-[12px] bg-white pl-4 pr-2.5 text-[15px] font-bold text-[#0F766E]">
            Verder <ChevronRight size={20} strokeWidth={2.4} />
          </span>
        </span>
      </span>
    </Link>
  )
}

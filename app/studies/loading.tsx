import { tr } from "../../lib/i18n";
import AppShell from "../../components/shell/AppShell"
import { Skeleton } from "../../components/kit/primitives"

/**
 * Shown while the route segment streams in, so a navigation lands on the page's
 * own shape instead of an empty frame. It unmounts as soon as the page
 * component mounts - nothing here holds it open.
 *
 * It draws the real shell, so the sidebar and the bar do not appear a beat
 * after the body: only the path and the cards beside it are grey.
 */
export default function StudiesLoading() {
  // `ownHeading`: no <h1> in the fallback. It also covers /studies/[id], and a
  // slow render there streamed this fallback's "Studies" h1 ahead of the
  // study's own - two h1s in the HTML a crawler reads. The real pages bring
  // their own heading.
  return (
    <AppShell title={tr("app.studies.loading.studie")} ownHeading>
      <div role="status" aria-label={tr("app.studies.loading.studies-laden")} className="flex gap-[22px] max-lg:flex-col">
        <div className="min-w-0 flex-1">
          <Skeleton className="h-[121px] rounded-[18px] max-md:h-[84px]" />
          <div className="mx-auto mt-[88px] flex w-[330px] max-w-full flex-col items-center gap-[30px]">
            <Skeleton className="h-[66px] w-[66px] rounded-full" />
            <Skeleton className="h-[138px] w-full rounded-card" />
            {[0, 1, 2].map(i => (
              <Skeleton key={i} className="h-[57px] w-[57px] rounded-full" />
            ))}
          </div>
        </div>
        <div className="flex w-[360px] flex-none flex-col gap-3.5 max-lg:hidden">
          <Skeleton className="h-[121px] rounded-card" />
          <Skeleton className="h-[167px] rounded-card" />
          <Skeleton className="h-[224px] rounded-card" />
          <Skeleton className="h-[207px] rounded-card" />
        </div>
      </div>
    </AppShell>
  )
}

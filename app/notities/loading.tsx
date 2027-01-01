import { tr } from "../../lib/i18n";
import AppShell from "../../components/shell/AppShell"
import { Skeleton } from "../../components/kit/primitives"

/**
 * Shown while the route segment streams in, so a navigation lands on the page's
 * own shape instead of an empty frame. It unmounts as soon as the page
 * component mounts - nothing here holds it open.
 */
export default function NotitiesLoading() {
  return (
    <AppShell title={tr("app.notities.loading.notities")}>
      <div role="status" aria-label={tr("app.notities.loading.notities-laden")} className="grid items-start gap-[22px] max-md:grid-cols-1 md:grid-cols-[minmax(0,1fr)_320px]">
        <Skeleton className="min-h-[640px] rounded-card max-md:min-h-[320px]" />
        <div className="flex min-w-0 flex-col gap-3.5 max-md:order-first">
          <Skeleton className="h-11 rounded-[12px]" />
          <Skeleton className="h-[280px] rounded-card" />
          <Skeleton className="h-[140px] rounded-card" />
        </div>
      </div>
    </AppShell>
  )
}

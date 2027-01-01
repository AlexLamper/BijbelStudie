import { tr } from "../../lib/i18n";
import AppShell from "../../components/shell/AppShell";
import { Skeleton } from "../../components/kit/primitives";

/**
 * Shown while the route segment streams in, so a navigation lands on the page's
 * own shape instead of an empty frame. It unmounts as soon as the page
 * component mounts - nothing here holds it open.
 *
 * It draws the real shell, so the sidebar and the bar do not appear a beat
 * after the body: only the two columns inside are grey.
 */
export default function DashboardLoading() {
  return (
    <AppShell title={tr("app.dashboard.loading.dashboard")}>
      <div
        role="status"
        aria-label={tr("app.dashboard.loading.dashboard-laden")}
        className="grid items-start gap-[22px] max-md:grid-cols-1 md:grid-cols-[minmax(0,1fr)_320px]"
      >
        <div className="flex min-w-0 flex-col gap-3.5">
          <Skeleton className="h-[205px] rounded-[18px]" />
          <Skeleton className="h-28 rounded-card" />
        </div>
        <aside className="flex min-w-0 flex-col gap-3.5">
          <Skeleton className="h-[340px] rounded-[18px]" />
          <Skeleton className="h-[158px] rounded-card" />
        </aside>
      </div>
    </AppShell>
  );
}

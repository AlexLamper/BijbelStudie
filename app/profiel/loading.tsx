import AppShell from "../../components/shell/AppShell"
import { Skeleton } from "../../components/kit/primitives"
import { ProfileStyles } from "../../components/profile/ui"

/**
 * Shown while the route segment streams in, so a navigation lands on the page's
 * own shape instead of an empty frame.
 */
export default function ProfielLoading() {
  return (
    <AppShell title="Profiel">
      <ProfileStyles />
      <div role="status" aria-label="Profiel laden" className="pr-grid">
        <div className="pr-col">
          <Skeleton className="h-[180px] !rounded-card" />
          <div className="pr-stats">
            {[0, 1, 2, 3].map(i => <Skeleton key={i} className="h-[86px] !rounded-card" />)}
          </div>
          <Skeleton className="h-[420px] !rounded-card" />
        </div>
        <div className="pr-col pr-side">
          <div className="pr-col">
            <Skeleton className="h-[230px] !rounded-card" />
            <Skeleton className="h-[160px] !rounded-card" />
            <Skeleton className="h-[110px] !rounded-card" />
          </div>
          <div className="pr-col">
            <Skeleton className="h-[190px] !rounded-card" />
            <Skeleton className="h-[230px] !rounded-card" />
          </div>
        </div>
      </div>
    </AppShell>
  )
}

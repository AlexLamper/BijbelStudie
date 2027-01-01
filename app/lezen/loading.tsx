import { tr } from "../../lib/i18n";
import AppShell from "../../components/shell/AppShell"
import { Skeleton } from "../../components/kit/primitives"

/**
 * Shown while the route segment streams in, so a navigation lands on the page's
 * own shape instead of an empty frame: the same two panes, toolbars and all, so
 * nothing moves when the reader arrives.
 */
export default function LezenLoading() {
  return (
    <AppShell title={tr("app.lezen.loading.lezen")} padded={false}>
      <div role="status" aria-label={tr("app.lezen.loading.bijbel-laden")} className="flex min-h-0 w-full flex-1 overflow-hidden bg-surface">
        <div className="flex min-w-0 flex-col max-lg:flex-1 lg:w-[51.22%]">
          <div className="flex h-16 flex-none items-center gap-2 border-b border-line px-4">
            <Skeleton className="h-9 w-9 flex-none rounded-[10px]" />
            <Skeleton className="h-9 w-9 flex-none rounded-[10px]" />
            <Skeleton className="h-9 w-[146px] rounded-[10px]" />
            <Skeleton className="h-9 w-[66px] flex-none rounded-[10px]" />
            <Skeleton className="h-9 w-9 flex-none rounded-[10px]" />
            <Skeleton className="h-9 w-[176px] rounded-[10px]" />
          </div>
          <div className="flex-1 px-[30px] pt-[62px] max-md:px-4">
            {[60, 85, 70, 90, 55, 78].map(width => (
              <div key={width} className="mb-[22px] flex gap-3">
                <Skeleton className="h-3.5 w-4 flex-none" />
                <span className="flex-1">
                  <Skeleton className="h-3.5 w-full" />
                  <span className="mt-[9px] block" style={{ width: `${width}%` }}><Skeleton className="h-3.5 w-full" /></span>
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col border-l border-line max-lg:hidden">
          <div className="flex h-16 flex-none items-center justify-between gap-3 border-b border-line px-4">
            {[0, 1, 2, 3, 4, 5].map(i => (
              <Skeleton key={i} className="h-3.5 w-[72px]" />
            ))}
          </div>
          <div className="flex-1 space-y-3 px-5 pt-[78px]">
            {[0, 1, 2, 3, 4, 5].map(i => (
              <Skeleton key={i} className="h-3.5 w-full" />
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  )
}

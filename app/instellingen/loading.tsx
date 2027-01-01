import { tr } from "../../lib/i18n";
import AppShell from "../../components/shell/AppShell"
import { Skeleton } from "../../components/kit/primitives"

/**
 * Shown while the route segment streams in, so a navigation lands on the page's
 * own shape instead of an empty frame. It unmounts as soon as the page
 * component mounts - nothing here holds it open.
 */
export default function InstellingenLoading() {
  return (
    <AppShell title={tr("app.instellingen.loading.instellingen")}>
      <div role="status" aria-label={tr("app.instellingen.loading.instellingen-laden")} className="flex min-h-full flex-col gap-[22px]">
        <Skeleton className="h-[46px] w-[470px] rounded-[12px] max-md:w-full" />
        <div className="flex min-h-0 flex-1 gap-[18px] max-md:flex-col">
          <div className="flex min-w-0 flex-1 flex-col gap-[18px]">
            <Skeleton className="h-[180px] !rounded-[16px]" />
            <Skeleton className="h-[240px] !rounded-[16px]" />
          </div>
          <aside className="flex w-[360px] flex-none flex-col gap-[18px] max-md:w-full">
            <Skeleton className="h-[240px] !rounded-[16px]" />
            <Skeleton className="h-[140px] !rounded-[16px]" />
          </aside>
        </div>
      </div>
    </AppShell>
  )
}

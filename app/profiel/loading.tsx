import AppShell from "../../components/shell/AppShell"
import { Skeleton } from "../../components/kit/primitives"
import { FeedSkeletonCard } from "../../components/profile/ActivityFeed"

/**
 * Shown while the route segment streams in, so a navigation lands on the page's
 * own shape instead of an empty frame. It unmounts as soon as the page
 * component mounts - nothing here holds it open.
 */
export default function ProfielLoading() {
  return (
    <AppShell title="Profiel">
      <div role="status" aria-label="Profiel laden" className="mx-auto w-full max-w-[1320px] pb-6 max-md:-mt-2">
        <div className="flex h-11 items-center pl-1">
          <Skeleton className="h-3 w-[74px]" />
        </div>
        <div className="mt-[10px] flex items-start gap-3 pl-1 lg:mt-2 lg:items-center lg:gap-10">
          <div className="min-w-0 flex-1">
            <Skeleton className="h-9 w-[70%] max-w-[320px] lg:h-14" />
            <Skeleton className="mt-3 h-[26px] w-[190px] max-w-full !rounded-full" />
          </div>
          <Skeleton className="h-24 w-24 flex-none !rounded-full sm:h-32 sm:w-32 lg:h-[168px] lg:w-[168px]" />
        </div>
        <div className="mt-[22px] grid grid-cols-3 gap-[10px] lg:mt-9 lg:gap-5">
          {[0, 1, 2].map(i => (
            <Skeleton key={i} className="h-[82px] !rounded-[14px] lg:h-[122px] lg:!rounded-[18px]" />
          ))}
        </div>
        <div className="mt-[22px] grid grid-cols-1 lg:mt-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:grid-rows-[auto_auto_1fr] lg:gap-x-5 xl:grid-cols-[minmax(0,1fr)_400px]">
          <Skeleton className="h-[106px] !rounded-card lg:h-[137px]" />
          <Skeleton className="mt-3 h-[82px] !rounded-card lg:mt-0 lg:h-[137px]" />
          <Skeleton className="mt-[22px] h-[250px] !rounded-card lg:col-start-2 lg:mt-9" />
          <div className="mt-[22px] space-y-3 lg:col-start-1 lg:row-span-2 lg:row-start-2 lg:mt-9 lg:space-y-4">
            <Skeleton className="h-6 w-[110px]" />
            <FeedSkeletonCard />
            <FeedSkeletonCard />
          </div>
          <div className="mt-[22px] space-y-[22px] lg:col-start-2 lg:mt-9 lg:space-y-9">
            <Skeleton className="h-[190px] !rounded-card" />
            <Skeleton className="h-[260px] !rounded-card" />
          </div>
        </div>
      </div>
    </AppShell>
  )
}

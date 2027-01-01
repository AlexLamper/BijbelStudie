import { tr, rich } from "../../../lib/i18n";
import { Skeleton } from "../../../components/kit/primitives"

/**
 * Shown while the route segment streams in, so a shared link lands on the
 * page's own shape instead of an empty frame. The page itself carries no app
 * shell - a visitor may have no account - so this repeats its ground, its top
 * bar and its column rather than borrowing AppShell.
 */
export default function PubliekProfielLoading() {
  return (
    <div className="min-h-screen bg-line-soft dark:bg-background">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex h-16 w-full max-w-[600px] items-center px-5">
          <span className="text-[15px] font-bold tracking-[-0.2px] text-ink">{rich(tr("app.gebruiker.id.loading.bijbel"), { span: <span style={{ color: "var(--logo-green)" }}>{tr("app.gebruiker.id.loading.studie")}</span> })}
          </span>
        </div>
      </header>
      <div
        role="status"
        aria-label={tr("app.gebruiker.id.loading.profiel-laden")}
        className="mx-auto flex w-full max-w-[600px] flex-col gap-[13px] px-5 pb-16 pt-5"
      >
        <Skeleton className="h-[250px] rounded-card" />
        <Skeleton className="h-[130px] rounded-card" />
        <Skeleton className="h-[200px] rounded-card" />
      </div>
    </div>
  )
}

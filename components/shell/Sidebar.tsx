"use client";

import { tr, rich } from "../../lib/i18n";
import Link from "next/link";
import { BrandIcon } from "../ui/BrandIcon";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useRef, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { MoreHorizontal, LogOut, X } from "lucide-react";
import { useIsPro } from "../../hooks/useIsPro";
import { NAV_GROUPS, isNavActive, type NavItem } from "./nav";
import { useIsAdmin } from "./useIsAdmin";

/**
 * The sidebar, identical on all nine routes.
 *
 * 208 px wide including a 1 px right border, a
 * 64 px brand row that lines up exactly with the top bar next to it, three
 * labelled groups, and a footer that is the account.
 *
 * Every measurement here is the design's, written as an arbitrary value rather
 * than rounded to the nearest Tailwind step - the checklist measures these at
 * 1440 x 900 and "about 38 px" is a fail. Colours come from the token names in
 * tailwind.config.ts; there is no hex literal in this file.
 */

function NavRow({ item, active, drawer = false }: { item: NavItem; active: boolean; drawer?: boolean }) {
  const Icon = item.icon;
  return (
    <Link
      href={item.url}
      data-track={item.trackId}
      aria-current={drawer && active ? "page" : undefined}
      className={[
        "bs-nav-row flex-none no-underline",
        // 44 px touch rows in the mobile drawer; the column keeps the design's 40.
        drawer ? "h-11" : "",
        active ? "bs-on" : "",
      ].join(" ")}
    >
      <span className="flex w-5 flex-none justify-center">
        <Icon size={item.url === "/studies" ? 20 : 19} strokeWidth={2} />
      </span>
      <span className="flex-1">{item.title}</span>
      {item.badge && (
        <span className="rounded-[4px] border border-line px-[5px] py-[2px] text-[10px] font-semibold uppercase tracking-[0.6px] text-ink-muted">
          {item.badge}
        </span>
      )}
    </Link>
  );
}

/** The account row's overflow menu. The top bar has no profile menu in this
 *  design, so signing out lives here - it is the only way out of the app. */
function AccountMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  return (
    <div className="relative flex-none" ref={ref}>
      <button
        type="button"
        aria-label={tr("components.shell.Sidebar.accountmenu")}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="bs-icon-btn h-8 w-8"
      >
        <MoreHorizontal size={18} />
      </button>
      {open && (
        <div className="bs-a-rise absolute bottom-[38px] right-0 z-50 w-[184px] rounded-card border border-line bg-surface p-2 shadow-pop">
          <Link
            href="/profiel"
            onClick={() => setOpen(false)}
            className="bs-nav-row no-underline"
          >{tr("components.shell.Sidebar.profiel")}</Link>
          <Link
            href="/instellingen"
            onClick={() => setOpen(false)}
            className="bs-nav-row no-underline"
          >{tr("components.shell.Sidebar.instellingen")}</Link>
          <div className="my-1.5 h-px bg-line" />
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/" })}
            className="bs-nav-row w-full text-left"
          >
            <LogOut size={18} />{tr("components.shell.Sidebar.uitloggen")}</button>
        </div>
      )}
    </div>
  );
}

/**
 * `variant="drawer"` is the same sidebar inside the mobile drawer
 * (components/shell/MobileNav.tsx): full width of its panel, a close button in
 * the brand row, 44 px rows and a direct Uitloggen. The default column is
 * hidden below md, where the drawer and the tab bar take over.
 */
export default function Sidebar({
  active,
  variant = "column",
  onClose,
}: {
  active?: string;
  variant?: "column" | "drawer";
  onClose?: () => void;
}) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const isAdmin = useIsAdmin();
  const isPro = useIsPro();
  const drawer = variant === "drawer";

  const brand = (
    <Link
      href="/dashboard"
      className={
        drawer
          ? "flex min-w-0 flex-1 items-center gap-[10px] no-underline"
          : "flex h-topbar flex-none items-center gap-[10px] border-b border-line px-[18px] no-underline"
      }
    >
      <BrandIcon
        size={32}
        className="block"
        priority
      />
      <span className="text-[16px] font-bold tracking-[-0.2px] text-ink">{rich(tr("components.shell.Sidebar.bijbel"), { span: <span style={{ color: "var(--logo-green)" }}>{tr("components.shell.Sidebar.studie")}</span> })}
      </span>
    </Link>
  );

  return (
    <aside
      className={
        drawer
          ? "flex h-full w-full flex-col overflow-hidden bg-surface"
          : "flex w-sidebar flex-none flex-col overflow-hidden border-r border-line bg-surface max-md:hidden"
      }
    >
      {/* Brand - 64 px, exactly the top bar's height, so the two rules meet */}
      {drawer ? (
        <div className="flex h-14 flex-none items-center gap-2 border-b border-line pl-[18px] pr-2">
          {brand}
          <button
            type="button"
            aria-label={tr("components.shell.Sidebar.menu-sluiten")}
            onClick={onClose}
            className="flex h-10 w-10 flex-none items-center justify-center rounded-btn text-ink-muted hover:bg-line-soft"
          >
            <X size={20} strokeWidth={1.9} />
          </button>
        </div>
      ) : (
        brand
      )}

      {/* Navigation */}
      <nav className="flex min-h-0 flex-1 flex-col gap-[3px] overflow-y-auto overscroll-contain px-[10px] py-[14px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {NAV_GROUPS.map((group) => {
          if (group.adminOnly && !isAdmin) return null;
          return (
            <Fragment key={group.label}>
              <div className="bs-eyebrow px-[11px] pb-[5px] pt-3 text-[10.5px] text-ink-faint">
                {group.label}
              </div>
              {group.items.map((item) => (
                <NavRow
                  key={item.url}
                  item={item}
                  active={isNavActive(pathname, item.url, active)}
                  drawer={drawer}
                />
              ))}
            </Fragment>
          );
        })}
      </nav>

      {/* The account, or on a public page (help, prices, bronnen) the way in. */}
      {session?.user ? (
        <div
          className={
            drawer
              ? "flex flex-none items-center gap-[8px] border-t border-line pb-[calc(11px+env(safe-area-inset-bottom))] pl-[21px] pr-[11px] pt-[11px]"
              : "flex flex-none items-center gap-[8px] border-t border-line p-3 pl-[18px]"
          }
        >
          {/* No avatar here: the top bar already carries the account circle.
              The text starts on the nav rows' own left edge (10 px nav padding
              + 11 px row padding), and the level lives in the line under the
              name. */}
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13.5px] font-bold text-ink">
              {session.user.name ?? tr("components.shell.Sidebar.gebruiker")}
            </div>
            <div className="bs-small truncate">
              {isPro ? tr("components.shell.Sidebar.pro") : tr("components.shell.Sidebar.gratis-account")}
            </div>
          </div>
          {drawer ? (
            // Profiel and Instellingen are rows above; in the drawer the only
            // thing the overflow menu would add is the way out, so it is direct.
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/" })}
              className="flex h-10 flex-none items-center gap-2 rounded-btn px-3 text-[13px] font-medium text-danger hover:bg-line-soft dark:text-red-400"
            >
              <LogOut size={15} />{tr("components.shell.Sidebar.uitloggen")}</button>
          ) : (
            <AccountMenu />
          )}
        </div>
      ) : (
        <div
          className={
            drawer
              ? "flex-none border-t border-line p-[11px] pb-[calc(11px+env(safe-area-inset-bottom))]"
              : "flex-none border-t border-line p-[11px]"
          }
        >
          <p className="px-1 text-[12px] leading-snug text-ink-muted">{tr("components.shell.Sidebar.log-in-om-te-lezen-en")}</p>
          <Link
            href={`/inloggen?next=${encodeURIComponent(pathname ?? "/")}`}
            className="bs-btn bs-btn-p bs-btn-sm bs-btn-full mt-[9px]"
          >{tr("components.shell.Sidebar.inloggen")}</Link>
        </div>
      )}
    </aside>
  );
}

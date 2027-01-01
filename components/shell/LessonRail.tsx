"use client";

import { tr, rich } from "../../lib/i18n";
import Link from "next/link";
import { BrandIcon } from "../ui/BrandIcon";
import { usePathname } from "next/navigation";
import { Fragment } from "react";
import AccountAvatar from "../kit/AccountAvatar";
import { useProgressTree } from "../../hooks/useProgressTree";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { NAV_GROUPS, isNavActive } from "./nav";
import { useIsAdmin } from "./useIsAdmin";

/**
 * The app's sidebar, collapsed (WebLesRail in the design of December 2026).
 *
 * A lesson is a focus mode, so the sidebar becomes a 64 px strip of icons: the
 * app mark in a head as high as the lesson's own bar, the same items in the same
 * order with a hairline where the sidebar has a group label, and the account at
 * the foot. The items come from components/shell/nav.ts, which the full sidebar
 * reads too, so the two can never fall out of order.
 *
 * Every item names itself on hover, with no delay and in a portal, so the rail
 * can scroll and clip without cutting the label off.
 */
export default function LessonRail() {
  const pathname = usePathname();
  const isAdmin = useIsAdmin();
  const { data } = useProgressTree();

  return (
    <TooltipProvider delayDuration={0} skipDelayDuration={0}>
      <nav
        aria-label={tr("components.shell.LessonRail.hoofdnavigatie")}
        className="flex w-16 flex-none flex-col items-center overflow-hidden border-r border-line bg-surface"
      >
        {/* 64 px: the height of the lesson's own bar beside it. */}
        <Link
          href="/dashboard"
          aria-label={tr("components.shell.LessonRail.bijbelstudie")}
          className="flex h-16 w-full flex-none items-center justify-center border-b border-line no-underline"
        >
          <BrandIcon size={32} className="block" priority />
        </Link>

        <div className="flex flex-1 flex-col items-center gap-[3px] overflow-y-auto py-3.5">
          {NAV_GROUPS.map((group, groupIndex) => {
            if (group.adminOnly && !isAdmin) return null;
            return (
              <Fragment key={group.label}>
                {/* A hairline where the full sidebar puts a group label. */}
                {groupIndex > 0 && <span className="my-2 h-px w-[26px] flex-none bg-line" />}
                {group.items.map((item) => {
                  const Icon = item.icon;
                  // Everything under /studie/ is part of "Studie", which lives at /studies.
                  const active = isNavActive(pathname, item.url) || (item.url === "/studies" && isNavActive(pathname, "/studie"));
                  return (
                    <Tooltip key={item.url}>
                      <TooltipTrigger asChild>
                        <Link
                          href={item.url}
                          aria-label={item.title}
                          aria-current={active ? "page" : undefined}
                          data-track={item.trackId}
                          className={[
                            "flex h-10 w-11 flex-none items-center justify-center rounded-[11px] no-underline transition-colors duration-[120ms]",
                            active ? "bg-teal-tint text-link" : "text-ink-muted hover:bg-line-soft",
                          ].join(" ")}
                        >
                          <Icon size={active && item.url === "/studies" ? 20 : 19} />
                        </Link>
                      </TooltipTrigger>
                      <RailLabel>{item.title}</RailLabel>
                    </Tooltip>
                  );
                })}
              </Fragment>
            );
          })}
        </div>

        <div className="flex w-full flex-none justify-center border-t border-line py-3">
          <Tooltip>
            <TooltipTrigger asChild>
              <Link href="/profiel" aria-label={tr("components.shell.LessonRail.profiel")} className="flex rounded-full no-underline">
                <AccountAvatar size={38} />
              </Link>
            </TooltipTrigger>
            <RailLabel>{rich(tr("components.shell.LessonRail.profiel-2"), { level: data?.level != null ? tr("components.shell.LessonRail.niveau", { level: data.level }) : '' })}</RailLabel>
          </Tooltip>
        </div>
      </nav>
    </TooltipProvider>
  );
}

/** The label beside a rail item: ink on the light ground, inverted in dark. */
function RailLabel({ children }: { children: React.ReactNode }) {
  return (
    <TooltipContent
      side="right"
      sideOffset={10}
      className="rounded-[9px] border-0 bg-ink px-2.5 py-1.5 text-[12px] font-semibold leading-[1.35] text-surface shadow-none"
    >
      {children}
    </TooltipContent>
  );
}

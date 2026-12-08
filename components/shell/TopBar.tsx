"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { Bell, User, Settings, LogOut } from "lucide-react";
import AccountAvatar from "../kit/AccountAvatar";
import StreakPill from "../kit/StreakPill";
import { MobileMenuButton } from "./MobileNav";
import CommandTrigger from "../search/CommandTrigger";
import { useProgressTree } from "../../hooks/useProgressTree";

/**
 * The top bar, identical on all nine routes.
 *
 * Spec: design_handoff_web/SHELL.md. 64 px, white, one hairline underneath, and
 * exactly six things in it: the page title, a spacer, the 260 px search field,
 * the streak pill, the bell, and the account circle. No subtitle, no
 * breadcrumb, no date - the page's own first block says what the reader is
 * looking at.
 *
 * The search field opens the command palette (components/search/): pages,
 * settings, actions and help, all client-side. It deliberately does not search
 * bible text, commentaries or notes.
 *
 * ONE CONTROL HAS NO BACKEND YET (see design_handoff_web/RULES.md §5):
 *
 * - The bell. Nothing on the web produces a notification feed, so it says so
 *   instead of showing an invented count. The design's orange dot is therefore
 *   not drawn: a dot that is always on is a worse lie than no dot.
 */
export default function TopBar({ title, ownHeading = false }: { title: string; ownHeading?: boolean }) {
  const Title = ownHeading ? "p" : "h1";
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const [bellOpen, setBellOpen] = useState(false);
  const bellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!bellOpen) return;
    function onDown(e: MouseEvent) {
      if (bellRef.current && !bellRef.current.contains(e.target as Node)) setBellOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [bellOpen]);

  return (
    // Below md: 56 px, the menu button (the sidebar as a drawer) before the
    // title, and no search field or bell - see components/shell/MobileNav.tsx.
    <header className="flex h-topbar flex-none items-center gap-4 border-b border-line bg-surface px-[28px] max-md:h-14 max-md:gap-2 max-md:pl-2 max-md:pr-4">
      <MobileMenuButton className="text-ink-body" />

      {/* 1. Title */}
      <Title className="flex-none text-[18px] font-bold tracking-[-0.2px] text-ink max-md:min-w-0 max-md:flex-initial max-md:truncate max-md:text-[17px]">{title}</Title>

      {/* 2. Spacer */}
      <div className="flex-1" />

      {/* 3. Search: the command palette. Hidden below md, like before. */}
      <CommandTrigger />

      {/* 4-6, for a visitor without an account: /studies and /lezen are open,
             and a streak, a bell and a tree are all meaningless there. */}
      {status !== "loading" && !session?.user && (
        <Link
          href={`/inloggen?next=${encodeURIComponent(pathname ?? "/")}`}
          className="flex h-[38px] flex-none items-center rounded-btn bg-teal px-4 max-md:h-9 max-md:px-3 text-[13.5px] font-semibold text-white no-underline transition-opacity hover:opacity-90"
        >
          Inloggen
        </Link>
      )}

      {session?.user && (
        <>
          {/* 4. The reading streak, beside the bell rather than squeezed into
                 the avatar's corner, where a flame and a number had no room to
                 say what they counted. Flame, frost snowflake or quiet zero -
                 the same three states as the app's own header pill. */}
          <StreakBar />

          {/* 5. Notifications */}
          <div className="relative flex-none max-md:hidden" ref={bellRef}>
            <button
              type="button"
              aria-label="Meldingen"
              aria-expanded={bellOpen}
              onClick={() => setBellOpen((v) => !v)}
              className="flex h-[38px] w-[38px] items-center justify-center rounded-btn transition-colors hover:bg-line-soft"
            >
              <Bell size={19} strokeWidth={1.8} className="text-ink-body" />
            </button>
            {bellOpen && (
              <div className="absolute right-0 top-[44px] z-50 w-[232px] rounded-[10px] border border-line bg-surface p-3 text-[12.5px] leading-[1.55] text-ink-muted shadow-[0_8px_24px_-10px_rgba(17,24,39,.25)] dark:shadow-[0_8px_24px_-10px_rgba(0,0,0,.6)]">
                Geen nieuwe meldingen.
              </div>
            )}
          </div>

          {/* 6. Account. The same AccountAvatar as the profile header - one
                 component, one Pro source (useIsPro) - so they can never
                 disagree. 38 px is the old 34 px circle plus the 2 px ring it
                 drew outside itself. The PRO mark sits bottom-right, drawn as a
                 sibling of the clipped disc so it is not cut off. */}
          <AccountMenu />
        </>
      )}
    </header>
  );
}

/**
 * The streak pill in the bar, beside the bell.
 *
 * Its own component so the top bar reads the tree state only where it is used,
 * and so a signed-in reader without a streak costs nothing but a null render.
 *
 * It is the same `StreakPill` the dashboard draws, in its compact form (flame
 * plus count) so the bar stays quiet, with its own metrics left alone: at about
 * 25 px tall it already sits level with the 38 px bell button, and the
 * dashboard carries those same defaults. The count comes from
 * `useProgressTree`, the source the account avatar reads too, so the bar and
 * the avatar can never disagree.
 *
 * `frozen` comes from the same summary (`freezeHolding`, derived server-side by
 * `readProgressSummary`), so a run standing on a banked freeze shows the frost
 * snowflake here exactly as it does in the app's header and on the dashboard,
 * instead of a flame the reader has not earned today.
 *
 * At 0 the pill stays, quiet: that is the app's dormant state, and it keeps the
 * bar from changing shape the day a reader's first streak starts. It is hidden
 * below md, like the bell, because the mobile bar has no room for it - and it
 * renders nothing at all until the summary has loaded, so it does not flash a
 * dormant 0 at a reader who has a run going.
 */
function StreakBar() {
  const { data } = useProgressTree();
  if (!data) return null;
  return (
    <StreakPill
      streak={data.streak}
      frozen={data.freezeHolding}
      className="flex-none max-md:hidden"
    />
  );
}

const MENU_ITEM_BASE =
  "flex w-full items-center gap-2.5 rounded-[7px] px-2.5 py-2 text-left text-[13.5px] font-medium no-underline outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#0D9488]";
const MENU_ITEM = `${MENU_ITEM_BASE} text-ink-body hover:bg-line-soft focus-visible:bg-line-soft`;
const MENU_ITEM_DANGER = `${MENU_ITEM_BASE} text-red-600 hover:bg-red-50 focus-visible:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10 dark:focus-visible:bg-red-500/10`;

/**
 * The account circle opens a small menu instead of going straight to /profiel:
 * Profiel, Instellingen, Uitloggen. Uitloggen uses signOut({ callbackUrl: "/" }),
 * the same call as the sidebar and the legacy header.
 *
 * Menu-button pattern: aria-haspopup/aria-expanded on the trigger, role="menu"
 * with role="menuitem" children, arrow keys / Home / End move focus, Escape
 * closes and hands focus back to the trigger, Tab or an outside click closes.
 */
function AccountMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const focusFirst = useRef(false);

  // A route change (e.g. after picking Profiel) closes the menu.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    function onDown(e: MouseEvent | TouchEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    document.addEventListener("keydown", onKey);
    if (focusFirst.current) {
      items()[0]?.focus();
      focusFirst.current = false;
    }
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function items() {
    return Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
  }

  function onButtonKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      focusFirst.current = true;
      if (open) items()[0]?.focus();
      setOpen(true);
    }
  }

  function onMenuKey(e: React.KeyboardEvent) {
    const list = items();
    const i = list.indexOf(document.activeElement as HTMLElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      list[(i + 1) % list.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      list[(i - 1 + list.length) % list.length]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      list[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      list[list.length - 1]?.focus();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  }

  return (
    <div className="relative flex-none" ref={wrapRef}>
      <button
        ref={buttonRef}
        type="button"
        id="account-menu-button"
        aria-label="Account"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? "account-menu" : undefined}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={onButtonKey}
        className="flex flex-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-offset-2"
      >
        <AccountAvatar size={38} />
      </button>
      {open && (
        <div
          ref={menuRef}
          id="account-menu"
          role="menu"
          aria-labelledby="account-menu-button"
          onKeyDown={onMenuKey}
          className="absolute right-0 top-[46px] z-50 w-[200px] max-w-[calc(100vw-32px)] rounded-[10px] border border-line bg-surface p-1.5 shadow-[0_8px_24px_-10px_rgba(17,24,39,.25)] dark:shadow-[0_8px_24px_-10px_rgba(0,0,0,.6)]"
        >
          <Link href="/profiel" role="menuitem" className={MENU_ITEM} onClick={() => setOpen(false)}>
            <User size={16} strokeWidth={1.9} className="flex-none text-ink-muted" aria-hidden />
            Profiel
          </Link>
          <Link href="/instellingen" role="menuitem" className={MENU_ITEM} onClick={() => setOpen(false)}>
            <Settings size={16} strokeWidth={1.9} className="flex-none text-ink-muted" aria-hidden />
            Instellingen
          </Link>
          <div role="separator" className="my-1 border-t border-line" />
          <button
            type="button"
            role="menuitem"
            className={MENU_ITEM_DANGER}
            onClick={() => signOut({ callbackUrl: "/" })}
          >
            <LogOut size={16} strokeWidth={1.9} className="flex-none" aria-hidden />
            Uitloggen
          </button>
        </div>
      )}
    </div>
  );
}

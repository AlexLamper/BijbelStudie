"use client";

import { tr, rich } from "../../lib/i18n";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useTheme } from "next-themes";
import { Bell, Moon, Sun, User, Settings, LogOut } from "lucide-react";
import AccountAvatar from "../kit/AccountAvatar";
import { StreakFlame, StreakFrost } from "../kit/StreakIcons";
import { PathArt } from "../learn/art/PathArt";
import { btn } from "../kit/Btn";
import { MobileMenuButton } from "./MobileNav";
import CommandTrigger from "../search/CommandTrigger";
import { useProgressTree } from "../../hooks/useProgressTree";

/**
 * The top bar, identical on every signed-in route: the search field (the command
 * palette) at the far left, then on the right the streak, a hairline, the light/dark
 * switch, the bell and the account circle. On Studie the daily goal and the energy
 * stand with the streak and open a small card each.
 *
 * The page title is only drawn below md, where there is no search field and no
 * sidebar to say where you are. From md up it stays in the page for screen readers.
 *
 * The bell has no backend yet, so it says so instead of showing an invented
 * count, and draws no dot.
 */
export default function TopBar({ title, ownHeading = false }: { title: string; ownHeading?: boolean }) {
  const Title = ownHeading ? "p" : "h1";
  const pathname = usePathname();
  const { data: session, status } = useSession();
  // The streak is on every page, as an icon beside the others; on Studie it stands
  // with the goal and the energy, which only mean something there.
  const onStudy = pathname === "/studies";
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
    // title, and no search field - see components/shell/MobileNav.tsx. On a
    // tablet the search field gives way first; it shrinks before anything else.
    <header className="relative z-20 flex h-topbar flex-none items-center gap-[6px] border-b border-line bg-surface pl-[28px] pr-6 max-md:h-14 max-md:gap-2 max-md:pl-2 max-md:pr-4">
      <MobileMenuButton className="text-ink-body" />

      {/* 1. Title: a phone only, see above */}
      <Title className="min-w-0 truncate text-[17px] font-bold tracking-[-0.2px] text-ink md:sr-only">{title}</Title>

      {/* 2. Search: the command palette. Hidden below md. */}
      <CommandTrigger />

      {/* 3. Spacer */}
      <div className="flex-1" />

      {/* 4 on a public page (help, prices, bronnen), for a visitor without an account. */}
      {status !== "loading" && !session?.user && (
        <Link
          href={`/inloggen?next=${encodeURIComponent(pathname ?? "/")}`}
          className="bs-btn bs-btn-p bs-btn-sm flex-none"
        >{tr("components.shell.TopBar.inloggen")}</Link>
      )}

      {session?.user && (
        <>
          {/* 4. Progress: the streak, on Studie with the goal and the energy */}
          {onStudy ? <Counters /> : <StreakCounter />}
          <div className="mx-[2px] h-6 w-px flex-none bg-line max-md:hidden" aria-hidden />

          {/* 5. Light/dark, then notifications */}
          <ThemeButton />
          <div className="relative flex-none max-md:hidden" ref={bellRef}>
            <button
              type="button"
              aria-label={tr("components.shell.TopBar.meldingen")}
              aria-expanded={bellOpen}
              onClick={() => setBellOpen((v) => !v)}
              className="bs-icon-btn ml-[2px]"
            >
              <Bell size={20} strokeWidth={1.9} />
            </button>
            {bellOpen && (
              <div className="bs-card bs-a-rise bs-meta absolute right-0 top-[49px] z-50 w-[240px] shadow-pop">{tr("components.shell.TopBar.geen-nieuwe-meldingen")}</div>
            )}
          </div>

          {/* 6. Account */}
          <AccountMenu />
        </>
      )}
    </header>
  );
}

/**
 * The light/dark switch, in the shape of the bell beside it. CSS picks the icon
 * (the `.dark` class is on <html> before hydration), so nothing flips on load.
 * Also shown on a phone, where the bell is not.
 */
function ThemeButton() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      aria-label={tr("components.shell.TopBar.thema-wisselen")}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="bs-icon-btn flex-none"
    >
      <Sun size={20} strokeWidth={1.9} className="dark:hidden" aria-hidden />
      <Moon size={20} strokeWidth={1.9} className="hidden dark:block" aria-hidden />
    </button>
  );
}

/** The daily goal as a disc that fills, and a check once it is reached. */
function GoalDisc({ value, goal }: { value: number; goal: number }) {
  const part = goal > 0 ? Math.min(1, value / goal) : 0;
  if (part >= 1) {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" className="flex-none" aria-hidden>
        <circle cx="12" cy="12" r="10.5" fill="#0D9488" />
        <path d="M7.4 12.4l3.1 3.1 6.1-6.3" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  // A circle of r 5.25 with a stroke of 10.5 is a full pie; its circumference is 32.99.
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" className="flex-none" aria-hidden>
      <circle cx="12" cy="12" r="10.5" fill="var(--teal-soft)" />
      {part > 0 && (
        <circle
          cx="12"
          cy="12"
          r="5.25"
          fill="none"
          stroke="#0D9488"
          strokeWidth="10.5"
          strokeDasharray={`${(part * 32.99).toFixed(1)} 32.99`}
          transform="rotate(-90 12 12)"
        />
      )}
    </svg>
  );
}

/**
 * The flame and the number of days. Bare, as one of the bar's icons; `keyed`
 * gives it the raised edge of the counters beside it on Studie.
 */
function StreakCounter({ keyed = false }: { keyed?: boolean }) {
  const { data } = useProgressTree();
  if (!data) return null;
  const { streak } = data;
  const days = `${streak} ${streak === 1 ? tr("components.shell.TopBar.dag") : tr("components.shell.TopBar.dagen")}`;
  const label = streak > 0 ? tr("components.shell.TopBar.reeks-van", { days: days }) : tr("components.shell.TopBar.nog-geen-reeks");
  const frozen = data.freezeHolding && streak > 0;
  return (
    <Link
      href="/profiel"
      className={`bs-stat no-underline ${keyed ? "bs-stat-key" : "flex-none !gap-0 !px-[6px] !text-[15px] max-md:hidden"}`}
      aria-label={frozen ? tr("components.shell.TopBar.bevroren-met-een-vriesdag", { label: label }) : label}
      title={label}
    >
      {frozen ? (
        <StreakFrost size={22} className={keyed ? "" : "mr-1"} style={{ color: "var(--frost)" }} />
      ) : (
        <StreakFlame size={keyed ? 24 : 25} quiet={streak <= 0} className={keyed ? "text-ink-faint" : "text-line-strong"} />
      )}
      <span className={`bs-num ${!keyed && streak <= 0 ? "text-ink-muted" : ""}`}>{streak}</span>
    </Link>
  );
}

/**
 * Daily goal, streak, energy. One fetch, shared with the rest of the page
 * (`useProgressTree`), so the bar and the study path show the same numbers.
 * Only on Studie, and hidden below md, where that page draws them itself.
 */
function Counters() {
  const { data } = useProgressTree();
  const [open, setOpen] = useState<"goal" | "energy" | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => setOpen(null), [pathname]);
  useEffect(() => {
    if (!open) return;
    function onDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(null);
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!data) return null;
  const { today } = data;
  const todo = today ? Math.max(0, today.xpGoal - today.xp) : 0;
  const energy = today?.energy;
  return (
    <div ref={ref} className="relative flex flex-none items-center gap-[6px] max-md:hidden">
      {today && (
        <button
          type="button"
          className="bs-stat bs-stat-key"
          aria-expanded={open === "goal"}
          aria-label={tr("components.shell.TopBar.dagdoel-van-xp", { xp: today.xp, xpGoal: today.xpGoal })}
          title={tr("components.shell.TopBar.dagdoel-van-xp", { xp: today.xp, xpGoal: today.xpGoal })}
          onClick={() => setOpen(open === "goal" ? null : "goal")}
        >
          <GoalDisc value={today.xp} goal={today.xpGoal} />
          <span className="bs-num">
            {today.xp}
            {today.xp >= today.xpGoal ? (
              <span className="max-[940px]:hidden">{tr("components.shell.TopBar.xp")}</span>
            ) : (
              <span className="font-semibold text-ink-muted max-[940px]:hidden">{rich(tr("components.shell.TopBar.xp-2"), { xpGoal: today.xpGoal })}</span>
            )}
          </span>
        </button>
      )}
      <StreakCounter keyed />
      {energy && (
        <button
          type="button"
          className="bs-stat bs-stat-key"
          aria-expanded={open === "energy"}
          aria-label={energy.unlimited ? tr("components.shell.TopBar.onbeperkte-energie") : tr("components.shell.TopBar.energie-van", { left: energy.left, max: energy.max })}
          onClick={() => setOpen(open === "energy" ? null : "energy")}
        >
          <PathArt name="bolt" size={20} ground={false} still />
          <span className="bs-num">{energy.unlimited ? "\u221e" : energy.left}</span>
        </button>
      )}

      {open === "goal" && today && (
        <div className="bs-card bs-a-rise absolute right-0 top-[47px] z-50 flex w-[300px] flex-col gap-[10px] shadow-pop">
          <div className="bs-row">
            <PathArt name="bolt" size={48} ground={false} />
            <div className="flex-1">
              <div className="bs-h3">{rich(tr("components.shell.TopBar.verdien-xp"), { xpGoal: today.xpGoal })}</div>
              <div className="bs-meta">{todo > 0 ? tr("components.shell.TopBar.nog-xp-voor-je-dagdoel", { todo: todo }) : tr("components.shell.TopBar.je-dagdoel-is-gehaald")}</div>
            </div>
          </div>
          <div className="bs-bar">
            <i style={{ width: `${Math.min(100, (today.xp / Math.max(1, today.xpGoal)) * 100)}%` }} />
          </div>
        </div>
      )}
      {open === "energy" && energy && (
        <div className="bs-card bs-a-rise absolute right-0 top-[47px] z-50 flex w-[300px] flex-col gap-[10px] shadow-pop">
          <div className="bs-h3">{energy.unlimited ? tr("components.shell.TopBar.onbeperkte-energie") : tr("components.shell.TopBar.van-energie", { left: energy.left, max: energy.max })}</div>
          <div className="bs-bar">
            <i style={{ width: energy.unlimited ? "100%" : `${(energy.left / Math.max(1, energy.max)) * 100}%` }} />
          </div>
          {energy.unlimited ? (
            <p className="bs-meta">{tr("components.shell.TopBar.met-pro-doe-je-zoveel-lessen")}</p>
          ) : (
            <>
              <p className="bs-meta">{tr("components.shell.TopBar.een-nieuwe-les-kost-energie-morgen")}</p>
              <Link href="/abonnement" className={btn("p", "sm", true)}>{tr("components.shell.TopBar.onbeperkt-met-pro")}</Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}

const MENU_ITEM = "bs-nav-row no-underline outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]";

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
        aria-label={tr("components.shell.TopBar.account")}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? "account-menu" : undefined}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={onButtonKey}
        className="ml-[6px] flex flex-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-offset-2"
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
          className="bs-a-rise absolute right-0 top-[48px] z-50 w-[210px] max-w-[calc(100vw-32px)] rounded-card border border-line bg-surface p-2 shadow-pop"
        >
          <Link href="/profiel" role="menuitem" className={MENU_ITEM} onClick={() => setOpen(false)}>
            <User size={18} className="flex-none" aria-hidden />{tr("components.shell.TopBar.profiel")}</Link>
          <Link href="/instellingen" role="menuitem" className={MENU_ITEM} onClick={() => setOpen(false)}>
            <Settings size={18} className="flex-none" aria-hidden />{tr("components.shell.TopBar.instellingen")}</Link>
          <div role="separator" className="my-1.5 border-t border-line" />
          <button
            type="button"
            role="menuitem"
            className={`${MENU_ITEM} w-full text-left`}
            onClick={() => signOut({ callbackUrl: "/" })}
          >
            <LogOut size={18} className="flex-none" aria-hidden />{tr("components.shell.TopBar.uitloggen")}</button>
        </div>
      )}
    </div>
  );
}

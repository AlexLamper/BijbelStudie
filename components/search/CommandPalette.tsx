"use client";

import { tr, rich } from "../../lib/i18n";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, MutableRefObject } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { signOut } from "next-auth/react";
import { ArrowDown, ArrowUp, CornerDownLeft, Search, X } from "lucide-react";
import { PathArt } from "../learn/art/PathArt";
import { toast } from "../../hooks/use-toast";
import { useCommandContext } from "../../hooks/useCommandContext";
import { ALL_COMMANDS, getCommand } from "../../lib/commands/registry";
import { SCOPE_PREFIXES, flattenGroups, isVisible, parseQuery, searchCommands } from "../../lib/commands/match";
import type { ResultGroup } from "../../lib/commands/match";
import { loadRecents, pushRecent } from "../../lib/commands/recents";
import { dispatchIntentWhenAt } from "../../lib/commands/deepLink";
import type { CommandItem } from "../../lib/commands/types";
import { COMMAND_ICONS } from "./icons";

export type PaletteKeyHandler = (e: ReactKeyboardEvent<HTMLInputElement>) => void;

/** The toast after a theme command: what the reader now sees, in the words of the settings page. */
export const THEME_TOAST: Record<string, string> = {
  light: tr("components.search.CommandPalette.lichte-modus-staat-aan"),
  dark: tr("components.search.CommandPalette.donkere-modus-staat-aan"),
  system: tr("components.search.CommandPalette.het-thema-volgt-nu-je-systeem"),
};

/**
 * The command palette: a centred dialog with its own field. CommandTrigger (the
 * top bar) opens it and hands over what was typed before this chunk loaded;
 * from then on the field here owns the query, the results, the active row and
 * what running a command does.
 *
 * ARIA: the input is the combobox, the list is its listbox with one group per
 * section, the active row is announced through aria-activedescendant, and the
 * result count through a polite live region.
 */

const KBD =
  "inline-flex h-5 min-w-5 items-center justify-center rounded-[6px] border border-line-strong bg-surface px-[5px] font-sans text-[11px] font-semibold leading-none text-ink-body";

export default function CommandPalette({
  query: typed,
  onClose,
  handlerRef,
  onActiveChange,
  listboxId,
}: {
  query: string;
  onClose: () => void;
  handlerRef: MutableRefObject<PaletteKeyHandler | null>;
  onActiveChange: (id: string | undefined) => void;
  listboxId: string;
}) {
  const router = useRouter();
  const [query, setQuery] = useState(typed);
  useEffect(() => setQuery(typed), [typed]);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => inputRef.current?.focus({ preventScroll: true }), []);
  const { setTheme, resolvedTheme } = useTheme();
  const ctx = useCommandContext();
  const [recents, setRecents] = useState<string[]>([]);
  // The active row belongs to one query: typing resets it to the first row in
  // the same render, so Enter straight after a keystroke never runs a row
  // from the previous result list.
  const [activeState, setActiveState] = useState({ query, index: 0 });
  const active = activeState.query === query ? activeState.index : 0;
  const setActive = useCallback(
    (next: number | ((i: number) => number)) =>
      setActiveState((prev) => {
        const current = prev.query === query ? prev.index : 0;
        return { query, index: typeof next === "function" ? next(current) : next };
      }),
    [query]
  );
  const listRef = useRef<HTMLDivElement>(null);

  // Read on every open; prune ids that are gone or not visible to this reader.
  useEffect(() => {
    setRecents(
      loadRecents((id) => {
        const item = getCommand(id);
        return !!item && isVisible(item, ctx);
      })
    );
    // ctx is a fresh object each render; its fields are what matter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ctx.signedIn, ctx.isPro, ctx.isAdmin, ctx.loading]);

  const trimmed = query.trim();
  const { scope, text: scopedText } = parseQuery(query);
  const groups: ResultGroup[] = useMemo(
    () => searchCommands(ALL_COMMANDS, query, ctx, { recents }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [query, recents, ctx.signedIn, ctx.isPro, ctx.isAdmin, ctx.loading]
  );

  // No results: offer Help and Contact instead of a dead end.
  const fallback = useMemo(
    () => ["pagina-help", "pagina-contact"].map((id) => getCommand(id)).filter((i): i is CommandItem => !!i),
    []
  );
  const noResults = trimmed.length > 0 && groups.length === 0;
  const shownQuery = scope ? scopedText.trim() : trimmed;
  const flat = useMemo(() => (noResults ? fallback : flattenGroups(groups)), [noResults, fallback, groups]);

  const activeItem = flat[Math.min(active, flat.length - 1)];
  const optionId = (item: CommandItem) => `command-option-${item.id}`;

  useEffect(() => {
    onActiveChange(activeItem ? optionId(activeItem) : undefined);
    // Scroll only the list, never the page behind it (scrollIntoView would
    // also move the shell's scroll container). The first row brings its
    // group heading along.
    const list = listRef.current;
    const row = activeItem ? document.getElementById(optionId(activeItem)) : null;
    if (!list || !row) return;
    if (flat[0] === activeItem) {
      list.scrollTop = 0;
      return;
    }
    // The list is `relative`, so it is the row's offsetParent.
    const top = row.offsetTop;
    const bottom = top + row.offsetHeight;
    if (top < list.scrollTop) list.scrollTop = top - 6;
    else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight + 6;
  }, [activeItem, flat, onActiveChange]);

  useEffect(() => () => onActiveChange(undefined), [onActiveChange]);

  const run = useCallback(
    (item: CommandItem, newTab = false) => {
      const target = item.target;
      // Uitloggen is never remembered: it must not come back under Recent.
      if (!(target.type === "run" && target.run === "signout")) setRecents(pushRecent(item.id));
      if (target.type === "link") {
        if (newTab) {
          window.open(target.href, "_blank", "noopener,noreferrer");
          return;
        }
        onClose();
        router.push(target.href);
        // A page that is already on screen does not remount; tell it, once,
        // to re-read its ?sectie= / ?actie= / #hash when the URL has changed.
        // Not cancelled on unmount: closing the palette unmounts this
        // component, and the wait is capped at two seconds anyway.
        dispatchIntentWhenAt(target.href);
        return;
      }
      onClose();
      switch (target.run) {
        case "signout":
          void signOut({ callbackUrl: "/" });
          return;
        case "theme:toggle": {
          const next = resolvedTheme === "dark" ? "light" : "dark";
          setTheme(next);
          toast({ title: THEME_TOAST[next] });
          return;
        }
        default: {
          const next = target.run.slice("theme:".length);
          setTheme(next);
          toast({ title: THEME_TOAST[next] });
        }
      }
    },
    [onClose, router, resolvedTheme, setTheme]
  );

  const onKey = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    const n = flat.length;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (n) setActive((i) => (i + 1) % n);
        break;
      case "ArrowUp":
        e.preventDefault();
        if (n) setActive((i) => (i - 1 + n) % n);
        break;
      case "Home":
        if (n && !query) {
          e.preventDefault();
          setActive(0);
        }
        break;
      case "End":
        if (n && !query) {
          e.preventDefault();
          setActive(n - 1);
        }
        break;
      case "Enter":
        if (activeItem) {
          e.preventDefault();
          run(activeItem, e.metaKey || e.ctrlKey);
        }
        break;
    }
  };

  // Keys pressed in the top bar's field before this one took the focus.
  useEffect(() => {
    handlerRef.current = onKey;
    return () => {
      handlerRef.current = null;
    };
  });

  const type = (next: string) => {
    setQuery(next);
    if (listRef.current) listRef.current.scrollTop = 0;
    inputRef.current?.focus();
  };

  const countText = noResults
    ? tr("components.search.CommandPalette.niets-gevonden-voor", { trimmed: shownQuery || trimmed })
    : `${flat.length} ${flat.length === 1 ? tr("components.search.CommandPalette.resultaat-een") : tr("components.search.CommandPalette.resultaten-meer")}`;

  const renderRow = (item: CommandItem) => {
    const Icon = COMMAND_ICONS[item.icon];
    const isActive = item === activeItem;
    return (
      <div
        key={item.id}
        id={optionId(item)}
        role="option"
        aria-selected={isActive}
        // Keep focus in the input: the row is picked on click, not focused.
        onMouseDown={(e) => e.preventDefault()}
        onMouseMove={() => {
          const i = flat.indexOf(item);
          if (i !== active) setActive(i);
        }}
        onClick={(e) => run(item, e.metaKey || e.ctrlKey)}
        className={`flex cursor-pointer items-center gap-3 rounded-[12px] px-2.5 py-[7px] ${isActive ? "bg-teal-tint" : ""}`}
      >
        <span
          className={`flex h-[34px] w-[34px] flex-none items-center justify-center rounded-[10px] ${isActive ? "bg-[#0D9488] text-white" : "bg-line-soft text-ink-muted"}`}
        >
          <Icon size={18} aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className={`block truncate text-[14.5px] font-semibold leading-[1.35] ${isActive ? "text-link" : "text-ink"}`} title={item.title}>
            {item.title}
          </span>
          {item.subtitle && <span className="bs-small block truncate">{item.subtitle}</span>}
        </span>
        {item.pro && <span className="bs-tag bs-pro flex-none">{tr("components.search.CommandPalette.pro")}</span>}
        {isActive && <CornerDownLeft size={16} className="flex-none text-link" aria-hidden />}
      </div>
    );
  };

  return (
    <div
      className="bs-scrim fixed items-start px-5 pb-5 pt-[88px]"
      onMouseDown={(e) => {
        if (e.target !== e.currentTarget) return;
        e.preventDefault();
        onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={tr("components.search.CommandPalette.zoeken")}
        className="bs-modal flex max-h-[min(74vh,640px)] w-[580px] max-w-full flex-col overflow-hidden p-0 text-left"
      >
        <div className="flex h-[62px] flex-none items-center gap-3 border-b border-line pl-5 pr-3.5">
          <Search size={20} strokeWidth={2.2} className="flex-none text-link" aria-hidden />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-label={tr("components.search.CommandPalette.zoek-pagina-instelling-of-hulp")}
            aria-expanded
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-activedescendant={activeItem ? optionId(activeItem) : undefined}
            autoComplete="off"
            spellCheck={false}
            placeholder={tr("components.search.CommandPalette.zoek-pagina-instelling-of-hulp")}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (listRef.current) listRef.current.scrollTop = 0;
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault();
                if (query) type("");
                else onClose();
              } else if (e.key === "Tab") onClose();
              else onKey(e);
            }}
            className="h-11 min-w-0 flex-1 border-0 bg-transparent text-[16px] font-medium text-ink outline-none placeholder:text-ink-muted"
          />
          {query ? (
            <button type="button" aria-label={tr("components.search.CommandPalette.zoekveld-leegmaken")} onClick={() => type("")} className="bs-icon-btn h-9 w-9">
              <X size={18} aria-hidden />
            </button>
          ) : (
            <button type="button" aria-label={tr("components.search.CommandPalette.sluiten")} onClick={onClose} className={`${KBD} mr-1.5 h-6 px-2`}>{tr("components.search.CommandPalette.esc")}</button>
          )}
        </div>

        <p aria-live="polite" className="sr-only">
          {countText}
        </p>

        <div ref={listRef} id={listboxId} role="listbox" aria-label={tr("components.search.CommandPalette.resultaten")} className="relative min-h-0 flex-1 overflow-y-auto px-2.5 pb-2.5 pt-1.5">
          {noResults ? (
            <>
              <div className="bs-a-rise flex flex-col items-center px-2.5 pb-2 pt-3.5 text-center">
                <PathArt name="lamp" size={88} />
                <p className="bs-h3 mt-2 [overflow-wrap:anywhere]">
                  {shownQuery ? <>{rich(tr("components.search.CommandPalette.niets-gevonden-voor-2"), { shownQuery: shownQuery })}</> : <>{tr("components.search.CommandPalette.niets-gevonden")}</>}
                </p>
              </div>
              <div role="group" aria-label={tr("components.search.CommandPalette.hulp")}>
                {fallback.map(renderRow)}
              </div>
            </>
          ) : (
            groups.map((group) => {
              const headingId = `command-group-${group.key}`;
              return (
                <div key={group.key} role="group" aria-labelledby={headingId}>
                  <div id={headingId} role="presentation" className="bs-eyebrow px-2.5 pb-[5px] pt-3 text-ink-muted">
                    {group.label}
                  </div>
                  {group.items.map(renderRow)}
                </div>
              );
            })
          )}
        </div>

        <div
          className="bs-small flex flex-none items-center justify-between gap-3.5 border-t border-line px-5 py-[11px]"
          style={{ background: "var(--surface-sunken)" }}
        >
          <span className="min-w-0 truncate">
            {scope === "actie" ? (
              tr("components.search.CommandPalette.alleen-acties")
            ) : scope === "hulp" ? (
              tr("components.search.CommandPalette.alleen-hulp")
            ) : (
              <>{rich(tr("components.search.CommandPalette.typ-voor-acties-voor-hulp"), { button: <button type="button" aria-label={tr("components.search.CommandPalette.alleen-acties-zoeken")} onClick={() => type(SCOPE_PREFIXES.actie)} className={KBD}>
                  {SCOPE_PREFIXES.actie}
                </button>, button2: <button type="button" aria-label={tr("components.search.CommandPalette.alleen-hulp-zoeken")} onClick={() => type(SCOPE_PREFIXES.hulp)} className={KBD}>
                  {SCOPE_PREFIXES.hulp}
                </button> })}</>
            )}
          </span>
          <span className="flex flex-none items-center gap-1.5">
            {rich(tr("components.search.CommandPalette.navigeren-openen"), { kbd: <kbd className={KBD}><ArrowUp size={12} aria-hidden /></kbd>, kbd2: <kbd className={KBD}><ArrowDown size={12} aria-hidden /></kbd>, kbd3: <kbd className={`${KBD} ml-1.5`}><CornerDownLeft size={12} aria-hidden /></kbd> })}</span>
        </div>
      </div>
    </div>
  );
}

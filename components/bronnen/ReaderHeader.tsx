"use client";

import { tr } from "../../lib/i18n";
import { useEffect, useRef, useState } from "react";
import { Bookmark, Check, Minus, NotebookPen, Plus, Share2, Type } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Switch } from "../ui/switch";
import { isBookmarked } from "../../lib/content/bronnen/progress";
import { TEXT_SIZES } from "./BronBlocks";
import { toggleBookmark, useBronPref, useBronProgress } from "./useBronProgress";

/**
 * The reader's heading: label, title and subtitle on the left, four small
 * tools on the right (text size, bookmark, note, share). Text size and
 * "Schriftteksten voluit" share the first tool's menu. The note is a plain
 * text kept in this browser only - the account's notes are tied to Bible
 * verses, a Bronnen section is not one.
 */

const ICON_BTN =
  "bs-icon-btn flex-none data-[state=open]:bg-[var(--line-soft)] disabled:cursor-not-allowed disabled:opacity-40";

const SIZES = Object.keys(TEXT_SIZES);

export function ReaderHeader({
  slug,
  sectionId,
  kicker,
  title,
  subtitle,
  shareTitle,
  hasRefs,
}: {
  slug: string;
  sectionId: string;
  kicker: string;
  title: string;
  subtitle: string | null;
  shareTitle: string;
  hasRefs: boolean;
}) {
  const progress = useBronProgress();
  const bookmarked = isBookmarked(progress, slug, sectionId);
  const [size, setSize] = useBronPref("text-size", "md");
  const [refsOpen, setRefsOpen] = useBronPref("refs-open", "0");
  const [note, setNote] = useBronPref(`note-${slug}/${sectionId}`, "");
  const [noteOpen, setNoteOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const noteRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (noteOpen) noteRef.current?.focus();
  }, [noteOpen]);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  const sizeIndex = Math.max(0, SIZES.indexOf(size));
  const share = async () => {
    const url = window.location.href;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: shareTitle, url });
        return;
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // No clipboard either: nothing more to offer.
    }
  };

  return (
    <header className="mb-6 border-b border-line pb-5">
      <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <p className="bs-eyebrow mb-1">{kicker}</p>
          <h1 className="bs-h1">{title}</h1>
          {subtitle && <p className="mt-[3px] font-lora text-[16px] italic leading-[1.4] text-ink-muted">{subtitle}</p>}
        </div>

        <div className="relative flex flex-none gap-1.5" role="toolbar" aria-label={tr("components.bronnen.ReaderHeader.leesopties")}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button type="button" className={ICON_BTN} aria-label={tr("components.bronnen.ReaderHeader.tekstgrootte")} title={tr("components.bronnen.ReaderHeader.tekstgrootte")}>
                <Type size={18} aria-hidden />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bs w-[280px] !rounded-[16px] p-2">
              <DropdownMenuLabel className="bs-meta font-bold">{tr("components.bronnen.ReaderHeader.tekstgrootte")}</DropdownMenuLabel>
              <div className="flex items-center gap-1 px-2 pb-2">
                <button
                  type="button"
                  className={ICON_BTN}
                  aria-label={tr("components.bronnen.ReaderHeader.kleiner")}
                  disabled={sizeIndex === 0}
                  onClick={() => setSize(SIZES[sizeIndex - 1])}
                >
                  <Minus size={16} aria-hidden />
                </button>
                <span className="flex-1 text-center font-lora leading-10 text-ink" aria-live="polite">
                  <span style={{ fontSize: `${TEXT_SIZES[SIZES[sizeIndex]]}px` }}>{tr("components.bronnen.ReaderHeader.aa")}</span>
                </span>
                <button
                  type="button"
                  className={ICON_BTN}
                  aria-label={tr("components.bronnen.ReaderHeader.groter")}
                  disabled={sizeIndex === SIZES.length - 1}
                  onClick={() => setSize(SIZES[sizeIndex + 1])}
                >
                  <Plus size={16} aria-hidden />
                </button>
              </div>
              {hasRefs && (
                <>
                  <DropdownMenuSeparator />
                  <label className="flex cursor-pointer items-center justify-between gap-3 rounded-[7px] px-2 py-2 transition-colors hover:bg-line-soft">
                    <span className="min-w-0">
                      <span className="block text-[14.5px] font-semibold text-ink">{tr("components.bronnen.ReaderHeader.schriftteksten-voluit")}</span>
                      <span className="bs-small block">{tr("components.bronnen.ReaderHeader.toon-de-bijbelverzen-direct-onder-de")}</span>
                    </span>
                    <Switch
                      checked={refsOpen === "1"}
                      onCheckedChange={on => setRefsOpen(on ? "1" : "0")}
                      className="data-[state=checked]:bg-[#0D9488]"
                    />
                  </label>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          <button
            type="button"
            className={ICON_BTN}
            aria-pressed={bookmarked}
            aria-label={bookmarked ? tr("components.bronnen.ReaderHeader.bladwijzer-verwijderen") : tr("components.bronnen.ReaderHeader.bladwijzer-toevoegen")}
            title={bookmarked ? tr("components.bronnen.ReaderHeader.bladwijzer-verwijderen") : tr("components.bronnen.ReaderHeader.bladwijzer")}
            onClick={() => toggleBookmark(slug, sectionId)}
          >
            <Bookmark
              size={18}
              className={bookmarked ? "fill-current text-[color:var(--accent-ink)]" : ""}
              aria-hidden
            />
          </button>

          <button
            type="button"
            className={`${ICON_BTN} relative`}
            aria-expanded={noteOpen}
            aria-controls="bron-notitie"
            aria-label={tr("components.bronnen.ReaderHeader.notitie")}
            title={tr("components.bronnen.ReaderHeader.notitie")}
            onClick={() => setNoteOpen(v => !v)}
          >
            <NotebookPen size={18} aria-hidden />
            {note.trim() && (
              <span aria-hidden className="absolute right-[7px] top-[7px] h-[7px] w-[7px] rounded-full" style={{ backgroundColor: "#0D9488" }} />
            )}
          </button>

          <button type="button" className={ICON_BTN} aria-label={tr("components.bronnen.ReaderHeader.delen")} title={tr("components.bronnen.ReaderHeader.delen")} onClick={share}>
            {copied ? (
              <Check size={18} strokeWidth={2.6} className="text-[color:var(--accent-ink)]" aria-hidden />
            ) : (
              <Share2 size={18} aria-hidden />
            )}
          </button>
          <span
            role="status"
            className={
              copied
                ? "bs-a-rise absolute right-0 top-12 z-[6] whitespace-nowrap rounded-[10px] bg-ink px-[11px] py-1.5 text-[12px] font-bold text-surface"
                : "sr-only"
            }
          >
            {copied ? tr("components.bronnen.ReaderHeader.link-gekopieerd") : ""}
          </span>
        </div>
      </div>

      {noteOpen && (
        <div id="bron-notitie" className="bs-a-rise mt-[18px]">
          <label htmlFor="bron-notitie-tekst" className="mb-1.5 flex items-baseline justify-between gap-3">
            <span className="bs-eyebrow !text-ink-muted">{tr("components.bronnen.ReaderHeader.notitie")}</span>
            <span className="bs-small">{tr("components.bronnen.ReaderHeader.alleen-bewaard-in-deze-browser")}</span>
          </label>
          <textarea
            id="bron-notitie-tekst"
            ref={noteRef}
            value={note}
            onChange={e => setNote(e.target.value)}
            rows={4}
            placeholder={tr("components.bronnen.ReaderHeader.wat-valt-je-op-in-dit")}
            className="bs-field !text-[14.5px] !leading-[1.55]"
          />
        </div>
      )}
    </header>
  );
}

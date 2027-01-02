"use client";

import { refLabel } from "../../lib/i18n/books";
import { tr } from "../../lib/i18n";
import React, { useState, useEffect } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X, Lock, Users } from "lucide-react";
import { cn } from "../../lib/utils";
import { btn } from "../kit/Btn";
import { HighlightDots } from "./VerseMenu";
import s from "./reader.module.css";
import { useTranslation } from "../../app/i18n/client";
import { openProOffer } from "../../lib/proOffer";
import { DEFAULT_BIBLE } from '../../lib/i18n/content';

const LABEL = "bs-meta mb-[7px] block font-semibold";

/** A choice of two or three, over the full width. */
function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className={cn("bs-seg", s.seg)}>
      {options.map(o => (
        <button
          key={o.value}
          type="button"
          aria-pressed={o.value === value}
          onClick={() => onChange(o.value)}
          className={o.value === value ? "bs-on" : undefined}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

type Scope = "vers" | "gedeelte" | "hoofdstuk";

interface Note {
  _id: string;
  verseReference: string;
  book: string;
  chapter: number;
  verse?: number;
  verseEnd?: number;
  verseText: string;
  translation: string;
  noteText: string;
  highlightColor: string;
  tags: string[];
  isPrivate: boolean;
  type: "note" | "highlight" | "both";
  language: string;
  createdAt: string;
  updatedAt: string;
}

interface CreateNoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  verseReference: string;
  book: string;
  chapter: number;
  verse?: number;
  verseText: string;
  translation?: string;
  onSave?: (note: Note) => void;
  availableVerses?: number[];
  defaultScope?: Scope;
}

export function CreateNoteModal({
  isOpen,
  onClose,
  book,
  chapter,
  verse,
  verseText,
  translation = DEFAULT_BIBLE,
  onSave,
  availableVerses = [],
  defaultScope,
}: CreateNoteModalProps) {
  const { t } = useTranslation("notes");

  // Determine initial scope
  const initScope: Scope = defaultScope ?? "vers";
  const [scope, setScope]             = useState<Scope>(initScope);
  const [verseStart, setVerseStart]   = useState<number>(verse ?? availableVerses[0] ?? 1);
  const [verseEnd, setVerseEnd]       = useState<number>(verse ?? availableVerses[0] ?? 1);

  const [noteText, setNoteText]       = useState("");
  const [tags, setTags]               = useState<string[]>([]);
  const [newTag, setNewTag]           = useState("");
  const [selectedColor, setSelectedColor] = useState("yellow");
  const [noteType, setNoteType]       = useState<"note" | "highlight" | "both">("note");
  const [isSaving, setIsSaving]       = useState(false);
  const [error, setError]             = useState<string | null>(null);
  const [myGroups, setMyGroups]       = useState<{ _id: string; name: string }[]>([]);
  const [selectedGroupId, setGroupId] = useState("");
  const [loadingGroups, setLoadingGroups] = useState(false);

  // Fetch user's groups once when modal first opens
  useEffect(() => {
    if (!isOpen || myGroups.length > 0 || loadingGroups) return;
    setLoadingGroups(true);
    fetch("/api/groepen?mine=true")
      .then(r => r.ok ? r.json() : { groups: [] })
      .then(d => setMyGroups(d.groups || []))
      .catch(() => {})
      .finally(() => setLoadingGroups(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // Sync verse selectors when verse prop or scope changes
  useEffect(() => {
    if (verse != null) {
      setVerseStart(verse);
      setVerseEnd(verse);
    }
  }, [verse]);

  // Keep verseEnd >= verseStart
  useEffect(() => {
    if (verseEnd < verseStart) setVerseEnd(verseStart);
  }, [verseStart, verseEnd]);

  const computedReference = () => {
    if (scope === "hoofdstuk") return `${book} ${chapter}`;
    if (scope === "gedeelte")  return `${book} ${chapter}:${verseStart}-${verseEnd}`;
    return `${book} ${chapter}:${verse ?? verseStart}`;
  };

  const displayVerseText = () => {
    if (scope === "hoofdstuk") return tr("components.study.CreateNoteModal.heel", { ref: refLabel(`${book} ${chapter}`) });
    if (scope === "gedeelte")  return tr("components.study.CreateNoteModal.verzen", { from: verseStart, to: verseEnd });
    return verseText;
  };

  const handleAddTag = () => {
    const tag = newTag.trim().toLowerCase();
    if (tag && !tags.includes(tag)) {
      setTags([...tags, tag]);
      setNewTag("");
    }
  };

  const reset = () => {
    setScope(initScope);
    setNoteText("");
    setTags([]);
    setNewTag("");
    setSelectedColor("yellow");
    setNoteType("note");
    setGroupId("");
    setError(null);
    if (verse != null) { setVerseStart(verse); setVerseEnd(verse); }
  };

  /**
   * A pure highlight has no note text.
   *
   * The thoughts field is hidden for it, so it must not be required - and
   * whatever was typed before the type was switched must not be saved either:
   * the reader was told that text belongs to a note, and a highlight is not
   * one. The state itself is kept, so switching back restores what they wrote.
   */
  const wantsText = noteType !== "highlight";

  const handleSave = async () => {
    if (wantsText && !noteText.trim()) { setError(t("error_note_text_required")); return; }
    setIsSaving(true);
    setError(null);

    try {
      const noteData = {
        verseReference: computedReference(),
        book,
        chapter,
        verse:    scope === "vers"     ? (verse ?? verseStart) : scope === "gedeelte" ? verseStart : undefined,
        verseEnd: scope === "gedeelte" ? verseEnd : undefined,
        verseText: displayVerseText(),
        translation,
        noteText: wantsText ? noteText.trim() : "",
        highlightColor: selectedColor,
        tags,
        isPrivate: !selectedGroupId,
        type: noteType,
        groupId: selectedGroupId || null,
      };

      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(noteData),
      });

      if (!res.ok) {
        const err = await res.json();
        // The free note limit: offer Pro right here. The note dialog stays
        // open underneath, so nothing the reader typed is lost.
        if (err?.code === "NOTE_LIMIT_REACHED") {
          openProOffer({ surface: "note_limit", reason: err.error });
        }
        throw new Error(err.error || t("error_save_failed"));
      }

      const saved = await res.json();
      reset();
      onClose();
      if (onSave) onSave(saved);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("error_save_failed"));
    } finally {
      setIsSaving(false);
    }
  };

  const handleClose = () => { reset(); onClose(); };

  const scopeLabels: Record<Scope, string> = {
    vers:      tr("components.study.CreateNoteModal.vers"),
    gedeelte:  tr("components.study.CreateNoteModal.gedeelte"),
    hoofdstuk: tr("components.study.CreateNoteModal.hoofdstuk"),
  };

  const canSave = !isSaving && (!wantsText || !!noteText.trim());

  return (
    <DialogPrimitive.Root open={isOpen} onOpenChange={open => { if (!open) handleClose(); }}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className="fixed inset-0 z-[100] bg-black/50
            data-[state=open]:animate-in data-[state=open]:fade-in-0
            data-[state=closed]:animate-out data-[state=closed]:fade-out-0
            motion-reduce:animate-none"
        />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="bs-modal fixed left-1/2 top-1/2 z-[101] flex max-h-[calc(100dvh-40px)] w-[calc(100%-2rem)] max-w-[560px]
            -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden p-0 outline-none
            data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95
            data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95
            motion-reduce:animate-none"
        >
          <div className="bs-row flex-none border-b border-line pb-3.5 pl-6 pr-3.5 pt-4">
            <DialogPrimitive.Title className="bs-h2 min-w-0 flex-1 text-ink">{tr("components.study.CreateNoteModal.nieuwe-notitie")}</DialogPrimitive.Title>
            <DialogPrimitive.Close aria-label={tr("components.study.CreateNoteModal.sluiten")} className="bs-icon-btn flex-none">
              <X size={20} aria-hidden />
            </DialogPrimitive.Close>
          </div>

          <div className="flex min-h-0 flex-1 flex-col gap-[18px] overflow-y-auto px-6 py-[18px] max-md:px-4">
            <div>
              <p className={LABEL}>{tr("components.study.CreateNoteModal.notitie-voor")}</p>
              <Segmented<Scope>
                label={tr("components.study.CreateNoteModal.notitie-voor")}
                value={scope}
                onChange={setScope}
                options={(["vers", "gedeelte", "hoofdstuk"] as Scope[]).map(value => ({ value, label: scopeLabels[value] }))}
              />

              {scope === "gedeelte" && availableVerses.length > 0 && (
                <div className="bs-row mt-3">
                  <label className="min-w-0 flex-1">
                    <span className="bs-small mb-[5px] block font-semibold">{tr("components.study.CreateNoteModal.van-vers")}</span>
                    <select value={verseStart} onChange={e => setVerseStart(Number(e.target.value))} className="bs-field bs-num cursor-pointer text-[14.5px] text-ink">
                      {availableVerses.map(v => <option key={v} value={v}>{v}</option>)}
                    </select>
                  </label>
                  <label className="min-w-0 flex-1">
                    <span className="bs-small mb-[5px] block font-semibold">{tr("components.study.CreateNoteModal.tot-vers")}</span>
                    <select value={verseEnd} onChange={e => setVerseEnd(Number(e.target.value))} className="bs-field bs-num cursor-pointer text-[14.5px] text-ink">
                      {availableVerses.filter(v => v >= verseStart).map(v => <option key={v} value={v}>{v}</option>)}
                    </select>
                  </label>
                </div>
              )}

              <div className="mt-3 rounded-[12px] bg-sunken px-4 py-3">
                <p className="text-[14px] font-semibold text-[var(--accent-ink)]">{refLabel(computedReference())}</p>
                {scope === "vers" && verseText && (
                  <p className="bs-verse mt-[5px] text-[14.5px] leading-[1.6]">{verseText}</p>
                )}
                {scope !== "vers" && <p className="bs-meta mt-1">{displayVerseText()}</p>}
              </div>
            </div>

            <div>
              <p className={LABEL}>{t("note_type_label")}</p>
              <Segmented<"note" | "highlight" | "both">
                label={t("note_type_label")}
                value={noteType}
                onChange={setNoteType}
                options={(["note", "highlight", "both"] as const).map(type => ({
                  value: type,
                  label: type === "note" ? t("type_note") : type === "highlight" ? t("type_highlight") : t("type_both"),
                }))}
              />
            </div>

            {(noteType === "highlight" || noteType === "both") && (
              <div>
                <p className={cn(LABEL, "mb-[9px]")}>{t("highlight_color_label")}</p>
                <div className="flex flex-wrap gap-3.5 pl-1">
                  <HighlightDots value={selectedColor} onPick={setSelectedColor} />
                </div>
              </div>
            )}

            {/* Absent for a pure highlight: marking a verse is not writing about
                it, and an empty box under "Markering" invited people to type
                something the save would then have thrown away. */}
            {wantsText && (
              <label>
                <span className={LABEL}>{t("note_thoughts_label")}</span>
                <textarea
                  value={noteText}
                  onChange={e => setNoteText(e.target.value)}
                  placeholder={tr("components.study.CreateNoteModal.schrijf-je-gedachten-inzichten-of-vragen")}
                  rows={4}
                  className="bs-field block text-[14.5px] leading-[1.6] text-ink placeholder:text-ink-faint max-md:text-[16px]"
                />
              </label>
            )}

            <div>
              <label htmlFor="nieuwe-notitie-tag" className={LABEL}>{t("tags_label")}</label>
              {tags.length > 0 && (
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {tags.map(tag => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setTags(tags.filter(other => other !== tag))}
                      aria-label={tr("components.study.CreateNoteModal.tag-verwijderen", { tag: tag })}
                      className="bs-chip h-[30px] max-w-full"
                    >
                      <span className="bs-trunc">#{tag}</span>
                      <X size={14} className="flex-none" aria-hidden />
                    </button>
                  ))}
                </div>
              )}
              <div className="flex gap-2.5">
                <div className="bs-field min-w-0 flex-1">
                  <input
                    id="nieuwe-notitie-tag"
                    value={newTag}
                    onChange={e => setNewTag(e.target.value)}
                    placeholder={t("tag_placeholder")}
                    className="text-ink placeholder:text-ink-faint"
                    onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); handleAddTag(); } }}
                  />
                </div>
                <button type="button" onClick={handleAddTag} className={btn("s", "md", false, "flex-none")}>{t("add_tag")}</button>
              </div>
            </div>

            <div>
              <p className={LABEL}>{tr("components.study.CreateNoteModal.zichtbaarheid")}</p>
              {loadingGroups ? (
                <span className={s.sk} style={{ height: 72, borderRadius: 16 }} />
              ) : (
                <>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setGroupId("")}
                      aria-pressed={!selectedGroupId}
                      className={cn("bs-tile text-left", !selectedGroupId && "bs-on")}
                    >
                      <span className="flex items-center gap-2 text-[14.5px] font-bold text-ink"><Lock size={16} aria-hidden />{tr("components.study.CreateNoteModal.alleen-voor-mij")}</span>
                      <span className="bs-small mt-[3px] block">{tr("components.study.CreateNoteModal.alleen-jij-kunt-deze-notitie-zien")}</span>
                    </button>
                    {myGroups.length > 0 && (
                      <button
                        type="button"
                        onClick={() => !selectedGroupId && setGroupId(myGroups[0]._id)}
                        aria-pressed={!!selectedGroupId}
                        className={cn("bs-tile text-left", selectedGroupId && "bs-on")}
                      >
                        <span className="flex items-center gap-2 text-[14.5px] font-bold text-ink"><Users size={16} aria-hidden />{tr("components.study.CreateNoteModal.bijbelgroep")}</span>
                        <span className="bs-small mt-[3px] block">{tr("components.study.CreateNoteModal.gedeeld-met-de-leden-van-een")}</span>
                      </button>
                    )}
                  </div>
                  {selectedGroupId && (
                    <select
                      value={selectedGroupId}
                      onChange={e => setGroupId(e.target.value)}
                      aria-label={tr("components.study.CreateNoteModal.kies-een-groep")}
                      className="bs-field mt-2.5 cursor-pointer text-[14.5px] text-ink"
                    >
                      {myGroups.map(g => <option key={g._id} value={g._id}>{g.name}</option>)}
                    </select>
                  )}
                </>
              )}
            </div>

            {error && <p role="alert" className="bs-body rounded-[12px] bg-danger-wash px-4 py-3 text-danger-ink">{error}</p>}
          </div>

          {/* Pinned below the scrolling body so they never scroll away. */}
          <div className="flex flex-none justify-end gap-2.5 border-t border-line px-6 pb-4 pt-3.5 max-md:px-4">
            <button type="button" onClick={handleClose} disabled={isSaving} className={btn("s")}>{t("cancel")}</button>
            <button type="button" onClick={handleSave} disabled={!canSave} className={btn(canSave ? "p" : "off")}>
              {isSaving ? t("saving") : t("save_note")}
            </button>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

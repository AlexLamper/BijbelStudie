'use client';

import { tr } from "../../../lib/i18n";
import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Maximize2, Volume2 } from 'lucide-react';

import type { ReadingPreferences } from '../../../hooks/useReadingPreferences';
import VersionPicker from '../VersionPicker';

/** The caps label over a group of controls in this menu. */
const EYEBROW = 'bs-eyebrow mb-1.5 block text-ink-muted';

const FONT_SIZES: { value: ReadingPreferences['fontSize']; label: string; name: string; size: number }[] = [
  { value: 'sm', label: 'A', name: tr("components.study.flow.StudySettingsMenu.klein"), size: 12 },
  { value: 'base', label: 'A', name: tr("components.study.flow.StudySettingsMenu.normaal"), size: 14 },
  { value: 'lg', label: 'A', name: tr("components.study.flow.StudySettingsMenu.groot"), size: 16 },
  { value: 'xl', label: 'A', name: tr("components.study.flow.StudySettingsMenu.extra-groot"), size: 18 },
];

const FONT_FAMILIES: { value: ReadingPreferences['fontFamily']; label: string }[] = [
  { value: 'serif', label: tr("components.study.flow.StudySettingsMenu.serif") },
  { value: 'sans', label: tr("components.study.flow.StudySettingsMenu.schreefloos") },
];

const LINE_HEIGHTS: { value: ReadingPreferences['lineHeight']; label: string }[] = [
  { value: 'normal', label: tr("components.study.flow.StudySettingsMenu.compact") },
  { value: 'relaxed', label: tr("components.study.flow.StudySettingsMenu.ruim") },
  { value: 'loose', label: tr("components.study.flow.StudySettingsMenu.extra-ruim") },
];

/** A row of mutually exclusive choices. */
function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  /** `name` says what a bare "A" means, `size` draws it at that size. */
  options: { value: T; label: string; name?: string; size?: number }[];
  onChange: (value: T) => void;
}) {
  return (
    <div>
      <p className={EYEBROW}>{label}</p>
      <div className="bs-seg flex">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={option.value === value}
            aria-label={option.name}
            className={`flex-1 whitespace-nowrap px-2 ${option.value === value ? 'bs-on' : ''}`}
            style={option.size ? { fontSize: option.size } : undefined}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/** A labelled on/off row; the whole row is the switch. */
function Toggle({
  label,
  hint,
  on,
  onToggle,
  icon,
}: {
  label: string;
  hint?: string;
  on: boolean;
  onToggle: () => void;
  icon: React.ReactNode;
}) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={onToggle} className="bs-row w-full py-[9px] text-left">
      <span aria-hidden className="flex w-5 flex-none justify-center font-bold text-ink-muted">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold leading-[1.3]">{label}</span>
        {hint && <span className="bs-small">{hint}</span>}
      </span>
      <span aria-hidden className={`bs-switch ${on ? 'bs-on' : ''}`} />
    </button>
  );
}

/**
 * Everything about HOW this study session is presented, in one place.
 *
 * These controls existed already but were scattered: the translation and the
 * type settings were on the passage step only, sound and full screen were two
 * unlabelled icons in the bar, and nothing said they belonged together. A reader
 * who wanted bigger text on the reflection step had no way to get it without
 * walking back to step 2.
 *
 * Deliberately session settings, not study settings. Nothing here writes
 * StudyEnrollment: the translation is a per-lesson view (see the note on
 * `version` in StudyFlowShell), the reading preferences are the account-wide
 * ones already shared with /lezen, and sound is device-local. The study's own
 * rhythm, depth and default translation stay on the detail page, which is where
 * a decision that governs every future lesson belongs.
 */
export default function StudySettingsMenu({
  open,
  onOpenChange,
  preferences,
  onUpdatePreferences,
  version,
  versions,
  onVersionChange,
  soundOn,
  onToggleSound,
  fullscreen,
  onToggleFullscreen,
  reduceMotion,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  preferences: ReadingPreferences;
  onUpdatePreferences: (prefs: Partial<ReadingPreferences>) => void;
  version: string;
  versions: { id: string; name: string; language?: string }[];
  onVersionChange: (id: string) => void;
  soundOn: boolean;
  onToggleSound: () => void;
  fullscreen: boolean;
  onToggleFullscreen: () => void;
  reduceMotion: boolean | null;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onOpenChange(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onOpenChange]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40"
            onClick={() => onOpenChange(false)}
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            style={{ backgroundColor: 'rgba(0,0,0,.35)' }}
          />
          <motion.div
            role="dialog"
            aria-label={tr("components.study.flow.StudySettingsMenu.instellingen-voor-deze-sessie")}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-2.5 top-[58px] z-[41] flex max-h-[calc(100dvh-80px)] w-[min(calc(100vw-20px),312px)] flex-col gap-3.5 overflow-y-auto rounded-[18px] border border-line bg-surface p-4 text-[14.5px] leading-[1.5] text-ink shadow-[var(--pop)]"
          >
            <div>
              <p className={EYEBROW}>{tr("components.study.flow.StudySettingsMenu.vertaling")}</p>
              <VersionPicker versions={versions} current={version} onPick={onVersionChange}>
                <button type="button" aria-label={tr("components.study.flow.StudySettingsMenu.vertaling-kiezen")} data-track="study_settings_version" className="bs-field px-3 text-left">
                  <span className="bs-trunc min-w-0 flex-1 font-semibold">{versions.find((v) => v.id === version)?.name ?? tr("components.study.flow.StudySettingsMenu.vertaling")}</span>
                  <ChevronDown size={18} className="flex-none text-ink-muted" aria-hidden />
                </button>
              </VersionPicker>
              <p className="bs-small mt-1.5">{tr("components.study.flow.StudySettingsMenu.alleen-voor-deze-les-je-studie")}</p>
            </div>

            <Segmented
              label={tr("components.study.flow.StudySettingsMenu.tekstgrootte")}
              value={preferences.fontSize}
              options={FONT_SIZES}
              onChange={(fontSize) => onUpdatePreferences({ fontSize })}
            />

            <Segmented
              label={tr("components.study.flow.StudySettingsMenu.lettertype")}
              value={preferences.fontFamily}
              options={FONT_FAMILIES}
              onChange={(fontFamily) => onUpdatePreferences({ fontFamily })}
            />

            <Segmented
              label={tr("components.study.flow.StudySettingsMenu.regelafstand")}
              value={preferences.lineHeight}
              options={LINE_HEIGHTS}
              onChange={(lineHeight) => onUpdatePreferences({ lineHeight })}
            />

            <div className="bs-rows -mb-2 border-t border-line">
              <Toggle
                label={tr("components.study.flow.StudySettingsMenu.versnummers")}
                on={preferences.showVerseNumbers}
                onToggle={() =>
                  onUpdatePreferences({ showVerseNumbers: !preferences.showVerseNumbers })
                }
                icon="1"
              />
              <Toggle
                label={tr("components.study.flow.StudySettingsMenu.geluid")}
                hint={tr("components.study.flow.StudySettingsMenu.bij-het-wisselen-van-stap")}
                on={soundOn}
                onToggle={onToggleSound}
                icon={<Volume2 size={20} />}
              />
              <Toggle
                label={tr("components.study.flow.StudySettingsMenu.volledig-scherm")}
                on={fullscreen}
                onToggle={onToggleFullscreen}
                icon={<Maximize2 size={19} />}
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

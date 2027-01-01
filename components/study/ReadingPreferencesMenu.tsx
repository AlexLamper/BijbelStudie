import { tr } from "../../lib/i18n";
import React, { useState } from 'react';
import { Minus, Plus, RotateCcw, Type } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { ReadingPreferences } from '../../hooks/useReadingPreferences';
import { cn } from '../../lib/utils';
import { btn } from '../kit/Btn';
import { useTranslation } from '../../app/i18n/client';
import s from './reader.module.css';

interface PanelProps {
  preferences: ReadingPreferences;
  onUpdate: (prefs: Partial<ReadingPreferences>) => void;
}

const SIZES = ['sm', 'base', 'lg', 'xl'];
const SIZE_NAMES = [tr("components.study.ReadingPreferencesMenu.klein"), tr("components.study.ReadingPreferencesMenu.normaal"), tr("components.study.ReadingPreferencesMenu.groot"), tr("components.study.ReadingPreferencesMenu.extra-groot")];
/** The passage sizes of ChapterViewer, two up: "Aa" shows what you will get. */
const SAMPLE = ['text-[17px]', 'text-[19px]', 'text-[21px]', 'text-[23px]'];
const FAMILY: Record<string, string> = { sans: 'font-sans', serif: 'font-serif', mono: 'font-mono' };

/** "Leesvoorkeuren", without the box around it. */
export function ReadingPreferencesPanel({ preferences, onUpdate }: PanelProps) {
  const { t } = useTranslation('preferences');
  const [asking, setAsking] = useState(false);
  const size = Math.max(0, SIZES.indexOf(preferences.fontSize));

  const rows = [
    { key: 'fontFamily' as const, label: t('font_family'), options: [['sans', t('sans')], ['serif', t('serif')], ['mono', t('mono')]] },
    { key: 'lineHeight' as const, label: t('line_height'), options: [['normal', t('compact')], ['relaxed', t('normal')], ['loose', t('loose')]] },
    { key: 'letterSpacing' as const, label: t('letter_spacing'), options: [['tight', t('tight')], ['normal', t('normal')], ['wide', t('wide')]] },
  ];

  const reset = () => {
    // Scripture is Lora until a reader says otherwise (useReadingPreferences).
    onUpdate({ fontSize: 'base', fontFamily: 'serif', lineHeight: 'relaxed', letterSpacing: 'normal', showVerseNumbers: true });
    setAsking(false);
  };

  return (
    <div className="flex flex-col gap-3.5">
      <div className="bs-row">
        <h2 className="bs-h3 flex-1 text-ink">{t('reading_preferences')}</h2>
        <button type="button" onClick={() => setAsking(a => !a)} aria-expanded={asking} aria-label={t('reset_to_default')} title={t('reset_to_default')} className="bs-icon-btn h-8 w-8">
          <RotateCcw size={16} aria-hidden />
        </button>
      </div>

      {asking && (
        <div className={cn(s.in, 'rounded-xl bg-[var(--surface-sunken)] px-3.5 py-3')}>
          <p className="bs-meta">{t('reset_confirm')}</p>
          <div className="mt-2.5 flex gap-2">
            <button type="button" onClick={reset} className={btn('p', 'sm')}>{tr("components.study.ReadingPreferencesMenu.herstel")}</button>
            <button type="button" onClick={() => setAsking(false)} className={btn('t', 'sm')}>{tr("components.study.ReadingPreferencesMenu.annuleren")}</button>
          </div>
        </div>
      )}

      <div>
        <div className="mb-[7px] flex items-center justify-between">
          <span className="bs-small font-semibold">{t('font_size')}</span>
          <span className="bs-small font-bold text-ink">{SIZE_NAMES[size]}</span>
        </div>
        <div className="bs-row gap-2">
          <button type="button" disabled={size === 0} onClick={() => onUpdate({ fontSize: SIZES[size - 1] })} aria-label={tr("components.study.ReadingPreferencesMenu.kleiner")} className={btn('s', 'sm', false, 'flex-1')}>
            <Minus size={16} strokeWidth={2.4} aria-hidden />
          </button>
          <span className={cn('w-14 text-center text-ink', FAMILY[preferences.fontFamily] ?? 'font-serif', SAMPLE[size])} aria-hidden>{tr("components.study.ReadingPreferencesMenu.aa")}</span>
          <button type="button" disabled={size === SIZES.length - 1} onClick={() => onUpdate({ fontSize: SIZES[size + 1] })} aria-label={tr("components.study.ReadingPreferencesMenu.groter")} className={btn('s', 'sm', false, 'flex-1')}>
            <Plus size={16} strokeWidth={2.4} aria-hidden />
          </button>
        </div>
      </div>

      {rows.map(row => (
        <div key={row.key}>
          <div className="bs-small mb-[7px] font-semibold">{row.label}</div>
          <div className={cn('bs-seg', s.seg)} role="group" aria-label={row.label}>
            {row.options.map(([value, label]) => {
              const on = preferences[row.key] === value;
              return (
                <button key={value} type="button" aria-pressed={on} onClick={() => onUpdate({ [row.key]: value })} className={cn(on && 'bs-on', row.key === 'fontFamily' && FAMILY[value])}>
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <div className="bs-row">
        <span className="flex-1 text-[13.5px] font-semibold text-ink">{t('verse_numbers')}</span>
        <button
          type="button"
          role="switch"
          aria-checked={preferences.showVerseNumbers}
          aria-label={t('verse_numbers')}
          onClick={() => onUpdate({ showVerseNumbers: !preferences.showVerseNumbers })}
          className={preferences.showVerseNumbers ? 'bs-switch bs-on' : 'bs-switch'}
        />
      </div>
    </div>
  );
}

/** The same panel behind a button of its own, for the lesson's "Lezen" step. */
export function ReadingPreferencesMenu({ preferences, onUpdate, triggerClassName = '' }: PanelProps & { triggerClassName?: string }) {
  const { t } = useTranslation('preferences');
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" title={t('reading_preferences')} aria-label={t('reading_preferences')} className={btn('s', 'sm', false, cn(s.icon, triggerClassName))}>
          <Type size={17} aria-hidden />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[312px] rounded-2xl border-line bg-surface px-4 pb-4 pt-3.5 shadow-pop" align="center">
        <ReadingPreferencesPanel preferences={preferences} onUpdate={onUpdate} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

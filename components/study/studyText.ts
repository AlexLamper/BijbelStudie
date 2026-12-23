import type { CSSProperties } from 'react';
import type { ReadingPreferences } from '../../hooks/useReadingPreferences';

/**
 * The commentary and the book introduction beside the text. They follow the
 * reader's size, line height and spacing, but stay in the interface face:
 * "Serif" is about the bible text.
 */
export function studyTextClass(preferences?: Partial<ReadingPreferences> | null): string {
  const size = { sm: 'text-[13.5px]', base: 'text-[14.5px]', lg: 'text-[16px]', xl: 'text-[18px]' }[preferences?.fontSize ?? 'base'] ?? 'text-[14.5px]';
  const spacing = { tight: 'tracking-tight', normal: 'tracking-normal', wide: 'tracking-wide' }[preferences?.letterSpacing ?? 'normal'] ?? 'tracking-normal';
  const face = preferences?.fontFamily === 'mono' ? 'font-mono' : 'font-sans';
  return `text-ink-body ${size} ${spacing} ${face}`;
}

export function studyTextStyle(preferences?: Partial<ReadingPreferences> | null): CSSProperties {
  return { lineHeight: { normal: 1.5, relaxed: 1.7, loose: 2 }[preferences?.lineHeight ?? 'relaxed'] ?? 1.7 };
}

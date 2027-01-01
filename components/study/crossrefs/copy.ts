'use client';

import { tr } from "../../../lib/i18n";
import { useMemo } from 'react';

import { useTranslation } from '../../../app/i18n/client';

/**
 * Every Dutch string the cross-reference surfaces say, in one place.
 *
 * The copy itself lives in `app/i18n/locales/nl/study.json` (`cross_references`
 * and `tabs.crossrefs`, CROSS_LINKS_PLAN.md §4.4) and is read through i18next
 * like the rest of the reader. This table maps the short name each component
 * asks for onto that key, and carries a `defaultValue` so a key that has not
 * landed yet renders the sentence rather than its own name - the feature is
 * open to guests too, and a raw `cross_references.empty` on
 * screen is worse than a duplicated string in this file.
 *
 * Interpolation never uses the variable name `count`: i18next reads that one as
 * a plural selector and would go looking for `_one` / `_other` keys that do not
 * exist, taking the default value down with it. The JSON uses `{{n}}` and
 * `{{ref}}`.
 */
const COPY = {
  /** Materials-pane tab label. Short on purpose - the row is 446 px wide. */
  tab: ['tabs.crossrefs', tr("components.study.crossrefs.copy.verwijzingen")],
  panel_title: ['cross_references.panel_title', tr("components.study.crossrefs.copy.kruisverwijzingen")],
  sort_hint: ['cross_references.sort_hint', tr("components.study.crossrefs.copy.meest-relevante-eerst")],
  show_all: ['cross_references.expand', tr("components.study.crossrefs.copy.toon-alle")],
  show_less: ['cross_references.collapse', tr("components.study.crossrefs.copy.minder-tonen")],
  go_to_text: ['cross_references.navigate', tr("components.study.crossrefs.copy.ga-naar-tekst")],
  back_to: ['cross_references.back', tr("components.study.crossrefs.copy.terug-naar")],
  empty: ['cross_references.empty', tr("components.study.crossrefs.copy.geen-kruisverwijzingen-bij-dit-vers")],
  error: ['cross_references.error', tr("components.study.crossrefs.copy.kruisverwijzingen-konden-niet-worden-geladen")],
  numbering_fallback: [
    'cross_references.numbering_fallback',
    tr("components.study.crossrefs.copy.versnummering-kan-in-deze-vertaling-afwijken"),
  ],
  missing_verse: ['cross_references.missing_target', tr("components.study.crossrefs.copy.dit-vers-ontbreekt-in-deze-vertaling")],
  open_in_lezen: ['cross_references.open_in_lezen', tr("components.study.crossrefs.copy.openen-in-lezen")],
  button_label: ['cross_references.aria.toggle', tr("components.study.crossrefs.copy.kruisverwijzingen-bij-vers")],
  panel_label: ['cross_references.aria.toggle', tr("components.study.crossrefs.copy.kruisverwijzingen-bij-vers")],
  verse_actions_label: ['cross_references.aria.verse_actions', tr("components.study.crossrefs.copy.acties-bij-vers")],

  // Keys the web reader needs that the shared §4.4 table does not list. They
  // are namespaced into the same block, so they land beside the rest when they
  // are added to study.json.
  tab_intro: [
    'cross_references.tab_intro',
    tr("components.study.crossrefs.copy.andere-bijbelteksten-die-over-hetzelfde-spreken"),
  ],
  chapter_empty: [
    'cross_references.chapter_empty',
    tr("components.study.crossrefs.copy.geen-kruisverwijzingen-in-dit-hoofdstuk"),
  ],
  /**
   * The study flow's panel is cut down to the lesson's verse range, so it
   * cannot say "in dit hoofdstuk" - the chapter around the gedeelte usually
   * does have references, and claiming otherwise would read as a bug.
   */
  passage_empty: [
    'cross_references.passage_empty',
    tr("components.study.crossrefs.copy.geen-kruisverwijzingen-in-dit-gedeelte"),
  ],
  verse_heading: ['cross_references.verse_heading', tr("components.study.crossrefs.copy.vers")],
  loading: ['cross_references.loading', tr("components.study.crossrefs.copy.kruisverwijzingen-laden")],
  expand_row: ['cross_references.aria.expand_row', tr("components.study.crossrefs.copy.toon-de-tekst-van")],
  collapse_row: ['cross_references.aria.collapse_row', tr("components.study.crossrefs.copy.verberg-de-tekst-van")],
  jump_to_verse: ['cross_references.aria.jump_to_verse', tr("components.study.crossrefs.copy.spring-naar-vers-in-de-tekst")],
  /** The locked row under a free reader's first references (lib/entitlements FREE_CROSS_REFS). */
  locked_one: ['cross_references.locked_one', tr("components.study.crossrefs.copy.nog-1-kruisverwijzing-met-pro")],
  locked_other: ['cross_references.locked_other', tr("components.study.crossrefs.copy.nog-kruisverwijzingen-met-pro")],
  locked_aria: [
    'cross_references.aria.locked',
    tr("components.study.crossrefs.copy.nog-van-de-kruisverwijzingen-bij-dit"),
  ],
  /** The line the Pro offer dialog opens with when the locked row raised it. */
  locked_reason: [
    'cross_references.locked_reason',
    tr("components.study.crossrefs.copy.met-pro-zie-je-alle-kruisverwijzingen"),
  ],
} as const;

export type CrossRefCopyKey = keyof typeof COPY;

/** `c('show_all', { n: 23 })` → "Toon alle 23". */
export type CrossRefCopy = (
  key: CrossRefCopyKey,
  vars?: Record<string, string | number>,
) => string;

export function useCrossRefCopy(): CrossRefCopy {
  const { t } = useTranslation('study');
  return useMemo<CrossRefCopy>(
    () => (key, vars) => {
      const [path, fallback] = COPY[key];
      return String(t(path, { defaultValue: fallback, ...(vars ?? {}) }));
    },
    [t],
  );
}

'use client';

import { tr } from "../../lib/i18n";
import React, { useEffect, useRef, useState } from 'react';
import { useSession } from 'next-auth/react';
import TabComponent from './TabComponent';
import type { CrossRefNavigateTarget } from './crossrefs/CrossRefList';
import { useCrossRefCopy } from './crossrefs/copy';

import { ReadingPreferences } from '../../hooks/useReadingPreferences';
import { useIsPro } from '../../hooks/useIsPro';
import { cn } from '../../lib/utils';
import { HAS_COMMENTARIES } from '../../lib/i18n/content';
import s from './reader.module.css';

/** The tab that is open at first. */
export const FIRST_MATERIALS_TAB = HAS_COMMENTARIES ? 'commentary' : 'crossrefs';

interface StudyMaterialsSectionProps {
  selectedBook: string;
  selectedChapter: number;
  selectedVersion: string | null;
  selectedCommentary: string;
  versions: { id: string; name: string; language?: string }[];
  onNextChapter: () => void;
  onPrevChapter: () => void;
  onCommentaryChange: (commentary: string) => void;
  onDownload: () => void;
  t: (key: string) => string;
  height?: number;
  preferences?: ReadingPreferences;
  // Optional controlled tab (used by the studie page to jump to the AI tab)
  activeTab?: string;
  onActiveTabChange?: (id: string) => void;
  aiQuestion?: string | null;
  onAiQuestionConsumed?: () => void;
  /** The translation's own book list, for cross-reference labels. */
  books?: readonly string[];
  /** The Verwijzingen tab scrolls the reader beside it to a verse. */
  onFocusVerse?: (verse: number) => void;
  /** A cross-reference was followed from the tab. */
  onCrossRefNavigate?: (target: CrossRefNavigateTarget) => void;
}

export default function StudyMaterialsSection({
  selectedBook,
  selectedChapter,
  selectedVersion,
  selectedCommentary,
  versions,
  onNextChapter,
  onPrevChapter,
  onCommentaryChange,
  onDownload,
  t,
  preferences,
  activeTab: activeTabProp,
  onActiveTabChange,
  aiQuestion,
  onAiQuestionConsumed,
  books,
  onFocusVerse,
  onCrossRefNavigate,
}: StudyMaterialsSectionProps) {
  const c = useCrossRefCopy();
  const [internalTab, setInternalTab] = useState(FIRST_MATERIALS_TAB);
  const activeTab = activeTabProp ?? internalTab;
  const setActiveTab = onActiveTabChange ?? setInternalTab;

  // The PRO mark on Grondtekst is an upsell, so a Pro reader never sees it.
  // Same flag OriginalText gates the verses on (session.user.isSubscribed via
  // useIsPro), so mark and access cannot disagree. Held back while the session
  // is still loading so a Pro reader never sees it flash in and out.
  const { status: sessionStatus } = useSession();
  const isPro = useIsPro();
  const showProMark = sessionStatus !== 'loading' && !isPro;

  /** The six tabs (five without commentaries). "Verwijzingen" is the short label on purpose: the row is tight. */
  const tabs: { id: string; label: string; pro?: boolean }[] = [
    ...(HAS_COMMENTARIES ? [{ id: 'commentary', label: t('tabs.commentary') }] : []),
    { id: 'crossrefs',  label: c('tab') },
    { id: 'original',   label: t('tabs.original'), pro: showProMark },
    { id: 'historical', label: tr("components.study.StudyMaterialsSection.algemene-info") },
    { id: 'notes',      label: tr("components.study.StudyMaterialsSection.mijn-notities") },
    { id: 'ai',         label: tr("components.study.StudyMaterialsSection.ai-assistent") },
  ];
  const activeRef = useRef<HTMLButtonElement>(null);

  // On a phone the row scrolls; a tab opened from elsewhere has to be in sight.
  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [activeTab]);

  return (
    <section aria-label={tr("components.study.StudyMaterialsSection.studiemateriaal")} className="relative flex h-full min-w-0 flex-col overflow-hidden bg-surface">
      <div className={s.tabs} role="tablist" aria-label={tr("components.study.StudyMaterialsSection.studiemateriaal")}>
        {tabs.map(({ id, label, pro }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              ref={active ? activeRef : undefined}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(id)}
              data-track={`reading_tab_${id}`}
              className={cn(s.tab, active && s.tabOn)}
            >
              {label}
              {pro && <span className="bs-tag bs-pro h-[18px] px-[5px] text-[11px]">{tr("components.study.StudyMaterialsSection.pro")}</span>}
            </button>
          );
        })}
      </div>

      <div className="relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <TabComponent
          selectedBook={selectedBook}
          selectedChapter={selectedChapter}
          selectedVersion={selectedVersion}
          selectedCommentary={selectedCommentary}
          t={t}
          versions={versions}
          onNextChapter={onNextChapter}
          onPrevChapter={onPrevChapter}
          onCommentaryChange={onCommentaryChange}
          onDownload={onDownload}
          height={1}
          activeTab={activeTab}
          preferences={preferences}
          aiQuestion={aiQuestion}
          onAiQuestionConsumed={onAiQuestionConsumed}
          books={books}
          onFocusVerse={onFocusVerse}
          onCrossRefNavigate={onCrossRefNavigate}
        />
        {activeTab !== 'ai' && <div className={cn(s.fade, activeTab === 'original' && s.fadeDeep)} />}
      </div>
    </section>
  );
}

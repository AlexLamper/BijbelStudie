'use client';

import React from 'react';
import { ChapterNotes } from './ChapterNotes';
import HistoricalContext from './HistoricalContext';
import { useKeyboardShortcuts, KeyboardShortcut } from '../../hooks/useKeyboardShortcuts';
import CommentaryComponent from './CommentaryComponent';
import { HAS_COMMENTARIES } from '../../lib/i18n/content';
import OriginalText from './OriginalText';
import AiAssistant from './AiAssistant';
import CrossRefsTab from './crossrefs/CrossRefsTab';
import type { CrossRefNavigateTarget } from './crossrefs/CrossRefList';
import { ReadingPreferences } from '../../hooks/useReadingPreferences';

interface TabComponentProps {
  selectedBook: string;
  selectedChapter: number;
  selectedVersion?: string | null;
  selectedCommentary?: string;
  t: (key: string) => string;
  versions: { id: string; name: string; language?: string }[];
  versionObjects?: { id: string; name: string; abbreviation: string }[];
  onNextChapter: () => void;
  onPrevChapter: () => void;
  onCommentaryChange?: (commentary: string) => void;
  onDownload: () => void;
  height?: number;
  preferences?: ReadingPreferences;
  aiQuestion?: string | null;
  onAiQuestionConsumed?: () => void;
  /** The translation's own book list - cross-reference labels are spelled from it. */
  books?: readonly string[];
  /** Scroll the reader pane to a verse (a heading in the Verwijzingen tab). */
  onFocusVerse?: (verse: number) => void;
  /** A cross-reference was followed from the tab. */
  onCrossRefNavigate?: (target: CrossRefNavigateTarget) => void;
}

export default function TabComponent({
  selectedBook,
  selectedChapter,
  selectedVersion,
  selectedCommentary,
  t,
  onNextChapter,
  onPrevChapter,
  onCommentaryChange,
  onDownload,
  height,
  activeTab,
  preferences,
  aiQuestion,
  onAiQuestionConsumed,
  books,
  onFocusVerse,
  onCrossRefNavigate,
}: TabComponentProps & { activeTab: string }) {
  // Define keyboard shortcuts
  const shortcuts: KeyboardShortcut[] = [
    {
      key: 'ArrowRight',
      action: onNextChapter,
      description: t('shortcuts.next_chapter')
    },
    {
      key: 'ArrowLeft',
      action: onPrevChapter,
      description: t('shortcuts.prev_chapter')
    },
    {
      key: 'd',
      action: onDownload,
      description: t('shortcuts.download')
    },
  ];

  // Enable keyboard shortcuts
  useKeyboardShortcuts({ shortcuts });

  const renderTabContent = () => {
    switch (activeTab) {
      case 'commentary':
        return HAS_COMMENTARIES && (
          <CommentaryComponent
            book={selectedBook}
            chapter={selectedChapter}
            source={selectedCommentary || "matthew-henry"}
            onSourceChange={onCommentaryChange}
            height={height}
            preferences={preferences}
          />
        );
      // After Commentaar, before Grondtekst - the plan's order (§4.1 point 2).
      case 'crossrefs':
        return (
          <CrossRefsTab
            book={selectedBook || ''}
            chapter={selectedChapter || 1}
            version={selectedVersion ?? null}
            books={books}
            onFocusVerse={onFocusVerse}
            onNavigate={onCrossRefNavigate}
          />
        );
      case 'original':
        return (
          <OriginalText
            book={selectedBook || ''}
            chapter={selectedChapter || 1}
          />
        );
      case 'historical':
        return (
          <HistoricalContext
            book={selectedBook || ''}
            chapter={selectedChapter || 0}
            t={t}
            preferences={preferences}
          />
        );
      case 'ai':
        return (
          <AiAssistant
            book={selectedBook || ''}
            chapter={selectedChapter || 1}
            version={selectedVersion ?? null}
            initialQuestion={aiQuestion}
            onInitialQuestionConsumed={onAiQuestionConsumed}
          />
        );
      case 'notes':
        return (
          <ChapterNotes
            book={selectedBook}
            chapter={selectedChapter}
            onFocusVerse={onFocusVerse}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className={height ? "flex flex-col h-full min-w-0" : "h-full min-w-0"}>
      {/* Tab Content */}
      <div className={height ? "flex-1 min-h-0 min-w-0 overflow-hidden" : "min-h-[400px] h-full min-w-0"}>
        {renderTabContent()}
      </div>
    </div>
  );
}

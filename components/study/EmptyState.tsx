'use client';

import { tr } from "../../lib/i18n";
import React from 'react';
import { PathArt } from '../learn/art/PathArt';
import { VerseSkeleton } from './ChapterViewer';

/** The text pane before there is a passage to show. */
export default function EmptyState({
  selectedBook,
  selectedVersion,
  loading,
}: {
  selectedBook: string;
  selectedVersion: string | null;
  loading: boolean;
}) {
  // Books, chapters and the last-read position resolve in parallel on startup.
  // The pane keeps the shape of a chapter while that runs, so it never sits empty.
  if (loading) return <VerseSkeleton />;

  return (
    <div className="flex flex-col items-center gap-3 px-5 py-[60px] text-center">
      <PathArt name="bookOpen" size={104} />
      <p className="bs-body max-w-[340px]">
        {!selectedVersion
          ? tr("components.study.EmptyState.kies-een-vertaling-om-te-beginnen")
          : !selectedBook
            ? tr("components.study.EmptyState.kies-een-bijbelboek-om-te-beginnen")
            : tr("components.study.EmptyState.kies-een-hoofdstuk")}
      </p>
    </div>
  );
}

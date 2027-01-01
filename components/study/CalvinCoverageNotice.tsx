'use client';

import { tr } from "../../lib/i18n";
import React from 'react';
import type { CalvinNotice } from '../../lib/calvinCoverage';

type Alternative = { id: string; name: string };

/**
 * Shown in place of commentary when the selected Calvijn commentary has
 * nothing for this book or chapter - see lib/calvinCoverage.ts for the three
 * cases. Calm by design: this is information, not an error.
 *
 * `alternatives` are other commentary sources the reader can switch to in one
 * click; the panel's own source picker stays the full list.
 */
export default function CalvinCoverageNotice({
  notice,
  alternatives = [],
  onSwitch,
}: {
  notice: CalvinNotice;
  alternatives?: Alternative[];
  onSwitch?: (sourceId: string) => void;
}) {
  const options = onSwitch ? alternatives.slice(0, 3) : [];

  return (
    <div
      role="status"
      data-calvin-notice={notice.kind}
      className="bs-card"
    >
      <p className="bs-h3 text-ink">
        {notice.title}
      </p>
      <p className="bs-body mt-1.5">{notice.message}</p>

      {options.length > 0 && (
        <div className="mt-4">
          <p className="bs-meta">{tr("components.study.CalvinCoverageNotice.kies-een-ander-commentaar")}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {options.map((alt) => (
              <button
                key={alt.id}
                type="button"
                onClick={() => onSwitch?.(alt.id)}
                className="bs-chip"
              >
                {alt.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

'use client';

import { useEffect } from 'react';
import ParticipateRow from './ParticipateRow';
import { fetchRanking } from './client';
import { useParticipation } from './useParticipation';

/**
 * The setting "Meedoen aan de ranglijst" as one row, without a card around it.
 * Renders nothing until it knows the stored value.
 */
export default function RankingToggle() {
  const { on, setOn, busy, failed, change } = useParticipation();

  useEffect(() => {
    let gone = false;
    fetchRanking('month').then(
      (view) => {
        if (!gone) setOn(view.participating);
      },
      () => {},
    );
    return () => {
      gone = true;
    };
  }, [setOn]);

  return on === null ? null : <ParticipateRow on={on} busy={busy} failed={failed} onChange={change} />;
}

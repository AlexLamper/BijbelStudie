'use client';

import { useCallback, useState } from 'react';
import { saveParticipation } from './client';

/** Taking part or not: it moves at once, and moves back when saving fails. */
export function useParticipation(onSaved?: () => void) {
  const [on, setOn] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  const change = useCallback(
    async (next: boolean) => {
      setOn(next);
      setBusy(true);
      setFailed(false);
      try {
        setOn(await saveParticipation(next));
        onSaved?.();
      } catch {
        setOn(!next);
        setFailed(true);
      } finally {
        setBusy(false);
      }
    },
    [onSaved],
  );

  return { on, setOn, busy, failed, change };
}

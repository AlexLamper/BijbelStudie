'use client';

import { INTL_LOCALE } from "../lib/i18n/locale";
import { tr, rich } from "../lib/i18n";
import { useEffect, useRef } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { useReducedMotion } from 'framer-motion';
import { Btn } from './learn/ui';
import { playLevelUp } from '../lib/levelUpSound';
import { track } from '../lib/analytics';

/**
 * The level-up moment: a medal with the level on it, one line and a way out.
 * Mounted once by components/providers/progress-tree-provider.tsx.
 */
export default function LevelUpDialog({
  level,
  xp,
  onClose,
}: {
  level: number;
  xp: number;
  onClose: () => void;
}) {
  const reduceMotion = useReducedMotion();

  const reported = useRef(false);
  // Once per open, also under a strict-mode double mount.
  useEffect(() => {
    if (reported.current) return;
    reported.current = true;
    track('tree_levelup_seen', { level: String(level) });
    if (!reduceMotion) playLevelUp();
  }, [level, reduceMotion]);

  return (
    <Dialog.Root open onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[120] bg-slate-900/45" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-[121] w-[calc(100%-2rem)] max-w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-[20px] bg-surface p-6 pt-9 text-center text-ink shadow-xl outline-none">
          <div
            aria-hidden
            className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-teal text-[40px] font-bold leading-none tabular-nums text-white shadow-[0_0_0_12px_#ccfbf1] dark:shadow-[0_0_0_12px_rgba(45,212,191,0.18)]"
          >
            {level}
          </div>
          <Dialog.Title className="mt-8 text-[24px] font-bold leading-tight tracking-[-0.4px]">{rich(tr("components.LevelUpDialog.niveau-bereikt"), { level: level })}</Dialog.Title>
          <Dialog.Description className="mt-2 text-[14px] leading-[1.5] text-ink-muted">{rich(tr("components.LevelUpDialog.je-hebt-al-xp-verzameld"), { xp: xp.toLocaleString(INTL_LOCALE) })}</Dialog.Description>
          <div className="mt-6">
            <Btn onClick={onClose}>{tr("components.LevelUpDialog.verder")}</Btn>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

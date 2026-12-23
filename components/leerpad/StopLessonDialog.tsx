'use client';

import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { PathArt } from '../learn/art/PathArt';
import { Btn } from '../learn/ui';

/** Smaller on a short screen, so both buttons stay in view. */
const artSize = () => Math.round(Math.min(172, Math.max(110, window.innerHeight * 0.21)));

function ReadingSill() {
  // Only ever rendered inside the open dialog, so in the browser.
  const [size, setSize] = useState(artSize);
  useEffect(() => {
    const update = () => setSize(artSize());
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return <PathArt name="readingSill" size={size} />;
}

/**
 * Asks whether the reader really wants to leave the lesson (the app's
 * stop_lesson_sheet.dart, in the middle of the screen). Dismissing it stays.
 */
export function StopLessonDialog({
  open,
  onOpenChange,
  onStop,
  title = 'Les stoppen?',
  body = 'Je begint de volgende keer weer vooraan.',
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onStop: () => void;
  title?: string;
  body?: string;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[110] bg-black/50" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-[111] max-h-[calc(100dvh-40px)] w-[min(calc(100vw-40px),420px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[24px] bg-surface px-5 pb-3 pt-5 text-center text-ink shadow-xl outline-none">
          <div className="flex justify-center">
            <ReadingSill />
          </div>
          <Dialog.Title className="mt-4 text-[22px] font-bold leading-tight">{title}</Dialog.Title>
          <Dialog.Description className="mb-[22px] mt-1.5 text-[15px] leading-normal text-ink-muted">
            {body}
          </Dialog.Description>
          {/* First in the dialog, so Radix gives it the initial focus. */}
          <Btn onClick={() => onOpenChange(false)}>Verder leren</Btn>
          <button
            type="button"
            onClick={onStop}
            className="mt-1.5 flex h-12 w-full items-center justify-center rounded-[12px] px-4 text-[15px] font-bold text-[#DC2626] outline-none hover:bg-line-soft focus-visible:ring-2 focus-visible:ring-teal dark:text-[#F87171]"
          >
            Stoppen
          </button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

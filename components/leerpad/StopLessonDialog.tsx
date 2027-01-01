'use client';

import { tr } from "../../lib/i18n";
import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { PathArt } from '../learn/art/PathArt';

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
  title = tr("components.leerpad.StopLessonDialog.les-stoppen"),
  body = tr("components.leerpad.StopLessonDialog.je-begint-de-volgende-keer-weer"),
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
        <Dialog.Overlay className="bs-scrim fixed z-[110]">
          <Dialog.Content className="bs bs-modal max-h-[calc(100dvh-40px)] w-[min(calc(100vw-40px),420px)] overflow-y-auto px-5 pb-3 pt-5 text-center !outline-none">
            <div className="flex justify-center">
              <ReadingSill />
            </div>
            <Dialog.Title className="mt-4 text-[22px] font-bold leading-[1.25]">{title}</Dialog.Title>
            <Dialog.Description className="mb-[22px] mt-1.5 text-[15px] leading-[1.5] text-ink-muted">{body}</Dialog.Description>
            {/* First in the dialog, so Radix gives it the initial focus. */}
            <button type="button" onClick={() => onOpenChange(false)} className="bs-btn bs-btn-p bs-btn-lg bs-btn-full">{tr("components.leerpad.StopLessonDialog.verder-leren")}</button>
            <button type="button" onClick={onStop} className="bs-btn bs-btn-t bs-btn-lg bs-btn-full mt-1.5 text-danger-ink">{tr("components.leerpad.StopLessonDialog.stoppen")}</button>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

'use client';

import { tr } from "../../lib/i18n";
import { useSyncExternalStore } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Dialog, DialogPortal, DialogOverlay, DialogTitle, DialogDescription } from '../ui/dialog';
import { btn } from '../kit/Btn';
import { PathArt } from '../learn/art/PathArt';

/**
 * The warning a reader has to click away before the AI-assistent can be used.
 * Once per browser; the app has its own copy (features/ai/present/ai_disclaimer.dart).
 * Bump the suffix when the wording changes enough that everyone should see it again.
 */
const KEY = 'ai_disclaimer_accepted_v1';

const listeners = new Set<() => void>();
// Covers a browser that refuses storage: accepted for this visit at least.
let acceptedInMemory = false;

function read(): boolean {
  try {
    return acceptedInMemory || window.localStorage.getItem(KEY) === '1';
  } catch {
    return acceptedInMemory;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener('storage', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

function accept() {
  acceptedInMemory = true;
  try {
    window.localStorage.setItem(KEY, '1');
  } catch {
    // Remembered in memory only.
  }
  listeners.forEach((listener) => listener());
}

/** `null` on the server and during hydration: not known yet. */
export function useAiDisclaimerAccepted(): boolean | null {
  return useSyncExternalStore<boolean | null>(subscribe, read, () => null);
}

/** Cannot be closed with Escape or a click outside; only the button does it. */
export default function AiDisclaimerDialog({ open }: { open: boolean }) {
  return (
    <Dialog open={open}>
      <DialogPortal>
        <DialogOverlay className="z-[100]" />
        <DialogPrimitive.Content
          onEscapeKeyDown={(event) => event.preventDefault()}
          onInteractOutside={(event) => event.preventDefault()}
          className="bs-modal fixed left-1/2 top-1/2 z-[101] w-[calc(100%-2rem)] max-w-[400px] -translate-x-1/2 -translate-y-1/2 text-center outline-none"
        >
          <PathArt name="lamp" size={84} ground={false} className="mx-auto mb-2" />
          <DialogTitle className="bs-h2 text-ink">{tr("components.study.AiDisclaimerDialog.let-op-ai-kan-fouten-maken")}</DialogTitle>
          <DialogDescription className="bs-body mb-[18px] mt-2">{tr("components.study.AiDisclaimerDialog.gebruik-de-ai-assistent-nooit-als")}</DialogDescription>
          <button type="button" onClick={accept} className={btn('p', 'md', true)}>{tr("components.study.AiDisclaimerDialog.ik-begrijp-het")}</button>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}

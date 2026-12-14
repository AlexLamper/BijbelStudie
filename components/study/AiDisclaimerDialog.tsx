'use client';

import { useSyncExternalStore } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Info } from 'lucide-react';
import { Dialog, DialogPortal, DialogOverlay, DialogTitle, DialogDescription } from '../ui/dialog';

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
          className="fixed left-1/2 top-1/2 z-[101] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-lg border border-line bg-surface p-6 text-center shadow-lg"
        >
          <Info size={24} aria-hidden className="mx-auto mb-3 text-teal" />
          <DialogTitle className="text-base font-semibold text-ink">Let op: AI kan fouten maken</DialogTitle>
          <DialogDescription className="mt-2 text-sm leading-relaxed text-ink-muted">
            Gebruik de AI-assistent nooit als bron van theologische informatie. Ga daarvoor altijd naar de
            Bijbel zelf en toets elk antwoord daaraan.
          </DialogDescription>
          <button
            type="button"
            onClick={accept}
            className="mt-5 w-full rounded-md bg-[#0D9488] px-4 py-2.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-[#0f766e] focus-visible:ring-2 focus-visible:ring-[#0D9488]/40"
          >
            Ik begrijp het
          </button>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}

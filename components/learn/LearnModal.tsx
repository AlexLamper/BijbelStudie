'use client';

import { tr } from "../../lib/i18n";
import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';

/** The pop-up of the study pages. The caller sets the width and, for its own columns, the padding. */
export default function LearnModal({
  label,
  onClose,
  width = 460,
  side = 'left',
  className = '',
  children,
}: {
  label: string;
  onClose: () => void;
  width?: number;
  /** Where the cross sits. */
  side?: 'left' | 'right';
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="bs-scrim fixed z-[110]">
          <Dialog.Content
            aria-describedby={undefined}
            className={`bs bs-modal relative max-h-[calc(100dvh-32px)] max-w-[calc(100%-40px)] overflow-y-auto outline-none ${className}`}
            style={{ width }}
          >
            <Dialog.Title className="sr-only">{label}</Dialog.Title>
            {children}
            <Dialog.Close
              aria-label={tr("components.learn.LearnModal.sluiten")}
              className={`bs-icon-btn absolute z-[1] ${side === 'left' ? 'left-3 top-3' : 'right-3.5 top-4'}`}
            >
              <X size={22} />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

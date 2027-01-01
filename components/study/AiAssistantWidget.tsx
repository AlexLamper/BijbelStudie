'use client';

import { tr } from "../../lib/i18n";
import React, { useEffect, useRef, useState } from 'react';
import { Send, X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { btn } from '../kit/Btn';
import AiAssistantIcon from '../ui/AiAssistantIcon';
import s from './reader.module.css';

interface AiAssistantWidgetProps {
  // Called with the typed question; the parent switches to the AI tab and
  // forwards the question to the chat there.
  onAsk: (question: string) => void;
  // Extra classes on the fixed elements - the parent hides the widget (e.g.
  // 'hidden' / 'lg:hidden') whenever the AI tab itself is visible.
  className?: string;
}

const MAX_MESSAGE_LENGTH = 2000;

// Floating launcher bottom-right: opens a small popup with a single question
// input. Submitting hands the question off to the AI tab in the study panel.
export default function AiAssistantWidget({ onAsk, className = '' }: AiAssistantWidgetProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  // Click/tap anywhere outside the popup+launcher closes it, same as Escape.
  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [open]);

  const submit = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setInput('');
    setOpen(false);
    onAsk(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
    if (e.key === 'Escape') setOpen(false);
  };

  return (
    <div ref={containerRef} className="contents">
      {open && (
        <div
          role="dialog"
          aria-label={tr("components.study.AiAssistantWidget.vraag-aan-de-ai-assistent")}
          className={cn(
            'bs-a-rise fixed bottom-[86px] right-5 z-40 w-[340px] max-w-[calc(100vw-32px)] rounded-2xl border border-line bg-surface px-4 pb-4 pt-3.5 shadow-pop',
            // Below md the shell has a tab bar across the bottom; sit above it.
            'max-md:bottom-[calc(var(--mobile-tabbar-h,0px)+76px)] max-md:right-4',
            className,
          )}
        >
          <div className="bs-row">
            <h2 className="bs-h3 flex-1 text-ink">{tr("components.study.AiAssistantWidget.ai-assistent")}</h2>
            <button type="button" onClick={() => setOpen(false)} aria-label={tr("components.study.AiAssistantWidget.sluiten")} className="bs-icon-btn h-8 w-8 max-md:h-10 max-md:w-10">
              <X size={17} aria-hidden />
            </button>
          </div>
          <p className="bs-meta mb-2.5 mt-1">{tr("components.study.AiAssistantWidget.stel-een-vraag-over-de-bijbel")}</p>
          <div className="flex items-end gap-2.5">
            <textarea
              autoFocus
              rows={2}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              maxLength={MAX_MESSAGE_LENGTH}
              placeholder={tr("components.study.AiAssistantWidget.stel-een-vraag-over-de-bijbel-2")}
              aria-label={tr("components.study.AiAssistantWidget.stel-een-vraag-over-de-bijbel-3")}
              className="bs-field min-w-0 flex-1 resize-none text-[14.5px] text-ink placeholder:text-ink-faint max-md:text-[16px]"
            />
            <button
              type="button"
              onClick={submit}
              disabled={!input.trim()}
              aria-label={tr("components.study.AiAssistantWidget.vraag-stellen")}
              className={btn(input.trim() ? 'p' : 'off', 'md', false, 'w-12 flex-none px-0')}
            >
              <Send size={19} aria-hidden />
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        aria-label={open ? tr("components.study.AiAssistantWidget.ai-assistent-sluiten") : tr("components.study.AiAssistantWidget.ai-assistent-openen")}
        title={open ? tr("components.study.AiAssistantWidget.ai-assistent-sluiten") : tr("components.study.AiAssistantWidget.vraag-het-de-ai-assistent")}
        aria-expanded={open}
        className={cn(
          s.fab,
          'fixed bottom-5 right-5 z-40 max-md:bottom-[calc(var(--mobile-tabbar-h,0px)+16px)] max-md:right-4',
          className,
        )}
      >
        {open ? <X size={23} aria-hidden /> : <AiAssistantIcon size={26} strokeWidth={1.9} />}
      </button>
    </div>
  );
}

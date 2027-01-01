'use client';

import { tr, rich } from "../../lib/i18n";
import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { SessionContext } from 'next-auth/react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { AlertCircle, X } from 'lucide-react';
import { useTTS, type SelectedVoice } from '../../hooks/useTTS';
import { useSpokenTextPublisher } from './SpokenText';
import { cn } from '../../lib/utils';
import { openProOffer } from '../../lib/proOffer';
import { btn } from '../kit/Btn';
import { Dialog, DialogPortal, DialogOverlay, DialogTitle, DialogDescription, DialogClose } from '../ui/dialog';
import { CONTENT_LANG } from "../../lib/i18n/locale";

export type SpeakStatus = 'unsupported' | 'idle' | 'loading' | 'playing' | 'paused' | 'error';

/** Why the natural voices are locked, said the same way wherever they are. */
export const TTS_PRO_REASON =
  tr("components.study.useSpeaker.de-natuurlijke-voorleesstemmen-horen-bij-pro");

/**
 * One voice and everything around it: the sign-in dialog, the Pro offer, the
 * failure toast and the read-along position. `SpeakButton` is one button on top
 * of it; `ReaderSpeech` is the reader's bar.
 */
export function useSpeaker() {
  const tts = useTTS();
  // The string this voice last read out loud. The hook reports its position as
  // offsets into it, and the verses on screen can only make sense of those
  // offsets if they are told which string they count into.
  const spokenTextRef = useRef<string | null>(null);
  const publishSpoken = useSpokenTextPublisher();

  // Voorlezen needs an account. The context is read directly rather than
  // through `useSession`, because this is mounted on routes whose layout has no
  // SessionProvider and `useSession` throws there. Without a provider the
  // status is simply unknown, and the 401 from /api/tts still opens the same
  // dialog through `tts.authRequired`.
  const sessionCtx = useContext(SessionContext);
  const signedOut = sessionCtx?.status === 'unauthenticated';
  const [loginPromptOpen, setLoginPromptOpen] = useState(false);
  const closeLoginPrompt = () => {
    setLoginPromptOpen(false);
    tts.clearAuthRequired();
  };

  // A cloud voice refused with 403 (an account that is no longer Pro, still
  // holding a stored cloud voice): offer Pro, and fall back to the browser
  // voice so the next tap simply reads.
  useEffect(() => {
    if (!tts.proRequired) return;
    tts.clearProRequired();
    const fallback =
      tts.browserVoices.find(v => v.lang.toLowerCase().startsWith(CONTENT_LANG)) ?? tts.browserVoices[0];
    if (fallback) tts.setSelected({ kind: 'browser', voice: fallback });
    openProOffer({ surface: 'tts', reason: tts.proRequiredReason ?? TTS_PRO_REASON });
  }, [tts]);

  // Publishing from an effect rather than from the hook itself keeps useTTS
  // free of any knowledge of the page.
  useEffect(() => {
    publishSpoken(spokenTextRef.current, tts.spokenRange);
  }, [publishSpoken, tts.spokenRange]);

  // Unmounted mid-sentence: a highlight nobody is speaking to would stay lit.
  useEffect(() => () => publishSpoken(null, null), [publishSpoken]);

  /** The one way to start a voice, so the text is never unrecorded. False: signed out. */
  const start = (text: string, voiceOverride?: SelectedVoice, from = 0): boolean => {
    // Signed out, the reader gets the sign-in dialog straight away instead of a
    // request that can only come back 401.
    if (signedOut) {
      setLoginPromptOpen(true);
      return false;
    }
    spokenTextRef.current = text;
    tts.speak(text, voiceOverride, from);
    return true;
  };

  const isPlaying = tts.isSpeaking && !tts.isPaused;
  const supported = tts.isSupported || tts.cloudAvailable;
  const status: SpeakStatus = !supported
    ? 'unsupported'
    : tts.isLoading
      ? 'loading'
      : tts.error
        ? 'error'
        : isPlaying
          ? 'playing'
          : tts.isPaused
            ? 'paused'
            : 'idle';

  const browserDutch = tts.browserVoices.filter(v => v.lang.toLowerCase().startsWith(CONTENT_LANG));
  const fallbackToBrowser = () => {
    const fallback = browserDutch[0] ?? tts.browserVoices[0];
    if (fallback) tts.setSelected({ kind: 'browser', voice: fallback });
    tts.clearError();
  };

  return {
    tts,
    status,
    supported,
    isPlaying,
    browserDutch,
    start,
    onFallback: browserDutch.length > 0 ? fallbackToBrowser : undefined,
    loginPrompt: <SpeakLoginDialog open={loginPromptOpen || tts.authRequired} onClose={closeLoginPrompt} />,
  };
}

export type Speaker = ReturnType<typeof useSpeaker>;

/** The failure, portalled to <body>: a compact button has no room to explain itself. */
export function SpeakErrorToast({ speaker }: { speaker: Speaker }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted || !speaker.tts.error) return null;
  return createPortal(
    <div className="fixed bottom-4 left-1/2 z-[70] w-[calc(100%-2rem)] max-w-[420px] -translate-x-1/2">
      <SpeakErrorPanel message={speaker.tts.error} onFallback={speaker.onFallback} onDismiss={speaker.tts.clearError} className="shadow-pop" />
    </div>,
    document.body,
  );
}

/**
 * The one place voorlezen failures are worded, shared by the inline panel and
 * the compact toast so the two can never drift apart.
 */
export function SpeakErrorPanel({
  message, onFallback, onDismiss, className,
}: {
  message: string;
  onFallback?: () => void;
  onDismiss: () => void;
  className?: string;
}) {
  return (
    <div role="alert" className={cn('bs-card flex items-start gap-3 text-left', className)}>
      <AlertCircle size={18} className="mt-0.5 flex-none text-danger-ink" aria-hidden />
      <div className="min-w-0 flex-1">
        <p className="bs-meta font-bold text-ink">{tr("components.study.useSpeaker.voorlezen-lukt-niet")}</p>
        <p className="bs-meta">{message}</p>
        {onFallback && (
          <button type="button" onClick={onFallback} className="bs-link mt-1.5">{tr("components.study.useSpeaker.wissel-naar-browser-stem")}</button>
        )}
      </div>
      <button type="button" onClick={onDismiss} aria-label={tr("components.study.useSpeaker.sluiten")} className="bs-icon-btn -mr-1.5 -mt-1 h-8 w-8 flex-none">
        <X size={17} aria-hidden />
      </button>
    </div>
  );
}

/**
 * What a reader without a session sees when they press voorlezen.
 *
 * Voorlezen runs on the account (the cloud voices are billed per character and
 * /api/tts refuses anonymous calls). This says what is going on and offers the
 * way in, instead of a fault report for something that is not a fault.
 */
function SpeakLoginDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  // The path to come back to, read when the dialog opens so it includes the
  // query (chapter, translation). app/inloggen passes it through safeRedirect.
  const [next, setNext] = useState('/');
  useEffect(() => {
    if (open && typeof window !== 'undefined') {
      setNext(window.location.pathname + window.location.search);
    }
  }, [open]);
  const target = encodeURIComponent(next);
  const onOpenChange = useCallback((o: boolean) => { if (!o) onClose(); }, [onClose]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay className="z-[80] bg-black/50" />
        <DialogPrimitive.Content className="bs-modal fixed left-1/2 top-1/2 z-[80] w-[calc(100%-2rem)] max-w-[400px] -translate-x-1/2 -translate-y-1/2 outline-none">
          <DialogTitle className="bs-h2 pr-9 text-ink">{tr("components.study.useSpeaker.log-in-om-te-laten-voorlezen")}</DialogTitle>
          <DialogDescription className="bs-body mt-2">{tr("components.study.useSpeaker.voorlezen-is-alleen-beschikbaar-als-je")}</DialogDescription>
          <Link href={`/inloggen?next=${target}`} onClick={onClose} className={btn('p', 'md', true, 'mt-5')}>{tr("components.study.useSpeaker.inloggen")}</Link>
          <p className="bs-meta mt-3 text-center">{rich(tr("components.study.useSpeaker.nog-geen-account"), { link: <Link href={`/registreren?next=${target}`} onClick={onClose} className="bs-link">{tr("components.study.useSpeaker.gratis-registreren")}</Link> })}
          </p>
          <DialogClose className="bs-icon-btn absolute right-4 top-4 h-9 w-9" aria-label={tr("components.study.useSpeaker.sluiten")}>
            <X size={19} aria-hidden />
          </DialogClose>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}

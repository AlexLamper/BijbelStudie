'use client';

import { tr } from "../../lib/i18n";
import { useState, useRef, useEffect, useImperativeHandle } from 'react';
import { Play, Pause, Square, Volume2, Settings2, Loader2, AlertCircle } from 'lucide-react';
import { cn } from '../../lib/utils';
import { btn } from '../kit/Btn';
import { SpeakErrorPanel, SpeakErrorToast, useSpeaker, type SpeakStatus } from './useSpeaker';
import VoiceSettings, { previewSentence } from './VoiceSettings';
import s from './reader.module.css';

export type { SpeakStatus } from './useSpeaker';

interface SpeakButtonProps {
  getText: () => string;
  label?: string;
  compact?: boolean;
  showSettings?: boolean;
  className?: string;
  /**
   * The glyph at rest, when the caller wants one of its own. Loading, playing
   * and error keep their own glyphs, because those say what the button is
   * doing rather than what it is for.
   */
  icon?: React.ReactNode;
  /**
   * For a caller that starts the voice from somewhere else. `toggle` is exactly
   * what a tap on the button does (play, pause, resume); `stop` ends the reading.
   */
  controlRef?: React.Ref<SpeakButtonHandle>;
  /** Told whenever the voice changes state, so that caller can word its menu. */
  onStatusChange?: (status: SpeakStatus) => void;
  /**
   * Compact only: render no button while idle. It appears while loading,
   * playing, paused or failed, so pause/resume stays one tap away. The sign-in
   * dialog and the error toast render either way.
   */
  hideWhenIdle?: boolean;
}

export interface SpeakButtonHandle {
  toggle: () => void;
  stop: () => void;
}

export default function SpeakButton({
  getText,
  label = tr("components.study.SpeakButton.voorlezen"),
  compact = false,
  showSettings = true,
  className,
  icon,
  controlRef,
  onStatusChange,
  hideWhenIdle = false,
}: SpeakButtonProps) {
  const speaker = useSpeaker();
  const { tts, status, isPlaying } = speaker;
  const [settingsOpen, setSettingsOpen] = useState(false);
  const settingsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!settingsOpen) return;
    const onDown = (e: MouseEvent) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target as Node)) setSettingsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSettingsOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [settingsOpen]);

  const handlePlayPause = () => {
    if (isPlaying) tts.pause();
    else if (tts.isPaused) tts.resume();
    // An empty passage is a fault worth reporting: `speak` raises the Dutch
    // message for it, so it is not swallowed here.
    else speaker.start(getText());
  };

  useEffect(() => {
    onStatusChange?.(status);
  }, [onStatusChange, status]);

  // The latest handlers, read at call time: the handle itself stays stable.
  const handlersRef = useRef({ toggle: handlePlayPause, stop: tts.stop });
  handlersRef.current = { toggle: handlePlayPause, stop: tts.stop };
  useImperativeHandle(controlRef, () => ({
    toggle: () => handlersRef.current.toggle(),
    stop: () => handlersRef.current.stop(),
  }), []);

  if (!speaker.supported) return null;

  if (compact) {
    // One label for sight and for screen readers, following the state.
    const compactLabel = tts.error ? tts.error : isPlaying ? tr("components.study.SpeakButton.pauzeren") : tts.isPaused ? tr("components.study.SpeakButton.hervatten") : label;
    return (
      <>
        {!(hideWhenIdle && status === 'idle') && <button
          type="button"
          onClick={handlePlayPause}
          title={compactLabel}
          aria-label={compactLabel}
          disabled={tts.isLoading}
          className={cn(
            'inline-flex items-center justify-center rounded-md p-1.5 transition-colors disabled:opacity-50',
            tts.error
              ? 'bg-danger-wash text-danger-ink'
              : isPlaying
                ? 'bg-teal-dark text-white'
                : 'text-ink-muted hover:bg-teal-dark hover:text-white',
            className,
          )}
        >
          {tts.isLoading
            ? <Loader2 className="h-3.5 w-3.5 animate-spin" />
            : tts.error
              ? <AlertCircle className="h-3.5 w-3.5" />
              : isPlaying
                ? <Pause className="h-3.5 w-3.5" />
                : tts.isPaused && hideWhenIdle
                  ? <Play className="h-3.5 w-3.5" />
                  : icon ?? <Play className="h-3.5 w-3.5" />
          }
        </button>}
        <SpeakErrorToast speaker={speaker} />
        {speaker.loginPrompt}
      </>
    );
  }

  return (
    <div className={cn('inline-flex flex-col items-end gap-1', className)}>
      <div className="inline-flex items-center gap-1.5">
        <button type="button" onClick={handlePlayPause} disabled={tts.isLoading} className={btn(tts.isSpeaking ? 'p' : 's', 'sm')}>
          {tts.isLoading ? (
            <><Loader2 size={16} className="animate-spin" aria-hidden />{tr("components.study.SpeakButton.laden")}</>
          ) : isPlaying ? (
            <><Pause size={16} aria-hidden />{tr("components.study.SpeakButton.pauze")}</>
          ) : tts.isPaused ? (
            <><Play size={16} aria-hidden />{tr("components.study.SpeakButton.hervat")}</>
          ) : (
            <><Volume2 size={16} aria-hidden /> {label}</>
          )}
        </button>

        {tts.isSpeaking && (
          <button type="button" onClick={tts.stop} title={tr("components.study.SpeakButton.stoppen")} aria-label={tr("components.study.SpeakButton.stoppen")} className={btn('s', 'sm', false, s.icon)}>
            <Square size={15} aria-hidden />
          </button>
        )}

        {showSettings && (
          <div className="relative" ref={settingsRef}>
            <button
              type="button"
              onClick={() => setSettingsOpen(o => !o)}
              title={tr("components.study.SpeakButton.stem-en-snelheid")}
              aria-label={tr("components.study.SpeakButton.stem-en-snelheid")}
              aria-expanded={settingsOpen}
              className={btn('s', 'sm', false, s.icon)}
            >
              <Settings2 size={16} aria-hidden />
            </button>

            {settingsOpen && (
              <div role="dialog" aria-label={tr("components.study.SpeakButton.stem-en-snelheid")} className={cn(s.pop, 'right-0 top-[calc(100%+6px)] z-50 max-h-[70vh] w-[min(340px,calc(100vw-2rem))] overflow-y-auto px-4 pb-4 pt-3.5 text-left')}>
                <VoiceSettings
                  speaker={speaker}
                  onRate={tts.setRate}
                  onVoice={tts.setSelected}
                  onPreview={voice => {
                    tts.setSelected({ kind: 'cloud', voice });
                    // Handing over the voice instead of waiting for `selected`
                    // to land keeps play() inside the user gesture.
                    if (!speaker.start(previewSentence(voice), { kind: 'cloud', voice })) setSettingsOpen(false);
                  }}
                />
              </div>
            )}
          </div>
        )}
      </div>

      {tts.error && (
        <SpeakErrorPanel message={tts.error} onFallback={speaker.onFallback} onDismiss={tts.clearError} className="max-w-[360px]" />
      )}

      {speaker.loginPrompt}
    </div>
  );
}

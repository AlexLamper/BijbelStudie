'use client';

import { tr } from "../../lib/i18n";
import { INTL_LOCALE } from "../../lib/i18n/locale";
import React from 'react';
import { Check, Lock, Play } from 'lucide-react';
import type { SelectedVoice } from '../../hooks/useTTS';
import type { CloudVoice } from '../../lib/cloudVoices';
import { cn } from '../../lib/utils';
import { openProOffer } from '../../lib/proOffer';
import { TTS_PRO_REASON, type Speaker } from './useSpeaker';
import s from './reader.module.css';

const RATES = [0.75, 1, 1.25, 1.5];

/** "0,75x": the speed as it is written on the button. */
export const rateLabel = (rate: number) => `${rate.toLocaleString(INTL_LOCALE)}x`;

/** Speed and voice, for the reader's bar and for the button in a lesson. */
export default function VoiceSettings({
  speaker,
  onRate,
  onVoice,
  onPreview,
}: {
  speaker: Speaker;
  onRate: (rate: number) => void;
  onVoice: (voice: SelectedVoice) => void;
  /** Lets one natural voice say a sentence. */
  onPreview: (voice: CloudVoice) => void;
}) {
  const { tts, browserDutch } = speaker;
  const cloudId = tts.selected?.kind === 'cloud' ? tts.selected.voice.id : null;
  const browserName = tts.selected?.kind === 'browser' ? tts.selected.voice.name : null;
  const natural = tts.cloudAvailable || tts.cloudLocked;
  const offer = () => openProOffer({ surface: 'tts', reason: TTS_PRO_REASON });

  return (
    <>
      <div className="bs-small mb-[7px] font-semibold">{tr("components.study.VoiceSettings.snelheid")}</div>
      <div className={cn('bs-seg', s.seg)} role="group" aria-label={tr("components.study.VoiceSettings.snelheid")}>
        {RATES.map(rate => (
          <button key={rate} type="button" aria-pressed={tts.rate === rate} onClick={() => onRate(rate)} className={tts.rate === rate ? 'bs-on' : undefined}>
            {rateLabel(rate)}
          </button>
        ))}
      </div>

      {/* Listed for a free reader too, marked Pro: they are billed per
          character (app/api/tts refuses them without Pro). */}
      {natural && (
        <>
          <div className="bs-row mb-1 mt-4">
            <span className="bs-small flex-1 font-semibold">{tr("components.study.VoiceSettings.natuurlijke-stemmen")}</span>
            <span className={tts.cloudLocked ? 'bs-tag bs-pro' : 'bs-tag bs-teal'}>{tts.cloudLocked ? tr("components.study.VoiceSettings.pro") : tr("components.study.VoiceSettings.hoge-kwaliteit")}</span>
          </div>
          {tts.cloudVoices.map(voice => {
            const on = cloudId === voice.id;
            return (
              <div key={voice.id} className="flex items-center">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => (tts.cloudLocked ? offer() : onVoice({ kind: 'cloud', voice }))}
                  className="bs-nav-row h-[50px] min-w-0 flex-1 text-left"
                >
                  <span className="min-w-0 flex-1">
                    <span className="bs-trunc block font-bold text-ink">{voice.name}</span>
                    <span className="bs-small bs-trunc block font-medium">{voice.description}</span>
                  </span>
                  {on && <Check size={18} strokeWidth={2.8} className="flex-none text-teal" aria-hidden />}
                  {tts.cloudLocked && <Lock size={16} className="flex-none text-[var(--accent-ink)]" aria-hidden />}
                </button>
                {!tts.cloudLocked && (
                  <button type="button" onClick={() => onPreview(voice)} aria-label={tr("components.study.VoiceSettings.probeer", { name: voice.name })} title={tr("components.study.VoiceSettings.probeer", { name: voice.name })} className="bs-icon-btn h-9 w-9 flex-none">
                    <Play size={16} aria-hidden />
                  </button>
                )}
              </div>
            );
          })}
        </>
      )}

      {browserDutch.length > 0 && (
        <>
          <div className="bs-small mb-0.5 mt-2.5 font-semibold">{tr("components.study.VoiceSettings.browser-stemmen")}</div>
          {browserDutch.map(voice => {
            const on = browserName === voice.name;
            return (
              <button key={voice.name} type="button" aria-pressed={on} onClick={() => onVoice({ kind: 'browser', voice })} className={cn('bs-nav-row h-11 w-full text-left', on && 'bs-on')}>
                <span className="bs-trunc min-w-0 flex-1">{voice.name}</span>
                {on && <Check size={18} strokeWidth={2.8} className="flex-none" aria-hidden />}
              </button>
            );
          })}
        </>
      )}

      {!natural && browserDutch.length === 0 && (
        <p className="bs-meta mt-3">{tr("components.study.VoiceSettings.geen-nederlandse-stem-gevonden-probeer-chrome")}</p>
      )}
    </>
  );
}

/** The sentence a voice introduces itself with. */
export const previewSentence = (voice: CloudVoice) =>
  tr("components.study.VoiceSettings.hallo-ik-ben-zo-klink-ik", { name: voice.name });

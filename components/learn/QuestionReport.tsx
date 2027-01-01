'use client';

import { tr } from "../../lib/i18n";
import { useState } from 'react';
import { Check } from 'lucide-react';
import { Btn } from '../kit/Btn';
import LearnModal from './LearnModal';

const REASONS = [tr("components.learn.QuestionReport.de-vraag-klopt-niet"), tr("components.learn.QuestionReport.het-antwoord-is-niet-juist"), tr("components.learn.QuestionReport.spelfout"), tr("components.learn.QuestionReport.iets-anders")];

/**
 * "Wat klopt er niet?" about one question. Everything needed to find the
 * question again travels as readable text to the feedback inbox, the same way
 * as in the app (question_report.dart).
 */
export default function QuestionReport({
  page,
  details,
  onClose,
}: {
  /** Short "where", shown under the report in the admin console. */
  page: string;
  /** Study, question, options and answers, one line each. */
  details: string[];
  onClose: () => void;
}) {
  const [reason, setReason] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [state, setState] = useState<'open' | 'busy' | 'sent'>('open');
  const [error, setError] = useState<string | null>(null);

  async function send() {
    if (!reason || state === 'busy') return;
    setState('busy');
    setError(null);
    const lines = [tr("components.learn.QuestionReport.melding-over-een-vraag", { reason: reason }), ...(note.trim() ? [tr("components.learn.QuestionReport.toelichting", { trim: note.trim() })] : []), '', ...details];
    try {
      const res = await fetch('/api/v1/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category: 'bug', platform: 'web', page: page.slice(0, 200), message: lines.join('\n').slice(0, 4000) }),
      });
      if (!res.ok) {
        setError(res.status === 429 ? tr("components.learn.QuestionReport.je-hebt-vandaag-al-veel-meldingen") : tr("components.learn.QuestionReport.versturen-mislukt-probeer-het-later-opnieuw"));
        setState('open');
        return;
      }
      setState('sent');
    } catch {
      setError(tr("components.learn.QuestionReport.geen-verbinding-controleer-je-internet-en"));
      setState('open');
    }
  }

  return (
    <LearnModal label={tr("components.learn.QuestionReport.wat-klopt-er-niet")} width={440} side="right" onClose={onClose}>
      {state === 'sent' ? (
        <>
          <div className="text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-success-fill text-white">
              <Check size={28} strokeWidth={3} aria-hidden />
            </span>
            <h2 className="mt-2.5 text-[20px] font-bold leading-[1.25] tracking-[-.4px]">{tr("components.learn.QuestionReport.bedankt")}</h2>
            <p className="bs-meta mb-[18px] mt-1" role="status">{tr("components.learn.QuestionReport.je-melding-is-doorgestuurd")}</p>
          </div>
          <Btn full size="lg" onClick={onClose}>{tr("components.learn.QuestionReport.sluiten")}</Btn>
        </>
      ) : (
        <>
          <h2 className="mb-3 pr-10 text-[20px] font-bold leading-[1.25] tracking-[-.4px]">{tr("components.learn.QuestionReport.wat-klopt-er-niet")}</h2>
          <div className="flex flex-col gap-2">
            {REASONS.map((text) => (
              <button
                key={text}
                type="button"
                aria-pressed={reason === text}
                onClick={() => setReason(text)}
                className={`bs-tile !mb-0 w-full text-left text-[15px] font-semibold ${reason === text ? 'bs-on' : ''}`}
              >
                {text}
              </button>
            ))}
          </div>
          <label className="block">
            <span className="bs-small mb-[5px] mt-3.5 block font-semibold">{tr("components.learn.QuestionReport.toelichting-niet-verplicht")}</span>
            <textarea className="bs-field text-[14.5px]" rows={2} maxLength={500} value={note} onChange={(e) => setNote(e.target.value)} />
          </label>
          {error ? <p role="alert" className="bs-meta mt-3 text-center !text-danger-ink">{error}</p> : null}
          <Btn full size="lg" className="mt-3.5" kind={reason ? 'p' : 'off'} onClick={() => void send()}>
            {state === 'busy' ? tr("components.learn.QuestionReport.versturen") : tr("components.learn.QuestionReport.doorsturen")}
          </Btn>
        </>
      )}
    </LearnModal>
  );
}

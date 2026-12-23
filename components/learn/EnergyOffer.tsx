'use client';

import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { PLANS, euro, type BillingInterval } from '../../lib/pricing';
import { startCheckout } from '../../lib/startCheckout';
import { track, trackNow } from '../../lib/analytics';
import { Btn } from '../kit/Btn';
import { PathArt } from './art/PathArt';
import SandGround from './SandGround';

const LINES = [
  'Onbeperkte energie',
  'Alle commentaren met achtergrond',
  'De hele grondtekst',
  'Alle kruisverwijzingen',
  '200 AI-vragen per dag in plaats van 3',
];

/** "Je energie is op", with the two plans. Used as a page and as an overlay. */
export default function EnergyOffer({ onClose }: { onClose: () => void }) {
  const [interval, setPlan] = useState<BillingInterval>('annual');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const price = (key: BillingInterval) => euro(PLANS[key].amountCents);

  async function take() {
    track('paywall_cta_clicked', { surface: 'lessons', platform: 'web' });
    setBusy(true);
    setError(null);
    try {
      trackNow('checkout_started', { interval });
      await startCheckout(interval);
    } catch (err) {
      setError(err instanceof Error && !(err instanceof TypeError) ? err.message : 'Afrekenen mislukt. Probeer het opnieuw.');
      setBusy(false);
    }
  }

  const option = (key: BillingInterval, title: string, sub?: string) => {
    const on = interval === key;
    return (
      <button
        type="button"
        onClick={() => setPlan(key)}
        aria-pressed={on}
        className={`bs-tile !mb-0 !flex min-h-[60px] w-full flex-none items-center gap-3 text-left ${on ? 'bs-on !px-[15px] !py-[9px]' : '!px-4 !py-2.5'}`}
      >
        <span className="min-w-0 flex-1">
          <span className="bs-num block font-bold">{title}</span>
          {sub ? <span className="bs-meta bs-num block">{sub}</span> : null}
        </span>
        {on ? (
          <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-teal text-white">
            <Check size={14} strokeWidth={3} aria-hidden />
          </span>
        ) : null}
      </button>
    );
  };

  return (
    <div className="bs relative h-full min-h-0 bg-surface">
      <SandGround height={104} />
      <div className="relative flex h-full flex-col overflow-y-auto">
        <div className="flex-none px-4 py-3">
          <button type="button" onClick={onClose} aria-label="Sluiten" className="bs-icon-btn">
            <X size={22} />
          </button>
        </div>
        <main className="mx-auto flex w-full max-w-[460px] flex-[1_0_auto] flex-col justify-center gap-3.5 px-5 pb-12">
          <PathArt name="bolt" size={120} awake={false} className="mx-auto" />
          <div className="text-center">
            <p className="bs-eyebrow">Je energie is op</p>
            <h1 className="bs-h1 mt-0.5">Morgen is je energie weer vol</h1>
            <p className="bs-body mt-1.5">
              Bijbellezen blijft altijd gratis, en een les die je al begonnen bent maak je gewoon af.
            </p>
          </div>
          <ul className="bs-card" aria-label="Wat je krijgt met Pro">
            {LINES.map((line) => (
              <li key={line} className="bs-row py-[5px]">
                <Check size={18} strokeWidth={2.6} className="flex-none text-link" aria-hidden />
                {line}
              </li>
            ))}
          </ul>
          {option('annual', `Per jaar - ${price('annual')}`, `${euro(Math.round(PLANS.annual.amountCents / 12))} per maand`)}
          {option('weekly', `Per week - ${price('weekly')}`)}
          {error ? <p role="alert" className="bs-meta text-center !text-danger-ink">{error}</p> : null}
          <div className="flex flex-col gap-1">
            <Btn full kind={busy ? 'off' : 'p'} aria-busy={busy} onClick={() => !busy && void take()}>
              {busy ? 'Even geduld...' : 'Neem Pro'}
            </Btn>
            <Btn full kind="t" onClick={onClose}>Morgen verder</Btn>
          </div>
        </main>
      </div>
    </div>
  );
}

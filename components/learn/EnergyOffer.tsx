'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, X } from 'lucide-react';
import { PLANS, euro, type BillingInterval } from '../../lib/pricing';
import { signupForCheckoutHref, startCheckout } from '../../lib/startCheckout';
import { track, trackNow } from '../../lib/analytics';
import { Btn, Card, Eyebrow } from './ui';

const LINES = [
  'Onbeperkte energie',
  'Alle commentaren met achtergrond',
  'De hele grondtekst',
  'Alle kruisverwijzingen',
  '200 AI-vragen per dag in plaats van 3',
];

/** "Je energie is op", with the two plans. Used as a page and as an overlay. */
export default function EnergyOffer({ onClose, guest = false }: { onClose: () => void; guest?: boolean }) {
  const router = useRouter();
  const [interval, setPlan] = useState<BillingInterval>('annual');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const price = (key: BillingInterval) => euro(PLANS[key].amountCents);

  async function take() {
    track('paywall_cta_clicked', { surface: 'lessons', platform: 'web' });
    if (guest) {
      router.push(signupForCheckoutHref(interval));
      return;
    }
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
        className={`flex min-h-[56px] items-center gap-2.5 rounded-[14px] px-4 py-2.5 text-left text-[15px] font-semibold text-ink ${on ? 'border-2 border-teal bg-teal-faint' : 'border border-line bg-surface'}`}
      >
        <span className="flex-1">
          <span className="block">{title}</span>
          {sub ? <span className="block text-[13px] font-normal text-ink-muted">{sub}</span> : null}
        </span>
        {on ? <Check size={20} className="text-teal-dark" /> : null}
      </button>
    );
  };

  return (
    <div className="flex h-full min-h-0 flex-col overflow-auto bg-surface">
      <div className="flex-none px-4 py-3">
        <button type="button" onClick={onClose} aria-label="Sluiten" className="flex h-9 w-9 items-center justify-center rounded-btn text-ink-muted hover:bg-line-soft">
          <X size={18} />
        </button>
      </div>
      <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center gap-3.5 px-5 pb-10">
        <Eyebrow>Je energie is op</Eyebrow>
        <h1 className="text-[26px] font-bold leading-tight tracking-[-0.3px] text-ink">Morgen is je energie weer vol</h1>
        <p className="text-[14.5px] leading-[1.5] text-ink-body">
          Bijbellezen blijft altijd gratis, en een les die je al begonnen bent maak je gewoon af.
        </p>
        <Card>
          {LINES.map((line) => (
            <div key={line} className="flex items-center gap-2.5 py-[5px] text-[14.5px] text-ink">
              <Check size={19} className="flex-none text-teal-dark" />
              {line}
            </div>
          ))}
        </Card>
        {option('annual', `Per jaar - ${price('annual')}`, `${euro(Math.round(PLANS.annual.amountCents / 12))} per maand`)}
        {option('weekly', `Per week - ${price('weekly')}`)}
        {error ? <p role="alert" className="text-[13px] text-[#b91c1c]">{error}</p> : null}
        <div className="mt-2 flex flex-col gap-1">
          <Btn onClick={() => void take()} disabled={busy}>{busy ? 'Even geduld...' : 'Neem Pro'}</Btn>
          <Btn kind="text" onClick={onClose}>Morgen verder</Btn>
        </div>
      </div>
    </div>
  );
}

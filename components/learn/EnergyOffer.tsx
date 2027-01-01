'use client';

import { tr } from "../../lib/i18n";
import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { PLANS, euro, type BillingInterval } from '../../lib/pricing';
import { startCheckout } from '../../lib/startCheckout';
import { track, trackNow } from '../../lib/analytics';
import { Btn } from '../kit/Btn';
import { PathArt } from './art/PathArt';
import SandGround from './SandGround';

const LINES = [
  tr("components.learn.EnergyOffer.onbeperkte-energie"),
  tr("components.learn.EnergyOffer.alle-commentaren-met-achtergrond"),
  tr("components.learn.EnergyOffer.de-hele-grondtekst"),
  tr("components.learn.EnergyOffer.alle-kruisverwijzingen"),
  tr("components.learn.EnergyOffer.200-ai-vragen-per-dag-in"),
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
      setError(err instanceof Error && !(err instanceof TypeError) ? err.message : tr("components.learn.EnergyOffer.afrekenen-mislukt-probeer-het-opnieuw"));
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
          <button type="button" onClick={onClose} aria-label={tr("components.learn.EnergyOffer.sluiten")} className="bs-icon-btn">
            <X size={22} />
          </button>
        </div>
        <main className="mx-auto flex w-full max-w-[460px] flex-[1_0_auto] flex-col justify-center gap-3.5 px-5 pb-12">
          <PathArt name="bolt" size={120} awake={false} className="mx-auto" />
          <div className="text-center">
            <p className="bs-eyebrow">{tr("components.learn.EnergyOffer.je-energie-is-op")}</p>
            <h1 className="bs-h1 mt-0.5">{tr("components.learn.EnergyOffer.morgen-is-je-energie-weer-vol")}</h1>
            <p className="bs-body mt-1.5">{tr("components.learn.EnergyOffer.bijbellezen-blijft-altijd-gratis-en-een")}</p>
          </div>
          <ul className="bs-card" aria-label={tr("components.learn.EnergyOffer.wat-je-krijgt-met-pro")}>
            {LINES.map((line) => (
              <li key={line} className="bs-row py-[5px]">
                <Check size={18} strokeWidth={2.6} className="flex-none text-link" aria-hidden />
                {line}
              </li>
            ))}
          </ul>
          {option('annual', tr("components.learn.EnergyOffer.per-jaar", { annual: price('annual') }), tr("components.learn.EnergyOffer.per-maand", { amountCents: euro(Math.round(PLANS.annual.amountCents / 12)) }))}
          {option('weekly', tr("components.learn.EnergyOffer.per-week", { weekly: price('weekly') }))}
          {error ? <p role="alert" className="bs-meta text-center !text-danger-ink">{error}</p> : null}
          <div className="flex flex-col gap-1">
            <Btn full kind={busy ? 'off' : 'p'} aria-busy={busy} onClick={() => !busy && void take()}>
              {busy ? tr("components.learn.EnergyOffer.even-geduld") : tr("components.learn.EnergyOffer.neem-pro")}
            </Btn>
            <Btn full kind="t" onClick={onClose}>{tr("components.learn.EnergyOffer.morgen-verder")}</Btn>
          </div>
        </main>
      </div>
    </div>
  );
}

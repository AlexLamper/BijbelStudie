'use client';

import { tr, rich } from "../../lib/i18n";
import Link from 'next/link';
import { PROMO_LINK } from '../../lib/promo';

/**
 * The landing page's line about Pro.
 *
 * It used to announce the free trial ("Pro 7 dagen gratis"). There is no trial
 * any more (lib/promo.ts), so the banner says what Pro is and what it costs to
 * find out - nothing about free days, and still no countdown: a deadline that
 * does not exist is a banned practice under UCPD Annex I, point 7.
 */
export function PromoBanner() {
  return (
    <div className="px-4 py-2.5 text-center text-sm text-white" style={{ backgroundColor: '#0F766E' }} aria-label={tr("components.landing.PromoBanner.bijbelstudie-pro")}>
      {rich(tr("components.landing.PromoBanner.alle-commentaren-en-de-grondtekst"), { strong: <strong className="font-extrabold">{tr("components.landing.PromoBanner.bijbelstudie-pro")}</strong>, link: <Link href={PROMO_LINK} className="ml-2 whitespace-nowrap font-bold text-white underline underline-offset-2">{tr("components.landing.PromoBanner.bekijk-pro")}</Link> })}
    </div>
  );
}

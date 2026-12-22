'use client';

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
    <div className="px-4 py-2.5 text-center text-sm text-white" style={{ backgroundColor: '#0F766E' }} aria-label="BijbelStudie Pro">
      <strong className="font-extrabold">BijbelStudie Pro</strong> - alle commentaren en de grondtekst.{' '}
      <Link href={PROMO_LINK} className="ml-2 whitespace-nowrap font-bold text-white underline underline-offset-2">
        Bekijk Pro
      </Link>
    </div>
  );
}

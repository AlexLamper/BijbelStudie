'use client';

import { useRouter } from 'next/navigation';
import EnergyOffer from './EnergyOffer';

/** The energy screen as a page, where a new lesson cannot be opened. */
export default function EnergyEmpty({ backHref }: { backHref: string }) {
  const router = useRouter();
  return <EnergyOffer onClose={() => router.push(backHref)} />;
}

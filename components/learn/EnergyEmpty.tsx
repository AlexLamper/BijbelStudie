'use client';

import { useRouter } from 'next/navigation';
import EnergyOffer from './EnergyOffer';

/** The energy screen as a page, over the lesson frame, where a new lesson cannot be opened. */
export default function EnergyEmpty({ backHref }: { backHref: string }) {
  const router = useRouter();
  return (
    <div className="fixed inset-0 z-[60]">
      <EnergyOffer onClose={() => router.push(backHref)} />
    </div>
  );
}

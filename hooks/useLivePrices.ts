'use client';

import { useEffect, useState } from 'react';
import type { LivePrices } from '../lib/pricing';

/**
 * The prices Stripe charges right now (GET /api/pricing), once per page load.
 * Null until known and on failure - a caller shows no comparison then, never
 * one computed from the constants in lib/pricing.ts.
 */
let pricesPromise: Promise<LivePrices | null> | null = null;

function fetchPrices(): Promise<LivePrices | null> {
  if (!pricesPromise) {
    pricesPromise = fetch('/api/pricing', { cache: 'no-store' })
      .then((res) => (res.ok ? (res.json() as Promise<LivePrices>) : null))
      .catch(() => null)
      .then((prices) => {
        if (!prices) pricesPromise = null;
        return prices;
      });
  }
  return pricesPromise;
}

export function useLivePrices(): LivePrices | null {
  return useLivePricesState().prices;
}

/**
 * The same, plus whether the answer is in. Since the price test
 * (lib/priceTest.ts) the prices differ per reader, so a surface that leads
 * with a price waits for `loaded` rather than flashing the control price
 * first. `loaded` with `prices: null` is a failed request: show the
 * constants then, as before.
 */
export function useLivePricesState(): { prices: LivePrices | null; loaded: boolean } {
  const [state, setState] = useState<{ prices: LivePrices | null; loaded: boolean }>({ prices: null, loaded: false });
  useEffect(() => {
    let cancelled = false;
    void fetchPrices().then((next) => {
      if (!cancelled) setState({ prices: next, loaded: true });
    });
    return () => {
      cancelled = true;
    };
  }, []);
  return state;
}

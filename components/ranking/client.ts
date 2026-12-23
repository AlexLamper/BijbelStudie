import type { RankingPeriod, RankingView } from '../../lib/ranking';

export type { RankingMe, RankingPeriod, RankingRow, RankingView } from '../../lib/ranking';

const URL = '/api/v1/ranking';

export async function fetchRanking(period: RankingPeriod): Promise<RankingView> {
  const res = await fetch(`${URL}?period=${period}`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`ranking ${res.status}`);
  return res.json();
}

/** Resolves with what the server now has. */
export async function saveParticipation(participate: boolean): Promise<boolean> {
  const res = await fetch(URL, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ participate }),
  });
  if (!res.ok) throw new Error(`ranking ${res.status}`);
  return (await res.json()).participating;
}

/** 1120 -> "1.120", the same on the server and in every browser. */
export function points(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+$)/g, '.');
}

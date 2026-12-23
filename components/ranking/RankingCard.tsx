'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import RankPhoto from './RankPhoto';
import { fetchRanking, points, type RankingRow, type RankingView } from './client';

const ROWS = 3;

/** The reader between their neighbours; the top when they are not in the list. */
function around({ rows, me }: RankingView): RankingRow[] {
  const at = rows.findIndex((row) => row.isMe);
  if (at >= 0) return rows.slice(Math.max(0, Math.min(at - 1, rows.length - ROWS))).slice(0, ROWS);
  if (!me) return rows.slice(0, ROWS);
  return [...rows.slice(0, ROWS - 1), { ...me, id: 'me', isMe: true }];
}

/** The "Ranglijst" card beside the path on Studie. Renders nothing until it has data. */
export default function RankingCard() {
  const [rows, setRows] = useState<RankingRow[]>([]);

  useEffect(() => {
    let gone = false;
    fetchRanking('month').then(
      (view) => {
        if (!gone) setRows(around(view));
      },
      () => {},
    );
    return () => {
      gone = true;
    };
  }, []);

  if (rows.length === 0) return null;

  return (
    <section className="bs-card" aria-label="Ranglijst">
      <div className="flex items-baseline">
        <h2 className="bs-h3 flex-1">Ranglijst</h2>
        <span className="bs-meta">Deze maand</span>
      </div>
      <ol className="-mx-2 mb-[6px] mt-2">
        {rows.map((row) => (
          <li
            key={row.id}
            className={`flex h-[42px] items-center gap-[10px] rounded-[10px] px-[10px] ${
              row.isMe ? 'bg-[var(--teal-tint)] text-[color:var(--accent-ink)]' : 'text-ink-body'
            }`}
          >
            <span className="bs-num w-5 flex-none text-center font-bold text-ink-muted">{row.rank}</span>
            <RankPhoto name={row.name} image={row.image} size={30} isMe={row.isMe} />
            <span className="bs-trunc min-w-0 flex-1 font-semibold">{row.name}</span>
            <span className="bs-num font-bold">{points(row.xp)} XP</span>
          </li>
        ))}
      </ol>
      <Link href="/ranglijst" className="bs-link block py-1 text-center">
        Bekijk de ranglijst
      </Link>
    </section>
  );
}

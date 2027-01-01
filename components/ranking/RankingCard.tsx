'use client';

import { tr, rich } from "../../lib/i18n";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import ProMark from './ProMark';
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

/**
 * The "Ranglijst" card beside the path on Studie. Renders nothing until it has
 * data; read again when the reader's own `xp` moves (a chest opened right here).
 */
export default function RankingCard({ xp }: { xp: number }) {
  const [rows, setRows] = useState<RankingRow[]>([]);

  useEffect(() => {
    let gone = false;
    fetchRanking('all').then(
      (view) => {
        if (!gone) setRows(around(view));
      },
      () => {},
    );
    return () => {
      gone = true;
    };
  }, [xp]);

  if (rows.length === 0) return null;

  return (
    <section className="bs-card" aria-label={tr("components.ranking.RankingCard.ranglijst")}>
      <h2 className="bs-h3">{tr("components.ranking.RankingCard.ranglijst")}</h2>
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
            <span className="flex min-w-0 flex-1 items-center gap-1">
              <span className="bs-trunc min-w-0 font-semibold">{row.name}</span>
              {row.pro && <ProMark mine={row.isMe} />}
            </span>
            <span className="bs-num font-bold">{rich(tr("components.ranking.RankingCard.xp"), { xp: points(row.xp) })}</span>
          </li>
        ))}
      </ol>
      <Link href="/ranglijst" className="bs-link block py-1 text-center">{tr("components.ranking.RankingCard.bekijk-de-ranglijst")}</Link>
    </section>
  );
}

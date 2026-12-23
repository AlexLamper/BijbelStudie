'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Play } from 'lucide-react';
import { btn, Btn } from '../kit/Btn';
import { Skeleton } from '../kit/primitives';
import { PathArt } from '../learn/art/PathArt';
import ParticipateRow from './ParticipateRow';
import Podium from './Podium';
import RankPhoto from './RankPhoto';
import { fetchRanking, points, type RankingMe, type RankingPeriod, type RankingRow, type RankingView as View } from './client';
import css from './ranking.module.css';
import { useParticipation } from './useParticipation';

const TABS: { period: RankingPeriod; label: string }[] = [
  { period: 'month', label: 'Deze maand' },
  { period: 'all', label: 'Altijd' },
];

function Row({ row }: { row: RankingRow }) {
  return (
    <li className={row.isMe ? `${css.row} ${css.mine}` : css.row}>
      <span className="bs-num w-[26px] flex-none text-center font-bold text-ink-muted">{row.rank}</span>
      <RankPhoto name={row.name} image={row.image} size={38} isMe={row.isMe} />
      <b className="bs-trunc min-w-0 flex-1 font-semibold text-ink">{row.name}</b>
      <span className={`bs-num flex-none text-[14.5px] font-bold ${row.isMe ? '' : 'text-ink'}`}>{points(row.xp)} XP</span>
    </li>
  );
}

function MyPlace({ me, lessonXp }: { me: RankingMe; lessonXp: number }) {
  const goal = me.xp + (me.xpToNext ?? 0);
  return (
    <div className="bs-card">
      <div className="bs-row">
        <PathArt name="runner" size={72} ground={false} />
        <div className="min-w-0 flex-1">
          <h2 className="bs-h2 bs-num">Je staat {me.rank}e</h2>
          <p className="bs-meta bs-num mt-px">
            {me.xpToNext === null ? `${points(me.xp)} XP` : `Nog ${points(me.xpToNext)} XP tot plek ${me.rank - 1}`}
          </p>
        </div>
      </div>
      <div className="bs-bar mb-[14px] mt-3" aria-hidden="true">
        <i style={{ width: `${me.xpToNext === null ? 100 : Math.round((me.xp / goal) * 100)}%` }} />
      </div>
      {/* /studie resumes the lesson the reader is at. No prefetch: it only redirects. */}
      <Link href="/studie" prefetch={false} className={btn('p', 'md', true)}>
        <Play size={15} fill="currentColor" aria-hidden="true" />
        Start les +{lessonXp} XP
      </Link>
    </div>
  );
}

function Waiting() {
  return (
    <>
      <div className={`${css.stage} ${css.empty}`} />
      <div className="bg-surface" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className={css.row}>
            <Skeleton className="h-4 w-[26px]" />
            <Skeleton className="h-[38px] w-[38px] !rounded-full" />
            <Skeleton className="h-4 w-[120px]" />
          </div>
        ))}
      </div>
    </>
  );
}

function Message({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${css.stage} ${css.empty} flex flex-col items-center justify-center gap-4 px-6 text-center`}>{children}</div>
  );
}

function List({ view }: { view: View }) {
  const { rows, me } = view;
  if (rows.length === 0) {
    return (
      <Message>
        <p className="bs-body">Er staat nog niemand op de ranglijst.</p>
      </Message>
    );
  }
  const rest = rows.slice(3);
  // Below the rows that fit, or without XP yet: the own row is still there.
  if (me && !rows.some((row) => row.isMe)) rest.push({ ...me, id: 'me', isMe: true });
  return (
    <>
      <div className={css.stage}>
        <Podium top={rows.slice(0, 3)} />
      </div>
      {rest.length > 0 && (
        <ol className="relative bg-surface">
          {rest.map((row) => (
            <Row key={row.id} row={row} />
          ))}
        </ol>
      )}
    </>
  );
}

/** /ranglijst: the podium, the list, the reader's own place and the setting. */
export default function RankingView({ lessonXp }: { lessonXp: number }) {
  const [tab, setTab] = useState<RankingPeriod>('month');
  const [views, setViews] = useState<Partial<Record<RankingPeriod, View>>>({});
  const [failed, setFailed] = useState(false);
  // Goes up when the list has to be read again: a retry, or the setting changed.
  const [round, setRound] = useState(0);
  const reload = useCallback(() => setRound((n) => n + 1), []);
  const { on, setOn, busy, failed: saveFailed, change } = useParticipation(reload);

  const view = views[tab];

  useEffect(() => {
    let gone = false;
    setFailed(false);
    fetchRanking(tab).then(
      (next) => {
        if (gone) return;
        setViews((all) => ({ ...all, [tab]: next }));
        setOn(next.participating);
      },
      () => {
        if (!gone) setFailed(true);
      },
    );
    return () => {
      gone = true;
    };
  }, [tab, round, setOn]);

  const me = on ? view?.me : null;

  return (
    <div className="grid items-start gap-[22px] min-[1100px]:grid-cols-[minmax(0,1fr)_340px]">
      <section className="min-w-0 overflow-clip rounded-[16px] border border-line bg-surface">
        <div className={css.tabs} role="tablist" aria-label="Periode">
          {TABS.map(({ period, label }) => (
            <button key={period} type="button" role="tab" aria-selected={period === tab} onClick={() => setTab(period)}>
              {label}
            </button>
          ))}
          <span aria-hidden="true" className={css.line} style={{ transform: tab === 'all' ? 'translateX(100%)' : 'none' }} />
        </div>
        {view ? (
          // Keyed by period, so the podium builds itself up again on a switch.
          <List key={tab} view={view} />
        ) : failed ? (
          <Message>
            <p className="bs-body">De ranglijst laden lukte niet.</p>
            <Btn kind="s" onClick={reload}>
              Opnieuw proberen
            </Btn>
          </Message>
        ) : (
          <Waiting />
        )}
      </section>

      {/* On a narrow screen the setting comes first for who does not take part yet:
          below fifty rows nobody would find it. */}
      <aside className={`flex flex-col gap-[14px] min-[1100px]:sticky min-[1100px]:top-0 ${on ? '' : 'max-[1099px]:order-first'}`}>
        {me && <MyPlace me={me} lessonXp={lessonXp} />}
        {on !== null && (
          <div className="bs-card">
            <ParticipateRow on={on} busy={busy} failed={saveFailed} onChange={change} />
          </div>
        )}
      </aside>
    </div>
  );
}

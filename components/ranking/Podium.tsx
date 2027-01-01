import { tr, rich } from "../../lib/i18n";
import ProMark from './ProMark';
import RankPhoto from './RankPhoto';
import { points, type RankingRow } from './client';
import css from './ranking.module.css';

function Crown() {
  return (
    <svg className={css.crown} width="44" height="32" viewBox="0 0 44 32" aria-hidden="true">
      <path d="M4 9 13 16 22 3l9 13 9-7-4 21H8Z" fill="#F4C95D" />
      <path d="M22 3l9 13 9-7-4 21H22Z" fill="#DFAA38" />
      <path d="M8 25h28l-.9 5H8.900Z" fill="#C99526" />
      <circle cx="4" cy="8" r="3" fill="#F4C95D" />
      <circle cx="22" cy="3.5" r="3.5" fill="#EF7C62" />
      <circle cx="40" cy="8" r="3" fill="#DFAA38" />
    </svg>
  );
}

// Left to right: 2, 1, 3. A place nobody has yet keeps its column.
const PLACES = [
  { index: 1, className: css.second },
  { index: 0, className: css.first },
  { index: 2, className: css.third },
];

export default function Podium({ top }: { top: RankingRow[] }) {
  return (
    <div className={css.podium} role="group" aria-label={tr("components.ranking.Podium.top-3")}>
      {PLACES.map(({ index, className }) => {
        const row = top[index];
        if (!row) return <span key={index} />;
        return (
          <div key={index} className={`${css.place} ${className}`}>
            {index === 0 && <Crown />}
            <span className={css.photo}>
              <RankPhoto name={row.name} image={row.image} size={index === 0 ? 80 : 64} isMe={row.isMe} />
            </span>
            <b className="bs-trunc mt-2 max-w-full text-[14.5px] leading-[1.35] text-ink">{row.name}</b>
            <span className="flex items-center gap-1">
              <span className="bs-meta bs-num font-semibold">{rich(tr("components.ranking.Podium.xp"), { xp: points(row.xp) })}</span>
              {/* Not behind the name: a long one would be cut off in this column. */}
              {row.pro && <ProMark className="-translate-y-[3px]" />}
            </span>
            <span className={css.step}>
              <span className={`bs-num ${css.coin}`}>{row.rank}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
}

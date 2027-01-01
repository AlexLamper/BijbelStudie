import { bookLabel, refLabel } from "../../../lib/i18n/books";
import { tr, rich } from "../../../lib/i18n";
import { ChevronDown, Zap } from 'lucide-react';
import { StreakFlame } from '../../kit/StreakIcons';
import { NAV_GROUPS } from '../../shell/nav';
import { BrandIcon } from '../../ui/BrandIcon';
import type { HeroScene } from './shared';

/** The picker buttons of the reader's toolbar. */
function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex h-[30px] items-center gap-1.5 whitespace-nowrap rounded-[9px] border border-line-strong bg-surface px-2.5 text-[12.5px] font-bold shadow-[0_2px_0_var(--line-strong)]">
      {children}
      <ChevronDown size={13} strokeWidth={2.4} aria-hidden />
    </span>
  );
}

function FocusVerse({ text, words }: { text: string; words: string }) {
  const at = text.indexOf(words);
  return (
    <span className="-mx-1 rounded-[5px] bg-[var(--highlight)] box-decoration-clone px-1 py-0.5">
      {text.slice(0, at)}
      <span className="font-semibold text-teal-dark underline decoration-2 underline-offset-[3px] dark:text-teal-400">{words}</span>
      {text.slice(at + words.length)}
    </span>
  );
}

/**
 * The reader (/lezen) in miniature: the collapsed rail, the top bar, the
 * chapter and the commentary beside it. On a phone the commentary comes under
 * the one verse it is about. The bottom right corner stays free for the drawing
 * that stands in front of the tablet: the commentary wraps around it.
 */
export default function ReaderScreen({ scene, moved }: { scene: HeroScene; moved: boolean }) {
  const { book, chapter, focus, words, verses, commentary } = scene;
  const key = `${book}-${chapter}`;
  const enter = moved ? 'hd-text' : '';

  return (
    <div className="flex h-full text-ink">
      <div aria-hidden className="hidden w-[52px] flex-none flex-col items-center gap-[5px] border-r border-line md:flex">
        <span className="flex h-[46px] items-center">
          <BrandIcon size={25} />
        </span>
        {NAV_GROUPS[0].items.map(({ title, icon: Icon }) => (
          <span
            key={title}
            className={`flex h-[34px] w-9 items-center justify-center rounded-[10px] ${title === 'Lezen' ? 'bg-[var(--teal-wash)] text-teal-dark dark:text-teal-400' : 'text-ink-muted'}`}
          >
            <Icon size={19} strokeWidth={2} />
          </span>
        ))}
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div aria-hidden className="flex h-10 flex-none items-center justify-between border-b border-line px-3.5 md:h-[46px] md:px-4">
          <span className="flex items-center gap-2 text-[15px] font-bold">
            {rich(tr("components.landing.heroDemo.ReaderScreen.lezen"), { span: <span className="md:hidden"><BrandIcon size={22} /></span> })}</span>
          <span className="flex items-center gap-3.5 text-[13px] font-bold tabular-nums">
            <span className="flex items-center gap-1"><StreakFlame size={16} className="text-warn" />5</span>
            <span className="flex items-center gap-1"><Zap size={14} className="fill-current text-teal" />{tr("components.landing.heroDemo.ReaderScreen.15-xp")}</span>
          </span>
        </div>

        <div className="flex min-h-0 flex-1 flex-col md:flex-row">
          <div className="relative flex-none overflow-hidden md:w-[273px] md:border-r md:border-line">
            <div aria-hidden className="flex h-11 items-center gap-[7px] border-b border-line px-3.5 md:h-[46px]">
              <Pill>{bookLabel(book)}</Pill>
              <Pill>{chapter}</Pill>
              <Pill>{tr("components.landing.heroDemo.ReaderScreen.sv")}</Pill>
            </div>
            <div key={key} className={`flex flex-col gap-1.5 px-4 pb-3 pt-3 md:gap-[9px] md:pb-0 md:pt-3.5 ${enter}`}>
              <p className="text-[15px] font-bold leading-6 md:text-[16px]">{refLabel(`${book} ${chapter}`)}</p>
              {verses.map(({ n, text }) => (
                <p
                  key={n}
                  className={`font-serif text-[14.5px] leading-[1.68] ${n === focus ? '' : 'hidden md:block'}`}
                >
                  <sup className="mr-1.5 font-sans text-[10px] font-bold text-ink-muted">{n}</sup>
                  {n === focus ? <FocusVerse text={text} words={words} /> : text}
                </p>
              ))}
            </div>
            <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[46px] bg-gradient-to-b from-transparent to-[var(--surface)] md:block" />
          </div>

          <div className="min-w-0 flex-1 border-t border-line md:border-t-0">
            <div aria-hidden className="flex h-10 gap-[13px] overflow-hidden whitespace-nowrap border-b border-line px-4 text-[12px] font-semibold text-ink-muted md:h-[46px]">
              <span className="flex items-center text-teal-dark shadow-[inset_0_-3px_0_#0D9488] dark:text-teal-400">{tr("components.landing.heroDemo.ReaderScreen.commentaar")}</span>
              <span className="flex items-center">{tr("components.landing.heroDemo.ReaderScreen.verwijzingen")}</span>
              <span className="flex items-center">{tr("components.landing.heroDemo.ReaderScreen.grondtekst")}</span>
            </div>
            <div key={key} className={`px-4 pt-[11px] md:pr-3 ${enter}`}>
              <div className="flex items-center justify-between">
                <p className="text-[15px] font-bold md:text-[16px]">{rich(tr("components.landing.heroDemo.ReaderScreen.vers"), { focus: focus })}</p>
                <Pill>{tr("components.landing.heroDemo.ReaderScreen.matthew-henry")}</Pill>
              </div>
              <div className="mt-[7px] text-[13px] leading-[1.58] text-ink-body">
                {/* Keeps the lines beside the drawing short. */}
                <span aria-hidden className="hd-wrap float-right" />
                {commentary}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

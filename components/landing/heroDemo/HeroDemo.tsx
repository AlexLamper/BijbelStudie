'use client';

import { refLabel } from "../../../lib/i18n/books";
import { tr } from "../../../lib/i18n";
import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { PathArt } from '../../learn/art/PathArt';
import ReaderScreen from './ReaderScreen';
import { HERO_SCENES, SCENE_DWELL } from './shared';

const LEAVE_MS = 350;

/* `hd-wrap` starts where the drawing starts, so only the last lines of the
   commentary get shorter. */
const CSS = `
.hd-wrap { width: 134px; height: 210px; shape-outside: inset(76px 0 0 0); }
@media (min-width: 768px) { .hd-wrap { width: 100px; height: 290px; shape-outside: inset(104px 0 0 0); } }
@keyframes hd-text { from { opacity: 0; transform: translateY(8px); } }
@keyframes hd-in { from { opacity: 0; transform: translate(-60px, 20px) scale(0.55); } }
@keyframes hd-out { to { opacity: 0; transform: translate(-60px, 20px) scale(0.55); } }
@media (prefers-reduced-motion: no-preference) {
  .hd-text { animation: hd-text 420ms cubic-bezier(0.16, 1, 0.3, 1) both; }
  .hd-in { animation: hd-in 520ms cubic-bezier(0.34, 1.4, 0.64, 1) both; }
  .hd-out { animation: hd-out ${LEAVE_MS}ms ease-in both; }
}
@media (prefers-reduced-motion: reduce) { .hd-out { display: none; } }
`;

/**
 * The product in the hero: a tablet with the reader open at a verse and its
 * commentary, and the drawing that belongs to the passage standing in front of
 * it, as on the learning path.
 *
 * It goes on by itself, pauses under the pointer, while something in it has the
 * keyboard focus and with the button, and only runs while it is on screen.
 * Under reduced motion it stands still and the dots do the stepping. The first
 * frame is exactly what the server rendered.
 */
export default function HeroDemo() {
  const root = useRef<HTMLDivElement | null>(null);
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [moved, setMoved] = useState(false);
  const [live, setLive] = useState(false);
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [held, setHeld] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reduce, setReduce] = useState(false);

  const paused = !live || hover || focused || held || hidden || reduce;

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = () => setReduce(query.matches);
    const onVisibility = () => setHidden(document.visibilityState === 'hidden');
    onMotion();
    query.addEventListener('change', onMotion);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      query.removeEventListener('change', onMotion);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const go = (next: number) => {
    if (next === index) return;
    setMoved(true);
    setLeaving(index);
    setIndex(next);
  };

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => go((index + 1) % HERO_SCENES.length), SCENE_DWELL);
    return () => window.clearTimeout(id);
  });

  useEffect(() => {
    if (leaving === null) return;
    const id = window.setTimeout(() => setLeaving(null), LEAVE_MS);
    return () => window.clearTimeout(id);
  }, [leaving, index]);

  return (
    <div
      ref={root}
      role="group"
      aria-label={tr("components.landing.heroDemo.HeroDemo.voorbeeld-een-vers-met-uitleg-in")}
      className="relative w-full text-left"
      onPointerEnter={(event) => event.pointerType === 'mouse' && setHover(true)}
      onPointerLeave={(event) => event.pointerType === 'mouse' && setHover(false)}
      onFocus={(event) => setFocused(event.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
    >
      <style>{CSS}</style>

      {/* The tablet, in CSS only: an aluminium edge, a black bezel and the
          screen. Its height is fixed, so nothing on the page moves. The drawing
          needs the room to the right of it. */}
      <div className="relative md:mr-[94px]">
        <span aria-hidden className="absolute inset-x-[6%] -bottom-3 h-6 rounded-[50%] bg-black/25 blur-lg dark:bg-black/60" />
        <div
          className="relative rounded-[24px] p-[2px] md:rounded-[32px] md:p-[3px]"
          style={{
            background: 'linear-gradient(160deg, #a4a9b0 0%, #6c7178 18%, #3f4349 45%, #2d3035 70%, #5d6269 100%)',
            boxShadow: '0 28px 50px -24px rgba(15,23,42,0.5)',
          }}
        >
          <div className="rounded-[22px] bg-[#0d0f12] p-2 md:rounded-[29px] md:p-3.5">
            <div className="h-[450px] overflow-hidden rounded-[14px] bg-surface md:h-[410px] md:rounded-[17px]">
              <ReaderScreen scene={HERO_SCENES[index]} moved={moved} />
            </div>
          </div>
        </div>
      </div>

      {/* The drawing, on a patch of the hero's own hills. */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-3 right-[-14px] h-[156px] w-[156px] [--line:#BFDAC4] dark:[--line:#2C3A30] md:bottom-[18px] md:right-0 md:h-[250px] md:w-[250px]"
      >
        {[leaving, index].map((i) =>
          i === null ? null : (
            <div
              key={i}
              className={`absolute inset-0 origin-[50%_90%] [&>canvas]:!h-full [&>canvas]:!w-full ${i !== index ? 'hd-out' : moved ? 'hd-in' : ''}`}
            >
              <PathArt name={HERO_SCENES[i].art} size={250} />
            </div>
          ),
        )}
      </div>

      <div className="flex h-[52px] items-end justify-center pr-[120px] md:h-[78px] md:items-center md:pr-[94px]">
        {HERO_SCENES.map(({ book, chapter, focus }, i) => (
          <button
            key={`${book}-${chapter}`}
            type="button"
            onClick={() => go(i)}
            aria-label={refLabel(`${book} ${chapter}:${focus}`)}
            aria-current={i === index ? 'step' : undefined}
            className="flex h-11 w-11 items-center justify-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal"
          >
            <span
              className={`block h-[9px] rounded-full transition-all duration-300 motion-reduce:transition-none ${i === index ? 'w-[26px] bg-teal' : 'w-[9px] bg-[#C3CAD3] dark:bg-[#4A4A4A]'}`}
            />
          </button>
        ))}
        {reduce ? null : (
          <button
            type="button"
            onClick={() => setHeld((value) => !value)}
            aria-label={held ? tr("components.landing.heroDemo.HeroDemo.afspelen") : tr("components.landing.heroDemo.HeroDemo.pauze")}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-ink-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal"
          >
            {held ? <Play size={13} fill="currentColor" strokeWidth={0} aria-hidden /> : <Pause size={13} fill="currentColor" strokeWidth={0} aria-hidden />}
          </button>
        )}
      </div>
    </div>
  );
}

'use client';

/**
 * The chapter as a walk. A picture on top travels along; below it the scene
 * unfolds one beat per tap, with now and then a question back at the reader.
 */
import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, CheckCircle2, X, XCircle } from 'lucide-react';
import type { Beat, Scene, Step } from '../../lib/leerpad/types';
import { usePhotos } from './data';
import { JourneyMap } from './MapView';
import { answerFeel, tapFeel } from './sound';
import { PassageCard, useReader } from './Verses';
import { BAD_BORDER, BAD_TEXT, CARD, Eyebrow, FOCUS, LessonIcon, MainButton, OK_BORDER, OK_TEXT } from './ui';

type Ask = Extract<Beat, { k: 'ask' }>;

export default function Journey({
  step,
  chapter,
  onDone,
}: {
  step: Extract<Step, { t: 'journey' }>;
  chapter: number;
  onDone: () => void;
}) {
  const { scenes } = step;
  const still = useReducedMotion();
  const scroll = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState(0);
  const [beats, setBeats] = useState(1);
  const [picked, setPicked] = useState<Record<string, number>>({});
  const now = scenes[scene];
  const waiting = now.beats[beats - 1]?.k === 'ask' && picked[`${scene}.${beats - 1}`] === undefined;
  const sceneDone = beats >= now.beats.length;
  const last = scene === scenes.length - 1;
  const answered = Object.keys(picked).length;

  const walked = scenes.slice(0, scene + 1).flatMap((s) => (s.place ? [s.place] : []));

  // A new beat or a verdict scrolls into view; a new scene starts at the top.
  useEffect(() => {
    const el = scroll.current;
    if (!el) return;
    if (beats === 1 && picked[`${scene}.0`] === undefined) el.scrollTo(0, 0);
    else el.scrollTo({ top: el.scrollHeight, behavior: still ? 'auto' : 'smooth' });
  }, [scene, beats, answered, picked, still]);

  function advance() {
    if (waiting) return;
    if (beats < now.beats.length) setBeats(beats + 1);
    else if (!last) {
      setScene(scene + 1);
      setBeats(1);
    } else onDone();
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <Trail scenes={scenes} current={scene} />
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- the button below does the same */}
      <div
        ref={scroll}
        className="min-h-0 flex-1 overflow-y-auto px-5 pb-5 pt-1"
        onClick={(e) => {
          if (waiting || sceneDone || (e.target as HTMLElement).closest('button, a, select, [role="dialog"]')) return;
          tapFeel();
          advance();
        }}
      >
        <Eyebrow>{now.ref}</Eyebrow>
        <h1 className="mb-3.5 mt-1 text-[length:calc(23*var(--u,1px))] font-bold leading-[1.2] tracking-[-0.5px] text-ink">{now.title}</h1>
        <Picture key={scene} scene={now} walked={walked} chapter={chapter} />
        {now.beats.slice(0, beats).map((beat, i) => (
          <motion.div
            key={`${scene}.${i}`}
            className="pb-3.5"
            initial={still ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.33, 1, 0.68, 1] }}
          >
            {beat.k === 'text' ? (
              <p className="text-[length:calc(17*var(--u,1px))] leading-[1.55] text-ink">{beat.text}</p>
            ) : beat.k === 'verse' ? (
              <PassageCard passage={beat.passage} />
            ) : (
              <AskCard
                beat={beat}
                picked={picked[`${scene}.${i}`]}
                onPick={(choice) => {
                  answerFeel(choice === beat.answer);
                  setPicked((all) => ({ ...all, [`${scene}.${i}`]: choice }));
                }}
              />
            )}
          </motion.div>
        ))}
      </div>
      <div className="flex-none px-5 pb-4 pt-2">
        <MainButton
          label={waiting ? 'Kies eerst een antwoord' : !sceneDone ? 'Verder' : last ? 'Verhaal uit' : `Naar: ${scenes[scene + 1].title}`}
          off={waiting}
          onClick={advance}
        />
      </div>
    </div>
  );
}

/** The scenes as stops on a road. */
function Trail({ scenes, current }: { scenes: Scene[]; current: number }) {
  return (
    <div className="flex flex-none items-center px-5 py-3.5" role="img" aria-label={`Deel ${current + 1} van ${scenes.length}`}>
      {scenes.map((s, i) => (
        <React.Fragment key={i}>
          {i > 0 ? (
            <span className={`mx-[3px] h-[3px] flex-1 rounded-full transition-colors duration-500 ${i <= current ? 'bg-teal' : 'bg-line'}`} />
          ) : null}
          <span
            className={`flex flex-none items-center justify-center rounded-full border-[1.5px] transition-all duration-300 ${
              i === current ? 'h-[38px] w-[38px]' : 'h-7 w-7'
            } ${i <= current ? 'border-teal bg-teal text-white' : 'border-line-strong bg-surface text-ink-faint'}`}
          >
            {i < current ? <Check size={15} aria-hidden /> : <LessonIcon name={s.icon} size={i === current ? 20 : 15} />}
          </span>
        </React.Fragment>
      ))}
    </div>
  );
}

/** Where the picture is wider than the 640px thumbnail. */
const WIDE = '(min-width: 1440px)';

const fold = (s: string) =>
  s
    .toLowerCase()
    .replace(/[üû]/g, 'u')
    .replace(/[ëé]/g, 'e')
    .replace(/^(meer|zee) van /, '')
    .replace('capernaum', 'kapernaum')
    .trim();

/** One picture per scene at most: the map, the photograph of the place, or nothing. */
function Picture({ scene, walked, chapter }: { scene: Scene; walked: string[]; chapter: number }) {
  const visual = scene.visual ?? 'map';
  if (!scene.place || visual === 'none') return null;
  // Several places at once need the room to stay apart.
  const many = (scene.mapPlaces?.length ?? 0) > 1;
  const height = many ? 'clamp(300px, 42dvh, calc(370 * var(--u, 1px)))' : 'clamp(170px, var(--picture, 27dvh), calc(240 * var(--u, 1px)))';
  const map = <JourneyMap walked={walked} others={scene.mapPlaces ?? []} chapter={chapter} height={height} />;
  return <div className="mb-4 lg:[--picture:32dvh]">{visual === 'photo' ? <PlacePhoto place={scene.place} chapter={chapter} height={height} orElse={map} /> : map}</div>;
}

/** Only when the photo data really has this place. */
function PlacePhoto({ place, chapter, height, orElse }: { place: string; chapter: number; height: string; orElse: React.ReactNode }) {
  const { book } = useReader();
  const { data, failed } = usePhotos(book, chapter);
  const [broken, setBroken] = useState(false);
  const [sharp, setSharp] = useState(true);
  if (!data && !failed) return <div className="skeleton-pulse rounded-[16px] bg-line" style={{ height }} />;
  const image = data?.find((i) => fold(i.placeName) === fold(place));
  if (!image || broken) return <>{orElse}</>;
  const src = image.thumbnailUrl || image.url;
  const large = src.replace('/640px-', '/1280px-');
  const caption = `${image.placeName} · foto: ${image.credit} (${image.license})`;
  return (
    <figure>
      {/* A plain img: remote pictures never go through the image optimizer (next.config.ts). */}
      <picture>
        {sharp && large !== src ? <source media={WIDE} srcSet={large} /> : null}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={image.placeName}
          onError={() => {
            // Not every original is large enough for the big size: fall back to the thumbnail.
            if (sharp && large !== src && window.matchMedia(WIDE).matches) setSharp(false);
            else setBroken(true);
          }}
          style={{ height }}
          className="w-full rounded-[16px] bg-line object-cover"
        />
      </picture>
      <figcaption className="mt-[5px] truncate text-[length:calc(11*var(--u,1px))] text-ink-faint" title={caption}>
        {caption}
      </figcaption>
    </figure>
  );
}

function AskCard({ beat, picked, onPick }: { beat: Ask; picked: number | undefined; onPick: (i: number) => void }) {
  const done = picked !== undefined;
  const good = picked === beat.answer;
  return (
    <div className={`${CARD} p-4`}>
      <p className="mb-3 text-[length:calc(16*var(--u,1px))] font-semibold leading-[1.45] text-ink">{beat.q}</p>
      {beat.options.map((option, i) => {
        const right = done && i === beat.answer;
        const mine = i === picked;
        return (
          <button
            key={i}
            type="button"
            data-option={done ? undefined : i + 1}
            disabled={done}
            onClick={() => onPick(i)}
            className={`mb-2 flex w-full items-center gap-2 rounded-[12px] px-3.5 py-[13px] text-left text-[length:calc(15*var(--u,1px))] font-semibold leading-[1.45] transition-[background-color,transform] ${FOCUS} ${
              done ? '' : 'cursor-pointer hover:bg-line-soft active:scale-[0.98]'
            } ${
              right
                ? `border-2 bg-[#ECFDF5] dark:bg-[#10312A] ${OK_BORDER}`
                : done && mine
                  ? `border-2 bg-[#FEF2F2] dark:bg-[#3A1A1A] ${BAD_BORDER}`
                  : 'border border-line-strong'
            } ${done && !right && !mine ? 'text-ink-faint' : 'text-ink'}`}
          >
            <span className="min-w-0 flex-1">{option}</span>
            {right ? <Check size={18} className={OK_TEXT} aria-hidden /> : done && mine ? <X size={18} className={BAD_TEXT} aria-hidden /> : null}
          </button>
        );
      })}
      {done ? (
        <div role="status">
          <p className={`mt-1 flex items-center gap-2 text-[length:calc(16*var(--u,1px))] font-bold ${good ? OK_TEXT : BAD_TEXT}`}>
            {good ? <CheckCircle2 size={20} aria-hidden /> : <XCircle size={20} aria-hidden />}
            {good ? 'Goed!' : 'Net niet'}
          </p>
          <p className="mt-1.5 text-[length:calc(15*var(--u,1px))] leading-[1.6] text-ink-muted">{beat.reply}</p>
        </div>
      ) : null}
    </div>
  );
}

'use client';

/**
 * The chapter as a walk. A picture on top travels along; below it the scene
 * unfolds one beat per tap, with now and then a question back at the reader.
 */
import { refLabel } from "../../lib/i18n/books";
import { tr } from "../../lib/i18n";
import { placeLabel } from "../../lib/i18n/places";
import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, CircleCheck, CircleX, X } from 'lucide-react';
import type { Beat, Scene, Step } from '../../lib/leerpad/types';
import { usePhotos } from './data';
import { JourneyMap } from './MapView';
import { answerFeel, tapFeel } from './sound';
import { PassageCard, useReader } from './Verses';
import { BODY, Foot, LessonIcon, MainButton, optionClass, Stage, TEXT, TITLE, type OptionState } from './ui';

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
  const pictured = !!now.place && now.visual !== 'none';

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
        className={`${BODY} pt-[max(4px,calc((100dvh-640px)*.16))]`}
        onClick={(e) => {
          if (waiting || sceneDone || (e.target as HTMLElement).closest('button, a, select, [role="dialog"]')) return;
          tapFeel();
          advance();
        }}
      >
        {/* On a wide screen the picture stays beside the text; on a small one it sits under the title. */}
        <div className={pictured ? 'lg:grid lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-7' : ''}>
          <div className="mb-2.5 min-w-0">
            <Stage>{refLabel(now.ref)}</Stage>
            <h1 className={`mt-[3px] ${TITLE}`}>{now.title}</h1>
          </div>
          {pictured ? (
            <div className="mb-3.5 min-w-0 lg:sticky lg:top-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mb-0">
              <Picture key={scene} scene={now} walked={walked} chapter={chapter} />
            </div>
          ) : null}
          <div className="min-w-0">
            {now.beats.slice(0, beats).map((beat, i) => (
              <motion.div
                key={`${scene}.${i}`}
                className="pb-3"
                initial={still ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, ease: [0.33, 1, 0.68, 1] }}
              >
                {beat.k === 'text' ? (
                  <p className={TEXT}>{beat.text}</p>
                ) : beat.k === 'verse' ? (
                  <PassageCard passage={beat.passage} className="px-[18px] pb-3.5 pt-3" />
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
        </div>
      </div>
      <Foot>
        <MainButton
          label={waiting ? tr("components.leerpad.Journey.kies-eerst-een-antwoord") : !sceneDone ? tr("components.leerpad.Journey.verder") : last ? tr("components.leerpad.Journey.verhaal-uit") : tr("components.leerpad.Journey.naar", { title: scenes[scene + 1].title })}
          off={waiting}
          onClick={advance}
        />
      </Foot>
    </div>
  );
}

/** The scenes as stops on a road: behind you a check, here a ring, ahead a thin line. */
function Trail({ scenes, current }: { scenes: Scene[]; current: number }) {
  return (
    <div className="flex h-10 flex-none items-center px-5" role="img" aria-label={tr("components.leerpad.Journey.deel-van", { current: current + 1, scenes: scenes.length })}>
      {scenes.map((s, i) => (
        <React.Fragment key={i}>
          {i > 0 ? (
            <span className={`mx-1.5 h-0.5 flex-1 rounded-full transition-colors duration-500 ${i <= current ? 'bg-teal' : 'bg-line'}`} />
          ) : null}
          <span
            className={`flex flex-none items-center justify-center rounded-full transition-all duration-300 ${
              i < current
                ? 'h-7 w-7 bg-teal text-white'
                : i === current
                  ? 'h-8 w-8 border-2 border-teal bg-surface text-link'
                  : 'h-7 w-7 border border-line-strong bg-surface text-ink-faint'
            }`}
          >
            {i < current ? <Check size={14} strokeWidth={2.5} aria-hidden /> : <LessonIcon name={s.icon} size={i === current ? 16 : 14} strokeWidth={1.75} />}
          </span>
        </React.Fragment>
      ))}
    </div>
  );
}

/** Where the picture is wider than the 640px thumbnail. */
const WIDE = '(min-width: 680px) and (max-width: 1023px), (min-width: 2700px)';

const fold = (s: string) =>
  s
    .toLowerCase()
    .replace(/[üû]/g, 'u')
    .replace(/[ëé]/g, 'e')
    .replace(/^(meer|zee) van /, '')
    .replace('capernaum', 'kapernaum')
    .trim();

/** One picture per scene at most: the map or the photograph of the place. */
function Picture({ scene, walked, chapter }: { scene: Scene; walked: string[]; chapter: number }) {
  if (!scene.place) return null;
  // Several places at once need the room to stay apart.
  const many = (scene.mapPlaces?.length ?? 0) > 1;
  const map = <JourneyMap walked={walked} others={scene.mapPlaces ?? []} chapter={chapter} height="var(--picture)" />;
  return (
    <div className={`${many ? '[--picture:clamp(280px,40dvh,360px)]' : '[--picture:clamp(170px,27dvh,240px)]'} lg:[--picture:clamp(280px,38dvh,360px)]`}>
      {scene.visual === 'photo' ? <PlacePhoto place={scene.place} chapter={chapter} height="var(--picture)" orElse={map} /> : map}
    </div>
  );
}

/** Only when the photo data really has this place. */
function PlacePhoto({ place, chapter, height, orElse }: { place: string; chapter: number; height: string; orElse: React.ReactNode }) {
  const { book } = useReader();
  const { data, failed } = usePhotos(book, chapter);
  const [broken, setBroken] = useState(false);
  const [sharp, setSharp] = useState(true);
  if (!data && !failed) return <div className="skeleton-pulse rounded-[18px] bg-line" style={{ height }} />;
  const image = data?.find((i) => fold(i.placeName) === fold(place));
  if (!image || broken) return <>{orElse}</>;
  const src = image.thumbnailUrl || image.url;
  const large = src.replace('/640px-', '/1280px-');
  const caption = tr("components.leerpad.Journey.foto", { plaats: placeLabel(image.placeName), maker: image.credit, licentie: image.license });
  return (
    <figure>
      {/* A plain img: remote pictures never go through the image optimizer (next.config.ts). */}
      <picture>
        {sharp && large !== src ? <source media={WIDE} srcSet={large} /> : null}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={placeLabel(image.placeName)}
          onError={() => {
            // Not every original is large enough for the big size: fall back to the thumbnail.
            if (sharp && large !== src && window.matchMedia(WIDE).matches) setSharp(false);
            else setBroken(true);
          }}
          style={{ height }}
          className="w-full rounded-[18px] bg-line object-cover"
        />
      </picture>
      <figcaption className="mt-[5px] truncate text-[11px] text-ink-faint" title={caption}>
        {caption}
      </figcaption>
    </figure>
  );
}

function AskCard({ beat, picked, onPick }: { beat: Ask; picked: number | undefined; onPick: (i: number) => void }) {
  const done = picked !== undefined;
  const good = picked === beat.answer;
  return (
    <div className="bs-card px-[18px] py-3.5">
      <p className="mb-2.5 text-[15.5px] font-bold leading-[1.4]">{beat.q}</p>
      {beat.options.map((option, i) => {
        const state: OptionState = !done ? 'idle' : i === beat.answer ? 'ok' : i === picked ? 'bad' : 'dim';
        return (
          <button
            key={i}
            type="button"
            data-option={done ? undefined : i + 1}
            disabled={done}
            onClick={() => onPick(i)}
            className={`mb-[9px] min-h-[42px] text-[14.5px] ${optionClass(state, done)}`}
          >
            <span className="min-w-0 flex-1">{option}</span>
            {state === 'ok' ? (
              <Check size={18} strokeWidth={2.6} className="flex-none text-success" aria-hidden />
            ) : state === 'bad' ? (
              <X size={18} strokeWidth={2.6} className="flex-none text-danger-ink" aria-hidden />
            ) : null}
          </button>
        );
      })}
      {done ? (
        <div role="status">
          <p className={`mt-1 flex items-center gap-[7px] text-[15px] font-bold ${good ? 'text-success' : 'text-danger-ink'}`}>
            {good ? <CircleCheck size={18} aria-hidden /> : <CircleX size={18} aria-hidden />}
            {good ? tr("components.leerpad.Journey.goed") : tr("components.leerpad.Journey.net-niet")}
          </p>
          <p className="mt-[3px] text-[14.5px] leading-[1.55] text-ink-body">{beat.reply}</p>
        </div>
      ) : null}
    </div>
  );
}

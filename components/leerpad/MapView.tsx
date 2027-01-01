'use client';

/** The maps of a lesson, drawn in SVG from basemap.json. No tile server. */
import { tr } from "../../lib/i18n";
import { placeLabel } from "../../lib/i18n/places";
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, MapPin } from 'lucide-react';
import type { Step } from '../../lib/leerpad/types';
import { project, useBaseMap, usePlaces, type Place } from './data';
import { useReader } from './Verses';
import { answerFeel, selectFeel } from './sound';
import { SHAKE, SHAKE_TIME, SOFT, Stage, TITLE } from './ui';

const SEA = '#BFDCE3';
const LAND = '#F1ECDD';
const COAST = '#93BAC4';
const PIN = '#0F766E';

const NAMES: [string, number, number][] = [
  [tr("components.leerpad.MapView.middellandse-zee"), 32.55, 34.35],
  [tr("components.leerpad.MapView.dode-zee"), 31.45, 35.49],
  [placeLabel('Galilea').toUpperCase(), 32.92, 35.32],
  [placeLabel('Samaria').toUpperCase(), 32.2, 35.2],
  [placeLabel('Judea').toUpperCase(), 31.55, 34.98],
];

/** Centre in world units (zoom 0) and the zoom level. */
interface Camera {
  x: number;
  y: number;
  z: number;
}

type Tone = 'idle' | 'active' | 'right' | 'wrong';

interface Size {
  w: number;
  h: number;
}

function cameraOn(lat: number, lon: number, z: number): Camera {
  const [x, y] = project(lat, lon);
  return { x, y, z };
}

function fit(places: Place[], size: Size, padX: number, padY: number, maxZoom: number): Camera {
  const points = places.map((p) => project(p.lat, p.lon));
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const scale = Math.min(
    (size.w - 2 * padX) / Math.max(x1 - x0, 1e-6),
    (size.h - 2 * padY) / Math.max(y1 - y0, 1e-6),
  );
  return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, z: Math.min(maxZoom, Math.log2(scale)) };
}

function useSize(): [React.RefObject<HTMLDivElement | null>, Size | null] {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<Size | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, size];
}

/** Which labels hang under their dot: of two places close together the southern one. */
function labelsBelow(places: Place[]): Set<string> {
  const below = new Set<string>();
  for (const a of places) {
    for (const b of places) {
      if (a !== b && Math.abs(a.lat - b.lat) < 0.7 && Math.abs(a.lon - b.lon) < 0.8 && a.lat < b.lat) below.add(a.name);
    }
  }
  return below;
}

interface Pin {
  place: Place;
  tone: Tone;
}

function Drawing({
  camera,
  size,
  pins,
  route,
  onPin,
}: {
  camera: Camera;
  size: Size;
  pins: Pin[];
  route?: Place[];
  onPin?: (place: Place) => void;
}) {
  const base = useBaseMap();
  const scale = 2 ** camera.z;
  const at = (lat: number, lon: number): [number, number] => {
    const [x, y] = project(lat, lon);
    return [(x - camera.x) * scale + size.w / 2, (y - camera.y) * scale + size.h / 2];
  };
  const below = labelsBelow(pins.map((p) => p.place));
  const transform = `translate(${size.w / 2 - camera.x * scale} ${size.h / 2 - camera.y * scale}) scale(${scale})`;
  const stroke = { vectorEffect: 'non-scaling-stroke' as const, strokeLinejoin: 'round' as const };
  return (
    <>
      <svg width={size.w} height={size.h} className="absolute inset-0 block" aria-hidden>
        {base ? (
          <g transform={transform}>
            <path d={base.land} fill={LAND} stroke={COAST} strokeWidth={1.5} {...stroke} />
            <path d={base.rivers} fill="none" stroke="#7FB4C2" strokeWidth={2.2} {...stroke} />
            <path d={base.water} fill={SEA} stroke={COAST} strokeWidth={1.5} {...stroke} />
          </g>
        ) : null}
        {route && route.length > 1 ? (
          <polyline
            points={route.map((p) => at(p.lat, p.lon).join(',')).join(' ')}
            fill="none"
            stroke={PIN}
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeDasharray="0 8"
          />
        ) : null}
      </svg>
      {NAMES.filter(
        ([, lat, lon]) => !pins.some(({ place }) => Math.abs(place.lat - lat) < 0.4 && Math.abs(place.lon - lon) < 0.6),
      ).map(([name, lat, lon]) => {
        const [x, y] = at(lat, lon);
        const region = name === name.toUpperCase();
        return (
          <span
            key={name}
            aria-hidden
            style={{ left: x, top: y, color: region ? '#7A7052' : '#3B6A77' }}
            className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[10.5px] font-semibold ${
              region ? 'tracking-[2px]' : 'italic tracking-[0.3px]'
            }`}
          >
            {name}
          </span>
        );
      })}
      {pins.map(({ place, tone }) => {
        const [x, y] = at(place.lat, place.lon);
        const color = tone === 'right' ? '#047857' : tone === 'wrong' ? '#DC2626' : PIN;
        const filled = tone !== 'idle';
        const hangs = below.has(place.name);
        const label = (
          <span
            style={{ borderColor: color, background: filled ? color : '#fff', color: filled ? '#fff' : color }}
            className="block whitespace-nowrap rounded-[9px] border-[1.5px] px-[9px] py-1 text-[12px] font-bold leading-[16px] shadow-[0_2px_6px_rgba(17,24,39,0.16)]"
          >
            {placeLabel(place.name)}
          </span>
        );
        const position = `absolute left-1/2 -translate-x-1/2 ${hangs ? 'top-[14px]' : 'bottom-[14px]'}`;
        return (
          <div key={place.name} className="absolute h-0 w-0" style={{ left: x, top: y, zIndex: filled ? 2 : 1 }}>
            <span
              aria-hidden
              style={{ background: color }}
              className="absolute -left-[7px] -top-[7px] h-[14px] w-[14px] rounded-full border-[2.5px] border-white"
            />
            {onPin ? (
              <button
                type="button"
                data-pin={place.name}
                aria-pressed={filled}
                onClick={() => onPin(place)}
                className={`${position} cursor-pointer rounded-[9px]`}
              >
                {label}
              </button>
            ) : (
              <span className={position}>{label}</span>
            )}
          </div>
        );
      })}
      <span className="pointer-events-none absolute bottom-[5px] right-[9px] text-[9px] leading-[1.5] text-[#5F6675]">{tr("components.leerpad.MapView.openbible-info-cc-by-natural-earth")}</span>
    </>
  );
}

/** Drag to move, pinch or double click to zoom. */
function usePanZoom(camera: Camera | null, setCamera: (c: Camera) => void) {
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const zoomTo = (z: number) => Math.min(12, Math.max(5, z));
  return {
    onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
      if ((e.target as HTMLElement).closest('button')) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    },
    onPointerMove(e: React.PointerEvent) {
      const from = pointers.current.get(e.pointerId);
      if (!from || !camera) return;
      const to = { x: e.clientX, y: e.clientY };
      const other = [...pointers.current.entries()].find(([id]) => id !== e.pointerId)?.[1];
      pointers.current.set(e.pointerId, to);
      if (other) {
        const before = Math.hypot(from.x - other.x, from.y - other.y);
        const after = Math.hypot(to.x - other.x, to.y - other.y);
        if (before > 0 && after > 0) setCamera({ ...camera, z: zoomTo(camera.z + Math.log2(after / before)) });
      } else {
        const scale = 2 ** camera.z;
        setCamera({ ...camera, x: camera.x - (to.x - from.x) / scale, y: camera.y - (to.y - from.y) / scale });
      }
    },
    onPointerUp(e: React.PointerEvent) {
      pointers.current.delete(e.pointerId);
    },
    onPointerCancel(e: React.PointerEvent) {
      pointers.current.delete(e.pointerId);
    },
    onDoubleClick(e: React.MouseEvent) {
      if (camera && !(e.target as HTMLElement).closest('button')) setCamera({ ...camera, z: zoomTo(camera.z + 1) });
    },
  };
}

/**
 * The strip on top of a scene: the map travels along to where it plays, with the
 * road already walked behind it. With `others` it shows them all and no road.
 */
export function JourneyMap({ walked, others, chapter, height }: { walked: string[]; others: string[]; chapter: number; height: string }) {
  const places = usePlaces(useReader().book, chapter);
  const still = useReducedMotion();
  const [ref, size] = useSize();
  const [t, setT] = useState(still ? 1 : 0);

  const road = walked.map((n) => places?.get(n)).filter((p): p is Place => !!p);
  const here = road[road.length - 1];
  const extra = others.map((n) => places?.get(n)).filter((p): p is Place => !!p);
  const overview = extra.length > 0;
  const from = overview || still ? undefined : [...road].reverse().find((p) => p.name !== here?.name);
  const travels = !!from;
  const measured = !!size;

  useEffect(() => {
    if (!travels || !measured) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const next = Math.min(1, (now - start) / 1100);
      setT(next);
      if (next < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [travels, measured]);

  const distinct = [...new Map([...(overview ? (here ? [here] : []) : road), ...extra].map((p) => [p.name, p])).values()];

  let camera: Camera | null = null;
  if (here && size) {
    if (overview) {
      camera = fit(distinct, size, 60, 44, 11);
    } else if (!from) {
      camera = cameraOn(here.lat, here.lon, 8.7);
    } else {
      const e = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      // Up a little on the way, so the distance is felt.
      const z = t >= 1 ? 8.7 : 8.7 - 0.9 * (1 - Math.abs(2 * e - 1));
      camera = cameraOn(from.lat + (here.lat - from.lat) * e, from.lon + (here.lon - from.lon) * e, z);
    }
  }

  return (
    <div
      ref={ref}
      data-map="journey"
      role="img"
      aria-label={here ? tr("components.leerpad.MapView.kaart-van", { name: placeLabel(here.name) }) : tr("components.leerpad.MapView.kaart")}
      style={{ height, background: SEA }}
      className="relative overflow-hidden rounded-[18px] border border-line"
    >
      {camera && size ? (
        <Drawing
          camera={camera}
          size={size}
          route={overview ? undefined : road}
          pins={distinct.map((place) => ({ place, tone: place.name === here.name ? 'active' : 'idle' }))}
        />
      ) : null}
    </div>
  );
}

/** "Waar gebeurde het?": find the places of the story on the map. */
export function MapStep({
  step,
  stage,
  chapter,
  onDone,
  onNextPlace,
}: {
  step: Extract<Step, { t: 'map' }>;
  stage?: string;
  chapter: number;
  onDone: () => void;
  /** Hands the main button the way to the next place, or null while this one is open. */
  onNextPlace: (next: (() => void) | null) => void;
}) {
  const index = usePlaces(useReader().book, chapter);
  const [ref, size] = useSize();
  const [task, setTask] = useState(0);
  const [tapped, setTapped] = useState<string | null>(null);
  const [solved, setSolved] = useState(false);
  const [moved, setMoved] = useState<Camera | null>(null);
  const still = useReducedMotion();
  const tasks = step.tasks ?? [];
  const current = tasks[task];

  useEffect(() => {
    if (tasks.length === 0) onDone();
    // Once, on open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const names = [...new Set([...step.focus, ...tasks.map((t) => t.place), ...(step.also ?? [])])];
  const places = index ? names.map((n) => index.get(n)).filter((p): p is Place => !!p) : [];
  const initial =
    size && places.length
      ? places.length > 1
        ? fit(places, size, 64, 56, 9.6)
        : cameraOn(places[0].lat, places[0].lon, 9)
      : null;
  const camera = moved ?? initial;
  const gestures = usePanZoom(camera, setMoved);

  function tap(place: Place) {
    if (solved) return;
    if (!current) {
      selectFeel();
      setTapped(place.name);
      return;
    }
    const right = place.name === current.place;
    answerFeel(right);
    setTapped(place.name);
    setSolved(right);
    if (!right) return;
    if (task === tasks.length - 1) onDone();
    else
      onNextPlace(() => {
        setTask(task + 1);
        setTapped(null);
        setSolved(false);
        onNextPlace(null);
      });
  }

  const tone = (name: string): Tone => (tapped !== name ? 'idle' : !current ? 'active' : solved ? 'right' : 'wrong');

  const message = !tapped ? null : solved ? current.exp : !current ? (step.notes[tapped] ?? placeLabel(tapped)) : tr("components.leerpad.MapView.dit-is-probeer-nog-eens-een", { tapped: placeLabel(tapped) });

  return (
    <div className="grid grid-cols-1 items-start gap-[18px] lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-6">
      <div className="min-w-0">
        <Stage>{tasks.length > 1 ? tr("components.leerpad.MapView.plaats-van", { task: task + 1, tasks: tasks.length }) : stage}</Stage>
        <h1 className={`mb-3 mt-1 ${TITLE}`}>{current?.q ?? step.title}</h1>
        <div aria-live="polite">
          {message === null ? (
            <p className={SOFT}>{tr("components.leerpad.MapView.tik-op-een-plaats-op-de")}</p>
          ) : solved ? (
            <div className="bs-card bs-a-rise flex gap-2.5 border-success-fill bg-success-wash px-3.5 py-3">
              <Check size={19} strokeWidth={2.6} className="flex-none text-success" aria-hidden />
              <p className="flex-1 text-[14.5px] leading-[1.5]">{message}</p>
            </div>
          ) : (
            <motion.div key={tapped} animate={still || !current ? undefined : SHAKE} transition={SHAKE_TIME} className="bs-card flex gap-2.5 px-3.5 py-3">
              <MapPin size={19} className="flex-none text-ink-muted" aria-hidden />
              <p className="flex-1 text-[14.5px] leading-[1.5]">{message}</p>
            </motion.div>
          )}
        </div>
      </div>
      <div
        ref={ref}
        data-map="step"
        {...gestures}
        style={{ background: SEA, touchAction: 'none' }}
        className="relative h-[clamp(300px,46dvh,480px)] cursor-grab select-none overflow-hidden rounded-[18px] border border-line active:cursor-grabbing"
      >
        {camera && size ? (
          <Drawing camera={camera} size={size} pins={places.map((place) => ({ place, tone: tone(place.name) }))} onPin={tap} />
        ) : null}
      </div>
    </div>
  );
}

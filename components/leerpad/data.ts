/** What the lesson loads in the browser: verses, places, the base map and photographs. */
import { useCallback, useEffect, useState } from 'react';

export interface Remote<T> {
  data: T | null;
  failed: boolean;
  retry: () => void;
}

const cache = new Map<string, Promise<unknown>>();

function once<T>(key: string, load: () => Promise<T>): Promise<T> {
  let found = cache.get(key) as Promise<T> | undefined;
  if (!found) {
    found = load().catch((error) => {
      cache.delete(key);
      throw error;
    });
    cache.set(key, found);
  }
  return found;
}

async function json<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(String(res.status));
  return (await res.json()) as T;
}

function useRemote<T>(key: string, load: () => Promise<T>): Remote<T> {
  const [state, setState] = useState<{ key: string; data: T | null; failed: boolean }>({ key, data: null, failed: false });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let cancelled = false;
    once(key, load).then(
      (data) => !cancelled && setState({ key, data, failed: false }),
      () => !cancelled && setState({ key, data: null, failed: true }),
    );
    return () => {
      cancelled = true;
    };
    // `load` is fully described by `key`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, attempt]);
  const retry = useCallback(() => {
    setState({ key, data: null, failed: false });
    setAttempt((n) => n + 1);
  }, [key]);
  const fresh = state.key === key;
  return { data: fresh ? state.data : null, failed: fresh && state.failed, retry };
}

export type Verses = [number: number, text: string][];

export function useChapter(version: string, book: string, chapter: number): Remote<Verses> {
  return useRemote(`chapter|${version}|${book}|${chapter}`, async () => {
    const params = new URLSearchParams({ book, chapter: String(chapter), version });
    const data = await json<{ verses?: Record<string, string> }>(`/api/bible/chapter?${params}`);
    const rows = Object.entries(data.verses ?? {})
      .map(([n, text]) => [Number(n), text] as [number, string])
      .filter(([n]) => Number.isFinite(n))
      .sort((a, b) => a[0] - b[0]);
    if (rows.length === 0) throw new Error('empty');
    return rows;
  });
}

export interface Place {
  name: string;
  lat: number;
  lon: number;
}

export function usePlaces(): Map<string, Place> | null {
  return useRemote('places', async () => {
    const rows = await json<[string, number, number, string][]>('/leerpad/places.json');
    const byName = new Map<string, Place>();
    for (const [name, lat, lon] of rows) if (!byName.has(name)) byName.set(name, { name, lat, lon });
    return byName;
  }).data;
}

/** Web Mercator in a world of 256 units wide (zoom 0). */
export function project(lat: number, lon: number): [number, number] {
  const phi = (lat * Math.PI) / 180;
  return [((lon + 180) / 360) * 256, ((1 - Math.log(Math.tan(Math.PI / 4 + phi / 2)) / Math.PI) / 2) * 256];
}

export interface BaseMap {
  land: string;
  water: string;
  rivers: string;
}

export function useBaseMap(): BaseMap | null {
  return useRemote('basemap', async () => {
    const raw = await json<Record<'land' | 'holes' | 'lakes' | 'rivers', number[][]>>('/leerpad/basemap.json');
    const path = (shapes: number[][], close: boolean) =>
      shapes
        .map((shape) => {
          let d = '';
          for (let i = 0; i + 1 < shape.length; i += 2) {
            const [x, y] = project(shape[i], shape[i + 1]);
            d += `${i ? 'L' : 'M'}${x.toFixed(4)} ${y.toFixed(4)}`;
          }
          return close ? `${d}Z` : d;
        })
        .join('');
    return {
      land: path(raw.land, true),
      water: path([...raw.holes, ...raw.lakes], true),
      rivers: path(raw.rivers, false),
    };
  }).data;
}

export interface Photo {
  placeName: string;
  thumbnailUrl: string;
  url: string;
  credit: string;
  license: string;
}

export function usePhotos(book: string, chapter: number): Remote<Photo[]> {
  return useRemote(`photos|${book}|${chapter}`, async () => {
    const params = new URLSearchParams({ book, chapter: String(chapter) });
    return (await json<{ images: Photo[] }>(`/api/v1/geo/images?${params}`)).images;
  });
}

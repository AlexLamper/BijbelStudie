import { toBookIndex } from '../readChaptersCanon';

/** Name, latitude, longitude and the chapters that name it: "8:11,13;6:19", by index of the book from 0. */
export type PlaceRow = [name: string, lat: number, lon: number, refs: string];

export interface Place {
  name: string;
  lat: number;
  lon: number;
}

/**
 * Every place by name. Several places share a name (Gibea, Mizpa, Succoth), so
 * the one this chapter speaks of goes first.
 */
export function placesFor(rows: PlaceRow[], book: string, chapter: number): Map<string, Place> {
  const index = (toBookIndex(book) ?? 0) - 1;
  const named = (refs: string) =>
    refs.split(';').some((part) => {
      const [b, chapters] = part.split(':');
      return Number(b) === index && chapters.split(',').includes(String(chapter));
    });
  const byName = new Map<string, Place>();
  const certain = new Set<string>();
  for (const [name, lat, lon, refs] of rows) {
    if (certain.has(name)) continue;
    const here = named(refs);
    if (here) certain.add(name);
    if (here || !byName.has(name)) byName.set(name, { name, lat, lon });
  }
  return byName;
}

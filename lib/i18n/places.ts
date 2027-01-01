/**
 * How a place in the Bible is shown to the reader.
 *
 * The Dutch name stays the key: in the lessons, in public/leerpad/places.json
 * and when names are compared. Only on its way to the screen does it pass
 * through here. `./places/nl.json` is empty and is swapped for the file of the
 * language by next.config.ts, like the dictionary.
 */
import names from "./places/nl.json";

/** "Jeruzalem" -> "Jerusalem". A name that is not in the file stays as it is. */
export function placeLabel(name: string): string {
  return (names as Record<string, string>)[name] ?? name;
}

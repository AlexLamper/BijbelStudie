/** Longest values a client may store. Far above real use; stops a script from filling the database. */
export const TEXT_LIMITS = {
  noteText: 20_000,
  verseText: 10_000,
  reference: 200,
  label: 60,
  tag: 40,
  groupName: 80,
  groupDescription: 500,
  title: 120,
  preference: 120,
  emoji: 16,
} as const;

/** The value cut to `max` characters; anything that is not a string is returned unchanged. */
export function clampText<T>(value: T, max: number): T {
  return (typeof value === "string" ? value.slice(0, max) : value) as T;
}

/** Cuts every text field of a note body from the website to its limit. */
export function clampNoteBody(body: unknown) {
  if (!body || typeof body !== "object") return {} as Record<string, never>;
  const note = { ...(body as Record<string, unknown>) };
  const fields: Array<[string, number]> = [
    ["noteText", TEXT_LIMITS.noteText],
    ["verseText", TEXT_LIMITS.verseText],
    ["verseReference", TEXT_LIMITS.reference],
    ["book", TEXT_LIMITS.label],
    ["translation", TEXT_LIMITS.label],
    ["language", TEXT_LIMITS.label],
    ["highlightColor", TEXT_LIMITS.label],
    ["clientId", 64],
  ];
  for (const [key, max] of fields) {
    if (key in note) note[key] = clampText(note[key], max);
  }
  if (Array.isArray(note.tags)) {
    note.tags = note.tags
      .filter((tag): tag is string => typeof tag === "string")
      .slice(0, 20)
      .map((tag) => tag.slice(0, TEXT_LIMITS.tag));
  }
  // Loosely typed on purpose: the routes keep their own required-field checks.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return note as any;
}

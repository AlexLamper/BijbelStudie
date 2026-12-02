/**
 * Explicit list, not a spread of whatever the client sent: `preferences` sits
 * on the same document as `subscribed` and `isAdmin`, and a blind $set of a
 * caller-supplied object is how a user grants themselves Pro.
 */
export const ALLOWED_PREFERENCE_KEYS = [
  'translation',
  'commentary',
  'fontSize',
  'fontFamily',
  'lineHeight',
  'letterSpacing',
  'highContrast',
  'showVerseNumbers',
  'ttsVoice',
  'onboardingCompleted',
] as const;

type Preferences = Record<string, unknown> | null | undefined;

export function pickPreferences(prefs: Preferences) {
  const source = (prefs ?? {}) as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const key of ALLOWED_PREFERENCE_KEYS) out[key] = source[key] ?? null;
  return out;
}

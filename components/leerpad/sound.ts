/**
 * The app's short interface sounds (core/sound/app_sound.dart), synthesised with
 * Web Audio from the same note recipes. Decoration only: everything fails silently.
 */
export type Sfx = 'tap' | 'select' | 'correct' | 'combo' | 'wrong' | 'next' | 'complete';

/** Same switch as the classic study flow. Absent means on. */
export const SOUND_KEY = 'study:sound';

type Note = [freq: number, at: number, len: number, gain: number, soft?: boolean];

const RECIPES: Record<Sfx, Note[]> = {
  tap: [[480, 0, 0.055, 0.26]],
  select: [[1150, 0, 0.03, 0.28]],
  correct: [[784, 0, 0.22, 0.3], [1174.66, 0.09, 0.36, 0.3]],
  combo: [[784, 0, 0.2, 0.28], [1174.66, 0.08, 0.24, 0.28], [1567.98, 0.16, 0.42, 0.28]],
  wrong: [[233, 0, 0.12, 0.3, true]],
  next: [[480, 0, 0.055, 0.26]],
  complete: [[523.25, 0, 0.3, 0.26], [659.25, 0.09, 0.3, 0.26], [783.99, 0.18, 0.34, 0.26], [1046.5, 0.3, 0.7, 0.3]],
};

const VOLUME: Record<Sfx, number> = {
  tap: 0.5, select: 0.5, correct: 0.8, combo: 0.8, wrong: 0.6, next: 0.5, complete: 0.9,
};

let context: AudioContext | null = null;
const buffers = new Map<Sfx, AudioBuffer>();
let lastTick = 0;

function render(ctx: AudioContext, sfx: Sfx): AudioBuffer {
  const rate = ctx.sampleRate;
  const notes = RECIPES[sfx];
  const total = Math.max(...notes.map(([, at, len]) => at + len)) + 0.05;
  const buffer = ctx.createBuffer(1, Math.round(rate * total), rate);
  const out = buffer.getChannelData(0);
  for (const [freq, at, len, gain, soft] of notes) {
    const start = Math.round(at * rate);
    const length = Math.round(len * rate);
    let phase = 0;
    for (let i = 0; i < length && start + i < out.length; i += 1) {
      const t = i / rate;
      const progress = i / length;
      phase += (2 * Math.PI * freq) / rate;
      const attack = t < 0.006 ? t / 0.006 : 1;
      const decay = Math.exp(-progress * 4.2);
      const tail = progress > 0.9 ? (1 - progress) / 0.1 : 1;
      const second = soft ? 0.2 : 0.1;
      const wave = (1 - second) * Math.sin(phase) + second * Math.sin(2 * phase);
      out[start + i] += wave * gain * attack * decay * tail;
    }
  }
  return buffer;
}

export function soundEnabled(): boolean {
  try {
    return localStorage.getItem(SOUND_KEY) !== 'off';
  } catch {
    return true;
  }
}

export function play(sfx: Sfx): void {
  if (typeof window === 'undefined' || !soundEnabled()) return;
  // One press is one sound: a second tick this close is dropped.
  if (sfx === 'tap' || sfx === 'select' || sfx === 'next') {
    const now = performance.now();
    if (now - lastTick < 80) return;
    lastTick = now;
  }
  try {
    // Browsers only allow audio after a gesture; before one, stay quiet.
    const activation = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
    if (activation && !activation.hasBeenActive) return;
    context ??= new AudioContext();
    if (context.state === 'suspended') void context.resume().catch(() => {});
    let buffer = buffers.get(sfx);
    if (!buffer) buffers.set(sfx, (buffer = render(context, sfx)));
    const source = context.createBufferSource();
    source.buffer = buffer;
    const volume = context.createGain();
    volume.gain.value = VOLUME[sfx];
    source.connect(volume).connect(context.destination);
    source.start();
  } catch {
    /* no audio on this device */
  }
}

export function vibrate(pattern: number | number[]): void {
  try {
    const activation = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
    if (activation && !activation.hasBeenActive) return;
    navigator.vibrate?.(pattern);
  } catch {
    /* not supported */
  }
}

/** A button or card was pressed. */
export function tapFeel(): void {
  play('tap');
  vibrate(10);
}

/** An option was picked. */
export function selectFeel(): void {
  play('select');
  vibrate(5);
}

/** A checked answer: one tick for right, two heavy ones for wrong. */
export function answerFeel(correct: boolean, combo = 0): void {
  const hot = correct && combo >= 3;
  play(hot ? 'combo' : correct ? 'correct' : 'wrong');
  vibrate(correct ? (hot ? [20, 100, 10] : 20) : [35, 75, 35]);
}

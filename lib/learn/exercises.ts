import { refLabel } from "../i18n/books";
import { tr } from "../i18n";
/**
 * Practice exercises, built from what already exists: the BijbelQuiz questions
 * (meerkeuze, juist of onjuist) and the Bible text of the lesson's passage
 * (volgorde). Pure and seeded, nothing is authored here.
 */

export type ExerciseType = 'mc' | 'tf' | 'word' | 'order';

export interface Exercise {
  id: string;
  type: ExerciseType;
  prompt: string;
  /** tf: the proposed answer. word: the verse with a gap. */
  statement?: string;
  options: { id: string; text: string }[];
  /** Server only. */
  answer: string[];
  /** Shown after answering. Server only until then. */
  explanation: string | null;
  reference: string | null;
}

export type PublicExercise = Omit<Exercise, 'answer' | 'explanation' | 'reference'>;

export function toPublic(exercise: Exercise): PublicExercise {
  const { id, type, prompt, statement, options } = exercise;
  return { id, type, prompt, ...(statement !== undefined ? { statement } : {}), options };
}

export interface SourceQuestion {
  id: string;
  text: string;
  answers: { id: string; text: string }[];
  correctAnswerId: string;
  explanation: string | null;
  reference: string | null;
}

export interface SourceVerse {
  book: string;
  chapter: number;
  verse: number;
  text: string;
}

export function seeded(seed: string): () => number {
  let state = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    state ^= seed.charCodeAt(i);
    state = Math.imul(state, 16777619);
  }
  state = state >>> 0 || 1;
  return () => {
    state ^= state << 13;
    state >>>= 0;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
}

export function shuffle<T>(items: T[], random: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function mcExercise(q: SourceQuestion): Exercise {
  return {
    id: `mc-${q.id}`,
    type: 'mc',
    prompt: q.text,
    options: q.answers,
    answer: [q.correctAnswerId],
    explanation: q.explanation,
    reference: q.reference,
  };
}

export function tfExercise(q: SourceQuestion, random: () => number): Exercise {
  const correct = q.answers.find((a) => a.id === q.correctAnswerId);
  const wrong = q.answers.filter((a) => a.id !== q.correctAnswerId);
  const useCorrect = wrong.length === 0 || random() < 0.5;
  const shown = useCorrect ? correct : wrong[Math.floor(random() * wrong.length)];
  return {
    id: `tf-${q.id}`,
    type: 'tf',
    prompt: q.text,
    statement: shown?.text ?? '',
    options: [
      { id: 'true', text: tr("lib.learn.exercises.juist") },
      { id: 'false', text: tr("lib.learn.exercises.onjuist") },
    ],
    answer: [useCorrect ? 'true' : 'false'],
    explanation: [correct ? tr("lib.learn.exercises.het-goede-antwoord", { text: correct.text }) : '', q.explanation ?? '']
      .filter(Boolean)
      .join(' ')
      .replace(/\.\./g, '.'),
    reference: q.reference,
  };
}

/** Words too common to be worth blanking. */
const STOPWORDS = new Set(
  tr("lib.learn.exercises.alzoo-omdat-zullen-zeide-zeiden-hebben").split(' '),
);

interface Token {
  word: string;
  start: number;
}

function wordsOf(text: string): Token[] {
  return [...text.matchAll(/\p{L}+/gu)].map((m) => ({ word: m[0], start: m.index as number }));
}

function blankable(word: string, position: number): boolean {
  if (word.length < 5) return false;
  if (STOPWORDS.has(word.toLowerCase())) return false;
  // HEERE and other all-caps names are too obvious; a sentence's first word is
  // capitalised for the wrong reason.
  if (word === word.toUpperCase()) return false;
  return position > 0;
}

const isCapital = (word: string) => word[0] === word[0].toUpperCase();

export function referenceOf(v: SourceVerse): string {
  return `${v.book} ${v.chapter}:${v.verse}`;
}

/** A verse with one word left out and four words to choose from. */
export function wordExercise(verse: SourceVerse, passage: SourceVerse[], random: () => number): Exercise | null {
  const tokens = wordsOf(verse.text);
  const candidates = tokens.filter((t, i) => blankable(t.word, i));
  if (candidates.length === 0) return null;
  const target = candidates[Math.floor(random() * candidates.length)];

  const inVerse = new Set(tokens.map((t) => t.word.toLowerCase()));
  const pool = new Map<string, string>();
  for (const other of passage) {
    wordsOf(other.text).forEach((t, i) => {
      const key = t.word.toLowerCase();
      if (blankable(t.word, i) && !inVerse.has(key) && isCapital(t.word) === isCapital(target.word)) {
        pool.set(key, t.word);
      }
    });
  }
  let others = [...pool.values()];
  if (others.length < 3) return null;
  // Words of about the same length make the better alternatives.
  others = shuffle(others, random)
    .sort((a, b) => Math.abs(a.length - target.word.length) - Math.abs(b.length - target.word.length))
    .slice(0, 3);

  // A window of about ten words on each side keeps a long verse readable.
  const index = tokens.findIndex((t) => t.start === target.start);
  const from = tokens[Math.max(0, index - 10)].start;
  const lastToken = tokens[Math.min(tokens.length - 1, index + 10)];
  const to = index + 10 >= tokens.length - 1 ? verse.text.length : lastToken.start + lastToken.word.length;
  const statement =
    (from > 0 ? '...' : '') +
    verse.text.slice(from, target.start) +
    '_____' +
    verse.text.slice(target.start + target.word.length, to) +
    (to < verse.text.length ? '...' : '');

  const options = shuffle([target.word, ...others], random).map((word) => ({ id: word, text: word }));
  return {
    id: `word-${verse.chapter}-${verse.verse}`,
    type: 'word',
    prompt: tr("lib.learn.exercises.vul-het-ontbrekende-woord-in"),
    statement,
    options,
    answer: [target.word],
    explanation: `"${verse.text}"`,
    reference: referenceOf(verse),
  };
}

function opening(text: string): string {
  const words = text.split(/\s+/);
  if (words.length <= 8) return text.replace(/[,;:.]+$/, '');
  return `${words.slice(0, 8).join(' ').replace(/[,;:.]+$/, '')}...`;
}

/** Four verses of the passage to put back in order. */
export function orderExercise(passage: SourceVerse[], random: () => number): Exercise | null {
  if (passage.length < 4) return null;
  // One verse from each quarter, so the four are spread over the story.
  const size = passage.length / 4;
  const picked = [0, 1, 2, 3].map((q) => {
    const from = Math.floor(q * size);
    const to = Math.floor((q + 1) * size);
    return passage[from + Math.floor(random() * Math.max(1, to - from))];
  });
  const items = picked.map((v) => ({ id: `v${v.chapter}-${v.verse}`, text: opening(v.text) }));
  if (new Set(items.map((i) => i.text)).size < 4) return null;
  let options = shuffle(items, random);
  if (options.every((o, i) => o.id === items[i].id)) options = [...options.slice(1), options[0]];
  return {
    id: `order-${picked.map((v) => v.verse).join('-')}-${picked[0].chapter}`,
    type: 'order',
    prompt: tr("lib.learn.exercises.zet-in-de-goede-volgorde"),
    options,
    answer: items.map((i) => i.id),
    explanation: picked.map((v) => refLabel(referenceOf(v))).join(', '),
    reference: referenceOf(picked[0]),
  };
}

/** Orderings in one round when the question bank cannot fill it. */
const MAX_ORDERINGS = 3;

/**
 * A round of at most `size` exercises: mostly questions, with one juist/onjuist
 * and one ordering mixed in. Where the question bank is thin the round is
 * shorter: it asks whether the reader understood the passage, so it is never
 * filled up with missing words, which only test memory.
 */
export function buildRound(
  questions: SourceQuestion[],
  passage: SourceVerse[],
  size: number,
  seed: string,
): Exercise[] {
  const random = seeded(seed);
  const pool = [...questions];
  const out: Exercise[] = [];
  const seen = new Set<string>();
  const add = (exercise: Exercise | null) => {
    if (exercise && !seen.has(exercise.id) && out.length < size) {
      seen.add(exercise.id);
      out.push(exercise);
    }
  };

  const extras: Exercise[] = [];
  const tfSource = pool.length >= 2 ? pool.splice(pool.length - 1, 1)[0] : null;
  if (tfSource) extras.push(tfExercise(tfSource, random));
  const order = orderExercise(passage, random);
  if (order) extras.push(order);

  const questionSlots = Math.max(0, size - extras.length);
  const mc = pool.slice(0, questionSlots).map(mcExercise);

  // Questions and the other types alternate, starting with a question.
  while (mc.length || extras.length) {
    add(mc.shift() ?? null);
    if (mc.length) add(mc.shift() ?? null);
    add(extras.shift() ?? null);
  }
  const orderings = () => out.filter((e) => e.type === 'order').length;
  for (let guard = 0; out.length < size && orderings() < MAX_ORDERINGS && guard < size * 3; guard++) {
    add(orderExercise(passage, random));
  }
  // A chapter of two or three verses without a single question (Psalm 117):
  // an empty round would lock the path, so only there a missing word stays.
  if (out.length === 0) {
    for (const verse of shuffle(passage, random)) add(wordExercise(verse, passage, random));
  }
  return out;
}

export function isCorrect(exercise: Exercise, answer: unknown): boolean {
  const given = Array.isArray(answer) ? answer : [answer];
  return given.length === exercise.answer.length && given.every((a, i) => a === exercise.answer[i]);
}

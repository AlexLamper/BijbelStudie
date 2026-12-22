/** The interactive lessons inside "Mijn pad": the app's own lesson files, unchanged. */
export type Stage = 'Context' | 'Verhaallijn' | 'Gedachtegang' | 'Lezen' | 'Begrip' | 'Verdieping';

export interface Passage {
  book?: string;
  chapter: number;
  from: number;
  to?: number;
}
export interface Fact { icon: string; label: string; value: string }
export interface Part { icon: string; title: string; range: string; desc: string }

export type Beat =
  | { k: 'text'; text: string }
  | { k: 'verse'; passage: Passage }
  | { k: 'ask'; q: string; options: string[]; answer: number; reply: string };

export interface Scene {
  title: string;
  ref: string;
  icon: string;
  place?: string | null;
  visual?: 'map' | 'photo' | 'none';
  mapPlaces?: string[];
  beats: Beat[];
}

interface Graded { id: string; exp: string; passage: Passage }

export type Step =
  | { t: 'info'; stage: Stage; title: string; body?: string; source?: string; facts?: Fact[]; passages?: Passage[] }
  | { t: 'outline'; stage: Stage; title: string; body?: string; current: number; parts: Part[] }
  | { t: 'journey'; stage: Stage; title: string; scenes: Scene[] }
  | { t: 'map'; stage?: Stage; title: string; focus: string[]; notes: Record<string, string>; also?: string[]; tasks?: { q: string; place: string; exp: string }[] }
  | ({ t: 'order'; stage?: Stage; q: string; /** in the right order */ items: string[] } & Graded)
  | { t: 'read'; stage?: Stage; wise?: string; passages: Passage[] }
  | ({ t: 'mc'; stage: Stage; kind: string; q: string; options: string[]; answer: number } & Graded)
  | ({ t: 'match'; stage?: Stage; pairs: [string, string][] } & Graded)
  | { t: 'reflect'; stage?: Stage; q: string };

export interface Lesson {
  /** App spelling of the book ("Markus", "1 Korinthe"). */
  book: string;
  title: string;
  chapter: number;
  steps: Step[];
}

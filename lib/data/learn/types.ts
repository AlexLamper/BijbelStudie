/**
 * Exercises for the learning path. One file per curated study, next to this one.
 *
 * SERVER-ONLY: these objects carry the correct answers. Import them from route
 * handlers only and strip the answers before anything goes to a client.
 */

/** A question that lives in BijbelQuiz; text and answers are fetched from there. */
export interface QuizBankExercise {
  type: 'meerkeuze';
  quiz: string;
  questionId: string;
  verse: number;
}

/** A multiple-choice question written here because BijbelQuiz has too few. */
export interface OwnChoiceExercise {
  type: 'meerkeuze-eigen';
  question: string;
  answer: string;
  wrong: string[];
  verse: number;
}

export interface TrueFalseExercise {
  type: 'juist-onjuist';
  statement: string;
  answer: boolean;
  verse: number;
}

/** `before + answer + after` is a literal piece of the Statenvertaling verse. */
export interface MissingWordExercise {
  type: 'woord';
  verse: number;
  before: string;
  answer: string;
  after: string;
  wrong: string[];
}

/** `items` are stored in the correct order; the client shows them shuffled. */
export interface OrderExercise {
  type: 'volgorde';
  items: { text: string; verse: number }[];
}

export type Exercise =
  | QuizBankExercise
  | OwnChoiceExercise
  | TrueFalseExercise
  | MissingWordExercise
  | OrderExercise;

export interface LessonExercises {
  day: number;
  title: string;
  book: string;
  chapter: number;
  from: number;
  to: number;
  exercises: Exercise[];
}

export interface StudyExercises {
  studyId: string;
  lessons: LessonExercises[];
}

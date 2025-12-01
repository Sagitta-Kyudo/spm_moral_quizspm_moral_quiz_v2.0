
export interface LanguagePair {
  ms: string;
  en: string;
}

export type QuestionType = 'mcq' | 'true-false' | 'fill-in-blank';

export interface Option extends LanguagePair {}

export interface Question {
  topic: LanguagePair;
  type: QuestionType;
  question: LanguagePair;
  options?: Option[]; // For MCQ and True/False
  answer: string; // Malay answer text for MCQ/True-False, or the blank word for fill-in-blank
  explanation: LanguagePair;
}

export enum GameState {
  Start,
  Quiz,
  Results,
}

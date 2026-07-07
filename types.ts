export type AppLanguage = 'hy' | 'ru';

export type AppScreen =
  | 'language'
  | 'rules'
  | 'cards'
  | 'game-find-stress'
  | 'game-dj-sort'
  | 'game-instrument-beat'
  | 'game-mix-challenge'
  | 'results';

export interface SpanishWord {
  word: string; // e.g. "música"
  syllables: string[]; // e.g. ["mú", "si", "ca"]
  stressedSyllableIndex: number; // Index in syllables array (0-based)
  accentType: 'aguda' | 'llana' | 'esdrújula';
  hasTilde: boolean;
  translationRu: string;
  translationHy: string;
  ruleExplanationRu: string;
  ruleExplanationHy: string;
  icon: string;
}

export interface FeedbackMessage {
  es: string;
  ru: string;
  hy: string;
}

export interface QuizQuestion {
  id: string;
  type: 'select-stress' | 'needs-tilde' | 'translate-stress';
  wordObj: SpanishWord;
  promptRu: string;
  promptHy: string;
  options: string[];
  correctAnswer: string;
  explanationRu: string;
  explanationHy: string;
}

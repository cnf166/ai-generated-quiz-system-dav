export type ViewId = 'dashboard' | 'practice' | 'bank' | 'exam' | 'tearsheet' | 'migrate';

export type DifficultyLabel = 'Dễ' | 'Trung bình' | 'Khó';

export type RawDifficulty = 'EASY' | 'MEDIUM' | 'HARD';

export type QuestionType = 'core' | 'calculation';

export type ExamTypeFilter = 'all' | QuestionType;

export type ExamScope = 'all' | 'custom';

export type PromptMode = 'chapter' | 'continue' | 'meta';

export interface Chapter {
  id: number;
  title: string;
  desc: string;
  topics: string[];
  count?: number;
}

export interface Formula {
  ch: number;
  name: string;
  f: string;
  desc: string;
}

export interface QuestionSource {
  chapter?: number;
  pages?: number[];
}

export interface RawOptionObject {
  id?: string;
  text?: string;
}

export interface RawExplanation {
  concept?: string;
  formula?: string;
  solution?: string[];
  conclusion?: string;
}

export interface RawQuestion {
  id?: string;
  ch?: number;
  chapter?: number;
  topic?: string;
  d?: string;
  difficulty?: string;
  type?: string;
  q?: string;
  question?: string;
  o?: string[];
  options?: Array<string | RawOptionObject>;
  a?: number;
  correctAnswer?: string;
  why?: string;
  explanation?: RawExplanation;
  source?: QuestionSource | null;
  note?: string;
}

export interface NormalizedRawQuestion {
  id: string;
  chapter: number;
  topic: string;
  difficulty: RawDifficulty;
  type: 'CONCEPT' | 'CALCULATION';
  question: string;
  options: Array<{ id: string; text: string }>;
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: {
    concept: string;
    formula: string;
    solution: string[];
    conclusion: string;
  };
  source: QuestionSource;
}

export interface Question {
  id: number;
  code: string;
  ch: number;
  d: DifficultyLabel;
  type: QuestionType;
  q: string;
  o: string[];
  a: number;
  formula: string;
  why: string;
  topic: string;
  source: QuestionSource | null;
  note?: string;
}

export interface AnswerRecord {
  choice: number;
  correct: boolean;
}

export interface SessionHistoryItem {
  mode?: 'practice' | 'exam';
  date: string;
  scope: string;
  correct: number;
  answered: number;
  total: number;
  minutes?: number;
  score: number;
}

export interface StudyState {
  answers: Record<number, AnswerRecord>;
  saved: number[];
  examCount: number;
  history: SessionHistoryItem[];
}

export interface ExamConfig {
  count: number;
  minutes: number;
  scope: ExamScope;
  chapters: number[];
  difficulties: DifficultyLabel[];
  type: ExamTypeFilter;
}

export interface ExamMeta {
  count: number;
  minutes: number;
  scope: string;
  diff: string;
  type: string;
}

export interface PracticeSession {
  title: string;
  items: Question[];
  index: number;
  results: Record<number, AnswerRecord>;
  pending: Record<number, number>;
  finished: boolean;
  savedHistory: boolean;
}

export interface SubjectMeta {
  id: string;
  name: string;
  shortName: string;
  desc: string;
  chapterCount?: number;
  questionCount?: number;
}

export interface SubjectFilePayload extends SubjectMeta {
  formulas?: Formula[];
}

export interface BrowserSubjectEntry {
  id: string;
  name: string;
  shortName: string;
  desc: string;
  formulas: Formula[];
  chapters: Chapter[];
  chaptersData: Record<string, NormalizedRawQuestion[]>;
}

export interface ImportStats {
  total: number;
  chapters: number[];
  targetCh: number;
  easy: number;
  medium: number;
  hard: number;
  calc: number;
  concept: number;
}

export interface FormulaImportStats {
  total: number;
  chapters: number[];
}

export type ValidatedImport =
  | { kind: 'questions'; ok: true; items: NormalizedRawQuestion[]; stats: ImportStats }
  | {
      kind: 'formulas';
      ok: true;
      formulas: Formula[];
      stats: FormulaImportStats;
      metaPatch?: { name?: string; shortName?: string; desc?: string };
    };

export type ImportValidationResult = { ok: false; errors: string[] } | ValidatedImport;

declare global {
  interface Window {
    QUESTION_BANK?: RawQuestion[];
  }
}

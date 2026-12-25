import { DEFAULT_CHAPTERS, DEFAULT_ESSAYS, DEFAULT_FORMULAS, DEFAULT_SUBJECT_META } from './defaults';
import {
  loadActiveSubjectId,
  loadExamConfig,
  loadStudyState,
  persistActiveSubjectId,
  persistExamConfig,
  persistStudyState,
} from './storage';
import type {
  Chapter,
  Essay,
  ExamConfig,
  ExamMeta,
  Formula,
  ImportValidationResult,
  PracticeSession,
  PromptMode,
  Question,
  StudyState,
  SubjectMeta,
  ViewId,
} from './types';

export const BANK_PAGE_SIZE = 25;

export interface AppStore {
  subjects: SubjectMeta[];
  activeSubjectId: string;
  serverWritable: boolean;
  chapters: Chapter[];
  formulas: Formula[];
  essays: Essay[];
  questions: Question[];
  state: StudyState;
  examConfig: ExamConfig;
  activeView: ViewId;
  promptMode: PromptMode;
  validatedImport: Extract<ImportValidationResult, { ok: true }> | null;
  bankPage: number;
  pendingChoices: Record<number, number>;
  practice: PracticeSession;
  examTimer: number | null;
  examRemaining: number;
  examSet: Question[];
  examAnswers: Record<number, { choice: number }>;
  activeExamMeta: ExamMeta | null;
}

const initialSubjectId = loadActiveSubjectId();
const initialChapters = DEFAULT_CHAPTERS.map((c) => ({ ...c, topics: [...c.topics] }));

export const app: AppStore = {
  subjects: [{ ...DEFAULT_SUBJECT_META }],
  activeSubjectId: initialSubjectId,
  serverWritable: false,
  chapters: initialChapters,
  formulas: DEFAULT_FORMULAS.map((f) => ({ ...f })),
  essays: DEFAULT_ESSAYS.map((e) => ({ ...e, outline: [...e.outline] })),
  questions: [],
  state: loadStudyState(initialSubjectId),
  examConfig: loadExamConfig(initialSubjectId, initialChapters),
  activeView: 'dashboard',
  promptMode: 'chapter',
  validatedImport: null,
  bankPage: 1,
  pendingChoices: {},
  practice: {
    title: '',
    items: [],
    index: 0,
    results: {},
    pending: {},
    finished: false,
    savedHistory: false,
  },
  examTimer: null,
  examRemaining: 5400,
  examSet: [],
  examAnswers: {},
  activeExamMeta: null,
};

export function getActiveSubjectMeta(): SubjectMeta {
  return (
    app.subjects.find((s) => s.id === app.activeSubjectId) ||
    app.subjects[0] ||
    DEFAULT_SUBJECT_META
  );
}

export function setActiveSubjectId(id: string): void {
  app.activeSubjectId = id || 'qttcdn';
  persistActiveSubjectId(app.activeSubjectId);
}

export function saveExamConfig(): void {
  persistExamConfig(app.activeSubjectId, app.examConfig);
}

let onStateSavedCallback: (() => void) | null = null;

export function registerStateSavedListener(fn: () => void): void {
  onStateSavedCallback = fn;
}

export function saveState(): void {
  persistStudyState(app.activeSubjectId, app.state);
  onStateSavedCallback?.();
}

import type {
  BrowserSubjectEntry,
  Chapter,
  DifficultyLabel,
  ExamConfig,
  ExamTypeFilter,
  StudyState,
} from './types';
import { toast } from './utils';

const LEGACY_STORE = 'qttcdn-study-v2';
const ACTIVE_SUBJECT_KEY = 'dav-quiz-active-subject';
const BROWSER_SUBJECTS_KEY = 'dav-quiz-browser-subjects-v1';

const VALID_DIFFS: readonly DifficultyLabel[] = ['Dễ', 'Trung bình', 'Khó'];
const VALID_TYPES: readonly ExamTypeFilter[] = ['all', 'core', 'calculation'];

export function stateKeyFor(subjectId: string): string {
  return `dav-quiz-state:${subjectId || 'qttcdn'}`;
}

export function examCfgKeyFor(subjectId: string): string {
  return `dav-quiz-exam-cfg:${subjectId || 'qttcdn'}`;
}

export function loadActiveSubjectId(): string {
  try {
    return localStorage.getItem(ACTIVE_SUBJECT_KEY) || 'qttcdn';
  } catch {
    return 'qttcdn';
  }
}

export function persistActiveSubjectId(id: string): void {
  try {
    localStorage.setItem(ACTIVE_SUBJECT_KEY, id || 'qttcdn');
  } catch {}
}

export function loadBrowserSubjects(): Record<string, BrowserSubjectEntry> {
  try {
    const raw = JSON.parse(localStorage.getItem(BROWSER_SUBJECTS_KEY) || 'null') as unknown;
    return raw && typeof raw === 'object' && !Array.isArray(raw)
      ? (raw as Record<string, BrowserSubjectEntry>)
      : {};
  } catch {
    return {};
  }
}

export function persistBrowserSubjects(map: Record<string, BrowserSubjectEntry>): boolean {
  try {
    localStorage.setItem(BROWSER_SUBJECTS_KEY, JSON.stringify(map));
    return true;
  } catch {
    toast('Không đủ bộ nhớ trình duyệt. Hãy tải file JSON về chép vào thư mục data/.');
    return false;
  }
}

export function loadStudyState(subjectId: string): StudyState {
  const fallback: StudyState = { answers: {}, saved: [], examCount: 0, history: [] };
  try {
    let raw = localStorage.getItem(stateKeyFor(subjectId));
    if (!raw && subjectId === 'qttcdn') {
      const legacy = localStorage.getItem(LEGACY_STORE);
      if (legacy) {
        localStorage.setItem(stateKeyFor('qttcdn'), legacy);
        raw = legacy;
      }
    }
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<StudyState> | null;
    if (!parsed || typeof parsed !== 'object') return fallback;
    return {
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      saved: Array.isArray(parsed.saved) ? parsed.saved.map(Number) : [],
      examCount: Number(parsed.examCount) || 0,
      history: Array.isArray(parsed.history) ? parsed.history : [],
    };
  } catch {
    return fallback;
  }
}

export function persistStudyState(subjectId: string, state: StudyState): void {
  try {
    localStorage.setItem(stateKeyFor(subjectId), JSON.stringify(state));
  } catch {}
}

export function loadExamConfig(subjectId: string, chapters: readonly Chapter[]): ExamConfig {
  const defaultChapters = chapters.length ? [chapters[0].id] : [1];
  const defaults: ExamConfig = {
    count: 30,
    minutes: 90,
    scope: 'all',
    chapters: defaultChapters,
    difficulties: [],
    type: 'all',
  };

  try {
    const rawStr = localStorage.getItem(examCfgKeyFor(subjectId));
    if (!rawStr) return defaults;
    const raw = JSON.parse(rawStr) as Partial<ExamConfig> | null;
    if (!raw || typeof raw !== 'object') return defaults;

    const validDiffs = Array.isArray(raw.difficulties)
      ? raw.difficulties.filter((d): d is DifficultyLabel => VALID_DIFFS.includes(d as DifficultyLabel))
      : [];
    const validType: ExamTypeFilter = VALID_TYPES.includes(raw.type as ExamTypeFilter)
      ? (raw.type as ExamTypeFilter)
      : 'all';

    return {
      count: Math.max(1, Number(raw.count) || 30),
      minutes: Math.max(1, Math.min(240, Number(raw.minutes) || 90)),
      scope: raw.scope === 'custom' ? 'custom' : 'all',
      chapters: Array.isArray(raw.chapters)
        ? raw.chapters.map(Number).filter((n) => chapters.some((c) => c.id === n))
        : defaultChapters,
      difficulties: validDiffs,
      type: validType,
    };
  } catch {
    return defaults;
  }
}

export function persistExamConfig(subjectId: string, config: ExamConfig): void {
  try {
    localStorage.setItem(examCfgKeyFor(subjectId), JSON.stringify(config));
  } catch {}
}

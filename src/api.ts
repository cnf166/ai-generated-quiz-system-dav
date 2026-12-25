import { DEFAULT_CHAPTERS, DEFAULT_FORMULAS, DEFAULT_SUBJECT_META } from './defaults';
import { app, setActiveSubjectId } from './state';
import { loadBrowserSubjects, persistBrowserSubjects } from './storage';
import type {
  Chapter,
  Formula,
  NormalizedRawQuestion,
  Question,
  RawQuestion,
  SubjectFilePayload,
  SubjectMeta,
} from './types';
import { toast } from './utils';

export function normalizeBank(bank: readonly RawQuestion[]): Question[] {
  return bank.map((q, idx) => {
    const rawOptions = Array.isArray(q.options)
      ? q.options.map((x) => (typeof x === 'string' ? x : String(x.text ?? '')))
      : Array.isArray(q.o)
        ? q.o
        : [];

    const answerIndex =
      typeof q.correctAnswer === 'string'
        ? 'ABCD'.indexOf(q.correctAnswer.trim().toUpperCase())
        : Number(q.a);

    return {
      id: idx + 1,
      code: q.id || `Q${idx + 1}`,
      ch: Number(q.ch ?? q.chapter ?? q.source?.chapter ?? 1),
      d: q.difficulty === 'EASY' ? 'Dễ' : q.difficulty === 'HARD' ? 'Khó' : 'Trung bình',
      type: String(q.type || '').toLowerCase() === 'calculation' ? 'calculation' : 'core',
      q: q.question || q.q || '',
      o: rawOptions,
      a: answerIndex >= 0 && answerIndex <= 3 ? answerIndex : 0,
      formula: q.explanation?.formula || '',
      why: Array.isArray(q.explanation?.solution) ? q.explanation.solution.join(' ') : q.why || '',
      topic: q.topic || '',
      source: q.source || null,
      note: q.note,
    };
  });
}

export function loadFallbackScript(src: string): Promise<RawQuestion[]> {
  return new Promise((resolve, reject) => {
    if (Array.isArray(window.QUESTION_BANK)) {
      resolve(window.QUESTION_BANK);
      return;
    }

    const script = document.createElement('script');
    script.src = src;
    script.onload = () => {
      if (Array.isArray(window.QUESTION_BANK)) {
        resolve(window.QUESTION_BANK);
      } else {
        reject(new Error('Dữ liệu fallback không hợp lệ'));
      }
    };
    script.onerror = () => reject(new Error(`Không tải được ${src}`));
    document.head.appendChild(script);
  });
}

export async function detectServerAndSubjects(): Promise<void> {
  const browserMap = loadBrowserSubjects();
  let diskSubjects: SubjectMeta[] | null = null;

  if (location.protocol !== 'file:') {
    try {
      const hRes = await fetch('/api/health', { cache: 'no-store' });
      if (hRes.ok) {
        const hData = (await hRes.json()) as { ok?: boolean; writable?: boolean };
        app.serverWritable = Boolean(hData?.ok && hData?.writable);
      }
    } catch {
      app.serverWritable = false;
    }

    if (app.serverWritable) {
      // Auto-sync subjects saved in browser storage while server was offline/outdated
      const pendingEntries = Object.values(browserMap);
      if (pendingEntries.length) {
        let syncedCount = 0;
        const remainingMap = { ...browserMap };

        for (const entry of pendingEntries) {
          try {
            const createRes = await fetch('/api/subjects', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                id: entry.id,
                name: entry.name || entry.id,
                shortName: entry.shortName || entry.name || entry.id,
                desc: entry.desc || '',
              }),
            });
            if (!createRes.ok) continue;

            const chList = Array.isArray(entry.chapters) ? entry.chapters : [];
            let allChOk = true;

            for (const [chKey, items] of Object.entries(entry.chaptersData || {})) {
              if (!Array.isArray(items) || !items.length) continue;
              const chMeta = chList.find((c) => Number(c.id) === Number(chKey));
              const chRes = await fetch(
                `/api/subjects/${encodeURIComponent(entry.id)}/chapters/${Number(chKey)}`,
                {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    title: chMeta?.title || `Chương ${chKey}`,
                    subjectName: entry.name || entry.id,
                    questions: items,
                  }),
                }
              );
              if (!chRes.ok) allChOk = false;
            }

            if (Array.isArray(entry.formulas) && entry.formulas.length) {
              const fRes = await fetch(`/api/subjects/${encodeURIComponent(entry.id)}/meta`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ formulas: entry.formulas, formulasMode: 'replace' }),
              });
              if (!fRes.ok) allChOk = false;
            }

            if (allChOk) {
              delete remainingMap[entry.id];
              syncedCount++;
            }
          } catch {}
        }

        if (syncedCount > 0) {
          persistBrowserSubjects(remainingMap);
          toast(`Đã đồng bộ ${syncedCount} môn lưu tạm trên trình duyệt vào thư mục data/.`);
        }
      }

      try {
        const sRes = await fetch('/api/subjects', { cache: 'no-store' });
        if (sRes.ok) {
          const sData = (await sRes.json()) as { subjects?: SubjectMeta[] };
          if (Array.isArray(sData?.subjects) && sData.subjects.length) {
            diskSubjects = sData.subjects;
          }
        }
      } catch {}
    }

    if (!diskSubjects) {
      try {
        const idxRes = await fetch('./data/subjects.json', { cache: 'no-store' });
        if (idxRes.ok) {
          const idxData = (await idxRes.json()) as SubjectMeta[];
          if (Array.isArray(idxData) && idxData.length) {
            diskSubjects = idxData;
          }
        }
      } catch {}
    }
  }

  const merged: SubjectMeta[] = diskSubjects ? [...diskSubjects] : [{ ...DEFAULT_SUBJECT_META }];

  if (!app.serverWritable) {
    Object.values(browserMap).forEach((entry) => {
      if (!merged.some((s) => s.id === entry.id)) {
        const qCnt = Object.values(entry.chaptersData || {}).reduce(
          (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
          0
        );
        merged.push({
          id: entry.id,
          name: entry.name || entry.id,
          shortName: entry.shortName || entry.name || entry.id,
          desc: entry.desc || '',
          questionCount: qCnt,
        });
      }
    });
  }

  app.subjects = merged;
  if (!app.subjects.some((s) => s.id === app.activeSubjectId)) {
    setActiveSubjectId(app.subjects[0]?.id || 'qttcdn');
  }
}

export interface SubjectContent {
  subjChapters: Chapter[];
  subjFormulas: Formula[];
  rawBank: RawQuestion[];
}

export async function fetchSubjectContent(slug: string): Promise<SubjectContent> {
  const basePath = `./data/${slug}`;
  let subjChapters: Chapter[] = [];
  let subjFormulas: Formula[] = [];
  let rawBank: RawQuestion[] = [];

  if (location.protocol !== 'file:') {
    try {
      const mRes = await fetch(`${basePath}/subject.json`, { cache: 'no-store' });
      if (mRes.ok) {
        const meta = (await mRes.json()) as SubjectFilePayload;
        subjFormulas = Array.isArray(meta.formulas) ? meta.formulas : [];
      }
    } catch {}

    try {
      const cRes = await fetch(`${basePath}/chapters.json`, { cache: 'no-store' });
      if (cRes.ok) {
        const chMeta = (await cRes.json()) as Array<Partial<Chapter>>;
        if (Array.isArray(chMeta)) {
          subjChapters = chMeta.map((c) => ({
            id: Number(c.id),
            title: c.title || `Chương ${c.id}`,
            desc: c.desc || '',
            topics: Array.isArray(c.topics) ? c.topics : [],
            count: c.count,
          }));
        }
      }
    } catch {}

    if (subjChapters.length) {
      const results = await Promise.all(
        subjChapters.map(async (c) => {
          const path = `${basePath}/questions_chapter_${c.id}.json`;
          const res = await fetch(path, { cache: 'no-store' });
          if (!res.ok) return { id: c.id, items: [] as RawQuestion[], error: undefined };

          try {
            const items = (await res.json()) as unknown;
            if (!Array.isArray(items)) {
              return {
                id: c.id,
                items: [] as RawQuestion[],
                error: `File data/${slug}/questions_chapter_${c.id}.json không đúng dạng mảng.`,
              };
            }
            return {
              id: c.id,
              items: (items as RawQuestion[]).map((q) => ({ ...q, chapter: q.chapter ?? q.ch ?? c.id })),
              error: undefined,
            };
          } catch {
            return {
              id: c.id,
              items: [] as RawQuestion[],
              error: `Lỗi cú pháp JSON ở file data/${slug}/questions_chapter_${c.id}.json.`,
            };
          }
        })
      );

      const parseErr = results.find((r) => r.error);
      if (parseErr?.error) toast(parseErr.error);
      rawBank = results.flatMap((r) => r.items);
    }
  } else if (slug === 'qttcdn') {
    subjChapters = DEFAULT_CHAPTERS.map((c) => ({ ...c, topics: [...c.topics] }));
    subjFormulas = DEFAULT_FORMULAS.map((f) => ({ ...f }));
    rawBank = await loadFallbackScript('./data/questions.js');
  }

  if (!app.serverWritable) {
    const browserEntry = loadBrowserSubjects()[slug];
    if (browserEntry) {
      if (Array.isArray(browserEntry.formulas) && browserEntry.formulas.length) {
        subjFormulas = browserEntry.formulas;
      }

      if (Array.isArray(browserEntry.chapters) && browserEntry.chapters.length) {
        const chMap = new Map<number, Chapter>(subjChapters.map((c) => [c.id, c]));
        browserEntry.chapters.forEach((c) => {
          chMap.set(Number(c.id), {
            id: Number(c.id),
            title: c.title || `Chương ${c.id}`,
            desc: c.desc || '',
            topics: Array.isArray(c.topics) ? c.topics : [],
            count: c.count,
          });
        });
        subjChapters = [...chMap.values()].sort((a, b) => a.id - b.id);
      }

      const overChapters = browserEntry.chaptersData || {};
      const overriddenIds = new Set(Object.keys(overChapters).map(Number));
      if (overriddenIds.size) {
        rawBank = rawBank.filter((q) => !overriddenIds.has(Number(q.chapter ?? q.ch)));
        Object.entries(overChapters).forEach(([chKey, items]) => {
          if (Array.isArray(items)) {
            rawBank.push(...items.map((q) => ({ ...q, chapter: Number(chKey) })));
          }
        });
        rawBank.sort((a, b) => Number(a.chapter ?? a.ch) - Number(b.chapter ?? b.ch));
      }
    }
  }

  return { subjChapters, subjFormulas, rawBank };
}

export async function apiCreateSubject(
  id: string,
  name: string
): Promise<{ ok: boolean; subjects?: SubjectMeta[]; error?: string }> {
  const res = await fetch('/api/subjects', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, name, shortName: name }),
  });
  const payload = (await res.json()) as { ok?: boolean; subjects?: SubjectMeta[]; error?: string };
  return { ok: Boolean(res.ok && payload.ok), subjects: payload.subjects, error: payload.error };
}

export async function apiDeleteSubject(
  slug: string
): Promise<{ ok: boolean; subjects?: SubjectMeta[]; error?: string }> {
  const res = await fetch(`/api/subjects/${encodeURIComponent(slug)}`, { method: 'DELETE' });
  const payload = (await res.json()) as { ok?: boolean; subjects?: SubjectMeta[]; error?: string };
  return { ok: Boolean(res.ok && payload.ok), subjects: payload.subjects, error: payload.error };
}

export async function apiSaveChapterQuestions(
  slug: string,
  chapterNum: number,
  title: string,
  subjectName: string,
  questions: NormalizedRawQuestion[],
  mode: 'replace' | 'append' = 'replace'
): Promise<{
  ok: boolean;
  file?: string;
  count?: number;
  added?: number;
  subjects?: SubjectMeta[];
  error?: string;
}> {
  const res = await fetch(`/api/subjects/${encodeURIComponent(slug)}/chapters/${chapterNum}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, subjectName, questions, mode }),
  });
  const payload = (await res.json()) as {
    ok?: boolean;
    file?: string;
    count?: number;
    added?: number;
    subjects?: SubjectMeta[];
    error?: string;
  };
  return {
    ok: Boolean(res.ok && payload.ok),
    file: payload.file,
    count: payload.count,
    added: payload.added,
    subjects: payload.subjects,
    error: payload.error,
  };
}

export async function apiSaveSubjectFormulas(
  slug: string,
  formulas: Formula[],
  mode: 'replace' | 'append' = 'replace',
  metaPatch?: { name?: string; shortName?: string; desc?: string }
): Promise<{
  ok: boolean;
  file?: string;
  formulaCount?: number;
  subjects?: SubjectMeta[];
  error?: string;
}> {
  const res = await fetch(`/api/subjects/${encodeURIComponent(slug)}/meta`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...metaPatch,
      formulas,
      formulasMode: mode,
    }),
  });
  const payload = (await res.json()) as {
    ok?: boolean;
    file?: string;
    formulaCount?: number;
    subjects?: SubjectMeta[];
    error?: string;
  };
  return {
    ok: Boolean(res.ok && payload.ok),
    file: payload.file,
    formulaCount: payload.formulaCount,
    subjects: payload.subjects,
    error: payload.error,
  };
}

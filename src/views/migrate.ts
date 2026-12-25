import {
  apiCreateSubject,
  apiDeleteSubject,
  apiSaveChapterQuestions,
  apiSaveSubjectFormulas,
} from '../api';
import { app, getActiveSubjectMeta } from '../state';
import { loadBrowserSubjects, persistBrowserSubjects } from '../storage';
import type {
  Formula,
  ImportValidationResult,
  NormalizedRawQuestion,
  PromptMode,
  RawDifficulty,
  RawQuestion,
  SubjectMeta,
} from '../types';
import { $, $$, downloadJsonFile, esc, padNum, slugifyVi, toast } from '../utils';

export interface MigrateDeps {
  switchSubject: (slug: string) => Promise<void>;
}

interface RawFormulaLike {
  ch?: number | string;
  chapter?: number | string;
  name?: string;
  title?: string;
  f?: string;
  formula?: string;
  desc?: string;
  description?: string;
}

export function renderSubjectHeader(): void {
  const meta = getActiveSubjectMeta();
  const labelEl = $('#activeSubjectLabel');
  if (labelEl) labelEl.textContent = `${meta.name}:`;

  const descEl = $('#activeSubjectDesc');
  if (descEl) {
    descEl.textContent =
      meta.desc || 'Ôn tập trắc nghiệm theo chương, tiến độ được lưu riêng cho từng môn.';
  }

  document.title = `DAV Quiz — ${meta.shortName || meta.name}`;

  const navSelect = $<HTMLSelectElement>('#subjectSwitcher');
  if (navSelect) {
    navSelect.innerHTML =
      app.subjects
        .map((s) => `<option value="${esc(s.id)}">${esc(s.shortName || s.name)}</option>`)
        .join('') + '<option value="__manage__">+ Quản lý / Thêm môn...</option>';
    navSelect.value = app.subjects.some((s) => s.id === app.activeSubjectId)
      ? app.activeSubjectId
      : app.subjects[0]?.id || 'qttcdn';
  }

  const targetSelect = $<HTMLSelectElement>('#migTargetSubject');
  if (targetSelect) {
    const prev = targetSelect.value;
    targetSelect.innerHTML = app.subjects
      .map((s) => `<option value="${esc(s.id)}">${esc(s.name)} (data/${esc(s.id)}/)</option>`)
      .join('');
    targetSelect.value = app.subjects.some((s) => s.id === prev) ? prev : app.activeSubjectId;
  }

  const badge = $('#migServerBadge');
  if (badge) {
    if (app.serverWritable) {
      badge.className = 'badge badge-success';
      badge.textContent = 'Kết nối data/ (ghi file trực tiếp)';
    } else {
      badge.className = 'badge badge-info';
      badge.textContent = 'Chế độ tĩnh (lưu trình duyệt)';
    }
  }

  const intro = $('#migImportIntro');
  if (intro) {
    intro.innerHTML = app.serverWritable
      ? 'Dán nguyên đoạn AI trả về vào ô dưới đây (web tự nhận diện là <strong>câu hỏi trắc nghiệm</strong> hay <strong>bảng công thức cho <code>subject.json</code></strong> và tự bỏ khung <code>```json</code> nếu có), rồi lưu thẳng vào thư mục <code>data/&lt;ma-mon&gt;/</code>.'
      : 'Bạn đang mở ở chế độ tĩnh (không qua <code>serve.py</code>). Web vẫn tự nhận diện câu hỏi hoặc bảng công thức, lưu tạm theo từng môn trên trình duyệt và cho tải file <code>.json</code> hoàn chỉnh để chép vào <code>data/</code>.';
  }

  renderSubjectLibrary();
}

export function renderSubjectLibrary(): void {
  const listEl = $('#subjectLibraryList');
  if (!listEl) return;

  listEl.innerHTML = app.subjects
    .map((s) => {
      const isActive = s.id === app.activeSubjectId;
      const countText =
        typeof s.questionCount === 'number'
          ? `${s.questionCount} câu`
          : isActive
            ? `${app.questions.length} câu`
            : '';

      return `
        <div class="subject-lib-item ${isActive ? 'is-active' : ''}">
          <div class="subject-lib-info">
            <strong title="${esc(s.name)}">${esc(s.name)}</strong>
            <small>data/${esc(s.id)}/${countText ? ` · ${countText}` : ''}</small>
          </div>
          <div class="subject-lib-actions">
            ${
              isActive
                ? '<span class="tag tag-calc">Đang mở</span>'
                : `<button type="button" class="btn btn-outline btn-sm" data-open-subject="${esc(s.id)}">Mở</button>`
            }
            ${
              app.subjects.length > 1
                ? `<button type="button" class="btn btn-danger-outline btn-sm" data-delete-subject="${esc(s.id)}" title="Xóa môn này">✕</button>`
                : ''
            }
          </div>
        </div>
      `;
    })
    .join('');
}

function getSelectedTargetSubject(): SubjectMeta {
  const targetId = $<HTMLSelectElement>('#migTargetSubject')?.value || app.activeSubjectId;
  return app.subjects.find((s) => s.id === targetId) || getActiveSubjectMeta();
}

function buildPromptText(): string {
  const targetMeta = getSelectedTargetSubject();
  const subj = targetMeta?.name || '[TÊN MÔN HỌC]';
  const chNum = Math.max(1, Number($<HTMLInputElement>('#migChapterNum')?.value) || 1);
  const chTitle = ($<HTMLInputElement>('#migChapterTitle')?.value || '').trim() || '[TÊN CHƯƠNG]';
  const count = Math.max(5, Math.min(150, Number($<HTMLInputElement>('#migCount')?.value) || 50));
  const existingInCh =
    targetMeta.id === app.activeSubjectId
      ? app.questions.filter((q) => q.ch === chNum).length
      : 0;
  const startIdx = app.promptMode === 'continue' && existingInCh > 0 ? existingInCh + 1 : 1;
  const endIdx = startIdx + count - 1;
  const typeMode = $<HTMLSelectElement>('#migTypeMode')?.value || 'concept';

  const chCode = padNum(chNum, 2);
  const startId = `CH${chCode}_Q${padNum(startIdx, 3)}`;
  const endId = `CH${chCode}_Q${padNum(endIdx, 3)}`;

  if (app.promptMode === 'meta') {
    const formulaCount = Math.max(5, Math.min(80, Number($<HTMLInputElement>('#migCount')?.value) || 20));
    return `Dựa trên đề cương và tài liệu môn ${subj} tôi gửi kèm, hãy tạo khoảng ${formulaCount} mục công thức hoặc khái niệm trọng tâm cho bảng tra cứu (Tear sheet) bằng tiếng Việt.

Yêu cầu:
- Phủ đều các chương có trong tài liệu, điền đúng số chương vào trường "ch".
- "f" ghi ngắn gọn biểu thức, công thức hoặc quy tắc cốt lõi.
- "desc" giải thích ngắn gọn 1 câu ý nghĩa hoặc điều kiện áp dụng.
- Chỉ trả về đúng JSON theo mẫu dưới đây, không viết thêm lời giải thích bên ngoài.

Mẫu:
{
  "formulas": [
    {
      "ch": 1,
      "name": "Tên công thức hoặc khái niệm",
      "f": "Biểu thức hoặc tóm tắt cốt lõi",
      "desc": "Giải thích ngắn gọn ý nghĩa hoặc cách dùng."
    }
  ]
}`;
  }

  const typeRule =
    typeMode === 'mixed'
      ? '- Dạng câu hỏi: dùng "CONCEPT" cho câu lý thuyết và "CALCULATION" cho câu tính toán.\n- Câu tính toán cần tính từng bước trước rồi mới đặt kết quả đúng vào một trong 4 đáp án.'
      : '- Dạng câu hỏi: để toàn bộ là "CONCEPT".';

  if (app.promptMode === 'continue') {
    return `Tiếp tục tạo thêm ${count} câu hỏi trắc nghiệm cho Chương ${chNum}: ${chTitle} (môn ${subj}), đánh mã từ ${startId} đến ${endId}.

Yêu cầu:
- Không lặp lại câu hỏi hoặc tình huống đã tạo ở đợt trước; khai thác các ý còn lại trong slide.
- Độ khó chia đều: khoảng 35% EASY, 45% MEDIUM, 20% HARD.
${typeRule}
- Đáp án đúng chia đều A, B, C, D.
- Chỉ trả về đúng mảng JSON [ ... ] theo đúng mẫu đợt trước, không viết thêm lời giải thích bên ngoài.`;
  }

  return `Dựa vào tài liệu Chương ${chNum}: ${chTitle} (môn ${subj}) tôi gửi kèm, hãy tạo ${count} câu hỏi trắc nghiệm bằng tiếng Việt, đánh mã từ ${startId} đến ${endId}.

Yêu cầu:
- Độ khó chia đều: khoảng 35% EASY, 45% MEDIUM, 20% HARD.
${typeRule}
- Đáp án đúng chia đều A, B, C, D.
- Chỉ trả về đúng mảng JSON, không viết thêm lời giải thích bên ngoài.

Mẫu mỗi câu:
[
  {
    "id": "${startId}",
    "chapter": ${chNum},
    "topic": "Tên mục kiến thức",
    "difficulty": "EASY",
    "type": "CONCEPT",
    "question": "Nội dung câu hỏi?",
    "options": [
      { "id": "A", "text": "Đáp án A" },
      { "id": "B", "text": "Đáp án B" },
      { "id": "C", "text": "Đáp án C" },
      { "id": "D", "text": "Đáp án D" }
    ],
    "correctAnswer": "B",
    "explanation": {
      "concept": "Ý chính",
      "formula": "",
      "solution": ["Giải thích ngắn vì sao đáp án B đúng."],
      "conclusion": "Đáp án đúng: B."
    },
    "source": {
      "chapter": ${chNum},
      "pages": [3]
    }
  }
]`;
}

export function renderPromptPreview(): void {
  const isMeta = app.promptMode === 'meta';
  $$<HTMLElement>('#promptFields [data-question-only]').forEach((el) => {
    el.classList.toggle('hidden', isMeta);
  });

  const countLabel = $('#migCountLabel');
  if (countLabel) {
    countLabel.textContent = isMeta ? 'Số mục công thức (nên 15–30 mục)' : 'Số câu (nên 50–75 câu/lần)';
  }

  const out = $<HTMLTextAreaElement>('#generatedPrompt');
  if (out) out.value = buildPromptText();

  $$<HTMLElement>('#promptModeGroup [data-pmode]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.pmode === app.promptMode);
  });

  if (!app.validatedImport) {
    const chNum = Math.max(1, Number($<HTMLInputElement>('#migChapterNum')?.value) || 1);
    const dlBtn = $('#migDownloadChapterBtn');
    if (dlBtn) {
      dlBtn.textContent = isMeta ? 'Tải file subject.json' : `Tải file questions_chapter_${chNum}.json`;
    }
  }
}

function stripCodeFences(raw: string): string {
  let text = String(raw || '').trim();
  if (text.startsWith('```')) {
    text = text.replace(/^```[a-zA-Z]*\s*/, '').replace(/\s*```$/, '').trim();
  }
  return text;
}

function validateFormulaList(
  rawList: unknown[],
  metaPatch?: { name?: string; shortName?: string; desc?: string }
): ImportValidationResult {
  if (!rawList.length) {
    return { ok: false, errors: ['Danh sách công thức (formulas) không được rỗng.'] };
  }

  const defaultCh = Math.max(1, Number($<HTMLInputElement>('#migChapterNum')?.value) || 1);
  const errors: string[] = [];
  const formulas: Formula[] = [];
  const chaptersFound = new Set<number>();

  rawList.forEach((entry, idx) => {
    if (!entry || typeof entry !== 'object') {
      errors.push(`Mục #${idx + 1}: không phải đối tượng JSON hợp lệ.`);
      return;
    }
    const item = entry as RawFormulaLike;
    const name = String(item.name ?? item.title ?? '').trim();
    const f = String(item.f ?? item.formula ?? '').trim();
    const desc = String(item.desc ?? item.description ?? '').trim();
    const ch = Math.max(1, Number(item.ch ?? item.chapter ?? defaultCh) || defaultCh);

    if (!name) errors.push(`Mục #${idx + 1}: thiếu tên công thức/khái niệm (name).`);
    if (!f) errors.push(`Mục #${idx + 1}: thiếu biểu thức/tóm tắt (f).`);

    chaptersFound.add(ch);
    formulas.push({ ch, name, f, desc });
  });

  if (errors.length) {
    return { ok: false, errors };
  }

  return {
    kind: 'formulas',
    ok: true,
    formulas,
    metaPatch,
    stats: {
      total: formulas.length,
      chapters: [...chaptersFound].sort((a, b) => a - b),
    },
  };
}

function looksLikeFormulaArray(arr: unknown[]): boolean {
  const first = arr[0];
  if (!first || typeof first !== 'object') return false;
  const obj = first as Record<string, unknown>;
  const hasFormulaFields = ('f' in obj || 'formula' in obj) && ('name' in obj || 'title' in obj);
  const hasQuestionFields = 'question' in obj || 'options' in obj || 'o' in obj;
  return hasFormulaFields && !hasQuestionFields;
}

function validateImportedJson(rawText: string): ImportValidationResult {
  const cleaned = stripCodeFences(rawText);
  if (!cleaned) {
    return { ok: false, errors: ['Bạn chưa dán nội dung JSON vào ô kiểm tra.'] };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(cleaned);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      ok: false,
      errors: [
        `Lỗi cú pháp JSON: ${msg}. Hãy copy đoạn này gửi AI nhờ sửa dấu ngoặc hoặc dấu phẩy thừa.`,
      ],
    };
  }

  // Auto-detect formula object: { "formulas": [...] } or full subject.json
  if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
    const obj = parsed as Record<string, unknown>;
    if (Array.isArray(obj.formulas)) {
      const metaPatch: { name?: string; shortName?: string; desc?: string } = {};
      if (typeof obj.name === 'string' && obj.name.trim()) metaPatch.name = obj.name.trim();
      if (typeof obj.shortName === 'string' && obj.shortName.trim()) metaPatch.shortName = obj.shortName.trim();
      if (typeof obj.desc === 'string' && obj.desc.trim()) metaPatch.desc = obj.desc.trim();
      return validateFormulaList(
        obj.formulas,
        Object.keys(metaPatch).length ? metaPatch : undefined
      );
    }
    return {
      ok: false,
      errors: [
        'JSON dạng đối tượng cần chứa mảng "formulas": [ ... ]. Nếu nạp câu hỏi trắc nghiệm, hãy dùng mảng [ { "question": ... } ].',
      ],
    };
  }

  if (!Array.isArray(parsed) || !parsed.length) {
    return {
      ok: false,
      errors: ['Dữ liệu phải là mảng câu hỏi [ ... ] hoặc đối tượng bảng công thức { "formulas": [ ... ] }.'],
    };
  }

  // Auto-detect formula array: [ { "ch": 1, "name": "...", "f": "...", "desc": "..." } ]
  if (looksLikeFormulaArray(parsed)) {
    return validateFormulaList(parsed);
  }

  // Otherwise validate as chapter questions array
  const defaultCh = Math.max(1, Number($<HTMLInputElement>('#migChapterNum')?.value) || 1);
  const errors: string[] = [];
  const normalizedRaw: NormalizedRawQuestion[] = [];
  let easy = 0;
  let medium = 0;
  let hard = 0;
  let calc = 0;
  let concept = 0;
  const chaptersFound = new Set<number>();

  parsed.forEach((rawItem, idx) => {
    if (!rawItem || typeof rawItem !== 'object') {
      errors.push(`Câu #${idx + 1}: không phải đối tượng JSON hợp lệ.`);
      return;
    }

    const item = rawItem as RawQuestion;
    const qText = (item.question || item.q || '').trim();
    if (!qText) errors.push(`Câu #${idx + 1}: thiếu nội dung câu hỏi (question).`);

    const opts = Array.isArray(item.options) ? item.options : Array.isArray(item.o) ? item.o : null;
    if (!opts || opts.length !== 4) {
      errors.push(`Câu #${idx + 1}: phải có đúng 4 đáp án (options).`);
    }

    const ansIdx =
      typeof item.correctAnswer === 'string'
        ? 'ABCD'.indexOf(item.correctAnswer.trim().toUpperCase())
        : Number.isInteger(item.a)
          ? Number(item.a)
          : -1;
    if (ansIdx < 0 || ansIdx > 3) {
      errors.push(`Câu #${idx + 1}: đáp án đúng (correctAnswer) phải là A, B, C hoặc D.`);
    }

    const ch = Number(item.chapter ?? item.ch ?? item.source?.chapter ?? defaultCh) || defaultCh;
    chaptersFound.add(ch);

    const diffRaw = String(item.difficulty || 'MEDIUM').toUpperCase();
    const diff: RawDifficulty =
      diffRaw === 'EASY' || diffRaw === 'HARD' || diffRaw === 'MEDIUM' ? diffRaw : 'MEDIUM';
    if (diff === 'EASY') easy++;
    else if (diff === 'HARD') hard++;
    else medium++;

    const isCalc = String(item.type || '').toLowerCase() === 'calculation';
    if (isCalc) calc++;
    else concept++;

    const formattedOpts = (opts || []).map((o, i) =>
      typeof o === 'string'
        ? { id: 'ABCD'[i] || String(i), text: o }
        : { id: o.id || 'ABCD'[i] || String(i), text: String(o.text ?? '') }
    );

    const letters: readonly ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];
    const correctLetter = letters[ansIdx >= 0 && ansIdx <= 3 ? ansIdx : 0];

    normalizedRaw.push({
      id: item.id || `CH${padNum(ch, 2)}_Q${padNum(idx + 1, 3)}`,
      chapter: ch,
      topic: String(item.topic || '').trim(),
      difficulty: diff,
      type: isCalc ? 'CALCULATION' : 'CONCEPT',
      question: qText,
      options: formattedOpts,
      correctAnswer: correctLetter,
      explanation: {
        concept: item.explanation?.concept || item.topic || '',
        formula: item.explanation?.formula || '',
        solution: Array.isArray(item.explanation?.solution)
          ? item.explanation.solution
          : [item.why || ''],
        conclusion: item.explanation?.conclusion || `Đáp án đúng: ${correctLetter}.`,
      },
      source: item.source || { chapter: ch, pages: [] },
    });
  });

  if (errors.length) {
    return { ok: false, errors };
  }

  return {
    kind: 'questions',
    ok: true,
    items: normalizedRaw,
    stats: {
      total: normalizedRaw.length,
      chapters: [...chaptersFound].sort((a, b) => a - b),
      targetCh: chaptersFound.size === 1 ? [...chaptersFound][0] : defaultCh,
      easy,
      medium,
      hard,
      calc,
      concept,
    },
  };
}

function runImportValidation(): void {
  const statusEl = $('#migCheckStatus');
  const importBtn = $<HTMLButtonElement>('#migImportChapterBtn');
  const appendBtn = $<HTMLButtonElement>('#migAppendBtn');
  const dlBtn = $<HTMLButtonElement>('#migDownloadChapterBtn');
  const inputEl = $<HTMLTextAreaElement>('#migJsonInput');
  if (!statusEl || !importBtn || !appendBtn || !dlBtn || !inputEl) return;

  const targetMeta = getSelectedTargetSubject();
  const res = validateImportedJson(inputEl.value);
  statusEl.classList.remove('hidden');

  if (!res.ok) {
    app.validatedImport = null;
    importBtn.disabled = true;
    importBtn.className = 'btn btn-primary btn-sm';
    appendBtn.disabled = true;
    appendBtn.classList.add('hidden');
    dlBtn.disabled = true;
    statusEl.className = 'cfg-pool-hint error mt-12';
    statusEl.textContent = res.errors.slice(0, 4).join(' ');
    return;
  }

  app.validatedImport = res;
  importBtn.disabled = false;
  dlBtn.disabled = false;

  const isTargetActive = targetMeta.id === app.activeSubjectId;

  if (res.kind === 'formulas') {
    const s = res.stats;
    const existingCount = isTargetActive ? app.formulas.length : -1;
    const showAppend = existingCount !== 0;

    if (showAppend) {
      appendBtn.classList.remove('hidden');
      appendBtn.disabled = false;
      appendBtn.className = 'btn btn-primary btn-sm';
      appendBtn.textContent =
        existingCount > 0
          ? `Nối thêm vào công thức (hiện có ${existingCount} mục)`
          : 'Nối thêm vào bảng công thức hiện có';

      importBtn.className = 'btn btn-danger-outline btn-sm';
      importBtn.textContent = app.serverWritable
        ? `Ghi đè toàn bộ data/${targetMeta.id}/subject.json`
        : `Ghi đè bảng công thức (${s.total} mục)`;
    } else {
      appendBtn.classList.add('hidden');
      appendBtn.disabled = true;
      importBtn.className = 'btn btn-primary btn-sm';
      importBtn.textContent = app.serverWritable
        ? `Lưu bảng công thức vào data/${targetMeta.id}/subject.json`
        : `Lưu bảng công thức vào trình duyệt (${s.total} mục)`;
    }

    dlBtn.textContent = 'Tải file subject.json';
    statusEl.className = 'cfg-pool-hint mt-12';
    statusEl.textContent = `Hợp lệ (Bảng công thức): ${s.total} mục (Chương ${s.chapters.join(', ')}) cho môn ${targetMeta.name}.${showAppend ? ' Chọn "Nối thêm" để giữ công thức cũ hoặc "Ghi đè" để thay toàn bộ.' : ''}`;
    return;
  }

  const s = res.stats;
  const existingCount = isTargetActive
    ? app.questions.filter((q) => q.ch === s.targetCh).length
    : -1;
  const showAppend = existingCount !== 0;

  if (showAppend) {
    appendBtn.classList.remove('hidden');
    appendBtn.disabled = false;
    appendBtn.className = 'btn btn-primary btn-sm';
    appendBtn.textContent =
      existingCount > 0
        ? `Nối thêm vào Chương ${s.targetCh} (hiện có ${existingCount} câu)`
        : `Nối thêm vào Chương ${s.targetCh} hiện có`;

    importBtn.className = 'btn btn-danger-outline btn-sm';
    importBtn.textContent = app.serverWritable
      ? `Ghi đè toàn bộ questions_chapter_${s.targetCh}.json`
      : `Ghi đè Chương ${s.targetCh} (${s.total} câu)`;
  } else {
    appendBtn.classList.add('hidden');
    appendBtn.disabled = true;
    importBtn.className = 'btn btn-primary btn-sm';
    importBtn.textContent = app.serverWritable
      ? `Lưu vào data/${targetMeta.id}/questions_chapter_${s.targetCh}.json`
      : `Nạp Chương ${s.targetCh} vào trình duyệt (${s.total} câu)`;
  }

  dlBtn.textContent = `Tải file questions_chapter_${s.targetCh}.json`;

  statusEl.className = 'cfg-pool-hint mt-12';
  statusEl.textContent = `Hợp lệ (Câu hỏi trắc nghiệm): ${s.total} câu (Chương ${s.chapters.join(', ')}) · ${s.easy} Dễ / ${s.medium} Trung bình / ${s.hard} Khó · ${s.concept} CONCEPT / ${s.calc} CALCULATION.`;
}

async function saveValidatedQuestions(
  mode: 'replace' | 'append',
  deps: MigrateDeps
): Promise<void> {
  if (!app.validatedImport || app.validatedImport.kind !== 'questions') return;
  const targetMeta = getSelectedTargetSubject();
  const slug = targetMeta.id;
  const targetCh = app.validatedImport.stats.targetCh;
  const chTitle = ($<HTMLInputElement>('#migChapterTitle')?.value || '').trim() || `Chương ${targetCh}`;
  const incoming: NormalizedRawQuestion[] = app.validatedImport.items.map((q) => ({
    ...q,
    chapter: targetCh,
  }));

  if (app.serverWritable) {
    try {
      const res = await apiSaveChapterQuestions(
        slug,
        targetCh,
        chTitle,
        targetMeta.name,
        incoming,
        mode
      );
      if (!res.ok) {
        toast(res.error || 'Không ghi được file JSON.');
        return;
      }
      if (Array.isArray(res.subjects)) app.subjects = res.subjects;
      await deps.switchSubject(slug);
      const fileLabel = res.file || `data/${slug}/questions_chapter_${targetCh}.json`;
      toast(
        mode === 'append'
          ? `Đã nối thêm ${res.added ?? incoming.length} câu vào ${fileLabel} (tổng ${res.count ?? incoming.length} câu).`
          : `Đã lưu ${incoming.length} câu vào ${fileLabel}.`
      );
    } catch {
      toast('Lỗi kết nối tới serve.py khi lưu file chương.');
    }
  } else {
    const map = loadBrowserSubjects();
    if (!map[slug]) {
      map[slug] = {
        id: slug,
        name: targetMeta.name,
        shortName: targetMeta.shortName || targetMeta.name,
        desc: targetMeta.desc || '',
        formulas: slug === app.activeSubjectId ? [...app.formulas] : [],
        chapters: slug === app.activeSubjectId ? [...app.chapters] : [],
        chaptersData: {},
      };
    }

    let finalItems = incoming;
    if (mode === 'append') {
      const prevSaved = map[slug].chaptersData[String(targetCh)];
      const existingList: NormalizedRawQuestion[] = Array.isArray(prevSaved)
        ? prevSaved
        : slug === app.activeSubjectId
          ? app.questions
              .filter((q) => q.ch === targetCh)
              .map((q) => ({
                id: q.code,
                chapter: q.ch,
                topic: q.topic,
                difficulty: q.d === 'Dễ' ? 'EASY' : q.d === 'Khó' ? 'HARD' : 'MEDIUM',
                type: q.type === 'calculation' ? 'CALCULATION' : 'CONCEPT',
                question: q.q,
                options: q.o.map((text, idx) => ({ id: 'ABCD'[idx] || String(idx), text })),
                correctAnswer: (['A', 'B', 'C', 'D'] as const)[q.a] || 'A',
                explanation: {
                  concept: q.topic,
                  formula: q.formula,
                  solution: q.why ? [q.why] : [],
                  conclusion: `Đáp án đúng: ${'ABCD'[q.a] || 'A'}.`,
                },
                source: q.source || { chapter: q.ch, pages: [] },
              }))
          : [];

      const usedIds = new Set(existingList.map((q) => q.id));
      let nextNum = existingList.length + 1;
      const dedupedIncoming = incoming.map((item) => {
        let qid = item.id;
        if (!qid || usedIds.has(qid)) {
          while (usedIds.has(`CH${padNum(targetCh, 2)}_Q${padNum(nextNum, 3)}`)) nextNum++;
          qid = `CH${padNum(targetCh, 2)}_Q${padNum(nextNum, 3)}`;
          nextNum++;
        }
        usedIds.add(qid);
        return { ...item, id: qid };
      });
      finalItems = [...existingList, ...dedupedIncoming];
    }

    map[slug].chaptersData[String(targetCh)] = finalItems;
    const chList = Array.isArray(map[slug].chapters) ? [...map[slug].chapters] : [];
    const idx = chList.findIndex((c) => Number(c.id) === targetCh);
    if (idx >= 0) {
      chList[idx] = {
        ...chList[idx],
        title: chTitle !== `Chương ${targetCh}` ? chTitle : chList[idx].title,
        count: finalItems.length,
      };
    } else {
      chList.push({ id: targetCh, title: chTitle, desc: '', topics: [], count: finalItems.length });
      chList.sort((a, b) => Number(a.id) - Number(b.id));
    }
    map[slug].chapters = chList;
    if (!persistBrowserSubjects(map)) return;

    await deps.switchSubject(slug);
    toast(
      mode === 'append'
        ? `Đã nối thêm ${incoming.length} câu vào Chương ${targetCh} (tổng ${finalItems.length} câu) trên trình duyệt.`
        : `Đã nạp ${incoming.length} câu vào Chương ${targetCh} (${targetMeta.name}) trên trình duyệt.`
    );
  }
}

async function saveValidatedFormulas(
  mode: 'replace' | 'append',
  deps: MigrateDeps
): Promise<void> {
  if (!app.validatedImport || app.validatedImport.kind !== 'formulas') return;
  const targetMeta = getSelectedTargetSubject();
  const slug = targetMeta.id;
  const incomingFormulas = app.validatedImport.formulas;
  const metaPatch = app.validatedImport.metaPatch;

  if (app.serverWritable) {
    try {
      const res = await apiSaveSubjectFormulas(slug, incomingFormulas, mode, metaPatch);
      if (!res.ok) {
        toast(res.error || 'Không ghi được bảng công thức vào subject.json.');
        return;
      }
      if (Array.isArray(res.subjects)) app.subjects = res.subjects;
      await deps.switchSubject(slug);
      toast(
        mode === 'append'
          ? `Đã nối thêm ${incomingFormulas.length} công thức vào data/${slug}/subject.json (tổng ${res.formulaCount ?? app.formulas.length}).`
          : `Đã lưu ${incomingFormulas.length} công thức vào data/${slug}/subject.json.`
      );
    } catch {
      toast('Lỗi kết nối tới serve.py khi lưu subject.json.');
    }
  } else {
    const map = loadBrowserSubjects();
    if (!map[slug]) {
      map[slug] = {
        id: slug,
        name: targetMeta.name,
        shortName: targetMeta.shortName || targetMeta.name,
        desc: targetMeta.desc || '',
        formulas: slug === app.activeSubjectId ? [...app.formulas] : [],
        chapters: slug === app.activeSubjectId ? [...app.chapters] : [],
        chaptersData: {},
      };
    }
    map[slug].formulas =
      mode === 'append' ? [...(map[slug].formulas || []), ...incomingFormulas] : incomingFormulas;
    if (!persistBrowserSubjects(map)) return;
    await deps.switchSubject(slug);
    toast(`Đã lưu ${incomingFormulas.length} công thức cho ${targetMeta.name} trên trình duyệt.`);
  }
}

export function bindMigrateEvents(deps: MigrateDeps): void {
  $('#promptModeGroup')?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-pmode]');
    if (!btn?.dataset.pmode) return;
    app.promptMode = btn.dataset.pmode as PromptMode;
    const countEl = $<HTMLInputElement>('#migCount');
    if (countEl) {
      if (app.promptMode === 'meta' && Number(countEl.value) === 50) countEl.value = '20';
      if (app.promptMode !== 'meta' && Number(countEl.value) === 20) countEl.value = '50';
    }
    renderPromptPreview();
  });

  ['migTargetSubject', 'migChapterTitle', 'migChapterNum', 'migCount', 'migTypeMode'].forEach(
    (id) => {
      const el = $(`#${id}`);
      if (!el) return;
      const sync = (): void => {
        renderPromptPreview();
        if (app.validatedImport?.ok) runImportValidation();
      };
      el.addEventListener('input', sync);
      el.addEventListener('change', sync);
    }
  );

  $('#newSubjectName')?.addEventListener('input', (e) => {
    const slugEl = $<HTMLInputElement>('#newSubjectSlug');
    if (slugEl && !slugEl.dataset.manual) {
      slugEl.value = slugifyVi((e.target as HTMLInputElement).value);
    }
  });

  $('#newSubjectSlug')?.addEventListener('input', (e) => {
    const el = e.target as HTMLInputElement;
    el.dataset.manual = el.value.trim() ? '1' : '';
  });

  $('#createSubjectBtn')?.addEventListener('click', async () => {
    const nameInput = $<HTMLInputElement>('#newSubjectName');
    const slugInput = $<HTMLInputElement>('#newSubjectSlug');
    const name = (nameInput?.value || '').trim();
    const slug = slugifyVi((slugInput?.value || '') || name);

    if (!name) {
      toast('Hãy nhập tên môn học mới.');
      return;
    }
    if (!slug) {
      toast('Mã thư mục không hợp lệ (dùng chữ không dấu, số và dấu gạch ngang).');
      return;
    }

    if (app.serverWritable) {
      try {
        const res = await apiCreateSubject(slug, name);
        if (!res.ok) {
          toast(res.error || 'Không tạo được thư mục môn học.');
          return;
        }
        if (res.subjects) app.subjects = res.subjects;
      } catch {
        toast('Lỗi kết nối tới serve.py khi tạo môn mới.');
        return;
      }
    } else {
      const map = loadBrowserSubjects();
      if (!map[slug]) {
        map[slug] = {
          id: slug,
          name,
          shortName: name,
          desc: `Ôn tập trắc nghiệm môn ${name}.`,
          formulas: [],
          chapters: [],
          chaptersData: {},
        };
      }
      if (!persistBrowserSubjects(map)) return;
      if (!app.subjects.some((s) => s.id === slug)) {
        app.subjects.push({ id: slug, name, shortName: name, desc: map[slug].desc, questionCount: 0 });
      }
    }

    if (nameInput) nameInput.value = '';
    if (slugInput) {
      slugInput.value = '';
      slugInput.dataset.manual = '';
    }

    await deps.switchSubject(slug);
    const targetSel = $<HTMLSelectElement>('#migTargetSubject');
    if (targetSel) targetSel.value = slug;
    renderPromptPreview();
    toast(
      app.serverWritable
        ? `Đã tạo thư mục data/${slug}/ và chuyển sang môn mới.`
        : `Đã tạo môn ${name} trên trình duyệt.`
    );
  });

  $('#subjectLibraryList')?.addEventListener('click', async (e) => {
    const target = e.target as HTMLElement | null;
    const openBtn = target?.closest<HTMLElement>('[data-open-subject]');
    if (openBtn?.dataset.openSubject) {
      await deps.switchSubject(openBtn.dataset.openSubject);
      toast(`Đã chuyển sang môn: ${getActiveSubjectMeta().name}`);
      return;
    }

    const delBtn = target?.closest<HTMLElement>('[data-delete-subject]');
    if (delBtn?.dataset.deleteSubject) {
      const slug = delBtn.dataset.deleteSubject;
      const meta = app.subjects.find((s) => s.id === slug);
      const msg = app.serverWritable
        ? `Xóa hẳn thư mục data/${slug}/ (${meta?.name || slug}) khỏi máy?`
        : `Xóa môn ${meta?.name || slug} khỏi trình duyệt?`;
      if (!confirm(msg)) return;

      if (app.serverWritable) {
        try {
          const res = await apiDeleteSubject(slug);
          if (!res.ok) {
            toast(res.error || 'Không xóa được môn học.');
            return;
          }
          app.subjects = res.subjects || app.subjects.filter((s) => s.id !== slug);
        } catch {
          toast('Lỗi kết nối tới serve.py khi xóa môn.');
          return;
        }
      } else {
        const map = loadBrowserSubjects();
        delete map[slug];
        persistBrowserSubjects(map);
        app.subjects = app.subjects.filter((s) => s.id !== slug);
      }

      if (app.activeSubjectId === slug) {
        const nextId = app.subjects[0]?.id || 'qttcdn';
        await deps.switchSubject(nextId);
      } else {
        renderSubjectHeader();
      }
      toast(`Đã xóa môn ${meta?.name || slug}.`);
    }
  });

  $('#copyPromptBtn')?.addEventListener('click', async () => {
    const out = $<HTMLTextAreaElement>('#generatedPrompt');
    if (!out) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(out.value);
      } else {
        out.select();
        document.execCommand('copy');
      }
      toast('Đã sao chép prompt mẫu.');
    } catch {
      out.select();
      document.execCommand('copy');
      toast('Đã sao chép prompt mẫu.');
    }
  });

  $('#migFileInput')?.addEventListener('change', (e) => {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const box = $<HTMLTextAreaElement>('#migJsonInput');
      if (box) box.value = String(reader.result || '');
      runImportValidation();
    };
    reader.readAsText(file, 'utf-8');
    input.value = '';
  });

  $('#migJsonInput')?.addEventListener('input', () => {
    app.validatedImport = null;
    const importBtn = $<HTMLButtonElement>('#migImportChapterBtn');
    const appendBtn = $<HTMLButtonElement>('#migAppendBtn');
    const dlBtn = $<HTMLButtonElement>('#migDownloadChapterBtn');
    if (importBtn) importBtn.disabled = true;
    if (appendBtn) {
      appendBtn.disabled = true;
      appendBtn.classList.add('hidden');
    }
    if (dlBtn) dlBtn.disabled = true;
  });

  $('#migValidateBtn')?.addEventListener('click', runImportValidation);

  $('#migAppendBtn')?.addEventListener('click', async () => {
    if (!app.validatedImport?.ok) return;
    if (app.validatedImport.kind === 'formulas') {
      await saveValidatedFormulas('append', deps);
    } else {
      await saveValidatedQuestions('append', deps);
    }
  });

  $('#migImportChapterBtn')?.addEventListener('click', async () => {
    if (!app.validatedImport?.ok) return;
    const targetMeta = getSelectedTargetSubject();
    const isTargetActive = targetMeta.id === app.activeSubjectId;

    if (app.validatedImport.kind === 'formulas') {
      const existing = isTargetActive ? app.formulas.length : -1;
      if (existing !== 0) {
        const msg =
          existing > 0
            ? `Môn ${targetMeta.name} hiện có ${existing} công thức. Ghi đè sẽ xóa toàn bộ và thay bằng ${app.validatedImport.formulas.length} công thức mới (bấm Hủy nếu bạn muốn dùng nút Nối thêm). Tiếp tục ghi đè?`
            : `Ghi đè toàn bộ bảng công thức của môn ${targetMeta.name} bằng ${app.validatedImport.formulas.length} công thức mới?`;
        if (!confirm(msg)) return;
      }
      await saveValidatedFormulas('replace', deps);
      return;
    }

    const ch = app.validatedImport.stats.targetCh;
    const existing = isTargetActive ? app.questions.filter((q) => q.ch === ch).length : -1;
    if (existing !== 0) {
      const msg =
        existing > 0
          ? `Chương ${ch} hiện có ${existing} câu hỏi. Ghi đè sẽ thay toàn bộ bằng ${app.validatedImport.items.length} câu mới (bấm Hủy nếu bạn muốn dùng nút Nối thêm). Tiếp tục ghi đè?`
          : `Ghi đè toàn bộ Chương ${ch} của môn ${targetMeta.name} bằng ${app.validatedImport.items.length} câu mới?`;
      if (!confirm(msg)) return;
    }
    await saveValidatedQuestions('replace', deps);
  });

  $('#migDownloadChapterBtn')?.addEventListener('click', () => {
    if (!app.validatedImport?.ok) return;

    if (app.validatedImport.kind === 'formulas') {
      const targetMeta = getSelectedTargetSubject();
      const subjectFile = {
        id: targetMeta.id,
        name: app.validatedImport.metaPatch?.name || targetMeta.name,
        shortName: app.validatedImport.metaPatch?.shortName || targetMeta.shortName || targetMeta.name,
        desc: app.validatedImport.metaPatch?.desc || targetMeta.desc || `Ôn tập trắc nghiệm môn ${targetMeta.name}.`,
        formulas: app.validatedImport.formulas,
      };
      downloadJsonFile('subject.json', subjectFile);
      toast('Đã tải xuống subject.json hoàn chỉnh.');
      return;
    }

    const targetCh = app.validatedImport.stats.targetCh;
    downloadJsonFile(`questions_chapter_${targetCh}.json`, app.validatedImport.items);
    toast(`Đã tải xuống questions_chapter_${targetCh}.json.`);
  });
}

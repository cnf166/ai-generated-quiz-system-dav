import { apiCreateSubject, apiDeleteSubject, apiSaveChapterQuestions } from '../api';
import { app, getActiveSubjectMeta } from '../state';
import { loadBrowserSubjects, persistBrowserSubjects } from '../storage';
import type {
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
      ? 'Dán nguyên đoạn AI trả về vào ô dưới đây (web tự bỏ khung <code>```json</code> nếu có), bấm kiểm tra rồi bấm lưu để ghi thẳng thành file vào thư mục <code>data/&lt;ma-mon&gt;/</code>.'
      : 'Bạn đang mở ở chế độ tĩnh (không qua <code>serve.py</code>). Web vẫn kiểm tra JSON, nạp lưu tạm theo từng môn trên trình duyệt và cho tải file <code>.json</code> về chép vào <code>data/</code>.';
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
  const startIdx = Math.max(1, Number($<HTMLInputElement>('#migStartIdx')?.value) || 1);
  const endIdx = startIdx + count - 1;
  const typeMode = $<HTMLSelectElement>('#migTypeMode')?.value || 'concept';

  const chCode = padNum(chNum, 2);
  const startId = `CH${chCode}_Q${padNum(startIdx, 3)}`;
  const endId = `CH${chCode}_Q${padNum(endIdx, 3)}`;

  if (app.promptMode === 'meta') {
    return `Dựa trên đề cương và tài liệu môn ${subj} tôi gửi kèm, hãy trả về đúng một đối tượng JSON chứa formulas và essays để cập nhật vào data/${targetMeta.id}/subject.json:

{
  "formulas": [
    { "ch": 1, "name": "Tên công thức hoặc khái niệm", "f": "Biểu thức / tóm tắt ngắn", "desc": "Giải thích ngắn" }
  ],
  "essays": [
    { "ch": 1, "title": "Đề bài tự luận", "level": "Lý thuyết", "outline": ["Ý 1", "Ý 2", "Ý 3", "Ý 4"] }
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
  const out = $<HTMLTextAreaElement>('#generatedPrompt');
  if (!out) return;
  out.value = buildPromptText();

  $$<HTMLElement>('#promptModeGroup [data-pmode]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.pmode === app.promptMode);
  });

  const chNum = Math.max(1, Number($<HTMLInputElement>('#migChapterNum')?.value) || 1);
  const dlBtn = $('#migDownloadChapterBtn');
  if (dlBtn) {
    dlBtn.textContent = `Tải file questions_chapter_${chNum}.json`;
  }
}

function stripCodeFences(raw: string): string {
  let text = String(raw || '').trim();
  if (text.startsWith('```')) {
    text = text.replace(/^```[a-zA-Z]*\s*/, '').replace(/\s*```$/, '').trim();
  }
  return text;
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

  if (!Array.isArray(parsed) || !parsed.length) {
    return { ok: false, errors: ['Dữ liệu phải là một mảng JSON [ ... ] chứa ít nhất 1 câu hỏi.'] };
  }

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
  const importChBtn = $<HTMLButtonElement>('#migImportChapterBtn');
  const dlBtn = $<HTMLButtonElement>('#migDownloadChapterBtn');
  const inputEl = $<HTMLTextAreaElement>('#migJsonInput');
  if (!statusEl || !importChBtn || !dlBtn || !inputEl) return;

  const targetMeta = getSelectedTargetSubject();
  const res = validateImportedJson(inputEl.value);
  statusEl.classList.remove('hidden');

  if (!res.ok) {
    app.validatedImport = null;
    importChBtn.disabled = true;
    dlBtn.disabled = true;
    statusEl.className = 'cfg-pool-hint error mt-12';
    statusEl.textContent = res.errors.slice(0, 4).join(' ');
    return;
  }

  app.validatedImport = res;
  const s = res.stats;
  importChBtn.disabled = false;
  dlBtn.disabled = false;
  importChBtn.textContent = app.serverWritable
    ? `Lưu vào data/${targetMeta.id}/questions_chapter_${s.targetCh}.json`
    : `Nạp Chương ${s.targetCh} vào trình duyệt (${s.total} câu)`;
  dlBtn.textContent = `Tải file questions_chapter_${s.targetCh}.json`;

  statusEl.className = 'cfg-pool-hint mt-12';
  statusEl.textContent = `Hợp lệ: ${s.total} câu (Chương ${s.chapters.join(', ')}) · ${s.easy} Dễ / ${s.medium} Trung bình / ${s.hard} Khó · ${s.concept} CONCEPT / ${s.calc} CALCULATION.`;
}

export function bindMigrateEvents(deps: MigrateDeps): void {
  $('#promptModeGroup')?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-pmode]');
    if (!btn?.dataset.pmode) return;
    app.promptMode = btn.dataset.pmode as PromptMode;
    renderPromptPreview();
  });

  ['migTargetSubject', 'migChapterTitle', 'migChapterNum', 'migCount', 'migStartIdx', 'migTypeMode'].forEach(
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
          essays: [],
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
    const dlBtn = $<HTMLButtonElement>('#migDownloadChapterBtn');
    if (importBtn) importBtn.disabled = true;
    if (dlBtn) dlBtn.disabled = true;
  });

  $('#migValidateBtn')?.addEventListener('click', runImportValidation);

  $('#migImportChapterBtn')?.addEventListener('click', async () => {
    if (!app.validatedImport?.ok) return;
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
        const res = await apiSaveChapterQuestions(slug, targetCh, chTitle, targetMeta.name, incoming);
        if (!res.ok) {
          toast(res.error || 'Không ghi được file JSON.');
          return;
        }
        if (Array.isArray(res.subjects)) app.subjects = res.subjects;
        await deps.switchSubject(slug);
        toast(`Đã lưu ${incoming.length} câu vào ${res.file || `data/${slug}/questions_chapter_${targetCh}.json`}`);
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
          formulas: slug === app.activeSubjectId ? app.formulas : [],
          essays: slug === app.activeSubjectId ? app.essays : [],
          chapters: slug === app.activeSubjectId ? app.chapters : [],
          chaptersData: {},
        };
      }
      map[slug].chaptersData[String(targetCh)] = incoming;
      const chList = Array.isArray(map[slug].chapters) ? [...map[slug].chapters] : [];
      const idx = chList.findIndex((c) => Number(c.id) === targetCh);
      if (idx >= 0) {
        chList[idx] = { ...chList[idx], title: chTitle, count: incoming.length };
      } else {
        chList.push({ id: targetCh, title: chTitle, desc: '', topics: [], count: incoming.length });
        chList.sort((a, b) => Number(a.id) - Number(b.id));
      }
      map[slug].chapters = chList;
      if (!persistBrowserSubjects(map)) return;

      await deps.switchSubject(slug);
      toast(`Đã nạp ${incoming.length} câu vào Chương ${targetCh} (${targetMeta.name}) trên trình duyệt.`);
    }
  });

  $('#migDownloadChapterBtn')?.addEventListener('click', () => {
    if (!app.validatedImport?.ok) return;
    const targetCh = app.validatedImport.stats.targetCh;
    downloadJsonFile(`questions_chapter_${targetCh}.json`, app.validatedImport.items);
    toast(`Đã tải xuống questions_chapter_${targetCh}.json.`);
  });
}

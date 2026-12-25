import { app, saveExamConfig, saveState } from '../state';
import type { DifficultyLabel, ExamConfig, ExamScope, ExamTypeFilter, Question, ViewId } from '../types';
import { $, $$, esc, formatTimer, shuffleArr, toast } from '../utils';
import { questionHTML } from './questionCard';

export interface ExamDeps {
  go: (view: ViewId) => void;
  resetBankAndOpen: () => void;
}

export function getExamPool(cfg: ExamConfig = app.examConfig): Question[] {
  return app.questions.filter((q) => {
    if (cfg.scope === 'custom' && !cfg.chapters.includes(q.ch)) return false;
    if (cfg.difficulties.length && !cfg.difficulties.includes(q.d)) return false;
    if (cfg.type !== 'all' && q.type !== cfg.type) return false;
    return true;
  });
}

function formatScopeSummary(cfg: ExamConfig = app.examConfig): string {
  if (cfg.scope === 'all') return 'Tổng hợp tất cả chương';
  const sorted = [...cfg.chapters].sort((a, b) => a - b);
  return sorted.length ? `Chương ${sorted.join(', ')}` : 'Chưa chọn chương';
}

function formatDiffSummary(cfg: ExamConfig = app.examConfig): string {
  return cfg.difficulties.length ? cfg.difficulties.join(' · ') : 'Tổng hợp mức độ';
}

function formatTypeSummary(cfg: ExamConfig = app.examConfig): string {
  if (cfg.type === 'core') return 'CONCEPT';
  if (cfg.type === 'calculation') return 'CALCULATION';
  return 'Tất cả dạng';
}

export function renderExamConfig(): void {
  const pool = getExamPool();
  const requested = Math.max(1, Math.min(500, Number(app.examConfig.count) || 1));
  const actual = Math.min(requested, pool.length);
  const mins = Math.max(1, Math.min(240, Number(app.examConfig.minutes) || 1));

  $$<HTMLElement>('#examScopeGroup [data-scope]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.scope === app.examConfig.scope);
  });

  const picker = $('#examChapterPicker');
  if (picker) {
    picker.classList.toggle('hidden', app.examConfig.scope !== 'custom');
    const baseWithoutCh = app.questions.filter(
      (q) =>
        (!app.examConfig.difficulties.length || app.examConfig.difficulties.includes(q.d)) &&
        (app.examConfig.type === 'all' || q.type === app.examConfig.type)
    );

    picker.innerHTML = app.chapters
      .map((c) => {
        const cnt = baseWithoutCh.filter((q) => q.ch === c.id).length;
        const active = app.examConfig.chapters.includes(c.id);
        return `
          <button type="button" class="cfg-chapter-chip ${active ? 'active' : ''}" data-exam-ch="${c.id}">
            <span>Chương ${c.id}</span>
            <small>${cnt} câu</small>
          </button>
        `;
      })
      .join('');
  }

  $$<HTMLElement>('#examDiffGroup [data-diff]').forEach((btn) => {
    const d = btn.dataset.diff;
    const active =
      d === 'all'
        ? app.examConfig.difficulties.length === 0
        : app.examConfig.difficulties.includes(d as DifficultyLabel);
    btn.classList.toggle('active', active);
  });

  $$<HTMLElement>('#examTypeGroup [data-type]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.type === app.examConfig.type);
  });

  const countInput = $<HTMLInputElement>('#examCountInput');
  const timeInput = $<HTMLInputElement>('#examTimeInput');
  if (countInput && document.activeElement !== countInput) countInput.value = String(requested);
  if (timeInput && document.activeElement !== timeInput) timeInput.value = String(mins);

  $$<HTMLElement>('#examCountPresets [data-count]').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.count) === requested);
  });

  $$<HTMLElement>('#examTimePresets [data-time]').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.time) === mins);
  });

  const setText = (sel: string, val: string | number): void => {
    const el = $(sel);
    if (el) el.textContent = String(val);
  };

  setText('#examFactCount', actual);
  setText('#examFactTime', `${mins} phút`);
  setText('#examFactPool', pool.length);
  setText('#examArtScope', formatScopeSummary());
  setText('#examEyebrow', `${actual} câu · ${mins} phút`);

  const hint = $('#examPoolHint');
  const startBtn = $<HTMLButtonElement>('#startExam');
  if (!hint || !startBtn) return;

  if (!app.questions.length) {
    hint.className = 'cfg-pool-hint warn';
    hint.textContent = 'Môn này chưa có câu hỏi nào. Hãy nạp câu hỏi ở mục Quản lý môn.';
    startBtn.disabled = true;
  } else if (app.examConfig.scope === 'custom' && !app.examConfig.chapters.length) {
    hint.className = 'cfg-pool-hint error';
    hint.textContent = 'Hãy chọn ít nhất 1 chương để tạo đề thi.';
    startBtn.disabled = true;
  } else if (!pool.length) {
    hint.className = 'cfg-pool-hint error';
    hint.textContent =
      'Không có câu hỏi nào khớp với bộ lọc hiện tại. Hãy nới rộng chương, mức độ hoặc dạng câu hỏi.';
    startBtn.disabled = true;
  } else if (requested > pool.length) {
    hint.className = 'cfg-pool-hint warn';
    hint.textContent = `Kho câu hỏi khớp bộ lọc hiện có ${pool.length} câu (ít hơn ${requested} câu yêu cầu). Đề thi sẽ lấy tối đa ${pool.length} câu.`;
    startBtn.disabled = false;
  } else {
    hint.className = 'cfg-pool-hint';
    hint.textContent = `Sẵn sàng lấy ngẫu nhiên ${actual}/${pool.length} câu · ${formatScopeSummary()} · ${formatDiffSummary()} · ${formatTypeSummary()}.`;
    startBtn.disabled = false;
  }
}

export function clearExamTimer(): void {
  if (app.examTimer !== null) {
    window.clearInterval(app.examTimer);
    app.examTimer = null;
  }
}

export function showExamIntro(): void {
  clearExamTimer();
  app.examSet = [];
  $('#examWorkspace')?.classList.add('hidden');
  $('#examResult')?.classList.add('hidden');
  $('#examIntro')?.classList.remove('hidden');
  renderExamConfig();
}

export function startExam(): void {
  if (!app.questions.length) {
    toast('Chưa tải được ngân hàng câu hỏi.');
    return;
  }
  if (app.examConfig.scope === 'custom' && !app.examConfig.chapters.length) {
    toast('Hãy chọn ít nhất 1 chương.');
    return;
  }

  const pool = getExamPool();
  if (!pool.length) {
    toast('Không có câu hỏi phù hợp với bộ lọc hiện tại.');
    return;
  }

  const count = Math.min(Math.max(1, Number(app.examConfig.count) || 30), pool.length);
  const mins = Math.max(1, Math.min(240, Number(app.examConfig.minutes) || 90));

  app.examSet = shuffleArr(pool).slice(0, count);
  app.examAnswers = {};
  app.examRemaining = mins * 60;
  app.activeExamMeta = {
    count: app.examSet.length,
    minutes: mins,
    scope: formatScopeSummary(),
    diff: formatDiffSummary(),
    type: formatTypeSummary(),
  };

  $('#examIntro')?.classList.add('hidden');
  $('#examResult')?.classList.add('hidden');
  const workspace = $('#examWorkspace');
  if (workspace) {
    workspace.classList.remove('hidden');
    workspace.innerHTML = `
      <div class="exam-work-head">
        <div>
          <strong>Đề thi thử · ${app.activeExamMeta.count} câu (${app.activeExamMeta.minutes} phút)</strong>
          <div class="muted small">${app.activeExamMeta.scope} · ${app.activeExamMeta.diff} · ${app.activeExamMeta.type}</div>
        </div>
        <div class="exam-work-right">
          <button type="button" class="btn btn-outline btn-sm" id="cancelExam">← Cấu hình lại</button>
          <div>
            <div class="muted small">Còn lại</div>
            <div class="timer" id="examTimer">${formatTimer(app.examRemaining)}</div>
          </div>
        </div>
      </div>
      <div class="exam-questions">${app.examSet.map((q) => questionHTML(q, true)).join('')}</div>
      <div class="exam-submit-row">
        <span class="muted" id="examProgress">0 / ${app.examSet.length} câu đã chọn</span>
        <button type="button" class="btn btn-primary" id="submitExam">Nộp bài thi →</button>
      </div>
    `;
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
  clearExamTimer();

  const warnAt = Math.min(300, Math.ceil(app.examRemaining * 0.2));
  app.examTimer = window.setInterval(() => {
    app.examRemaining--;
    const timerEl = $('#examTimer');
    if (timerEl) {
      timerEl.textContent = formatTimer(app.examRemaining);
      if (app.examRemaining <= warnAt) timerEl.classList.add('warning');
    }
    if (app.examRemaining <= 0) finishExam();
  }, 1000);
}

export function finishExam(): void {
  if (!app.examSet.length) return;
  clearExamTimer();

  const snapshot = [...app.examSet];
  const correct = snapshot.filter((q) => app.examAnswers[q.id]?.choice === q.a).length;
  const answered = Object.keys(app.examAnswers).length;
  const score = (correct / snapshot.length) * 10;
  const meta = app.activeExamMeta || {
    count: snapshot.length,
    minutes: app.examConfig.minutes,
    scope: formatScopeSummary(),
    diff: formatDiffSummary(),
    type: formatTypeSummary(),
  };

  app.state.examCount++;
  app.state.history.push({
    mode: 'exam',
    date: new Date().toISOString(),
    correct,
    answered,
    total: snapshot.length,
    minutes: meta.minutes,
    scope: meta.scope,
    score: Number(score.toFixed(2)),
  });

  snapshot.forEach((q) => {
    const ans = app.examAnswers[q.id];
    if (ans) {
      app.state.answers[q.id] = {
        choice: ans.choice,
        correct: ans.choice === q.a,
      };
    }
  });
  saveState();

  const reviewRows = snapshot
    .map((q, idx) => {
      const a = app.examAnswers[q.id];
      const tag = !a
        ? '<span class="tag">Bỏ trống</span>'
        : a.choice === q.a
          ? '<span class="tag tag-easy">Đúng</span>'
          : `<span class="tag tag-hard">Sai (Chọn ${'ABCD'[a.choice]}, đúng ${'ABCD'[q.a]})</span>`;

      return `
        <div class="summary-review-row">
          <span class="mono small muted">#${idx + 1}</span>
          <span class="q-snippet">${esc(q.q)}</span>
          ${tag}
        </div>
      `;
    })
    .join('');

  $('#examWorkspace')?.classList.add('hidden');
  const resultEl = $('#examResult');
  if (resultEl) {
    resultEl.classList.remove('hidden');
    resultEl.innerHTML = `
      <div class="card summary-card">
        <div class="section-header">
          <div>
            <h1>Kết quả thi thử</h1>
            <p class="muted">${meta.scope} · ${meta.diff} · ${meta.type} · ${meta.minutes} phút</p>
          </div>
        </div>

        <div class="summary-grid">
          <div class="summary-box">
            <strong>${score.toFixed(1)} / 10</strong>
            <span>Điểm quy đổi</span>
          </div>
          <div class="summary-box">
            <strong class="text-success">${correct}</strong>
            <span>Câu đúng</span>
          </div>
          <div class="summary-box">
            <strong class="text-danger">${snapshot.length - correct}</strong>
            <span>Sai / bỏ trống</span>
          </div>
          <div class="summary-box">
            <strong>${answered}/${snapshot.length}</strong>
            <span>Đã trả lời</span>
          </div>
        </div>

        <div class="summary-actions">
          <button type="button" class="btn btn-primary btn-sm" id="reviewExam">Xem lại trong ngân hàng</button>
          <button type="button" class="btn btn-outline btn-sm" id="againExam">Làm đề khác (cùng cấu hình)</button>
          <button type="button" class="btn btn-outline btn-sm" id="reconfigExam">Cấu hình đề mới</button>
        </div>

        <div class="summary-review-list">
          <h3>Chi tiết bài làm</h3>
          ${reviewRows}
        </div>
      </div>
    `;
  }

  app.examSet = [];
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function bindExamEvents(deps: ExamDeps): void {
  $('#examIntro')?.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null;

    const scopeBtn = target?.closest<HTMLElement>('[data-scope]');
    if (scopeBtn?.dataset.scope) {
      app.examConfig.scope = scopeBtn.dataset.scope as ExamScope;
      if (app.examConfig.scope === 'custom' && !app.examConfig.chapters.length) {
        app.examConfig.chapters = [app.chapters[0]?.id || 1];
      }
      saveExamConfig();
      renderExamConfig();
      return;
    }

    const chBtn = target?.closest<HTMLElement>('[data-exam-ch]');
    if (chBtn?.dataset.examCh) {
      const ch = Number(chBtn.dataset.examCh);
      app.examConfig.chapters = app.examConfig.chapters.includes(ch)
        ? app.examConfig.chapters.filter((x) => x !== ch)
        : [...app.examConfig.chapters, ch];
      saveExamConfig();
      renderExamConfig();
      return;
    }

    const diffBtn = target?.closest<HTMLElement>('[data-diff]');
    if (diffBtn?.dataset.diff) {
      const d = diffBtn.dataset.diff;
      if (d === 'all') {
        app.examConfig.difficulties = [];
      } else {
        const diffVal = d as DifficultyLabel;
        app.examConfig.difficulties = app.examConfig.difficulties.includes(diffVal)
          ? app.examConfig.difficulties.filter((x) => x !== diffVal)
          : [...app.examConfig.difficulties, diffVal];
        if (app.examConfig.difficulties.length === 3) app.examConfig.difficulties = [];
      }
      saveExamConfig();
      renderExamConfig();
      return;
    }

    const typeBtn = target?.closest<HTMLElement>('[data-type]');
    if (typeBtn?.dataset.type) {
      app.examConfig.type = typeBtn.dataset.type as ExamTypeFilter;
      saveExamConfig();
      renderExamConfig();
      return;
    }

    const countBtn = target?.closest<HTMLElement>('[data-count]');
    if (countBtn?.dataset.count) {
      app.examConfig.count = Number(countBtn.dataset.count);
      const countInput = $<HTMLInputElement>('#examCountInput');
      if (countInput) countInput.value = String(app.examConfig.count);
      saveExamConfig();
      renderExamConfig();
      return;
    }

    const timeBtn = target?.closest<HTMLElement>('[data-time]');
    if (timeBtn?.dataset.time) {
      app.examConfig.minutes = Number(timeBtn.dataset.time);
      const timeInput = $<HTMLInputElement>('#examTimeInput');
      if (timeInput) timeInput.value = String(app.examConfig.minutes);
      saveExamConfig();
      renderExamConfig();
    }
  });

  $('#examCountInput')?.addEventListener('input', (e) => {
    const v = parseInt((e.target as HTMLInputElement).value, 10);
    if (Number.isFinite(v) && v >= 1) {
      app.examConfig.count = Math.min(500, v);
      saveExamConfig();
      renderExamConfig();
    }
  });

  $('#examCountInput')?.addEventListener('blur', (e) => {
    const el = e.target as HTMLInputElement;
    const v = Math.max(1, Math.min(500, parseInt(el.value, 10) || 30));
    app.examConfig.count = v;
    el.value = String(v);
    saveExamConfig();
    renderExamConfig();
  });

  $('#examTimeInput')?.addEventListener('input', (e) => {
    const v = parseInt((e.target as HTMLInputElement).value, 10);
    if (Number.isFinite(v) && v >= 1) {
      app.examConfig.minutes = Math.min(240, v);
      saveExamConfig();
      renderExamConfig();
    }
  });

  $('#examTimeInput')?.addEventListener('blur', (e) => {
    const el = e.target as HTMLInputElement;
    const v = Math.max(1, Math.min(240, parseInt(el.value, 10) || 90));
    app.examConfig.minutes = v;
    el.value = String(v);
    saveExamConfig();
    renderExamConfig();
  });

  $('#startExam')?.addEventListener('click', startExam);

  $('#examWorkspace')?.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('#cancelExam')) {
      if (!Object.keys(app.examAnswers).length || confirm('Hủy bài thi hiện tại và quay lại màn hình cấu hình?')) {
        showExamIntro();
      }
      return;
    }

    const card = target?.closest<HTMLElement>('.question-card');
    const choiceBtn = target?.closest<HTMLElement>('[data-choice]');
    if (choiceBtn && card) {
      const id = Number(card.dataset.qid);
      const choice = Number(choiceBtn.dataset.choice);
      app.examAnswers[id] = { choice };

      card.querySelectorAll<HTMLElement>('.option').forEach((btn) => {
        btn.classList.toggle('selected', Number(btn.dataset.choice) === choice);
      });
      const progress = $('#examProgress');
      if (progress) {
        progress.textContent = `${Object.keys(app.examAnswers).length} / ${app.examSet.length} câu đã chọn`;
      }
      return;
    }

    if (target?.closest('#submitExam')) {
      if (!confirm('Bạn chắc chắn muốn nộp bài?')) return;
      finishExam();
    }
  });

  $('#examResult')?.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null;
    if (target?.id === 'reviewExam') deps.resetBankAndOpen();
    if (target?.id === 'againExam') startExam();
    if (target?.id === 'reconfigExam') showExamIntro();
  });
}

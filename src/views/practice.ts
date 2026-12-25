import { app, saveState } from '../state';
import type { Question, ViewId } from '../types';
import { $, diffTagClass, esc, formatSourceText, shuffleArr, toast } from '../utils';

export interface PracticeDeps {
  go: (view: ViewId) => void;
}

let goFn: (view: ViewId) => void = () => {};

export function startRandomPractice(count = 20): void {
  if (!app.questions.length) {
    toast('Chưa tải được ngân hàng câu hỏi.');
    return;
  }
  const size = Math.min(count, app.questions.length);
  startPracticeSession({
    title: `Luyện tập ngẫu nhiên (${size} câu)`,
    items: shuffleArr(app.questions).slice(0, size),
    shuffle: false,
  });
}

export function startPracticeSession(opts: {
  title: string;
  items: Question[];
  shuffle?: boolean;
}): void {
  if (!opts.items || !opts.items.length) {
    toast('Không có câu hỏi nào để bắt đầu phiên luyện tập.');
    return;
  }

  app.practice = {
    title: opts.title,
    items: opts.shuffle ? shuffleArr(opts.items) : [...opts.items],
    index: 0,
    results: {},
    pending: {},
    finished: false,
    savedHistory: false,
  };

  goFn('practice');
}

export function renderPractice(): void {
  const body = $('#practiceBody');
  const summary = $('#practiceSummary');
  const finishBtn = $<HTMLButtonElement>('#practiceFinishBtn');
  const titleEl = $('#practiceSessionTitle');
  const metaEl = $('#practiceSessionMeta');
  if (!body || !summary || !finishBtn || !titleEl || !metaEl) return;

  if (!app.practice.items.length) {
    titleEl.textContent = 'Luyện tập';
    metaEl.textContent = 'Chưa có câu hỏi nào được nạp.';
    body.classList.add('hidden');
    summary.classList.remove('hidden');
    summary.innerHTML =
      '<div class="card empty-state">Chưa có câu hỏi trong phiên luyện tập. Hãy chọn ngẫu nhiên hoặc lọc từ Ngân hàng câu hỏi.</div>';
    finishBtn.disabled = true;
    return;
  }

  const total = app.practice.items.length;
  const resultEntries = Object.values(app.practice.results);
  const answeredCount = resultEntries.length;
  const correctCount = resultEntries.filter((r) => r.correct).length;
  const wrongCount = answeredCount - correctCount;

  titleEl.textContent = app.practice.title;
  metaEl.textContent = `${total} câu hỏi · Đã kiểm tra ${answeredCount}/${total}`;
  finishBtn.disabled = app.practice.finished;

  if (app.practice.finished) {
    body.classList.add('hidden');
    summary.classList.remove('hidden');
    renderPracticeSummary();
    return;
  }

  body.classList.remove('hidden');
  summary.classList.add('hidden');

  const q = app.practice.items[app.practice.index];
  if (!q) return;

  const res = app.practice.results[q.id];
  const pendingChoice = app.practice.pending[q.id];
  const saved = app.state.saved.includes(q.id);
  const isLast = app.practice.index === total - 1;
  const chObj = app.chapters.find((c) => c.id === q.ch);
  const srcText = formatSourceText(q.source);

  const optionsHTML = q.o
    .map((optionText, idx) => {
      let cls = '';
      if (res) {
        if (idx === q.a) cls = 'correct';
        else if (idx === res.choice) cls = 'incorrect';
      } else if (idx === pendingChoice) {
        cls = 'selected';
      }

      return `
        <button type="button" class="option ${cls}" data-p-choice="${idx}" ${res ? 'disabled' : ''}>
          <span class="letter">${'ABCD'[idx]}</span>
          <span>${esc(optionText)}</span>
        </button>
      `;
    })
    .join('');

  const explanationHTML = res
    ? `
      <div class="feedback ${res.correct ? 'good' : 'bad'}">
        <span class="feedback-title">
          ${res.correct ? 'Chính xác' : 'Chưa chính xác'} · Đáp án đúng: ${'ABCD'[q.a]}
        </span>
        ${q.formula ? `<div class="feedback-formula">Công thức: ${esc(q.formula)}</div>` : ''}
        <div>${esc(q.why)}</div>
        ${srcText ? `<div class="feedback-source">${esc(srcText)}</div>` : ''}
      </div>
    `
    : '';

  const cardEl = $('#practiceQuestionCard');
  if (cardEl) {
    cardEl.innerHTML = `
      <div class="practice-head">
        <div class="practice-breadcrumb">
          <span class="chapter-num">Chương ${q.ch}</span>
          ${q.topic ? `<span>${esc(q.topic)}</span>` : chObj ? `<span>${esc(chObj.title)}</span>` : ''}
          <span class="tag ${diffTagClass(q.d)}">${q.d}</span>
          <span class="tag ${q.type === 'calculation' ? 'tag-calc' : ''}">
            ${q.type === 'calculation' ? 'CALCULATION' : 'CONCEPT'}
          </span>
          ${q.code ? `<span class="muted mono small">${esc(q.code)}</span>` : ''}
        </div>
        <div class="practice-q-index">Câu ${app.practice.index + 1} / ${total}</div>
      </div>

      <p class="practice-question-text">${esc(q.q)}</p>

      <div class="options">${optionsHTML}</div>

      ${explanationHTML}

      <div class="practice-actions">
        <div class="practice-actions-left">
          ${
            res
              ? '<button type="button" class="btn btn-outline btn-sm" id="practiceRetryBtn">↺ Làm lại câu này</button>'
              : '<button type="button" class="btn btn-primary btn-sm" id="practiceCheckBtn">Kiểm tra đáp án</button>'
          }
          <button type="button" class="save-question ${saved ? 'saved' : ''}" id="practiceSaveBtn">
            ${saved ? '★ Đã đánh dấu' : '☆ Đánh dấu ôn lại'}
          </button>
        </div>
        <div class="practice-actions-right">
          <button type="button" class="btn btn-outline btn-sm" id="practicePrevBtn" ${app.practice.index === 0 ? 'disabled' : ''}>
            ← Câu trước
          </button>
          ${
            isLast
              ? '<button type="button" class="btn btn-primary btn-sm" id="practiceNextFinishBtn">Hoàn thành phiên →</button>'
              : '<button type="button" class="btn btn-outline btn-sm" id="practiceNextBtn">Câu tiếp →</button>'
          }
        </div>
      </div>
    `;
  }

  const counterEl = $('#practiceCounter');
  if (counterEl) counterEl.textContent = `${answeredCount} / ${total}`;

  const barEl = $('#practiceProgressBar');
  if (barEl) barEl.style.width = `${total ? (answeredCount / total) * 100 : 0}%`;

  const corrEl = $('#practiceCorrectCount');
  if (corrEl) corrEl.textContent = String(correctCount);

  const wrongEl = $('#practiceWrongCount');
  if (wrongEl) wrongEl.textContent = String(wrongCount);

  const leftEl = $('#practiceLeftCount');
  if (leftEl) leftEl.textContent = String(total - answeredCount);

  const navGrid = $('#practiceNavGrid');
  if (navGrid) {
    navGrid.innerHTML = app.practice.items
      .map((item, idx) => {
        const r = app.practice.results[item.id];
        const classes = ['q-nav-btn'];
        if (idx === app.practice.index) classes.push('current');
        if (r) classes.push(r.correct ? 'is-correct' : 'is-wrong');
        return `<button type="button" class="${classes.join(' ')}" data-p-jump="${idx}">${idx + 1}</button>`;
      })
      .join('');
  }
}

export function finishPracticeSession(): void {
  if (!app.practice.items.length) return;

  const total = app.practice.items.length;
  const entries = Object.values(app.practice.results);
  const answered = entries.length;
  const correct = entries.filter((r) => r.correct).length;

  if (!app.practice.savedHistory && answered > 0) {
    app.state.history.push({
      mode: 'practice',
      date: new Date().toISOString(),
      scope: app.practice.title,
      correct,
      answered,
      total,
      score: Number(((correct / total) * 10).toFixed(2)),
    });
    app.practice.savedHistory = true;
    saveState();
  }

  app.practice.finished = true;
  renderPractice();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderPracticeSummary(): void {
  const summaryEl = $('#practiceSummary');
  if (!summaryEl) return;

  const total = app.practice.items.length;
  const entries = Object.values(app.practice.results);
  const answered = entries.length;
  const correct = entries.filter((r) => r.correct).length;
  const wrong = answered - correct;
  const unanswered = total - answered;
  const acc = answered ? Math.round((correct / answered) * 100) : 0;

  const reviewRows = app.practice.items
    .map((q, idx) => {
      const r = app.practice.results[q.id];
      const statusTag = !r
        ? '<span class="tag">Chưa làm</span>'
        : r.correct
          ? '<span class="tag tag-easy">Đúng</span>'
          : `<span class="tag tag-hard">Sai (Đáp án ${'ABCD'[q.a]})</span>`;

      return `
        <div class="summary-review-row">
          <span class="mono small muted">#${idx + 1}</span>
          <span class="q-snippet">${esc(q.q)}</span>
          ${statusTag}
          <button type="button" class="btn-link" data-summary-jump="${idx}">Xem câu</button>
        </div>
      `;
    })
    .join('');

  summaryEl.innerHTML = `
    <div class="card summary-card">
      <div class="section-header">
        <div>
          <h1>Kết quả phiên luyện tập</h1>
          <p class="muted">${esc(app.practice.title)} · Đã trả lời ${answered}/${total} câu</p>
        </div>
      </div>

      <div class="summary-grid">
        <div class="summary-box">
          <strong>${answered ? `${acc}%` : '—'}</strong>
          <span>Độ chính xác</span>
        </div>
        <div class="summary-box">
          <strong class="text-success">${correct}</strong>
          <span>Câu đúng</span>
        </div>
        <div class="summary-box">
          <strong class="text-danger">${wrong}</strong>
          <span>Câu sai</span>
        </div>
        <div class="summary-box">
          <strong>${unanswered}</strong>
          <span>Chưa trả lời</span>
        </div>
      </div>

      <div class="summary-actions">
        ${
          wrong > 0
            ? '<button type="button" class="btn btn-primary btn-sm" id="summaryRetryWrong">Luyện lại các câu sai</button>'
            : ''
        }
        <button type="button" class="btn btn-outline btn-sm" id="summaryBackToSession">Quay lại xem câu hỏi</button>
        <button type="button" class="btn btn-outline btn-sm" id="summaryNewRandom">Phiên ngẫu nhiên mới</button>
        <button type="button" class="btn btn-outline btn-sm" id="summaryGoDash">Về tổng quan</button>
      </div>

      <div class="summary-review-list">
        <h3>Chi tiết các câu trong phiên</h3>
        ${reviewRows}
      </div>
    </div>
  `;
}

export function bindPracticeEvents(deps: PracticeDeps): void {
  goFn = deps.go;

  $('#practiceNewRandom')?.addEventListener('click', () => startRandomPractice(20));
  $('#practiceFinishBtn')?.addEventListener('click', finishPracticeSession);

  $('#practiceNavGrid')?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-p-jump]');
    if (!btn) return;
    app.practice.index = Number(btn.dataset.pJump);
    renderPractice();
  });

  $('#practiceQuestionCard')?.addEventListener('click', (e) => {
    const q = app.practice.items[app.practice.index];
    if (!q) return;
    const target = e.target as HTMLElement | null;

    const choiceBtn = target?.closest<HTMLElement>('[data-p-choice]');
    if (choiceBtn) {
      if (app.practice.results[q.id]) return;
      app.practice.pending[q.id] = Number(choiceBtn.dataset.pChoice);
      renderPractice();
      return;
    }

    if (target?.closest('#practiceCheckBtn')) {
      const choice = app.practice.pending[q.id];
      if (!Number.isInteger(choice)) {
        toast('Hãy chọn một đáp án trước khi kiểm tra.');
        return;
      }
      const isCorrect = choice === q.a;
      delete app.practice.pending[q.id];
      app.practice.results[q.id] = { choice, correct: isCorrect };
      app.state.answers[q.id] = { choice, correct: isCorrect };
      saveState();
      renderPractice();
      return;
    }

    if (target?.closest('#practiceRetryBtn')) {
      delete app.practice.results[q.id];
      delete app.practice.pending[q.id];
      delete app.state.answers[q.id];
      saveState();
      renderPractice();
      toast('Đã làm sạch câu hỏi để bạn chọn lại.');
      return;
    }

    if (target?.closest('#practiceSaveBtn')) {
      const isSaved = app.state.saved.includes(q.id);
      app.state.saved = isSaved ? app.state.saved.filter((x) => x !== q.id) : [...app.state.saved, q.id];
      saveState();
      renderPractice();
      toast(isSaved ? 'Đã bỏ đánh dấu.' : 'Đã thêm vào danh sách ôn lại.');
      return;
    }

    if (target?.closest('#practicePrevBtn')) {
      if (app.practice.index > 0) {
        app.practice.index--;
        renderPractice();
      }
      return;
    }

    if (target?.closest('#practiceNextBtn')) {
      if (app.practice.index < app.practice.items.length - 1) {
        app.practice.index++;
        renderPractice();
      }
      return;
    }

    if (target?.closest('#practiceNextFinishBtn')) {
      finishPracticeSession();
    }
  });

  $('#practiceSummary')?.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null;
    const jumpBtn = target?.closest<HTMLElement>('[data-summary-jump]');
    if (jumpBtn) {
      app.practice.finished = false;
      app.practice.index = Number(jumpBtn.dataset.summaryJump);
      renderPractice();
      return;
    }

    if (target?.closest('#summaryRetryWrong')) {
      const wrongItems = app.practice.items.filter((q) => {
        const r = app.practice.results[q.id];
        return Boolean(r && !r.correct);
      });
      if (!wrongItems.length) return;
      startPracticeSession({
        title: `Làm lại câu sai (${wrongItems.length} câu)`,
        items: wrongItems,
        shuffle: false,
      });
      return;
    }

    if (target?.closest('#summaryBackToSession')) {
      app.practice.finished = false;
      renderPractice();
      return;
    }

    if (target?.closest('#summaryNewRandom')) {
      startRandomPractice(20);
      return;
    }

    if (target?.closest('#summaryGoDash')) {
      deps.go('dashboard');
    }
  });
}

import { app, BANK_PAGE_SIZE, saveState } from '../state';
import type { Question, ViewId } from '../types';
import { $, esc, toast } from '../utils';
import { questionHTML } from './questionCard';

export interface BankDeps {
  go: (view: ViewId) => void;
  startPracticeSession: (opts: { title: string; items: Question[]; shuffle?: boolean }) => void;
}

export function syncChapterFilters(): void {
  const select = $<HTMLSelectElement>('#chapterFilter');
  if (select) {
    const current = select.value;
    select.innerHTML =
      '<option value="all">Tất cả chương</option>' +
      app.chapters.map((c) => `<option value="${c.id}">Chương ${c.id}: ${esc(c.title)}</option>`).join('');
    if ([...select.options].some((o) => o.value === current)) {
      select.value = current;
    }
  }

  const fSelect = $<HTMLSelectElement>('#formulaChapter');
  if (fSelect) {
    const curF = fSelect.value;
    const fChs = [...new Set(app.formulas.map((f) => Number(f.ch)).filter(Boolean))].sort((a, b) => a - b);
    fSelect.innerHTML =
      '<option value="all">Tất cả chương</option>' +
      fChs.map((id) => `<option value="${id}">Chương ${id}</option>`).join('');
    if ([...fSelect.options].some((o) => o.value === curF)) {
      fSelect.value = curF;
    }
  }
}

export function syncTopicFilter(): void {
  const topicSelect = $<HTMLSelectElement>('#topicFilter');
  const chSelect = $<HTMLSelectElement>('#chapterFilter');
  if (!topicSelect || !chSelect) return;

  const chVal = chSelect.value;
  const currentTopic = topicSelect.value;
  const counts = new Map<string, number>();

  app.questions.forEach((q) => {
    if (chVal !== 'all' && String(q.ch) !== chVal) return;
    const t = (q.topic || '').trim();
    if (!t) return;
    counts.set(t, (counts.get(t) || 0) + 1);
  });

  const sortedTopics = [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0], 'vi'));
  topicSelect.innerHTML =
    '<option value="all">Tất cả chủ đề</option>' +
    sortedTopics
      .map(([topic, cnt]) => `<option value="${esc(topic)}">${esc(topic)} (${cnt})</option>`)
      .join('');

  topicSelect.value = counts.has(currentTopic) ? currentTopic : 'all';
}

export function resetBankFilters(chapterVal = 'all'): void {
  const chEl = $<HTMLSelectElement>('#chapterFilter');
  if (chEl) chEl.value = chapterVal;
  syncTopicFilter();
  const topicEl = $<HTMLSelectElement>('#topicFilter');
  const diffEl = $<HTMLSelectElement>('#difficultyFilter');
  const setEl = $<HTMLSelectElement>('#setFilter');
  const statusEl = $<HTMLSelectElement>('#statusFilter');
  const searchEl = $<HTMLInputElement>('#bankSearch');

  if (topicEl) topicEl.value = 'all';
  if (diffEl) diffEl.value = 'all';
  if (setEl) setEl.value = 'all';
  if (statusEl) statusEl.value = 'all';
  if (searchEl) searchEl.value = '';
  app.bankPage = 1;
}

export function getFilteredQuestions(): Question[] {
  const chapter = $<HTMLSelectElement>('#chapterFilter')?.value || 'all';
  const topic = $<HTMLSelectElement>('#topicFilter')?.value || 'all';
  const difficulty = $<HTMLSelectElement>('#difficultyFilter')?.value || 'all';
  const status = $<HTMLSelectElement>('#statusFilter')?.value || 'all';
  const set = $<HTMLSelectElement>('#setFilter')?.value || 'all';
  const query = ($<HTMLInputElement>('#bankSearch')?.value || '').trim().toLowerCase();

  return app.questions.filter((q) => {
    if (chapter !== 'all' && String(q.ch) !== chapter) return false;
    if (topic !== 'all' && (q.topic || '').trim() !== topic) return false;
    if (difficulty !== 'all' && q.d !== difficulty) return false;
    if (set !== 'all' && (set === 'core' ? q.type !== 'core' : q.type !== 'calculation')) {
      return false;
    }

    const answer = app.state.answers[q.id];
    if (status === 'unanswered' && answer) return false;
    if (status === 'correct' && !answer?.correct) return false;
    if (status === 'wrong' && (!answer || answer.correct)) return false;
    if (status === 'saved' && !app.state.saved.includes(q.id)) return false;

    if (query) {
      const hay = `${q.q} ${q.code || ''} ${q.topic || ''}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }

    return true;
  });
}

export function renderQuestions(): void {
  const list = getFilteredQuestions();
  const totalPages = Math.max(1, Math.ceil(list.length / BANK_PAGE_SIZE));
  if (app.bankPage > totalPages) app.bankPage = totalPages;
  if (app.bankPage < 1) app.bankPage = 1;

  const start = (app.bankPage - 1) * BANK_PAGE_SIZE;
  const pageItems = list.slice(start, start + BANK_PAGE_SIZE);

  const badge = $('#bankFilteredBadge');
  if (badge) badge.textContent = `${list.length} / ${app.questions.length} câu`;

  const practiceBtn = $<HTMLButtonElement>('#practiceFilteredBtn');
  if (practiceBtn) {
    practiceBtn.textContent = `Luyện tập bộ lọc này (${list.length} câu)`;
    practiceBtn.disabled = list.length === 0;
  }

  const listEl = $('#questionList');
  if (listEl) listEl.innerHTML = pageItems.map((q) => questionHTML(q, false)).join('');
  $('#emptyQuestions')?.classList.toggle('hidden', list.length > 0);
  renderBankPagination(totalPages);
}

function renderBankPagination(totalPages: number): void {
  const nav = $('#bankPagination');
  if (!nav) return;

  if (totalPages <= 1) {
    nav.classList.add('hidden');
    nav.innerHTML = '';
    return;
  }

  nav.classList.remove('hidden');
  const pages: Array<number | '...'> = [];
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - app.bankPage) <= 2) {
      pages.push(p);
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...');
    }
  }

  nav.innerHTML = [
    `<button type="button" class="page-btn" data-page="${app.bankPage - 1}" ${app.bankPage === 1 ? 'disabled' : ''}>‹ Trước</button>`,
    ...pages.map((p) =>
      p === '...'
        ? '<span class="muted small" style="padding:0 4px">…</span>'
        : `<button type="button" class="page-btn ${p === app.bankPage ? 'active' : ''}" data-page="${p}">${p}</button>`
    ),
    `<button type="button" class="page-btn" data-page="${app.bankPage + 1}" ${app.bankPage === totalPages ? 'disabled' : ''}>Sau ›</button>`,
  ].join('');
}

export function renderQuizStats(): void {
  const vals = Object.values(app.state.answers);
  const done = vals.length;
  const correct = vals.filter((x) => x.correct).length;
  const total = app.questions.length;
  const pct = total ? (done / total) * 100 : 0;

  const answeredEl = $('#quizAnswered');
  if (answeredEl) answeredEl.textContent = `Đã làm ${done} / ${total}`;

  const progressText = $('#quizProgressText');
  if (progressText) progressText.textContent = `Tiến độ: ${Math.round(pct)}%`;

  const scoreText = $('#quizScoreText');
  if (scoreText) scoreText.textContent = `Đúng ${correct} · Sai ${done - correct}`;

  const progressBar = $('#quizProgressBar');
  if (progressBar) progressBar.style.width = `${pct}%`;
}

export function bindBankEvents(deps: BankDeps): void {
  $('#chapterFilter')?.addEventListener('change', () => {
    syncTopicFilter();
    app.bankPage = 1;
    renderQuestions();
  });

  ['topicFilter', 'difficultyFilter', 'statusFilter', 'setFilter'].forEach((id) => {
    $(`#${id}`)?.addEventListener('change', () => {
      app.bankPage = 1;
      renderQuestions();
    });
  });

  $('#bankSearch')?.addEventListener('input', () => {
    app.bankPage = 1;
    renderQuestions();
  });

  $('#resetFilters')?.addEventListener('click', () => {
    resetBankFilters('all');
    renderQuestions();
  });

  $('#practiceFilteredBtn')?.addEventListener('click', () => {
    const list = getFilteredQuestions();
    if (!list.length) {
      toast('Không có câu hỏi phù hợp để luyện tập.');
      return;
    }

    const parts: string[] = [];
    const ch = $<HTMLSelectElement>('#chapterFilter')?.value || 'all';
    const topic = $<HTMLSelectElement>('#topicFilter')?.value || 'all';
    const diff = $<HTMLSelectElement>('#difficultyFilter')?.value || 'all';
    const set = $<HTMLSelectElement>('#setFilter')?.value || 'all';

    if (ch !== 'all') parts.push(`Chương ${ch}`);
    if (topic !== 'all') parts.push(topic);
    if (diff !== 'all') parts.push(diff);
    if (set === 'core') parts.push('CONCEPT');
    if (set === 'calculation') parts.push('CALCULATION');

    const label = parts.length ? parts.join(' · ') : 'Bộ lọc ngân hàng';
    deps.startPracticeSession({
      title: `${label} (${list.length} câu)`,
      items: list,
      shuffle: false,
    });
  });

  $('#clearFilteredAnswers')?.addEventListener('click', () => {
    const targets = getFilteredQuestions().filter((q) => Boolean(app.state.answers[q.id]));
    if (!targets.length) {
      toast('Không có câu nào đã trả lời trong bộ lọc hiện tại.');
      return;
    }
    if (!confirm(`Làm sạch đáp án đã chọn của ${targets.length} câu đang lọc để làm lại?`)) {
      return;
    }

    targets.forEach((q) => {
      delete app.state.answers[q.id];
      delete app.pendingChoices[q.id];
    });
    saveState();
    renderQuestions();
    toast(`Đã làm sạch ${targets.length} câu hỏi.`);
  });

  $('#clearAllAnswers')?.addEventListener('click', () => {
    const count = Object.keys(app.state.answers).length;
    if (!count) {
      toast('Chưa có câu trả lời nào cần xóa.');
      return;
    }
    if (!confirm(`Xóa toàn bộ ${count} đáp án đã trả lời để ôn lại từ đầu?`)) {
      return;
    }

    app.state.answers = {};
    app.pendingChoices = {};
    saveState();
    renderQuestions();
    toast(`Đã làm sạch toàn bộ ${count} câu hỏi.`);
  });

  $('#bankPagination')?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>('[data-page]');
    if (!btn || btn.disabled) return;
    app.bankPage = Number(btn.dataset.page);
    renderQuestions();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  $('#questionList')?.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null;
    const card = target?.closest<HTMLElement>('.question-card');
    if (!card) return;

    const id = Number(card.dataset.qid);
    const q = app.questions.find((item) => item.id === id);
    if (!q) return;

    const choiceBtn = target?.closest<HTMLElement>('[data-choice]');
    if (choiceBtn) {
      if (app.state.answers[id]) return;
      const choice = Number(choiceBtn.dataset.choice);
      app.pendingChoices[id] = choice;
      card.querySelectorAll('.option').forEach((btn) => btn.classList.remove('selected'));
      choiceBtn.classList.add('selected');
      card.dataset.selected = String(choice);
      return;
    }

    const statusVal = $<HTMLSelectElement>('#statusFilter')?.value || 'all';

    if (target?.closest('.confirm-answer')) {
      if (app.state.answers[id]) return;
      const choice = app.pendingChoices[id];
      if (!Number.isInteger(choice)) {
        toast('Hãy chọn một phương án trước khi kiểm tra.');
        return;
      }

      delete app.pendingChoices[id];
      app.state.answers[id] = { choice, correct: choice === q.a };
      saveState();

      if (statusVal === 'all') {
        card.outerHTML = questionHTML(q, false);
      } else {
        renderQuestions();
      }

      toast(choice === q.a ? 'Chính xác.' : 'Chưa chính xác. Xem giải thích bên dưới.');
      return;
    }

    if (target?.closest('[data-retry]')) {
      delete app.state.answers[id];
      delete app.pendingChoices[id];
      saveState();

      if (statusVal === 'all') {
        card.outerHTML = questionHTML(q, false);
      } else {
        renderQuestions();
      }

      toast('Đã làm sạch câu hỏi, bạn có thể chọn lại đáp án.');
      return;
    }

    if (target?.closest('[data-save]')) {
      const isSaved = app.state.saved.includes(id);
      app.state.saved = isSaved ? app.state.saved.filter((x) => x !== id) : [...app.state.saved, id];
      saveState();
      if (statusVal === 'saved') {
        renderQuestions();
      } else {
        card.outerHTML = questionHTML(q, false);
      }
      toast(isSaved ? 'Đã bỏ đánh dấu.' : 'Đã thêm vào danh sách ôn lại.');
    }
  });
}

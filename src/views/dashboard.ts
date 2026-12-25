import { app, saveState } from '../state';
import type { Question, ViewId } from '../types';
import { $, esc, formatDateTime, shuffleArr, toast } from '../utils';

export interface DashboardDeps {
  go: (view: ViewId) => void;
  startRandomPractice: (count?: number) => void;
  startPracticeSession: (opts: { title: string; items: Question[]; shuffle?: boolean }) => void;
  openBankForChapter: (chapterId: string) => void;
}

export function renderDashboard(): void {
  const vals = Object.values(app.state.answers);
  const done = vals.length;
  const correct = vals.filter((x) => x.correct).length;
  const wrong = done - correct;
  const total = app.questions.length;
  const pct = total ? (done / total) * 100 : 0;

  const setText = (sel: string, val: string | number): void => {
    const el = $(sel);
    if (el) el.textContent = String(val);
  };

  setText('#statTotalQuestions', total);
  setText('#statTotalChapters', app.chapters.length);
  setText('#statDone', done);
  setText('#statCorrect', correct);
  setText('#statWrong', wrong);
  setText('#statAccuracy', done ? `${Math.round((correct / done) * 100)}%` : '—');
  setText('#statSessions', app.state.history.length);
  setText('#statDonePct', `${Math.round(pct)}%`);

  const doneBar = $('#doneBar');
  if (doneBar) doneBar.style.width = `${pct}%`;

  setText('#dashboardChapterMeta', `${app.chapters.length} chương · ${total} câu hỏi`);
  setText('#sideUnansweredCount', Math.max(0, total - done));
  setText('#sideWrongCount', wrong);
  setText('#sideFormulaCount', app.formulas.length);

  const chapterProgress = $('#chapterProgress');
  if (chapterProgress) {
    if (!app.chapters.length) {
      chapterProgress.innerHTML =
        '<div class="empty-state">Môn này chưa có chương nào. Mở mục <strong>Quản lý môn</strong> để tạo prompt và nạp câu hỏi JSON vào thư mục môn.</div>';
    } else {
      chapterProgress.innerHTML = app.chapters
        .map((c) => {
          const qs = app.questions.filter((q) => q.ch === c.id);
          const answered = qs.filter((q) => Boolean(app.state.answers[q.id]));
          const chCorrect = answered.filter((q) => app.state.answers[q.id]?.correct).length;
          const chPct = qs.length ? (answered.length / qs.length) * 100 : 0;
          const accText = answered.length
            ? ` · Đúng ${Math.round((chCorrect / answered.length) * 100)}%`
            : '';

          const topicsBlock = c.topics.length
            ? `
              <details class="chapter-topics-details">
                <summary>Nội dung trọng tâm (${c.topics.length} chủ đề)</summary>
                <ul class="chapter-topics-list">
                  ${c.topics.map((t) => `<li>${esc(t)}</li>`).join('')}
                </ul>
              </details>
            `
            : '';

          return `
            <div class="chapter-item">
              <div class="chapter-top">
                <div class="chapter-title-wrap">
                  <div class="chapter-title-line">
                    <span class="chapter-num">Chương ${c.id}</span>
                    <span class="chapter-name">${esc(c.title)}</span>
                    <span class="tag">${qs.length} câu</span>
                  </div>
                  ${c.desc ? `<p class="chapter-desc">${esc(c.desc)}</p>` : ''}
                </div>
                <div class="chapter-actions">
                  <button type="button" class="btn btn-primary btn-sm" data-practice-ch="${c.id}">Luyện chương này</button>
                  <button type="button" class="btn btn-outline btn-sm" data-bank-ch="${c.id}">Xem ngân hàng</button>
                </div>
              </div>
              <div class="chapter-progress-row">
                <div class="progress-bar"><span style="width:${chPct}%"></span></div>
                <span class="chapter-stats-text mono">${answered.length}/${qs.length} (${Math.round(chPct)}%)${accText}</span>
              </div>
              ${topicsBlock}
            </div>
          `;
        })
        .join('');
    }
  }

  renderRecentSessions();
}

export function renderRecentSessions(): void {
  const container = $('#recentSessions');
  const clearBtn = $('#clearHistoryBtn');
  if (!container || !clearBtn) return;

  const history = [...app.state.history].reverse().slice(0, 10);
  clearBtn.classList.toggle('hidden', history.length === 0);

  if (!history.length) {
    container.innerHTML =
      '<div class="empty-state">Chưa có phiên luyện tập hoặc thi thử nào được hoàn thành.</div>';
    return;
  }

  const rows = history
    .map((item) => {
      const total = item.total || 0;
      const correct = item.correct || 0;
      const acc = total ? Math.round((correct / total) * 100) : 0;
      const kind = item.mode === 'practice' ? 'Luyện tập' : 'Thi thử';
      const scoreBadge =
        item.mode === 'practice'
          ? `<span class="badge ${acc >= 70 ? 'badge-success' : acc >= 50 ? 'badge-primary' : 'badge-danger'}">${acc}%</span>`
          : `<span class="badge ${item.score >= 7 ? 'badge-success' : item.score >= 5 ? 'badge-primary' : 'badge-danger'}">${Number(item.score || 0).toFixed(1)}/10</span>`;

      return `
        <tr>
          <td class="mono muted">${formatDateTime(item.date)}</td>
          <td>
            <span class="tag">${kind}</span>
            <span>${esc(item.scope || 'Tổng hợp')}</span>
          </td>
          <td class="mono">${correct}/${total} đúng</td>
          <td>${scoreBadge}</td>
        </tr>
      `;
    })
    .join('');

  container.innerHTML = `
    <div class="table-wrap">
      <table class="session-table">
        <thead>
          <tr>
            <th>Thời gian</th>
            <th>Phạm vi</th>
            <th>Kết quả</th>
            <th>Đánh giá</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

export function bindDashboardEvents(deps: DashboardDeps): void {
  $('#chapterProgress')?.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null;
    const practiceBtn = target?.closest<HTMLElement>('[data-practice-ch]');
    if (practiceBtn) {
      const chId = Number(practiceBtn.dataset.practiceCh);
      const ch = app.chapters.find((c) => c.id === chId);
      const items = app.questions.filter((q) => q.ch === chId);
      if (!items.length) {
        toast('Chương này chưa có câu hỏi.');
        return;
      }
      deps.startPracticeSession({
        title: `Chương ${chId}: ${ch ? ch.title : ''}`,
        items,
        shuffle: false,
      });
      return;
    }

    const bankBtn = target?.closest<HTMLElement>('[data-bank-ch]');
    if (bankBtn?.dataset.bankCh) {
      deps.openBankForChapter(bankBtn.dataset.bankCh);
    }
  });

  $('#clearHistoryBtn')?.addEventListener('click', () => {
    if (!confirm('Xóa lịch sử các phiên luyện tập và thi thử gần đây?')) return;
    app.state.history = [];
    saveState();
    toast('Đã xóa lịch sử phiên học.');
  });

  $('#quickRandomPractice')?.addEventListener('click', () => deps.startRandomPractice(20));
  $('#sideRandomPractice')?.addEventListener('click', () => deps.startRandomPractice(20));

  $('#sideUnansweredPractice')?.addEventListener('click', () => {
    const pool = app.questions.filter((q) => !app.state.answers[q.id]);
    if (!pool.length) {
      toast('Bạn đã làm hết tất cả câu hỏi trong ngân hàng.');
      return;
    }
    deps.startPracticeSession({
      title: 'Luyện câu chưa làm',
      items: shuffleArr(pool).slice(0, 20),
      shuffle: false,
    });
  });

  $('#sideWrongPractice')?.addEventListener('click', () => {
    const pool = app.questions.filter((q) => {
      const ans = app.state.answers[q.id];
      return Boolean(ans && !ans.correct);
    });
    if (!pool.length) {
      toast('Hiện không có câu làm sai nào cần ôn lại.');
      return;
    }
    deps.startPracticeSession({
      title: `Ôn lại câu làm sai (${pool.length} câu)`,
      items: pool,
      shuffle: true,
    });
  });
}

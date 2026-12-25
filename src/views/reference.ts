import { app } from '../state';
import { $, esc } from '../utils';

export function renderFormulas(): void {
  const grid = $('#formulaGrid');
  if (!grid) return;

  const query = ($<HTMLInputElement>('#formulaSearch')?.value || '').toLowerCase();
  const chapter = $<HTMLSelectElement>('#formulaChapter')?.value || 'all';

  const list = app.formulas.filter(
    (f) =>
      (chapter === 'all' || String(f.ch) === chapter) &&
      `${f.name} ${f.f} ${f.desc}`.toLowerCase().includes(query)
  );

  grid.innerHTML =
    list
      .map(
        (f) => `
          <article class="formula-card">
            <div class="formula-card-top">
              <h3>${esc(f.name)}</h3>
              <span class="tag">Chương ${f.ch}</span>
            </div>
            <div class="formula">${esc(f.f)}</div>
            <p>${esc(f.desc)}</p>
          </article>
        `
      )
      .join('') || '<div class="card empty-state">Không tìm thấy công thức phù hợp.</div>';
}

export function renderEssays(): void {
  const listEl = $('#essayList');
  if (!listEl) return;

  if (!app.essays.length) {
    listEl.innerHTML =
      '<div class="card empty-state">Môn này chưa có dàn ý tự luận. Bạn có thể dùng mục Quản lý môn để tạo gợi ý tự luận bằng AI.</div>';
    return;
  }

  listEl.innerHTML = app.essays
    .map(
      (e) => `
        <article class="essay-card">
          <button type="button" class="essay-toggle">
            <span class="chapter-num">Chương ${e.ch}</span>
            <span>
              <b>${esc(e.title)}</b>
              <small>${esc(e.level)} · Gợi ý triển khai</small>
            </span>
            <span class="arrow">›</span>
          </button>
          <div class="essay-body">
            <strong>Gợi ý cấu trúc bài làm</strong>
            <ol>${e.outline.map((item) => `<li>${esc(item)}</li>`).join('')}</ol>
          </div>
        </article>
      `
    )
    .join('');
}

export function bindReferenceEvents(): void {
  $('#formulaSearch')?.addEventListener('input', renderFormulas);
  $('#formulaChapter')?.addEventListener('change', renderFormulas);

  $('#essayList')?.addEventListener('click', (e) => {
    const toggle = (e.target as HTMLElement | null)?.closest('.essay-toggle');
    if (toggle?.parentElement) {
      toggle.parentElement.classList.toggle('open');
    }
  });
}

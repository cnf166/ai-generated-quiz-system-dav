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
      .join('') ||
    '<div class="card empty-state">Môn này chưa có công thức phù hợp. Bạn có thể tạo và nạp bảng công thức ở mục Quản lý môn.</div>';
}

export function bindReferenceEvents(): void {
  $('#formulaSearch')?.addEventListener('input', renderFormulas);
  $('#formulaChapter')?.addEventListener('change', renderFormulas);
}

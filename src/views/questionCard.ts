import { app } from '../state';
import type { Question } from '../types';
import { diffTagClass, esc, formatSourceText } from '../utils';

export function questionHTML(q: Question, exam = false): string {
  const saved = app.state.saved.includes(q.id);
  const bankAnswer = app.state.answers[q.id];
  const examAnswer = app.examAnswers[q.id];
  const pending = !exam && !bankAnswer ? app.pendingChoices[q.id] : undefined;
  const locked = Boolean(bankAnswer) && !exam;
  const srcText = formatSourceText(q.source);

  const optionsHTML = q.o
    .map((optionText, idx) => {
      let cls = '';
      if (bankAnswer && !exam) {
        if (idx === q.a) cls = 'correct';
        else if (idx === bankAnswer.choice) cls = 'incorrect';
      } else if (examAnswer && exam && idx === examAnswer.choice) {
        cls = 'selected';
      } else if (!exam && !bankAnswer && idx === pending) {
        cls = 'selected';
      }

      return `
        <button type="button" class="option ${cls}" data-choice="${idx}" ${locked ? 'disabled' : ''}>
          <span class="letter">${'ABCD'[idx]}</span>
          <span>${esc(optionText)}</span>
        </button>
      `;
    })
    .join('');

  const actionsHTML = exam
    ? '<span class="muted small">Chọn một đáp án</span>'
    : `
        <div class="question-actions-left">
          ${
            bankAnswer
              ? `<button type="button" class="btn btn-outline btn-sm retry-question" data-retry="${q.id}">↺ Làm lại câu này</button>`
              : '<button type="button" class="btn btn-primary btn-sm confirm-answer">Kiểm tra đáp án</button>'
          }
        </div>
        <button type="button" class="save-question ${saved ? 'saved' : ''}" data-save="${q.id}">
          ${saved ? '★ Đã đánh dấu' : '☆ Đánh dấu ôn lại'}
        </button>
      `;

  const feedbackHTML =
    bankAnswer && !exam
      ? `
          <div class="feedback ${bankAnswer.correct ? 'good' : 'bad'}">
            <span class="feedback-title">
              ${bankAnswer.correct ? 'Chính xác' : 'Chưa chính xác'} · Đáp án đúng: ${'ABCD'[q.a]}
            </span>
            ${q.formula ? `<div class="feedback-formula">Công thức: ${esc(q.formula)}</div>` : ''}
            <div>${esc(q.why)}</div>
            ${srcText ? `<div class="feedback-source">${esc(srcText)}</div>` : ''}
          </div>
        `
      : '';

  return `
    <article class="question-card" data-qid="${q.id}"${Number.isInteger(pending) ? ` data-selected="${pending}"` : ''}>
      <div class="question-meta">
        <span class="q-number">Câu ${q.id}${q.code ? ` · ${esc(q.code)}` : ''}</span>
        <span class="tag">Chương ${q.ch}</span>
        ${q.topic ? `<span class="tag">${esc(q.topic)}</span>` : ''}
        <span class="tag ${diffTagClass(q.d)}">${q.d}</span>
        <span class="tag ${q.type === 'calculation' ? 'tag-calc' : ''}">
          ${q.type === 'calculation' ? 'CALCULATION' : 'CONCEPT'}
        </span>
        ${saved ? '<span class="tag tag-saved">Đã đánh dấu</span>' : ''}
      </div>
      <p class="question-text">${esc(q.q)}</p>
      <div class="options">${optionsHTML}</div>
      <div class="question-actions">${actionsHTML}</div>
      ${feedbackHTML}
    </article>
  `;
}

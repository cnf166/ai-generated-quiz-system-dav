import type { DifficultyLabel, QuestionSource } from './types';

export function $<T extends HTMLElement = HTMLElement>(selector: string): T | null {
  return document.querySelector<T>(selector);
}

export function $$<T extends HTMLElement = HTMLElement>(selector: string): T[] {
  return [...document.querySelectorAll<T>(selector)];
}

export function esc(str: unknown): string {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function padNum(n: number | string, width: number): string {
  return String(Math.max(1, Number(n) || 1)).padStart(width, '0');
}

export function slugifyVi(str: string): string {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

export function shuffleArr<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export function formatDateTime(isoStr: string): string {
  try {
    return new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(isoStr));
  } catch {
    return '—';
  }
}

export function formatTimer(seconds: number): string {
  const safe = Math.max(0, seconds);
  const m = String(Math.floor(safe / 60)).padStart(2, '0');
  const s = String(safe % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export function formatSourceText(source: QuestionSource | null | undefined): string {
  if (!source) return '';
  const parts: string[] = [];
  if (source.chapter) parts.push(`Chương ${source.chapter}`);
  if (Array.isArray(source.pages) && source.pages.length) {
    parts.push(`trang ${source.pages.join(', ')}`);
  }
  return parts.length ? `Nguồn tham chiếu: ${parts.join(', ')}` : '';
}

export function diffTagClass(d: DifficultyLabel): string {
  if (d === 'Dễ') return 'tag-easy';
  if (d === 'Khó') return 'tag-hard';
  return 'tag-medium';
}

let toastTimer: number | null = null;

export function toast(message: string): void {
  const el = $('#toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('show');
  if (toastTimer !== null) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove('show'), 2200);
}

export function downloadJsonFile(filename: string, dataObj: unknown): void {
  const blob = new Blob([`${JSON.stringify(dataObj, null, 2)}\n`], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

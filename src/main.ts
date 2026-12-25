import { detectServerAndSubjects, fetchSubjectContent, normalizeBank } from './api';
import { app, registerStateSavedListener, setActiveSubjectId } from './state';
import { loadExamConfig, loadStudyState } from './storage';
import type { ViewId } from './types';
import { $, $$, toast } from './utils';
import {
  bindBankEvents,
  renderQuestions,
  renderQuizStats,
  resetBankFilters,
  syncChapterFilters,
} from './views/bank';
import { bindDashboardEvents, renderDashboard } from './views/dashboard';
import { bindExamEvents, clearExamTimer, renderExamConfig } from './views/exam';
import { bindMigrateEvents, renderPromptPreview, renderSubjectHeader } from './views/migrate';
import {
  bindPracticeEvents,
  renderPractice,
  startPracticeSession,
  startRandomPractice,
} from './views/practice';
import { bindReferenceEvents, renderEssays, renderFormulas } from './views/reference';

const VALID_VIEWS: readonly ViewId[] = [
  'dashboard',
  'practice',
  'bank',
  'exam',
  'tearsheet',
  'essay',
  'migrate',
];

function go(view: ViewId): void {
  app.activeView = view;
  $$('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${view}`));
  $$<HTMLElement>('.nav-link').forEach((b) => b.classList.toggle('active', b.dataset.view === view));

  const nav = $('.main-nav');
  nav?.classList.remove('open');
  $('#mobileMenu')?.setAttribute('aria-expanded', 'false');

  if (view === 'dashboard') renderDashboard();
  if (view === 'practice') {
    if (!app.practice.items.length && app.questions.length) {
      startRandomPractice(20);
      return;
    }
    renderPractice();
  }
  if (view === 'bank') renderQuestions();
  if (view === 'exam') renderExamConfig();
  if (view === 'tearsheet') renderFormulas();
  if (view === 'essay') renderEssays();
  if (view === 'migrate') {
    renderPromptPreview();
    renderSubjectHeader();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function switchSubject(slug: string): Promise<void> {
  clearExamTimer();
  app.examSet = [];
  app.examAnswers = {};
  app.pendingChoices = {};
  app.bankPage = 1;
  app.practice = {
    title: '',
    items: [],
    index: 0,
    results: {},
    pending: {},
    finished: false,
    savedHistory: false,
  };

  setActiveSubjectId(slug);

  try {
    const { subjChapters, subjFormulas, subjEssays, rawBank } = await fetchSubjectContent(slug);
    app.chapters = subjChapters;
    app.formulas = subjFormulas;
    app.essays = subjEssays;
    app.questions = normalizeBank(rawBank);
  } catch (err) {
    console.error(err);
    app.chapters = [];
    app.formulas = [];
    app.essays = [];
    app.questions = [];
    toast('Không tải được dữ liệu môn học.');
  }

  app.state = loadStudyState(app.activeSubjectId);
  app.examConfig = loadExamConfig(app.activeSubjectId, app.chapters);

  $('#examWorkspace')?.classList.add('hidden');
  $('#examResult')?.classList.add('hidden');
  $('#examIntro')?.classList.remove('hidden');

  syncChapterFilters();
  resetBankFilters('all');

  renderSubjectHeader();
  renderPromptPreview();
  renderDashboard();
  renderFormulas();
  renderQuestions();
  renderEssays();
  renderQuizStats();
  renderExamConfig();

  if (app.activeView === 'practice') {
    if (app.questions.length) {
      startRandomPractice(20);
    } else {
      renderPractice();
    }
  }
}

function bindGlobalEvents(): void {
  $$<HTMLElement>('.nav-link').forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = btn.dataset.view as ViewId | undefined;
      if (view && VALID_VIEWS.includes(view)) go(view);
    });
  });

  $$<HTMLElement>('[data-go]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = btn.dataset.go as ViewId | undefined;
      if (view && VALID_VIEWS.includes(view)) go(view);
    });
  });

  $('.brand')?.addEventListener('click', (e) => {
    e.preventDefault();
    go('dashboard');
  });

  $('#mobileMenu')?.addEventListener('click', () => {
    const nav = $('.main-nav');
    if (!nav) return;
    const open = nav.classList.toggle('open');
    $('#mobileMenu')?.setAttribute('aria-expanded', String(open));
  });

  $('#subjectSwitcher')?.addEventListener('change', async (e) => {
    const select = e.target as HTMLSelectElement;
    const val = select.value;
    if (val === '__manage__') {
      select.value = app.activeSubjectId;
      go('migrate');
      return;
    }
    await switchSubject(val);
  });
}

async function initApp(): Promise<void> {
  registerStateSavedListener(() => {
    renderDashboard();
    renderQuizStats();
  });

  bindGlobalEvents();
  bindDashboardEvents({
    go,
    startRandomPractice,
    startPracticeSession,
    openBankForChapter: (chapterId) => {
      resetBankFilters(chapterId);
      go('bank');
    },
  });
  bindPracticeEvents({ go });
  bindBankEvents({ go, startPracticeSession });
  bindExamEvents({
    go,
    resetBankAndOpen: () => {
      resetBankFilters('all');
      go('bank');
    },
  });
  bindReferenceEvents();
  bindMigrateEvents({ switchSubject });

  await detectServerAndSubjects();
  await switchSubject(app.activeSubjectId);

  const hashView = location.hash.replace('#', '') as ViewId;
  if (VALID_VIEWS.includes(hashView) && hashView !== 'dashboard') {
    go(hashView);
  }
}

void initApp();

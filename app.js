// --- Course Data ---

let chapters = [
  {
    id: 1,
    title: 'Tổng quan quản trị tài chính doanh nghiệp',
    desc: 'Vai trò, nguyên lý và mục tiêu của quản trị tài chính.',
    topics: [
      'Tài chính doanh nghiệp và quản trị tài chính doanh nghiệp',
      'Ba quyết định tài chính: đầu tư, tài trợ và quản lý vốn lưu động',
      'Các loại hình doanh nghiệp',
      'Tầm quan trọng của dòng tiền',
      'Mục tiêu quản trị tài chính và vấn đề đại diện',
    ],
  },
  {
    id: 2,
    title: 'Báo cáo tài chính',
    desc: 'Đọc, hiểu và phân tích các báo cáo tài chính cơ bản.',
    topics: [
      'Bảng cân đối kế toán: tài sản, nợ phải trả và vốn chủ sở hữu',
      'Báo cáo thu nhập và các chỉ tiêu lợi nhuận',
      'Thuế: thuế suất biên và thuế suất trung bình',
      'Vốn luân chuyển ròng (NWC)',
      'Dòng tiền dưới góc độ tài chính: OCF, NCS, change in NWC, CFFA',
    ],
  },
  {
    id: 3,
    title: 'Phân tích báo cáo tài chính',
    desc: 'Chuẩn hóa báo cáo, phân tích tỷ số và mô hình tăng trưởng.',
    topics: [
      'Báo cáo tài chính theo tỷ trọng (common-size statements)',
      'Nhóm tỷ số thanh khoản, hoạt động, đòn bẩy và sinh lợi',
      'Đồng nhất thức Dupont',
      'Các mô hình tài chính và EFN',
      'Tài trợ từ bên ngoài, IGR và SGR',
    ],
  },
  {
    id: 4,
    title: 'Phương pháp định giá dòng tiền chiết khấu (DCF)',
    desc: 'Giá trị thời gian của tiền và định giá các dòng tiền.',
    topics: [
      'Giá trị hiện tại (PV) và giá trị tương lai (FV)',
      'Lãi đơn, lãi kép và các kỳ ghép lãi',
      'Niên kim thông thường và niên kim đầu kỳ',
      'Dòng tiền vĩnh cửu và dòng tiền tăng trưởng',
      'Lãi suất công bố, EAR và ghép lãi liên tục',
    ],
  },
  {
    id: 5,
    title: 'NPV và các quy tắc đầu tư khác',
    desc: 'Đánh giá dự án và lựa chọn giữa các phương án đầu tư.',
    topics: [
      'Giá trị hiện tại thuần (NPV) và nguyên tắc quyết định',
      'Thời gian thu hồi vốn và thu hồi vốn có chiết khấu',
      'Tỷ suất sinh lợi nội tại (IRR) và các vấn đề của IRR',
      'Chỉ số khả năng sinh lợi (PI)',
      'So sánh dự án loại trừ lẫn nhau và phân tích dòng tiền tăng thêm',
    ],
  },
];

let questions = [];

const formulas = [
  {
    ch: 2,
    name: 'Phương trình kế toán',
    f: 'Assets = Liabilities + Equity',
    desc: 'Tổng tài sản bằng tổng nợ phải trả cộng vốn chủ sở hữu.',
  },
  {
    ch: 2,
    name: 'Vốn luân chuyển ròng',
    f: 'NWC = Current Assets − Current Liabilities',
    desc: 'Chênh lệch giữa tài sản ngắn hạn và nợ ngắn hạn.',
  },
  {
    ch: 2,
    name: 'Thu nhập ròng',
    f: 'NI = Revenue − Expenses',
    desc: 'Thu nhập ròng bằng tổng doanh thu trừ tổng chi phí.',
  },
  {
    ch: 2,
    name: 'Dòng tiền hoạt động',
    f: 'OCF = EBIT + Depreciation − Taxes',
    desc: 'Cách tính OCF thường dùng trong tài chính doanh nghiệp.',
  },
  {
    ch: 2,
    name: 'Chi tiêu vốn ròng',
    f: 'NCS = Ending NFA − Beginning NFA + Depreciation',
    desc: 'NFA là tài sản cố định ròng.',
  },
  {
    ch: 2,
    name: 'Dòng tiền từ tài sản',
    f: 'CFFA = OCF − NCS − Change in NWC',
    desc: 'Dòng tiền tạo ra từ tài sản của doanh nghiệp.',
  },
  {
    ch: 2,
    name: 'Dòng tiền cho chủ nợ',
    f: 'CF to Creditors = Interest − Net New Borrowing',
    desc: 'Net new borrowing là nợ dài hạn cuối kỳ trừ đầu kỳ.',
  },
  {
    ch: 2,
    name: 'Dòng tiền cho cổ đông',
    f: 'CF to Stockholders = Dividends − Net New Equity',
    desc: 'Net new equity là vốn cổ phần phát hành mới trừ mua lại.',
  },
  {
    ch: 3,
    name: 'Tỷ số thanh toán hiện hành',
    f: 'CR = Current Assets / Current Liabilities',
    desc: 'Đo lường khả năng thanh toán nghĩa vụ ngắn hạn.',
  },
  {
    ch: 3,
    name: 'Tỷ số thanh toán nhanh',
    f: 'QR = (CA − Inventory) / CL',
    desc: 'Loại hàng tồn kho khỏi tài sản ngắn hạn.',
  },
  {
    ch: 3,
    name: 'Vòng quay hàng tồn kho',
    f: 'Inventory Turnover = COGS / Average Inventory',
    desc: 'Số vòng hàng tồn kho luân chuyển trong kỳ.',
  },
  {
    ch: 3,
    name: 'Số ngày lưu kho',
    f: 'DSI = 365 / Inventory Turnover',
    desc: 'Số ngày bình quân hàng tồn kho nằm trong kho.',
  },
  {
    ch: 3,
    name: 'Biên lợi nhuận',
    f: 'Profit Margin = Net Income / Sales',
    desc: 'Tỷ lệ lợi nhuận ròng trên doanh thu.',
  },
  {
    ch: 3,
    name: 'ROA',
    f: 'ROA = Net Income / Total Assets',
    desc: 'Tỷ suất sinh lợi trên tổng tài sản.',
  },
  {
    ch: 3,
    name: 'ROE',
    f: 'ROE = Net Income / Equity',
    desc: 'Tỷ suất sinh lợi trên vốn chủ sở hữu.',
  },
  {
    ch: 3,
    name: 'Dupont cơ bản',
    f: 'ROE = Profit Margin × Asset Turnover × Equity Multiplier',
    desc: 'Phân rã ROE thành biên lợi nhuận, vòng quay tài sản và đòn bẩy.',
  },
  {
    ch: 3,
    name: 'Tỷ lệ tăng trưởng nội tại',
    f: 'IGR = (ROA × b) / (1 − ROA × b)',
    desc: 'b là tỷ lệ lợi nhuận giữ lại; giả định không phát hành vốn mới và không vay nợ mới.',
  },
  {
    ch: 3,
    name: 'Tỷ lệ tăng trưởng bền vững',
    f: 'SGR = (ROE × b) / (1 − ROE × b)',
    desc: 'Công thức có mẫu số phản ánh tăng trưởng khi duy trì cấu trúc vốn.',
  },
  {
    ch: 4,
    name: 'Giá trị hiện tại',
    f: 'PV = FV / (1 + r)ⁿ',
    desc: 'Chiết khấu dòng tiền tương lai về thời điểm hiện tại.',
  },
  {
    ch: 4,
    name: 'Giá trị tương lai',
    f: 'FV = PV × (1 + r)ⁿ',
    desc: 'Tính giá trị khoản tiền sau n kỳ ghép lãi.',
  },
  {
    ch: 4,
    name: 'Lãi suất hiệu dụng năm',
    f: 'EAR = (1 + APR/m)^m − 1',
    desc: 'm là số lần ghép lãi trong một năm.',
  },
  {
    ch: 4,
    name: 'Ghép lãi liên tục',
    f: 'FV = PV × e^(r×t)  |  PV = FV × e^(−r×t)',
    desc: 'Dùng khi lãi được ghép liên tục.',
  },
  {
    ch: 4,
    name: 'Niên kim thông thường',
    f: 'PV = C × [1 − 1/(1+r)ⁿ] / r',
    desc: 'Dòng tiền bằng nhau, trả vào cuối mỗi kỳ.',
  },
  {
    ch: 4,
    name: 'Dòng tiền vĩnh cửu',
    f: 'PV = C / r',
    desc: 'Dòng tiền cố định, phát sinh vô hạn và khoản đầu tiên vào cuối kỳ kế tiếp.',
  },
  {
    ch: 4,
    name: 'Dòng tiền vĩnh cửu tăng trưởng',
    f: 'PV = C₁ / (r − g)',
    desc: 'Điều kiện: r > g; C₁ là dòng tiền kỳ tiếp theo.',
  },
  {
    ch: 5,
    name: 'Giá trị hiện tại thuần',
    f: 'NPV = −C₀ + Σ [Cₜ / (1+r)ᵗ]',
    desc: 'Chấp nhận dự án độc lập nếu NPV > 0.',
  },
  {
    ch: 5,
    name: 'Chỉ số khả năng sinh lợi',
    f: 'PI = PV of Future Cash Flows / Initial Investment',
    desc: 'Với dự án độc lập, PI > 1 tương ứng NPV > 0.',
  },
  {
    ch: 5,
    name: 'Tỷ suất sinh lợi nội tại',
    f: '0 = −C₀ + Σ [Cₜ / (1+IRR)ᵗ]',
    desc: 'IRR là mức lãi suất làm NPV bằng 0.',
  },
  {
    ch: 5,
    name: 'Thời gian thu hồi vốn',
    f: 'Payback = thời điểm dòng tiền tích lũy ≥ vốn đầu tư ban đầu',
    desc: 'Không chiết khấu dòng tiền; bỏ qua dòng tiền sau thời điểm hoàn vốn.',
  },
];

const essays = [
  {
    ch: 1,
    title: 'Trình bày ba quyết định cơ bản của quản trị tài chính doanh nghiệp.',
    level: 'Lý thuyết',
    outline: [
      'Quyết định đầu tư: lựa chọn tài sản/dự án dài hạn; phân tích lợi ích, chi phí và rủi ro.',
      'Quyết định tài trợ: lựa chọn cơ cấu nợ và vốn chủ sở hữu để tài trợ cho đầu tư.',
      'Quản lý vốn lưu động: quản lý tiền, khoản phải thu, hàng tồn kho và nghĩa vụ ngắn hạn.',
      'Liên hệ tác động của từng quyết định tới dòng tiền và giá trị doanh nghiệp.',
    ],
  },
  {
    ch: 2,
    title: 'Phân biệt lợi nhuận kế toán và dòng tiền dưới góc độ tài chính.',
    level: 'Phân tích',
    outline: [
      'Nêu cơ sở ghi nhận doanh thu/chi phí và nguyên tắc dồn tích.',
      'Giải thích vì sao doanh thu ghi nhận chưa chắc đã thu tiền; chi phí chưa chắc đã chi tiền ngay.',
      'Phân biệt lợi nhuận ròng với OCF và dòng tiền từ tài sản.',
      'Đưa ví dụ bán chịu hoặc khấu hao để làm rõ khác biệt.',
    ],
  },
  {
    ch: 3,
    title: 'Trình bày ý nghĩa của phân tích tỷ số tài chính và các nhóm tỷ số thường dùng.',
    level: 'Lý thuyết',
    outline: [
      'Mục đích: đánh giá thanh khoản, hiệu quả hoạt động, đòn bẩy và khả năng sinh lợi.',
      'Nêu công thức/ý nghĩa của tỷ số thanh khoản.',
      'Nêu tỷ số hoạt động và khả năng sử dụng tài sản.',
      'Nêu tỷ số đòn bẩy và tỷ số sinh lợi; lưu ý cần so sánh theo thời gian/ngành.',
    ],
  },
  {
    ch: 4,
    title: 'Giải thích giá trị thời gian của tiền và nguyên tắc chiết khấu dòng tiền.',
    level: 'Phân tích',
    outline: [
      'Một đồng hôm nay có giá trị khác một đồng trong tương lai do khả năng sinh lợi và rủi ro.',
      'Phân biệt PV và FV; nêu vai trò của lãi suất và số kỳ.',
      'Trình bày lãi kép và nguyên tắc quy đổi các dòng tiền về cùng một thời điểm.',
      'Nêu ý nghĩa của lãi suất chiết khấu/chi phí cơ hội.',
    ],
  },
  {
    ch: 5,
    title: 'So sánh NPV, IRR và thời gian thu hồi vốn trong thẩm định dự án.',
    level: 'So sánh',
    outline: [
      'Định nghĩa và quy tắc chấp nhận của NPV.',
      'Định nghĩa IRR; nêu các vấn đề có thể gặp như nhiều IRR hoặc xung đột xếp hạng.',
      'Trình bày payback và payback có chiết khấu; nêu hạn chế.',
      'Kết luận vì sao NPV thường được ưu tiên khi mục tiêu là tối đa hóa giá trị doanh nghiệp.',
    ],
  },
];

// --- Helpers & State ---

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const esc = (str) =>
  String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const STORE = 'qttcdn-study-v2';
const EXAM_CFG_STORE = 'qttcdn-exam-cfg-v1';

let state = loadState();
let examConfig = loadExamConfig();
let activeView = 'dashboard';

let examTimer = null;
let examRemaining = 5400;
let examSet = [];
let examAnswers = {};
let pendingChoices = {};
let activeExamMeta = null;

function loadState() {
  const fallback = { answers: {}, saved: [], examCount: 0, history: [] };
  try {
    return JSON.parse(localStorage.getItem(STORE)) || fallback;
  } catch {
    return fallback;
  }
}

function saveState() {
  try {
    localStorage.setItem(STORE, JSON.stringify(state));
  } catch {}
  renderDashboard();
  renderQuizStats();
}

function loadExamConfig() {
  const defaults = {
    count: 30,
    minutes: 90,
    scope: 'all',
    chapters: [1],
    difficulties: [],
    type: 'all',
  };

  try {
    const raw = JSON.parse(localStorage.getItem(EXAM_CFG_STORE));
    if (!raw || typeof raw !== 'object') return defaults;

    return {
      count: Math.max(1, Number(raw.count) || 30),
      minutes: Math.max(1, Math.min(240, Number(raw.minutes) || 90)),
      scope: raw.scope === 'custom' ? 'custom' : 'all',
      chapters: Array.isArray(raw.chapters)
        ? raw.chapters.map(Number).filter((n) => chapters.some((c) => c.id === n))
        : [1],
      difficulties: Array.isArray(raw.difficulties)
        ? raw.difficulties.filter((d) => ['Dễ', 'Trung bình', 'Khó'].includes(d))
        : [],
      type: ['all', 'core', 'calculation'].includes(raw.type) ? raw.type : 'all',
    };
  } catch {
    return defaults;
  }
}

function saveExamConfig() {
  try {
    localStorage.setItem(EXAM_CFG_STORE, JSON.stringify(examConfig));
  } catch {}
}

function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2200);
}

// --- Navigation & Theme ---

function go(view) {
  activeView = view;
  $$('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${view}`));
  $$('.nav-link').forEach((b) => b.classList.toggle('active', b.dataset.view === view));
  $('.main-nav').classList.remove('open');

  if (view === 'dashboard') renderDashboard();
  if (view === 'quiz') renderQuestions();
  if (view === 'tearsheet') renderFormulas();
  if (view === 'overview') renderChapters();
  if (view === 'essay') renderEssays();
  if (view === 'exam') renderExamConfig();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

$$('.nav-link').forEach((btn) => {
  btn.addEventListener('click', () => go(btn.dataset.view));
});

$$('[data-go]').forEach((btn) => {
  btn.addEventListener('click', () => go(btn.dataset.go));
});

$('.brand')?.addEventListener('click', (e) => {
  e.preventDefault();
  go('dashboard');
});

$('#mobileMenu').addEventListener('click', () => {
  $('.main-nav').classList.toggle('open');
});

$('#themeBtn').addEventListener('click', () => {
  document.body.classList.toggle('light');
  try {
    localStorage.setItem('qttcdn-theme', document.body.classList.contains('light') ? 'light' : 'dark');
  } catch {}
});

try {
  if (localStorage.getItem('qttcdn-theme') === 'light') {
    document.body.classList.add('light');
  }
} catch {}

// --- Dashboard, Chapters, Formulas & Essays ---

function renderDashboard() {
  const vals = Object.values(state.answers);
  const done = vals.length;
  const correct = vals.filter((x) => x.correct).length;
  const total = questions.length;

  $('#statDone').innerHTML = `${done}<span> / ${total}</span>`;
  $('#doneBar').style.width = `${total ? (done / total) * 100 : 0}%`;
  $('#statAccuracy').textContent = done ? `${Math.round((correct / done) * 100)}%` : '—';
  $('#statExams').innerHTML = `${state.examCount}<span> lần</span>`;
  $('#todayLabel').textContent = new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
    .format(new Date())
    .toUpperCase();

  $('#chapterProgress').innerHTML = chapters
    .map((c) => {
      const qs = questions.filter((q) => q.ch === c.id);
      const answeredCount = qs.filter((q) => state.answers[q.id]).length;
      const pct = qs.length ? (answeredCount / qs.length) * 100 : 0;

      return `
        <div class="chapter-row">
          <div class="chapter-number">0${c.id}</div>
          <div class="chapter-info">
            <b>${esc(c.title)}</b>
            <small>${answeredCount}/${qs.length} câu đã làm · ${c.topics.length} chủ đề</small>
            <div class="progress-track"><span style="width:${pct}%"></span></div>
          </div>
          <div class="chapter-percent">${Math.round(pct)}%</div>
        </div>
      `;
    })
    .join('');
}

function renderChapters() {
  $('#contentChapters').innerHTML = chapters
    .map(
      (c) => `
        <article class="content-card">
          <div class="content-card-head">
            <div class="chapter-number">0${c.id}</div>
            <div>
              <h3>${esc(c.title)}</h3>
              <p>${esc(c.desc)}</p>
            </div>
          </div>
          <ul class="topic-list">
            ${c.topics.map((t) => `<li>${esc(t)}</li>`).join('')}
          </ul>
        </article>
      `
    )
    .join('');
}

function renderFormulas() {
  const query = ($('#formulaSearch')?.value || '').toLowerCase();
  const chapter = $('#formulaChapter')?.value || 'all';

  const list = formulas.filter(
    (f) =>
      (chapter === 'all' || String(f.ch) === chapter) &&
      `${f.name} ${f.f} ${f.desc}`.toLowerCase().includes(query)
  );

  $('#formulaGrid').innerHTML =
    list
      .map(
        (f) => `
          <article class="formula-card">
            <div class="formula-card-top">
              <h3>${esc(f.name)}</h3>
              <span class="formula-tag">CHAPTER ${f.ch}</span>
            </div>
            <div class="formula">${esc(f.f)}</div>
            <p>${esc(f.desc)}</p>
          </article>
        `
      )
      .join('') || '<div class="empty-state">Không tìm thấy công thức phù hợp.</div>';
}

$('#formulaSearch').addEventListener('input', renderFormulas);
$('#formulaChapter').addEventListener('change', renderFormulas);

function renderEssays() {
  $('#essayList').innerHTML = essays
    .map(
      (e) => `
        <article class="essay-card">
          <button class="essay-toggle">
            <span class="chapter-number">0${e.ch}</span>
            <span>
              <b>${esc(e.title)}</b>
              <small>${esc(e.level)} · Gợi ý triển khai</small>
            </span>
            <span class="arrow">›</span>
          </button>
          <div class="essay-body">
            <b>Gợi ý cấu trúc bài làm</b>
            <ol>${e.outline.map((item) => `<li>${esc(item)}</li>`).join('')}</ol>
          </div>
        </article>
      `
    )
    .join('');
}

$('#essayList').addEventListener('click', (e) => {
  const toggle = e.target.closest('.essay-toggle');
  if (toggle) toggle.parentElement.classList.toggle('open');
});

// --- Quiz Practice ---

function getFilteredQuestions() {
  const chapter = $('#chapterFilter').value;
  const difficulty = $('#difficultyFilter').value;
  const status = $('#statusFilter').value;
  const set = $('#setFilter').value;

  return questions.filter((q) => {
    if (chapter !== 'all' && String(q.ch) !== chapter) return false;
    if (difficulty !== 'all' && q.d !== difficulty) return false;
    if (set !== 'all' && (set === 'core' ? q.type !== 'core' : q.type !== 'calculation')) {
      return false;
    }

    const answer = state.answers[q.id];
    if (status === 'unanswered') return !answer;
    if (status === 'correct') return Boolean(answer?.correct);
    if (status === 'wrong') return Boolean(answer && !answer.correct);
    return true;
  });
}

function renderQuestions() {
  const list = getFilteredQuestions();
  $('#questionList').innerHTML = list.map((q) => questionHTML(q, false)).join('');
  $('#emptyQuestions').classList.toggle('hidden', list.length > 0);
}

function questionHTML(q, exam = false) {
  const saved = state.saved.includes(q.id);
  const answer = exam ? examAnswers[q.id] : state.answers[q.id];
  const pending = !exam && !answer ? pendingChoices[q.id] : undefined;
  const locked = Boolean(answer) && !exam;
  const diffClass = q.d === 'Dễ' ? 'easy' : q.d === 'Khó' ? 'hard' : 'medium';

  const optionsHTML = q.o
    .map((optionText, idx) => {
      let cls = '';
      if (answer && !exam) {
        if (idx === q.a) cls = 'correct';
        else if (idx === answer.choice) cls = 'incorrect';
      } else if (answer && exam && idx === answer.choice) {
        cls = 'selected';
      } else if (!exam && !answer && idx === pending) {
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
    ? '<span class="muted">Chọn một đáp án</span>'
    : `
        ${
          answer
            ? `<button type="button" class="secondary-btn retry-question" data-retry="${q.id}">↺ Làm lại câu này</button>`
            : '<button type="button" class="primary-btn confirm-answer">✓ Xác nhận</button>'
        }
        <button type="button" class="save-question ${saved ? 'saved' : ''}" data-save="${q.id}">
          ${saved ? '★ Đã lưu' : '☆ Đánh dấu ôn lại'}
        </button>
      `;

  const feedbackHTML =
    answer && !exam
      ? `
          <div class="feedback ${answer.correct ? 'good' : 'bad'}">
            <b>${answer.correct ? 'Chính xác' : 'Chưa chính xác'} · Đáp án ${'ABCD'[q.a]}</b>
            ${q.formula ? `<div class="feedback-formula">Công thức: ${esc(q.formula)}</div>` : ''}
            ${esc(q.why)}
            ${q.note ? `<br><b>Lưu ý kiểm tra dữ liệu:</b> ${esc(q.note)}` : ''}
          </div>
        `
      : '';

  return `
    <article class="question-card" data-qid="${q.id}"${Number.isInteger(pending) ? ` data-selected="${pending}"` : ''}>
      <div class="question-meta">
        <span class="q-number">Câu ${q.id}${q.code ? ` · ${esc(q.code)}` : ''}</span>
        <span class="pill">Chương ${q.ch}</span>
        <span class="pill ${diffClass}">${q.d}</span>
        <span class="pill source">${q.type === 'calculation' ? 'Tính toán' : 'Kiến thức'}</span>
        ${saved ? '<span class="pill" style="color:var(--amber)">Đã đánh dấu</span>' : ''}
      </div>
      <p class="question-text">${esc(q.q)}</p>
      <div class="options">${optionsHTML}</div>
      <div class="question-actions">${actionsHTML}</div>
      ${feedbackHTML}
    </article>
  `;
}

function renderQuizStats() {
  const vals = Object.values(state.answers);
  const done = vals.length;
  const correct = vals.filter((x) => x.correct).length;
  const total = questions.length;
  const pct = total ? (done / total) * 100 : 0;

  $('#quizAnswered').textContent = `${done} / ${total}`;
  $('#quizProgressText').textContent = `Tiến độ ${Math.round(pct)}%`;
  $('#quizScoreText').textContent = `Đúng ${correct} · Sai ${done - correct}`;
  $('#quizProgressBar').style.width = `${pct}%`;
}

['chapterFilter', 'difficultyFilter', 'statusFilter', 'setFilter'].forEach((id) => {
  $(`#${id}`).addEventListener('change', renderQuestions);
});

$('#resetFilters').addEventListener('click', () => {
  ['chapterFilter', 'difficultyFilter', 'statusFilter', 'setFilter'].forEach((id) => {
    $(`#${id}`).value = 'all';
  });
  renderQuestions();
});

$('#clearFilteredAnswers').addEventListener('click', () => {
  const targets = getFilteredQuestions().filter((q) => state.answers[q.id]);
  if (!targets.length) {
    toast('Không có câu nào đã trả lời trong bộ lọc hiện tại.');
    return;
  }
  if (!confirm(`Làm sạch đáp án đã chọn của ${targets.length} câu đang hiển thị để làm lại?`)) {
    return;
  }

  targets.forEach((q) => {
    delete state.answers[q.id];
    delete pendingChoices[q.id];
  });
  saveState();
  renderQuestions();
  toast(`Đã làm sạch ${targets.length} câu hỏi.`);
});

$('#clearAllAnswers').addEventListener('click', () => {
  const count = Object.keys(state.answers).length;
  if (!count) {
    toast('Chưa có câu trả lời nào cần xóa.');
    return;
  }
  if (!confirm(`Xóa toàn bộ ${count} đáp án đã trả lời để ôn lại từ đầu?`)) {
    return;
  }

  state.answers = {};
  pendingChoices = {};
  saveState();
  renderQuestions();
  toast(`Đã làm sạch toàn bộ ${count} câu hỏi.`);
});

$('#questionList').addEventListener('click', (e) => {
  const card = e.target.closest('.question-card');
  if (!card) return;

  const id = Number(card.dataset.qid);
  const q = questions.find((item) => item.id === id);
  if (!q) return;

  const choiceBtn = e.target.closest('[data-choice]');
  if (choiceBtn) {
    if (state.answers[id]) return;
    const choice = Number(choiceBtn.dataset.choice);
    pendingChoices[id] = choice;
    card.querySelectorAll('.option').forEach((btn) => btn.classList.remove('selected'));
    choiceBtn.classList.add('selected');
    card.dataset.selected = String(choice);
    return;
  }

  if (e.target.closest('.confirm-answer')) {
    if (state.answers[id]) return;
    const choice = pendingChoices[id];
    if (!Number.isInteger(choice)) {
      toast('Hãy chọn một phương án trước khi xác nhận.');
      return;
    }

    delete pendingChoices[id];
    state.answers[id] = { choice, correct: choice === q.a };
    saveState();

    if ($('#statusFilter').value === 'all') {
      card.outerHTML = questionHTML(q, false);
    } else {
      renderQuestions();
    }

    toast(choice === q.a ? 'Đã ghi nhận câu trả lời đúng.' : 'Đã lưu kết quả. Hãy xem lời giải.');
    return;
  }

  if (e.target.closest('[data-retry]')) {
    delete state.answers[id];
    delete pendingChoices[id];
    saveState();

    if ($('#statusFilter').value === 'all') {
      card.outerHTML = questionHTML(q, false);
    } else {
      renderQuestions();
    }

    toast('Đã làm sạch câu hỏi, bạn có thể chọn lại đáp án.');
    return;
  }

  if (e.target.closest('[data-save]')) {
    const isSaved = state.saved.includes(id);
    state.saved = isSaved ? state.saved.filter((x) => x !== id) : [...state.saved, id];
    saveState();
    card.outerHTML = questionHTML(q, false);
    toast(isSaved ? 'Đã bỏ đánh dấu.' : 'Đã thêm vào danh sách ôn lại.');
  }
});

// --- Mock Exam ---

function getExamPool(cfg = examConfig) {
  return questions.filter((q) => {
    if (cfg.scope === 'custom' && !cfg.chapters.includes(q.ch)) return false;
    if (cfg.difficulties.length && !cfg.difficulties.includes(q.d)) return false;
    if (cfg.type !== 'all' && q.type !== cfg.type) return false;
    return true;
  });
}

function formatScopeSummary(cfg = examConfig) {
  if (cfg.scope === 'all') return 'Tổng hợp tất cả chương';
  const sorted = [...cfg.chapters].sort((a, b) => a - b);
  return sorted.length ? `Chương ${sorted.join(', ')}` : 'Chưa chọn chương';
}

function formatDiffSummary(cfg = examConfig) {
  return cfg.difficulties.length ? cfg.difficulties.join(' · ') : 'Tổng hợp mức độ';
}

function formatTypeSummary(cfg = examConfig) {
  if (cfg.type === 'core') return 'Kiến thức';
  if (cfg.type === 'calculation') return 'Tính toán';
  return 'Tất cả dạng';
}

function renderExamConfig() {
  const pool = getExamPool();
  const requested = Math.max(1, Math.min(500, Number(examConfig.count) || 1));
  const actual = Math.min(requested, pool.length);
  const mins = Math.max(1, Math.min(240, Number(examConfig.minutes) || 1));

  $$('#examScopeGroup [data-scope]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.scope === examConfig.scope);
  });

  const picker = $('#examChapterPicker');
  if (picker) {
    picker.classList.toggle('hidden', examConfig.scope !== 'custom');
    const baseWithoutCh = questions.filter(
      (q) =>
        (!examConfig.difficulties.length || examConfig.difficulties.includes(q.d)) &&
        (examConfig.type === 'all' || q.type === examConfig.type)
    );

    picker.innerHTML = chapters
      .map((c) => {
        const cnt = baseWithoutCh.filter((q) => q.ch === c.id).length;
        const active = examConfig.chapters.includes(c.id);
        return `
          <button type="button" class="cfg-chapter-chip ${active ? 'active' : ''}" data-exam-ch="${c.id}">
            <span>Chương ${c.id}</span>
            <small>${cnt} câu</small>
          </button>
        `;
      })
      .join('');
  }

  $$('#examDiffGroup [data-diff]').forEach((btn) => {
    const d = btn.dataset.diff;
    const active = d === 'all' ? examConfig.difficulties.length === 0 : examConfig.difficulties.includes(d);
    btn.classList.toggle('active', active);
  });

  $$('#examTypeGroup [data-type]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.type === examConfig.type);
  });

  const countInput = $('#examCountInput');
  const timeInput = $('#examTimeInput');
  if (countInput && document.activeElement !== countInput) countInput.value = requested;
  if (timeInput && document.activeElement !== timeInput) timeInput.value = mins;

  $$('#examCountPresets [data-count]').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.count) === requested);
  });

  $$('#examTimePresets [data-time]').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.time) === mins);
  });

  $('#examFactCount').textContent = actual;
  $('#examFactTime').textContent = `${mins}'`;
  $('#examFactPool').textContent = pool.length;
  $('#examArtMin').textContent = mins;
  $('#examArtScope').textContent =
    examConfig.scope === 'all'
      ? 'TỔNG HỢP'
      : examConfig.chapters.length === 1
        ? `CHƯƠNG ${examConfig.chapters[0]}`
        : `${examConfig.chapters.length} CHƯƠNG`;
  $('#examArtCount').textContent = `${actual} CÂU`;
  $('#examEyebrow').textContent = `MOCK EXAM · ${mins} PHÚT · ${
    examConfig.scope === 'all' ? 'TỔNG HỢP' : 'THEO CHƯƠNG'
  }`;

  const hint = $('#examPoolHint');
  const startBtn = $('#startExam');

  if (!questions.length) {
    hint.className = 'cfg-pool-hint warn';
    hint.textContent = 'Đang tải ngân hàng câu hỏi...';
    startBtn.disabled = true;
  } else if (examConfig.scope === 'custom' && !examConfig.chapters.length) {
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
    hint.textContent = `Kho câu hỏi khớp bộ lọc hiện có ${pool.length} câu (ít hơn ${requested} câu yêu cầu). Hệ thống sẽ tạo đề tối đa ${pool.length} câu.`;
    startBtn.disabled = false;
  } else {
    hint.className = 'cfg-pool-hint';
    hint.textContent = `Sẵn sàng lấy ngẫu nhiên ${actual}/${pool.length} câu · ${formatScopeSummary()} · ${formatDiffSummary()} · ${formatTypeSummary()}.`;
    startBtn.disabled = false;
  }
}

function showExamIntro() {
  clearInterval(examTimer);
  examSet = [];
  $('#examWorkspace').classList.add('hidden');
  $('#examResult').classList.add('hidden');
  $('#examIntro').classList.remove('hidden');
  renderExamConfig();
}

$('#examIntro').addEventListener('click', (e) => {
  const scopeBtn = e.target.closest('[data-scope]');
  if (scopeBtn) {
    examConfig.scope = scopeBtn.dataset.scope;
    if (examConfig.scope === 'custom' && !examConfig.chapters.length) {
      examConfig.chapters = [chapters[0]?.id || 1];
    }
    saveExamConfig();
    renderExamConfig();
    return;
  }

  const chBtn = e.target.closest('[data-exam-ch]');
  if (chBtn) {
    const ch = Number(chBtn.dataset.examCh);
    examConfig.chapters = examConfig.chapters.includes(ch)
      ? examConfig.chapters.filter((x) => x !== ch)
      : [...examConfig.chapters, ch];
    saveExamConfig();
    renderExamConfig();
    return;
  }

  const diffBtn = e.target.closest('[data-diff]');
  if (diffBtn) {
    const d = diffBtn.dataset.diff;
    if (d === 'all') {
      examConfig.difficulties = [];
    } else {
      examConfig.difficulties = examConfig.difficulties.includes(d)
        ? examConfig.difficulties.filter((x) => x !== d)
        : [...examConfig.difficulties, d];
      if (examConfig.difficulties.length === 3) examConfig.difficulties = [];
    }
    saveExamConfig();
    renderExamConfig();
    return;
  }

  const typeBtn = e.target.closest('[data-type]');
  if (typeBtn) {
    examConfig.type = typeBtn.dataset.type;
    saveExamConfig();
    renderExamConfig();
    return;
  }

  const countBtn = e.target.closest('[data-count]');
  if (countBtn) {
    examConfig.count = Number(countBtn.dataset.count);
    $('#examCountInput').value = examConfig.count;
    saveExamConfig();
    renderExamConfig();
    return;
  }

  const timeBtn = e.target.closest('[data-time]');
  if (timeBtn) {
    examConfig.minutes = Number(timeBtn.dataset.time);
    $('#examTimeInput').value = examConfig.minutes;
    saveExamConfig();
    renderExamConfig();
  }
});

$('#examCountInput').addEventListener('input', (e) => {
  const v = parseInt(e.target.value, 10);
  if (Number.isFinite(v) && v >= 1) {
    examConfig.count = Math.min(500, v);
    saveExamConfig();
    renderExamConfig();
  }
});

$('#examCountInput').addEventListener('blur', (e) => {
  const v = Math.max(1, Math.min(500, parseInt(e.target.value, 10) || 30));
  examConfig.count = v;
  e.target.value = v;
  saveExamConfig();
  renderExamConfig();
});

$('#examTimeInput').addEventListener('input', (e) => {
  const v = parseInt(e.target.value, 10);
  if (Number.isFinite(v) && v >= 1) {
    examConfig.minutes = Math.min(240, v);
    saveExamConfig();
    renderExamConfig();
  }
});

$('#examTimeInput').addEventListener('blur', (e) => {
  const v = Math.max(1, Math.min(240, parseInt(e.target.value, 10) || 90));
  examConfig.minutes = v;
  e.target.value = v;
  saveExamConfig();
  renderExamConfig();
});

function shuffleArr(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTimer(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function startExam() {
  if (!questions.length) {
    toast('Chưa tải được ngân hàng câu hỏi.');
    return;
  }
  if (examConfig.scope === 'custom' && !examConfig.chapters.length) {
    toast('Hãy chọn ít nhất 1 chương.');
    return;
  }

  const pool = getExamPool();
  if (!pool.length) {
    toast('Không có câu hỏi phù hợp với bộ lọc hiện tại.');
    return;
  }

  const count = Math.min(Math.max(1, Number(examConfig.count) || 30), pool.length);
  const mins = Math.max(1, Math.min(240, Number(examConfig.minutes) || 90));

  examSet = shuffleArr(pool).slice(0, count);
  examAnswers = {};
  examRemaining = mins * 60;
  activeExamMeta = {
    count: examSet.length,
    minutes: mins,
    scope: formatScopeSummary(),
    diff: formatDiffSummary(),
    type: formatTypeSummary(),
  };

  $('#examIntro').classList.add('hidden');
  $('#examResult').classList.add('hidden');
  $('#examWorkspace').classList.remove('hidden');
  $('#examWorkspace').innerHTML = `
    <div class="exam-work-head">
      <div>
        <b>ĐỀ THI THỬ · ${activeExamMeta.count} CÂU (${activeExamMeta.minutes} PHÚT)</b>
        <div class="muted">${activeExamMeta.scope} · ${activeExamMeta.diff} · ${activeExamMeta.type}</div>
      </div>
      <div class="exam-work-right">
        <button type="button" class="secondary-btn" id="cancelExam">← Cấu hình lại</button>
        <div>
          <small class="muted">THỜI GIAN CÒN LẠI</small>
          <div class="timer" id="examTimer">${formatTimer(examRemaining)}</div>
        </div>
      </div>
    </div>
    <div class="exam-questions">${examSet.map((q) => questionHTML(q, true)).join('')}</div>
    <div class="exam-submit-row">
      <span class="muted" id="examProgress">0 / ${examSet.length} câu đã chọn</span>
      <button class="primary-btn" id="submitExam">Nộp bài thi →</button>
    </div>
  `;

  $('#examWorkspace').scrollIntoView({ behavior: 'smooth' });
  clearInterval(examTimer);

  const warnAt = Math.min(300, Math.ceil(examRemaining * 0.2));
  examTimer = setInterval(() => {
    examRemaining--;
    const timerEl = $('#examTimer');
    if (timerEl) {
      timerEl.textContent = formatTimer(Math.max(0, examRemaining));
      if (examRemaining <= warnAt) timerEl.classList.add('warning');
    }
    if (examRemaining <= 0) finishExam();
  }, 1000);
}

$('#startExam').addEventListener('click', startExam);

$('#examWorkspace').addEventListener('click', (e) => {
  if (e.target.closest('#cancelExam')) {
    if (!Object.keys(examAnswers).length || confirm('Hủy bài thi hiện tại và quay lại màn hình cấu hình?')) {
      showExamIntro();
    }
    return;
  }

  const card = e.target.closest('.question-card');
  const choiceBtn = e.target.closest('[data-choice]');
  if (choiceBtn && card) {
    const id = Number(card.dataset.qid);
    const choice = Number(choiceBtn.dataset.choice);
    examAnswers[id] = { choice };

    card.querySelectorAll('.option').forEach((btn) => {
      btn.classList.toggle('selected', Number(btn.dataset.choice) === choice);
    });
    $('#examProgress').textContent = `${Object.keys(examAnswers).length} / ${examSet.length} câu đã chọn`;
    return;
  }

  if (e.target.closest('#submitExam')) {
    if (!confirm('Bạn chắc chắn muốn nộp bài?')) return;
    finishExam();
  }
});

function finishExam() {
  if (!examSet.length) return;
  clearInterval(examTimer);

  const correct = examSet.filter((q) => examAnswers[q.id]?.choice === q.a).length;
  const answered = Object.keys(examAnswers).length;
  const score = (correct / examSet.length) * 10;
  const meta = activeExamMeta || {
    count: examSet.length,
    minutes: examConfig.minutes,
    scope: formatScopeSummary(),
    diff: formatDiffSummary(),
    type: formatTypeSummary(),
  };

  state.examCount++;
  state.history.push({
    date: new Date().toISOString(),
    correct,
    answered,
    total: examSet.length,
    minutes: meta.minutes,
    scope: meta.scope,
    score: Number(score.toFixed(2)),
  });

  examSet.forEach((q) => {
    if (examAnswers[q.id]) {
      state.answers[q.id] = {
        choice: examAnswers[q.id].choice,
        correct: examAnswers[q.id].choice === q.a,
      };
    }
  });
  saveState();

  $('#examWorkspace').classList.add('hidden');
  $('#examResult').classList.remove('hidden');
  $('#examResult').innerHTML = `
    <div class="exam-result-card">
      <p class="eyebrow">EXAM COMPLETED · ${meta.minutes} PHÚT</p>
      <h2>Kết quả bài thi</h2>
      <p class="muted">${meta.scope} · ${meta.diff} · ${meta.type}</p>
      <div class="result-score">
        ${score.toFixed(1)}<small style="font-size:15px;color:var(--muted)"> / 10</small>
      </div>
      <div class="result-breakdown">
        <span><b>${correct}</b><small>ĐÚNG</small></span>
        <span><b>${examSet.length - correct}</b><small>SAI / BỎ TRỐNG</small></span>
        <span><b>${answered}/${examSet.length}</b><small>ĐÃ TRẢ LỜI</small></span>
      </div>
      <p class="muted">Kết quả các câu đã chọn đã được đồng bộ vào tiến độ ôn tập.</p>
      <div class="exam-result-actions">
        <button class="primary-btn" id="reviewExam">Xem lại câu hỏi</button>
        <button class="secondary-btn" id="againExam">Làm đề khác (cùng cấu hình)</button>
        <button class="secondary-btn" id="reconfigExam">Cấu hình đề mới</button>
      </div>
    </div>
  `;

  examSet = [];
}

$('#examResult').addEventListener('click', (e) => {
  if (e.target.id === 'reviewExam') {
    go('quiz');
    $('#chapterFilter').value = 'all';
    $('#statusFilter').value = 'all';
    renderQuestions();
  }
  if (e.target.id === 'againExam') startExam();
  if (e.target.id === 'reconfigExam') showExamIntro();
});

// --- Data Loading ---

function loadFallbackScript(src) {
  return new Promise((resolve, reject) => {
    if (Array.isArray(window.QUESTION_BANK)) return resolve(window.QUESTION_BANK);

    const script = document.createElement('script');
    script.src = src;
    script.onload = () =>
      Array.isArray(window.QUESTION_BANK)
        ? resolve(window.QUESTION_BANK)
        : reject(new Error('Dữ liệu fallback không hợp lệ'));
    script.onerror = () => reject(new Error(`Không tải được ${src}`));
    document.head.appendChild(script);
  });
}

function syncChapterFilters() {
  const select = $('#chapterFilter');
  if (!select) return;

  const current = select.value;
  select.innerHTML =
    '<option value="all">Tất cả chương</option>' +
    chapters.map((c) => `<option value="${c.id}">Chương ${c.id}</option>`).join('');

  if ([...select.options].some((o) => o.value === current)) {
    select.value = current;
  }
}

function normalizeBank(bank) {
  return bank.map((q, idx) => ({
    id: idx + 1,
    code: q.id || `Q${idx + 1}`,
    ch: Number(q.ch ?? q.chapter ?? q.source?.chapter ?? 1),
    d: q.difficulty === 'EASY' ? 'Dễ' : q.difficulty === 'HARD' ? 'Khó' : 'Trung bình',
    type: String(q.type || '').toLowerCase() === 'calculation' ? 'calculation' : 'core',
    q: q.question || q.q || '',
    o: Array.isArray(q.options) ? q.options.map((x) => (typeof x === 'string' ? x : x.text)) : q.o || [],
    a:
      typeof q.correctAnswer === 'string'
        ? 'ABCD'.indexOf(q.correctAnswer.trim().toUpperCase())
        : Number(q.a),
    formula: q.explanation?.formula || '',
    why: Array.isArray(q.explanation?.solution) ? q.explanation.solution.join(' ') : q.why || '',
    topic: q.topic || '',
    source: q.source || null,
  }));
}

async function fetchChapterBank() {
  let chIds = chapters.map((c) => c.id);

  try {
    const chRes = await fetch('./data/chapters.json', { cache: 'no-store' });
    if (chRes.ok) {
      const chMeta = await chRes.json();
      if (Array.isArray(chMeta) && chMeta.length) {
        const prevMap = new Map(chapters.map((c) => [c.id, c]));
        chapters = chMeta.map((c) => {
          const id = Number(c.id);
          const prev = prevMap.get(id);
          return {
            id,
            title: c.title || prev?.title || `Chương ${id}`,
            desc: c.desc ?? prev?.desc ?? '',
            topics: Array.isArray(c.topics) ? c.topics : prev?.topics || [],
          };
        });

        chIds = chapters.map((c) => c.id);
        examConfig.chapters = examConfig.chapters.filter((id) => chIds.includes(id));
        if (examConfig.scope === 'custom' && !examConfig.chapters.length && chIds.length) {
          examConfig.chapters = [chIds[0]];
        }
        syncChapterFilters();
      }
    }
  } catch {}

  const results = await Promise.all(
    chIds.map(async (id) => {
      const path = `./data/questions_chapter_${id}.json`;
      const res = await fetch(path, { cache: 'no-store' });
      if (!res.ok) return { id, missing: true, items: [] };

      try {
        const items = await res.json();
        if (!Array.isArray(items)) {
          return {
            id,
            error: `File data/questions_chapter_${id}.json không đúng dạng danh sách [ ... ].`,
            items: [],
          };
        }
        return {
          id,
          items: items.map((q) => ({ ...q, chapter: q.chapter ?? q.ch ?? id })),
        };
      } catch {
        return {
          id,
          error: `Lỗi cú pháp JSON ở file data/questions_chapter_${id}.json.`,
          items: [],
        };
      }
    })
  );

  const parseErr = results.find((r) => r.error);
  const loaded = results.flatMap((r) => r.items);

  if (parseErr) toast(parseErr.error);
  if (loaded.length) return loaded;
  if (parseErr) throw new Error(parseErr.error);
  return null;
}

async function loadQuestionBank() {
  renderDashboard();
  renderChapters();
  renderFormulas();
  renderEssays();
  renderQuizStats();
  renderExamConfig();

  try {
    let bank = null;

    if (location.protocol === 'file:') {
      bank = await loadFallbackScript('./data/questions.js');
    } else {
      try {
        bank = await fetchChapterBank();
      } catch (chErr) {
        console.error(chErr);
      }

      if (!bank) {
        try {
          const response = await fetch('./data/questions.json', { cache: 'no-store' });
          if (!response.ok) throw new Error('Không đọc được data/questions.json');
          bank = await response.json();
        } catch {
          bank = await loadFallbackScript('./data/questions.js');
        }
      }
    }

    questions = normalizeBank(bank);
    syncChapterFilters();
    renderDashboard();
    renderChapters();
    renderFormulas();
    renderQuestions();
    renderEssays();
    renderQuizStats();
    renderExamConfig();
  } catch (err) {
    console.error(err);
    toast('Không tải được ngân hàng câu hỏi. Hãy chạy website bằng start.bat hoặc start.sh.');
  }
}

loadQuestionBank();

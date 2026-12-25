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

let formulas = [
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

let essays = [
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

const LEGACY_STORE = 'qttcdn-study-v2';
const ACTIVE_SUBJECT_KEY = 'dav-quiz-active-subject';
const BROWSER_SUBJECTS_KEY = 'dav-quiz-browser-subjects-v1';
const BANK_PAGE_SIZE = 25;

const DEFAULT_SUBJECT_META = {
  id: 'qttcdn',
  name: 'Quản trị tài chính doanh nghiệp (QTTCDN)',
  shortName: 'QTTCDN',
  desc: 'Ôn tập trắc nghiệm Quản trị tài chính doanh nghiệp theo 5 chương.',
};
const DEFAULT_CHAPTERS = chapters.map((c) => ({ ...c, topics: [...c.topics] }));
const DEFAULT_FORMULAS = formulas.map((f) => ({ ...f }));
const DEFAULT_ESSAYS = essays.map((e) => ({ ...e, outline: [...e.outline] }));

let subjects = [{ ...DEFAULT_SUBJECT_META }];
let activeSubjectId = loadActiveSubjectId();
let serverWritable = false;

let state = loadState(activeSubjectId);
let examConfig = loadExamConfig(activeSubjectId);
let activeView = 'dashboard';

let promptMode = 'chapter';
let validatedImport = null;

let bankPage = 1;
let pendingChoices = {};

let practice = {
  title: '',
  items: [],
  index: 0,
  results: {},
  pending: {},
  finished: false,
  savedHistory: false,
};

let examTimer = null;
let examRemaining = 5400;
let examSet = [];
let examAnswers = {};
let activeExamMeta = null;

function stateKeyFor(subjectId) {
  return `dav-quiz-state:${subjectId || 'qttcdn'}`;
}

function examCfgKeyFor(subjectId) {
  return `dav-quiz-exam-cfg:${subjectId || 'qttcdn'}`;
}

function loadActiveSubjectId() {
  try {
    return localStorage.getItem(ACTIVE_SUBJECT_KEY) || 'qttcdn';
  } catch {
    return 'qttcdn';
  }
}

function saveActiveSubjectId(id) {
  activeSubjectId = id || 'qttcdn';
  try {
    localStorage.setItem(ACTIVE_SUBJECT_KEY, activeSubjectId);
  } catch {}
}

function slugifyVi(str) {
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

function loadBrowserSubjects() {
  try {
    const raw = JSON.parse(localStorage.getItem(BROWSER_SUBJECTS_KEY));
    return raw && typeof raw === 'object' ? raw : {};
  } catch {
    return {};
  }
}

function saveBrowserSubjects(map) {
  try {
    localStorage.setItem(BROWSER_SUBJECTS_KEY, JSON.stringify(map));
    return true;
  } catch {
    toast('Không đủ bộ nhớ trình duyệt. Hãy tải file JSON về chép vào thư mục data/.');
    return false;
  }
}

function getActiveSubjectMeta() {
  return subjects.find((s) => s.id === activeSubjectId) || subjects[0] || DEFAULT_SUBJECT_META;
}

function loadState(subjectId = activeSubjectId) {
  const fallback = { answers: {}, saved: [], examCount: 0, history: [] };
  try {
    let raw = localStorage.getItem(stateKeyFor(subjectId));
    if (!raw && subjectId === 'qttcdn') {
      const legacy = localStorage.getItem(LEGACY_STORE);
      if (legacy) {
        localStorage.setItem(stateKeyFor('qttcdn'), legacy);
        raw = legacy;
      }
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return fallback;
    return {
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      saved: Array.isArray(parsed.saved) ? parsed.saved : [],
      examCount: Number(parsed.examCount) || 0,
      history: Array.isArray(parsed.history) ? parsed.history : [],
    };
  } catch {
    return fallback;
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKeyFor(activeSubjectId), JSON.stringify(state));
  } catch {}
  renderDashboard();
  renderQuizStats();
}

function loadExamConfig(subjectId = activeSubjectId) {
  const defaults = {
    count: 30,
    minutes: 90,
    scope: 'all',
    chapters: chapters.length ? [chapters[0].id] : [1],
    difficulties: [],
    type: 'all',
  };

  try {
    const raw = JSON.parse(localStorage.getItem(examCfgKeyFor(subjectId)));
    if (!raw || typeof raw !== 'object') return defaults;

    return {
      count: Math.max(1, Number(raw.count) || 30),
      minutes: Math.max(1, Math.min(240, Number(raw.minutes) || 90)),
      scope: raw.scope === 'custom' ? 'custom' : 'all',
      chapters: Array.isArray(raw.chapters)
        ? raw.chapters.map(Number).filter((n) => chapters.some((c) => c.id === n))
        : defaults.chapters,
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
    localStorage.setItem(examCfgKeyFor(activeSubjectId), JSON.stringify(examConfig));
  } catch {}
}

function renderSubjectHeader() {
  const meta = getActiveSubjectMeta();
  const labelEl = $('#activeSubjectLabel');
  if (labelEl) labelEl.textContent = `${meta.name}:`;

  const descEl = $('#activeSubjectDesc');
  if (descEl) {
    descEl.textContent =
      meta.desc || 'Ôn tập trắc nghiệm theo chương, tiến độ được lưu riêng cho từng môn.';
  }

  document.title = `DAV Quiz — ${meta.shortName || meta.name}`;

  const navSelect = $('#subjectSwitcher');
  if (navSelect) {
    navSelect.innerHTML =
      subjects
        .map((s) => `<option value="${esc(s.id)}">${esc(s.shortName || s.name)}</option>`)
        .join('') + '<option value="__manage__">+ Quản lý / Thêm môn...</option>';
    navSelect.value = subjects.some((s) => s.id === activeSubjectId) ? activeSubjectId : subjects[0]?.id || 'qttcdn';
  }

  const targetSelect = $('#migTargetSubject');
  if (targetSelect) {
    const prev = targetSelect.value;
    targetSelect.innerHTML = subjects
      .map((s) => `<option value="${esc(s.id)}">${esc(s.name)} (data/${esc(s.id)}/)</option>`)
      .join('');
    targetSelect.value = subjects.some((s) => s.id === prev) ? prev : activeSubjectId;
  }

  const badge = $('#migServerBadge');
  if (badge) {
    if (serverWritable) {
      badge.className = 'badge badge-success';
      badge.textContent = 'Kết nối data/ (ghi file trực tiếp)';
    } else {
      badge.className = 'badge badge-info';
      badge.textContent = 'Chế độ tĩnh (lưu trình duyệt)';
    }
  }

  const intro = $('#migImportIntro');
  if (intro) {
    intro.innerHTML = serverWritable
      ? 'Dán nguyên đoạn AI trả về vào ô dưới đây (web tự bỏ khung <code>```json</code> nếu có), bấm kiểm tra rồi bấm lưu để ghi thẳng thành file vào thư mục <code>data/&lt;ma-mon&gt;/</code>.'
      : 'Bạn đang mở ở chế độ tĩnh (không qua <code>serve.py</code>). Web vẫn kiểm tra JSON, nạp lưu tạm theo từng môn trên trình duyệt và cho tải file <code>.json</code> về chép vào <code>data/</code>.';
  }

  renderSubjectLibrary();
}

function renderSubjectLibrary() {
  const listEl = $('#subjectLibraryList');
  if (!listEl) return;

  listEl.innerHTML = subjects
    .map((s) => {
      const isActive = s.id === activeSubjectId;
      const countText =
        typeof s.questionCount === 'number'
          ? `${s.questionCount} câu`
          : isActive
            ? `${questions.length} câu`
            : '';

      return `
        <div class="subject-lib-item ${isActive ? 'is-active' : ''}">
          <div class="subject-lib-info">
            <strong title="${esc(s.name)}">${esc(s.name)}</strong>
            <small>data/${esc(s.id)}/${countText ? ` · ${countText}` : ''}</small>
          </div>
          <div class="subject-lib-actions">
            ${
              isActive
                ? '<span class="tag tag-calc">Đang mở</span>'
                : `<button type="button" class="btn btn-outline btn-sm" data-open-subject="${esc(s.id)}">Mở</button>`
            }
            ${
              subjects.length > 1
                ? `<button type="button" class="btn btn-danger-outline btn-sm" data-delete-subject="${esc(s.id)}" title="Xóa môn này">✕</button>`
                : ''
            }
          </div>
        </div>
      `;
    })
    .join('');
}

let toastTimer = null;
function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

function shuffleArr(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatDateTime(isoStr) {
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

function formatSourceText(source) {
  if (!source) return '';
  const parts = [];
  if (source.chapter) parts.push(`Chương ${source.chapter}`);
  if (Array.isArray(source.pages) && source.pages.length) {
    parts.push(`trang ${source.pages.join(', ')}`);
  }
  return parts.length ? `Nguồn tham chiếu: ${parts.join(', ')}` : '';
}

function diffTagClass(d) {
  if (d === 'Dễ') return 'tag-easy';
  if (d === 'Khó') return 'tag-hard';
  return 'tag-medium';
}

// --- Navigation ---

function go(view) {
  activeView = view;
  $$('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${view}`));
  $$('.nav-link').forEach((b) => b.classList.toggle('active', b.dataset.view === view));

  const nav = $('.main-nav');
  nav.classList.remove('open');
  $('#mobileMenu').setAttribute('aria-expanded', 'false');

  if (view === 'dashboard') renderDashboard();
  if (view === 'practice') {
    if (!practice.items.length && questions.length) {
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
  const nav = $('.main-nav');
  const open = nav.classList.toggle('open');
  $('#mobileMenu').setAttribute('aria-expanded', String(open));
});

$('#subjectSwitcher').addEventListener('change', async (e) => {
  const val = e.target.value;
  if (val === '__manage__') {
    e.target.value = activeSubjectId;
    go('migrate');
    return;
  }
  await switchSubject(val);
});

// --- Dashboard ---

function renderDashboard() {
  const vals = Object.values(state.answers);
  const done = vals.length;
  const correct = vals.filter((x) => x.correct).length;
  const wrong = done - correct;
  const total = questions.length;
  const pct = total ? (done / total) * 100 : 0;

  $('#statTotalQuestions').textContent = total;
  $('#statTotalChapters').textContent = chapters.length;
  $('#statDone').textContent = done;
  $('#statCorrect').textContent = correct;
  $('#statWrong').textContent = wrong;
  $('#statAccuracy').textContent = done ? `${Math.round((correct / done) * 100)}%` : '—';
  $('#statSessions').textContent = state.history.length;
  $('#statDonePct').textContent = `${Math.round(pct)}%`;
  $('#doneBar').style.width = `${pct}%`;

  $('#dashboardChapterMeta').textContent = `${chapters.length} chương · ${total} câu hỏi`;
  $('#sideUnansweredCount').textContent = Math.max(0, total - done);
  $('#sideWrongCount').textContent = wrong;
  $('#sideFormulaCount').textContent = formulas.length;

  if (!chapters.length) {
    $('#chapterProgress').innerHTML =
      '<div class="empty-state">Môn này chưa có chương nào. Mở mục <strong>Quản lý môn</strong> để tạo prompt và nạp câu hỏi JSON vào thư mục môn.</div>';
    renderRecentSessions();
    return;
  }

  $('#chapterProgress').innerHTML = chapters
    .map((c) => {
      const qs = questions.filter((q) => q.ch === c.id);
      const answered = qs.filter((q) => state.answers[q.id]);
      const chCorrect = answered.filter((q) => state.answers[q.id].correct).length;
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

  renderRecentSessions();
}

function renderRecentSessions() {
  const container = $('#recentSessions');
  const clearBtn = $('#clearHistoryBtn');
  const history = [...state.history].reverse().slice(0, 10);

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

$('#chapterProgress').addEventListener('click', (e) => {
  const practiceBtn = e.target.closest('[data-practice-ch]');
  if (practiceBtn) {
    const chId = Number(practiceBtn.dataset.practiceCh);
    const ch = chapters.find((c) => c.id === chId);
    const items = questions.filter((q) => q.ch === chId);
    if (!items.length) {
      toast('Chương này chưa có câu hỏi.');
      return;
    }
    startPracticeSession({
      title: `Chương ${chId}: ${ch ? ch.title : ''}`,
      items,
      shuffle: false,
    });
    return;
  }

  const bankBtn = e.target.closest('[data-bank-ch]');
  if (bankBtn) {
    const chId = bankBtn.dataset.bankCh;
    $('#chapterFilter').value = chId;
    syncTopicFilter();
    $('#topicFilter').value = 'all';
    $('#difficultyFilter').value = 'all';
    $('#setFilter').value = 'all';
    $('#statusFilter').value = 'all';
    $('#bankSearch').value = '';
    bankPage = 1;
    go('bank');
  }
});

$('#clearHistoryBtn').addEventListener('click', () => {
  if (!confirm('Xóa lịch sử các phiên luyện tập và thi thử gần đây?')) return;
  state.history = [];
  saveState();
  toast('Đã xóa lịch sử phiên học.');
});

$('#quickRandomPractice').addEventListener('click', () => startRandomPractice(20));
$('#sideRandomPractice').addEventListener('click', () => startRandomPractice(20));

$('#sideUnansweredPractice').addEventListener('click', () => {
  const pool = questions.filter((q) => !state.answers[q.id]);
  if (!pool.length) {
    toast('Bạn đã làm hết tất cả câu hỏi trong ngân hàng.');
    return;
  }
  startPracticeSession({
    title: 'Luyện câu chưa làm',
    items: shuffleArr(pool).slice(0, 20),
    shuffle: false,
  });
});

$('#sideWrongPractice').addEventListener('click', () => {
  const pool = questions.filter((q) => state.answers[q.id] && !state.answers[q.id].correct);
  if (!pool.length) {
    toast('Hiện không có câu làm sai nào cần ôn lại.');
    return;
  }
  startPracticeSession({
    title: `Ôn lại câu làm sai (${pool.length} câu)`,
    items: pool,
    shuffle: true,
  });
});

// --- Focused Practice Interface ---

function startRandomPractice(count = 20) {
  if (!questions.length) {
    toast('Chưa tải được ngân hàng câu hỏi.');
    return;
  }
  const size = Math.min(count, questions.length);
  startPracticeSession({
    title: `Luyện tập ngẫu nhiên (${size} câu)`,
    items: shuffleArr(questions).slice(0, size),
    shuffle: false,
  });
}

function startPracticeSession({ title, items, shuffle = false }) {
  if (!items || !items.length) {
    toast('Không có câu hỏi nào để bắt đầu phiên luyện tập.');
    return;
  }

  practice = {
    title,
    items: shuffle ? shuffleArr(items) : [...items],
    index: 0,
    results: {},
    pending: {},
    finished: false,
    savedHistory: false,
  };

  go('practice');
}

function renderPractice() {
  const body = $('#practiceBody');
  const summary = $('#practiceSummary');
  const finishBtn = $('#practiceFinishBtn');

  if (!practice.items.length) {
    $('#practiceSessionTitle').textContent = 'Luyện tập';
    $('#practiceSessionMeta').textContent = 'Chưa có câu hỏi nào được nạp.';
    body.classList.add('hidden');
    summary.classList.remove('hidden');
    summary.innerHTML =
      '<div class="card empty-state">Chưa có câu hỏi trong phiên luyện tập. Hãy chọn ngẫu nhiên hoặc lọc từ Ngân hàng câu hỏi.</div>';
    finishBtn.disabled = true;
    return;
  }

  const total = practice.items.length;
  const resultEntries = Object.values(practice.results);
  const answeredCount = resultEntries.length;
  const correctCount = resultEntries.filter((r) => r.correct).length;
  const wrongCount = answeredCount - correctCount;

  $('#practiceSessionTitle').textContent = practice.title;
  $('#practiceSessionMeta').textContent = `${total} câu hỏi · Đã kiểm tra ${answeredCount}/${total}`;
  finishBtn.disabled = practice.finished;

  if (practice.finished) {
    body.classList.add('hidden');
    summary.classList.remove('hidden');
    renderPracticeSummary();
    return;
  }

  body.classList.remove('hidden');
  summary.classList.add('hidden');

  const q = practice.items[practice.index];
  const res = practice.results[q.id];
  const pendingChoice = practice.pending[q.id];
  const saved = state.saved.includes(q.id);
  const isLast = practice.index === total - 1;
  const chObj = chapters.find((c) => c.id === q.ch);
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

  $('#practiceQuestionCard').innerHTML = `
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
      <div class="practice-q-index">Câu ${practice.index + 1} / ${total}</div>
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
        <button type="button" class="btn btn-outline btn-sm" id="practicePrevBtn" ${practice.index === 0 ? 'disabled' : ''}>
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

  $('#practiceCounter').textContent = `${answeredCount} / ${total}`;
  $('#practiceProgressBar').style.width = `${total ? (answeredCount / total) * 100 : 0}%`;
  $('#practiceCorrectCount').textContent = correctCount;
  $('#practiceWrongCount').textContent = wrongCount;
  $('#practiceLeftCount').textContent = total - answeredCount;

  $('#practiceNavGrid').innerHTML = practice.items
    .map((item, idx) => {
      const r = practice.results[item.id];
      const classes = ['q-nav-btn'];
      if (idx === practice.index) classes.push('current');
      if (r) classes.push(r.correct ? 'is-correct' : 'is-wrong');
      return `<button type="button" class="${classes.join(' ')}" data-p-jump="${idx}">${idx + 1}</button>`;
    })
    .join('');
}

function finishPracticeSession() {
  if (!practice.items.length) return;

  const total = practice.items.length;
  const entries = Object.values(practice.results);
  const answered = entries.length;
  const correct = entries.filter((r) => r.correct).length;

  if (!practice.savedHistory && answered > 0) {
    state.history.push({
      mode: 'practice',
      date: new Date().toISOString(),
      scope: practice.title,
      correct,
      answered,
      total,
      score: Number(((correct / total) * 10).toFixed(2)),
    });
    practice.savedHistory = true;
    saveState();
  }

  practice.finished = true;
  renderPractice();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderPracticeSummary() {
  const total = practice.items.length;
  const entries = Object.values(practice.results);
  const answered = entries.length;
  const correct = entries.filter((r) => r.correct).length;
  const wrong = answered - correct;
  const unanswered = total - answered;
  const acc = answered ? Math.round((correct / answered) * 100) : 0;

  const reviewRows = practice.items
    .map((q, idx) => {
      const r = practice.results[q.id];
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

  $('#practiceSummary').innerHTML = `
    <div class="card summary-card">
      <div class="section-header">
        <div>
          <h1>Kết quả phiên luyện tập</h1>
          <p class="muted">${esc(practice.title)} · Đã trả lời ${answered}/${total} câu</p>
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

$('#practiceNewRandom').addEventListener('click', () => startRandomPractice(20));
$('#practiceFinishBtn').addEventListener('click', finishPracticeSession);

$('#practiceNavGrid').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-p-jump]');
  if (!btn) return;
  practice.index = Number(btn.dataset.pJump);
  renderPractice();
});

$('#practiceQuestionCard').addEventListener('click', (e) => {
  const q = practice.items[practice.index];
  if (!q) return;

  const choiceBtn = e.target.closest('[data-p-choice]');
  if (choiceBtn) {
    if (practice.results[q.id]) return;
    practice.pending[q.id] = Number(choiceBtn.dataset.pChoice);
    renderPractice();
    return;
  }

  if (e.target.closest('#practiceCheckBtn')) {
    const choice = practice.pending[q.id];
    if (!Number.isInteger(choice)) {
      toast('Hãy chọn một đáp án trước khi kiểm tra.');
      return;
    }
    const isCorrect = choice === q.a;
    delete practice.pending[q.id];
    practice.results[q.id] = { choice, correct: isCorrect };
    state.answers[q.id] = { choice, correct: isCorrect };
    saveState();
    renderPractice();
    return;
  }

  if (e.target.closest('#practiceRetryBtn')) {
    delete practice.results[q.id];
    delete practice.pending[q.id];
    delete state.answers[q.id];
    saveState();
    renderPractice();
    toast('Đã làm sạch câu hỏi để bạn chọn lại.');
    return;
  }

  if (e.target.closest('#practiceSaveBtn')) {
    const isSaved = state.saved.includes(q.id);
    state.saved = isSaved ? state.saved.filter((x) => x !== q.id) : [...state.saved, q.id];
    saveState();
    renderPractice();
    toast(isSaved ? 'Đã bỏ đánh dấu.' : 'Đã thêm vào danh sách ôn lại.');
    return;
  }

  if (e.target.closest('#practicePrevBtn')) {
    if (practice.index > 0) {
      practice.index--;
      renderPractice();
    }
    return;
  }

  if (e.target.closest('#practiceNextBtn')) {
    if (practice.index < practice.items.length - 1) {
      practice.index++;
      renderPractice();
    }
    return;
  }

  if (e.target.closest('#practiceNextFinishBtn')) {
    finishPracticeSession();
  }
});

$('#practiceSummary').addEventListener('click', (e) => {
  const jumpBtn = e.target.closest('[data-summary-jump]');
  if (jumpBtn) {
    practice.finished = false;
    practice.index = Number(jumpBtn.dataset.summaryJump);
    renderPractice();
    return;
  }

  if (e.target.closest('#summaryRetryWrong')) {
    const wrongItems = practice.items.filter((q) => practice.results[q.id] && !practice.results[q.id].correct);
    if (!wrongItems.length) return;
    startPracticeSession({
      title: `Làm lại câu sai (${wrongItems.length} câu)`,
      items: wrongItems,
      shuffle: false,
    });
    return;
  }

  if (e.target.closest('#summaryBackToSession')) {
    practice.finished = false;
    renderPractice();
    return;
  }

  if (e.target.closest('#summaryNewRandom')) {
    startRandomPractice(20);
    return;
  }

  if (e.target.closest('#summaryGoDash')) {
    go('dashboard');
  }
});

// --- Question Bank ---

function syncTopicFilter() {
  const topicSelect = $('#topicFilter');
  if (!topicSelect) return;

  const chVal = $('#chapterFilter').value;
  const currentTopic = topicSelect.value;
  const counts = new Map();

  questions.forEach((q) => {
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

  if (counts.has(currentTopic)) {
    topicSelect.value = currentTopic;
  } else {
    topicSelect.value = 'all';
  }
}

function getFilteredQuestions() {
  const chapter = $('#chapterFilter').value;
  const topic = $('#topicFilter').value;
  const difficulty = $('#difficultyFilter').value;
  const status = $('#statusFilter').value;
  const set = $('#setFilter').value;
  const query = ($('#bankSearch')?.value || '').trim().toLowerCase();

  return questions.filter((q) => {
    if (chapter !== 'all' && String(q.ch) !== chapter) return false;
    if (topic !== 'all' && (q.topic || '').trim() !== topic) return false;
    if (difficulty !== 'all' && q.d !== difficulty) return false;
    if (set !== 'all' && (set === 'core' ? q.type !== 'core' : q.type !== 'calculation')) {
      return false;
    }

    const answer = state.answers[q.id];
    if (status === 'unanswered' && answer) return false;
    if (status === 'correct' && !answer?.correct) return false;
    if (status === 'wrong' && (!answer || answer.correct)) return false;
    if (status === 'saved' && !state.saved.includes(q.id)) return false;

    if (query) {
      const hay = `${q.q} ${q.code || ''} ${q.topic || ''}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }

    return true;
  });
}

function renderQuestions() {
  const list = getFilteredQuestions();
  const totalPages = Math.max(1, Math.ceil(list.length / BANK_PAGE_SIZE));
  if (bankPage > totalPages) bankPage = totalPages;
  if (bankPage < 1) bankPage = 1;

  const start = (bankPage - 1) * BANK_PAGE_SIZE;
  const pageItems = list.slice(start, start + BANK_PAGE_SIZE);

  $('#bankFilteredBadge').textContent = `${list.length} / ${questions.length} câu`;
  const practiceBtn = $('#practiceFilteredBtn');
  practiceBtn.textContent = `Luyện tập bộ lọc này (${list.length} câu)`;
  practiceBtn.disabled = list.length === 0;

  $('#questionList').innerHTML = pageItems.map((q) => questionHTML(q, false)).join('');
  $('#emptyQuestions').classList.toggle('hidden', list.length > 0);
  renderBankPagination(totalPages);
}

function renderBankPagination(totalPages) {
  const nav = $('#bankPagination');
  if (totalPages <= 1) {
    nav.classList.add('hidden');
    nav.innerHTML = '';
    return;
  }

  nav.classList.remove('hidden');
  const pages = [];
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - bankPage) <= 2) {
      pages.push(p);
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...');
    }
  }

  nav.innerHTML = [
    `<button type="button" class="page-btn" data-page="${bankPage - 1}" ${bankPage === 1 ? 'disabled' : ''}>‹ Trước</button>`,
    ...pages.map((p) =>
      p === '...'
        ? '<span class="muted small" style="padding:0 4px">…</span>'
        : `<button type="button" class="page-btn ${p === bankPage ? 'active' : ''}" data-page="${p}">${p}</button>`
    ),
    `<button type="button" class="page-btn" data-page="${bankPage + 1}" ${bankPage === totalPages ? 'disabled' : ''}>Sau ›</button>`,
  ].join('');
}

function questionHTML(q, exam = false) {
  const saved = state.saved.includes(q.id);
  const answer = exam ? examAnswers[q.id] : state.answers[q.id];
  const pending = !exam && !answer ? pendingChoices[q.id] : undefined;
  const locked = Boolean(answer) && !exam;
  const srcText = formatSourceText(q.source);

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
    ? '<span class="muted small">Chọn một đáp án</span>'
    : `
        <div class="question-actions-left">
          ${
            answer
              ? `<button type="button" class="btn btn-outline btn-sm retry-question" data-retry="${q.id}">↺ Làm lại câu này</button>`
              : '<button type="button" class="btn btn-primary btn-sm confirm-answer">Kiểm tra đáp án</button>'
          }
        </div>
        <button type="button" class="save-question ${saved ? 'saved' : ''}" data-save="${q.id}">
          ${saved ? '★ Đã đánh dấu' : '☆ Đánh dấu ôn lại'}
        </button>
      `;

  const feedbackHTML =
    answer && !exam
      ? `
          <div class="feedback ${answer.correct ? 'good' : 'bad'}">
            <span class="feedback-title">
              ${answer.correct ? 'Chính xác' : 'Chưa chính xác'} · Đáp án đúng: ${'ABCD'[q.a]}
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

function renderQuizStats() {
  const vals = Object.values(state.answers);
  const done = vals.length;
  const correct = vals.filter((x) => x.correct).length;
  const total = questions.length;
  const pct = total ? (done / total) * 100 : 0;

  $('#quizAnswered').textContent = `Đã làm ${done} / ${total}`;
  $('#quizProgressText').textContent = `Tiến độ: ${Math.round(pct)}%`;
  $('#quizScoreText').textContent = `Đúng ${correct} · Sai ${done - correct}`;
  $('#quizProgressBar').style.width = `${pct}%`;
}

$('#chapterFilter').addEventListener('change', () => {
  syncTopicFilter();
  bankPage = 1;
  renderQuestions();
});

['topicFilter', 'difficultyFilter', 'statusFilter', 'setFilter'].forEach((id) => {
  $(`#${id}`).addEventListener('change', () => {
    bankPage = 1;
    renderQuestions();
  });
});

$('#bankSearch').addEventListener('input', () => {
  bankPage = 1;
  renderQuestions();
});

$('#resetFilters').addEventListener('click', () => {
  $('#chapterFilter').value = 'all';
  syncTopicFilter();
  $('#topicFilter').value = 'all';
  $('#difficultyFilter').value = 'all';
  $('#statusFilter').value = 'all';
  $('#setFilter').value = 'all';
  $('#bankSearch').value = '';
  bankPage = 1;
  renderQuestions();
});

$('#practiceFilteredBtn').addEventListener('click', () => {
  const list = getFilteredQuestions();
  if (!list.length) {
    toast('Không có câu hỏi phù hợp để luyện tập.');
    return;
  }

  const parts = [];
  const ch = $('#chapterFilter').value;
  const topic = $('#topicFilter').value;
  const diff = $('#difficultyFilter').value;
  const set = $('#setFilter').value;

  if (ch !== 'all') parts.push(`Chương ${ch}`);
  if (topic !== 'all') parts.push(topic);
  if (diff !== 'all') parts.push(diff);
  if (set === 'core') parts.push('CONCEPT');
  if (set === 'calculation') parts.push('CALCULATION');

  const label = parts.length ? parts.join(' · ') : 'Bộ lọc ngân hàng';
  startPracticeSession({
    title: `${label} (${list.length} câu)`,
    items: list,
    shuffle: false,
  });
});

$('#clearFilteredAnswers').addEventListener('click', () => {
  const targets = getFilteredQuestions().filter((q) => state.answers[q.id]);
  if (!targets.length) {
    toast('Không có câu nào đã trả lời trong bộ lọc hiện tại.');
    return;
  }
  if (!confirm(`Làm sạch đáp án đã chọn của ${targets.length} câu đang lọc để làm lại?`)) {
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

$('#bankPagination').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-page]');
  if (!btn || btn.disabled) return;
  bankPage = Number(btn.dataset.page);
  renderQuestions();
  window.scrollTo({ top: 0, behavior: 'smooth' });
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
      toast('Hãy chọn một phương án trước khi kiểm tra.');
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

    toast(choice === q.a ? 'Chính xác.' : 'Chưa chính xác. Xem giải thích bên dưới.');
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
    if ($('#statusFilter').value === 'saved') {
      renderQuestions();
    } else {
      card.outerHTML = questionHTML(q, false);
    }
    toast(isSaved ? 'Đã bỏ đánh dấu.' : 'Đã thêm vào danh sách ôn lại.');
  }
});

// --- Formulas & Essays ---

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
              <span class="tag">Chương ${f.ch}</span>
            </div>
            <div class="formula">${esc(f.f)}</div>
            <p>${esc(f.desc)}</p>
          </article>
        `
      )
      .join('') || '<div class="card empty-state">Không tìm thấy công thức phù hợp.</div>';
}

$('#formulaSearch').addEventListener('input', renderFormulas);
$('#formulaChapter').addEventListener('change', renderFormulas);

function renderEssays() {
  if (!essays.length) {
    $('#essayList').innerHTML =
      '<div class="card empty-state">Môn này chưa có dàn ý tự luận. Bạn có thể dùng mục Quản lý môn để tạo gợi ý tự luận bằng AI.</div>';
    return;
  }

  $('#essayList').innerHTML = essays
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

$('#essayList').addEventListener('click', (e) => {
  const toggle = e.target.closest('.essay-toggle');
  if (toggle) toggle.parentElement.classList.toggle('open');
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
  if (cfg.type === 'core') return 'CONCEPT';
  if (cfg.type === 'calculation') return 'CALCULATION';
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
  $('#examFactTime').textContent = `${mins} phút`;
  $('#examFactPool').textContent = pool.length;
  $('#examArtScope').textContent = formatScopeSummary();
  $('#examEyebrow').textContent = `${actual} câu · ${mins} phút`;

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
    hint.textContent = `Kho câu hỏi khớp bộ lọc hiện có ${pool.length} câu (ít hơn ${requested} câu yêu cầu). Đề thi sẽ lấy tối đa ${pool.length} câu.`;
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
        <strong>Đề thi thử · ${activeExamMeta.count} câu (${activeExamMeta.minutes} phút)</strong>
        <div class="muted small">${activeExamMeta.scope} · ${activeExamMeta.diff} · ${activeExamMeta.type}</div>
      </div>
      <div class="exam-work-right">
        <button type="button" class="btn btn-outline btn-sm" id="cancelExam">← Cấu hình lại</button>
        <div>
          <div class="muted small">Còn lại</div>
          <div class="timer" id="examTimer">${formatTimer(examRemaining)}</div>
        </div>
      </div>
    </div>
    <div class="exam-questions">${examSet.map((q) => questionHTML(q, true)).join('')}</div>
    <div class="exam-submit-row">
      <span class="muted" id="examProgress">0 / ${examSet.length} câu đã chọn</span>
      <button type="button" class="btn btn-primary" id="submitExam">Nộp bài thi →</button>
    </div>
  `;

  window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const snapshot = [...examSet];
  const correct = snapshot.filter((q) => examAnswers[q.id]?.choice === q.a).length;
  const answered = Object.keys(examAnswers).length;
  const score = (correct / snapshot.length) * 10;
  const meta = activeExamMeta || {
    count: snapshot.length,
    minutes: examConfig.minutes,
    scope: formatScopeSummary(),
    diff: formatDiffSummary(),
    type: formatTypeSummary(),
  };

  state.examCount++;
  state.history.push({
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
    if (examAnswers[q.id]) {
      state.answers[q.id] = {
        choice: examAnswers[q.id].choice,
        correct: examAnswers[q.id].choice === q.a,
      };
    }
  });
  saveState();

  const reviewRows = snapshot
    .map((q, idx) => {
      const a = examAnswers[q.id];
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

  $('#examWorkspace').classList.add('hidden');
  $('#examResult').classList.remove('hidden');
  $('#examResult').innerHTML = `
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

  examSet = [];
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

$('#examResult').addEventListener('click', (e) => {
  if (e.target.id === 'reviewExam') {
    $('#chapterFilter').value = 'all';
    syncTopicFilter();
    $('#topicFilter').value = 'all';
    $('#statusFilter').value = 'all';
    bankPage = 1;
    go('bank');
  }
  if (e.target.id === 'againExam') startExam();
  if (e.target.id === 'reconfigExam') showExamIntro();
});

// --- Migrate / Prompt Builder & Multi-Subject Disk Importer ---

function padNum(n, width) {
  return String(Math.max(1, Number(n) || 1)).padStart(width, '0');
}

function getSelectedTargetSubject() {
  const targetId = $('#migTargetSubject')?.value || activeSubjectId;
  return subjects.find((s) => s.id === targetId) || getActiveSubjectMeta();
}

function buildPromptText() {
  const targetMeta = getSelectedTargetSubject();
  const subj = targetMeta?.name || '[TÊN MÔN HỌC]';
  const chNum = Math.max(1, Number($('#migChapterNum')?.value) || 1);
  const chTitle = ($('#migChapterTitle')?.value || '').trim() || '[TÊN CHƯƠNG]';
  const count = Math.max(5, Math.min(150, Number($('#migCount')?.value) || 50));
  const startIdx = Math.max(1, Number($('#migStartIdx')?.value) || 1);
  const endIdx = startIdx + count - 1;
  const typeMode = $('#migTypeMode')?.value || 'concept';

  const chCode = padNum(chNum, 2);
  const startId = `CH${chCode}_Q${padNum(startIdx, 3)}`;
  const endId = `CH${chCode}_Q${padNum(endIdx, 3)}`;

  if (promptMode === 'meta') {
    return `Dựa trên đề cương và tài liệu môn ${subj} tôi gửi kèm, hãy trả về đúng một đối tượng JSON chứa formulas và essays để cập nhật vào data/${targetMeta.id}/subject.json:

{
  "formulas": [
    { "ch": 1, "name": "Tên công thức hoặc khái niệm", "f": "Biểu thức / tóm tắt ngắn", "desc": "Giải thích ngắn" }
  ],
  "essays": [
    { "ch": 1, "title": "Đề bài tự luận", "level": "Lý thuyết", "outline": ["Ý 1", "Ý 2", "Ý 3", "Ý 4"] }
  ]
}`;
  }

  const typeRule =
    typeMode === 'mixed'
      ? '- Dạng câu hỏi: dùng "CONCEPT" cho câu lý thuyết và "CALCULATION" cho câu tính toán.\n- Câu tính toán cần tính từng bước trước rồi mới đặt kết quả đúng vào một trong 4 đáp án.'
      : '- Dạng câu hỏi: để toàn bộ là "CONCEPT".';

  if (promptMode === 'continue') {
    return `Tiếp tục tạo thêm ${count} câu hỏi trắc nghiệm cho Chương ${chNum}: ${chTitle} (môn ${subj}), đánh mã từ ${startId} đến ${endId}.

Yêu cầu:
- Không lặp lại câu hỏi hoặc tình huống đã tạo ở đợt trước; khai thác các ý còn lại trong slide.
- Độ khó chia đều: khoảng 35% EASY, 45% MEDIUM, 20% HARD.
${typeRule}
- Đáp án đúng chia đều A, B, C, D.
- Chỉ trả về đúng mảng JSON [ ... ] theo đúng mẫu đợt trước, không viết thêm lời giải thích bên ngoài.`;
  }

  return `Dựa vào tài liệu Chương ${chNum}: ${chTitle} (môn ${subj}) tôi gửi kèm, hãy tạo ${count} câu hỏi trắc nghiệm bằng tiếng Việt, đánh mã từ ${startId} đến ${endId}.

Yêu cầu:
- Độ khó chia đều: khoảng 35% EASY, 45% MEDIUM, 20% HARD.
${typeRule}
- Đáp án đúng chia đều A, B, C, D.
- Chỉ trả về đúng mảng JSON, không viết thêm lời giải thích bên ngoài.

Mẫu mỗi câu:
[
  {
    "id": "${startId}",
    "chapter": ${chNum},
    "topic": "Tên mục kiến thức",
    "difficulty": "EASY",
    "type": "CONCEPT",
    "question": "Nội dung câu hỏi?",
    "options": [
      { "id": "A", "text": "Đáp án A" },
      { "id": "B", "text": "Đáp án B" },
      { "id": "C", "text": "Đáp án C" },
      { "id": "D", "text": "Đáp án D" }
    ],
    "correctAnswer": "B",
    "explanation": {
      "concept": "Ý chính",
      "formula": "",
      "solution": ["Giải thích ngắn vì sao đáp án B đúng."],
      "conclusion": "Đáp án đúng: B."
    },
    "source": {
      "chapter": ${chNum},
      "pages": [3]
    }
  }
]`;
}

function renderPromptPreview() {
  const out = $('#generatedPrompt');
  if (!out) return;
  out.value = buildPromptText();

  $$('#promptModeGroup [data-pmode]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.pmode === promptMode);
  });

  const chNum = Math.max(1, Number($('#migChapterNum')?.value) || 1);
  const dlBtn = $('#migDownloadChapterBtn');
  if (dlBtn) {
    dlBtn.textContent = `Tải file questions_chapter_${chNum}.json`;
  }
}

function stripCodeFences(raw) {
  let text = String(raw || '').trim();
  if (text.startsWith('```')) {
    text = text.replace(/^```[a-zA-Z]*\s*/, '').replace(/\s*```$/, '').trim();
  }
  return text;
}

function validateImportedJson(rawText) {
  const cleaned = stripCodeFences(rawText);
  if (!cleaned) {
    return { ok: false, errors: ['Bạn chưa dán nội dung JSON vào ô kiểm tra.'] };
  }

  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch (err) {
    return {
      ok: false,
      errors: [
        `Lỗi cú pháp JSON: ${err.message}. Hãy copy đoạn này gửi AI nhờ sửa dấu ngoặc hoặc dấu phẩy thừa.`,
      ],
    };
  }

  if (!Array.isArray(parsed) || !parsed.length) {
    return { ok: false, errors: ['Dữ liệu phải là một mảng JSON [ ... ] chứa ít nhất 1 câu hỏi.'] };
  }

  const defaultCh = Math.max(1, Number($('#migChapterNum')?.value) || 1);
  const errors = [];
  const normalizedRaw = [];
  let easy = 0;
  let medium = 0;
  let hard = 0;
  let calc = 0;
  let concept = 0;
  const chaptersFound = new Set();

  parsed.forEach((item, idx) => {
    if (!item || typeof item !== 'object') {
      errors.push(`Câu #${idx + 1}: không phải đối tượng JSON hợp lệ.`);
      return;
    }

    const qText = (item.question || item.q || '').trim();
    if (!qText) errors.push(`Câu #${idx + 1}: thiếu nội dung câu hỏi (question).`);

    const opts = Array.isArray(item.options) ? item.options : Array.isArray(item.o) ? item.o : null;
    if (!opts || opts.length !== 4) {
      errors.push(`Câu #${idx + 1}: phải có đúng 4 đáp án (options).`);
    }

    const ansIdx =
      typeof item.correctAnswer === 'string'
        ? 'ABCD'.indexOf(item.correctAnswer.trim().toUpperCase())
        : Number.isInteger(item.a)
          ? item.a
          : -1;
    if (ansIdx < 0 || ansIdx > 3) {
      errors.push(`Câu #${idx + 1}: đáp án đúng (correctAnswer) phải là A, B, C hoặc D.`);
    }

    const ch = Number(item.chapter ?? item.ch ?? item.source?.chapter ?? defaultCh) || defaultCh;
    chaptersFound.add(ch);

    const diff = String(item.difficulty || 'MEDIUM').toUpperCase();
    if (diff === 'EASY') easy++;
    else if (diff === 'HARD') hard++;
    else medium++;

    const isCalc = String(item.type || '').toLowerCase() === 'calculation';
    if (isCalc) calc++;
    else concept++;

    const formattedOpts = (opts || []).map((o, i) =>
      typeof o === 'string' ? { id: 'ABCD'[i], text: o } : { id: o.id || 'ABCD'[i], text: String(o.text ?? '') }
    );

    normalizedRaw.push({
      id: item.id || `CH${padNum(ch, 2)}_Q${padNum(idx + 1, 3)}`,
      chapter: ch,
      topic: String(item.topic || '').trim(),
      difficulty: ['EASY', 'MEDIUM', 'HARD'].includes(diff) ? diff : 'MEDIUM',
      type: isCalc ? 'CALCULATION' : 'CONCEPT',
      question: qText,
      options: formattedOpts,
      correctAnswer: ansIdx >= 0 ? 'ABCD'[ansIdx] : 'A',
      explanation: {
        concept: item.explanation?.concept || item.topic || '',
        formula: item.explanation?.formula || '',
        solution: Array.isArray(item.explanation?.solution)
          ? item.explanation.solution
          : [item.why || ''],
        conclusion: item.explanation?.conclusion || (ansIdx >= 0 ? `Đáp án đúng: ${'ABCD'[ansIdx]}.` : ''),
      },
      source: item.source || { chapter: ch, pages: [] },
    });
  });

  if (errors.length) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    items: normalizedRaw,
    stats: {
      total: normalizedRaw.length,
      chapters: [...chaptersFound].sort((a, b) => a - b),
      targetCh: chaptersFound.size === 1 ? [...chaptersFound][0] : defaultCh,
      easy,
      medium,
      hard,
      calc,
      concept,
    },
  };
}

function runImportValidation() {
  const statusEl = $('#migCheckStatus');
  const importChBtn = $('#migImportChapterBtn');
  const dlBtn = $('#migDownloadChapterBtn');
  const targetMeta = getSelectedTargetSubject();

  const res = validateImportedJson($('#migJsonInput').value);
  statusEl.classList.remove('hidden');

  if (!res.ok) {
    validatedImport = null;
    importChBtn.disabled = true;
    dlBtn.disabled = true;
    statusEl.className = 'cfg-pool-hint error mt-12';
    statusEl.textContent = res.errors.slice(0, 4).join(' ');
    return;
  }

  validatedImport = res;
  const s = res.stats;
  importChBtn.disabled = false;
  dlBtn.disabled = false;
  importChBtn.textContent = serverWritable
    ? `Lưu vào data/${targetMeta.id}/questions_chapter_${s.targetCh}.json`
    : `Nạp Chương ${s.targetCh} vào trình duyệt (${s.total} câu)`;
  dlBtn.textContent = `Tải file questions_chapter_${s.targetCh}.json`;

  statusEl.className = 'cfg-pool-hint mt-12';
  statusEl.textContent = `Hợp lệ: ${s.total} câu (Chương ${s.chapters.join(', ')}) · ${s.easy} Dễ / ${s.medium} Trung bình / ${s.hard} Khó · ${s.concept} CONCEPT / ${s.calc} CALCULATION.`;
}

function downloadJsonFile(filename, dataObj) {
  const blob = new Blob([`${JSON.stringify(dataObj, null, 2)}\n`], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

$('#promptModeGroup').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-pmode]');
  if (!btn) return;
  promptMode = btn.dataset.pmode;
  renderPromptPreview();
});

['migTargetSubject', 'migChapterTitle', 'migChapterNum', 'migCount', 'migStartIdx', 'migTypeMode'].forEach((id) => {
  const el = $(`#${id}`);
  if (el) {
    el.addEventListener('input', () => {
      renderPromptPreview();
      if (validatedImport?.ok) runImportValidation();
    });
    el.addEventListener('change', () => {
      renderPromptPreview();
      if (validatedImport?.ok) runImportValidation();
    });
  }
});

$('#newSubjectName').addEventListener('input', (e) => {
  const slugEl = $('#newSubjectSlug');
  if (slugEl && !slugEl.dataset.manual) {
    slugEl.value = slugifyVi(e.target.value);
  }
});

$('#newSubjectSlug').addEventListener('input', (e) => {
  e.target.dataset.manual = e.target.value.trim() ? '1' : '';
});

$('#createSubjectBtn').addEventListener('click', async () => {
  const name = ($('#newSubjectName').value || '').trim();
  const slug = slugifyVi($('#newSubjectSlug').value || name);
  if (!name) {
    toast('Hãy nhập tên môn học mới.');
    return;
  }
  if (!slug) {
    toast('Mã thư mục không hợp lệ (dùng chữ không dấu, số và dấu gạch ngang).');
    return;
  }

  if (serverWritable) {
    try {
      const res = await fetch('/api/subjects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: slug, name, shortName: name }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        toast(payload.error || 'Không tạo được thư mục môn học.');
        return;
      }
      subjects = payload.subjects || subjects;
    } catch {
      toast('Lỗi kết nối tới serve.py khi tạo môn mới.');
      return;
    }
  } else {
    const map = loadBrowserSubjects();
    if (!map[slug]) {
      map[slug] = {
        id: slug,
        name,
        shortName: name,
        desc: `Ôn tập trắc nghiệm môn ${name}.`,
        formulas: [],
        essays: [],
        chapters: [],
        chaptersData: {},
      };
    }
    if (!saveBrowserSubjects(map)) return;
    if (!subjects.some((s) => s.id === slug)) {
      subjects.push({ id: slug, name, shortName: name, desc: map[slug].desc, questionCount: 0 });
    }
  }

  $('#newSubjectName').value = '';
  $('#newSubjectSlug').value = '';
  $('#newSubjectSlug').dataset.manual = '';

  await switchSubject(slug);
  const targetSel = $('#migTargetSubject');
  if (targetSel) targetSel.value = slug;
  renderPromptPreview();
  toast(serverWritable ? `Đã tạo thư mục data/${slug}/ và chuyển sang môn mới.` : `Đã tạo môn ${name} trên trình duyệt.`);
});

$('#subjectLibraryList').addEventListener('click', async (e) => {
  const openBtn = e.target.closest('[data-open-subject]');
  if (openBtn) {
    await switchSubject(openBtn.dataset.openSubject);
    toast(`Đã chuyển sang môn: ${getActiveSubjectMeta().name}`);
    return;
  }

  const delBtn = e.target.closest('[data-delete-subject]');
  if (delBtn) {
    const slug = delBtn.dataset.deleteSubject;
    const meta = subjects.find((s) => s.id === slug);
    const msg = serverWritable
      ? `Xóa hẳn thư mục data/${slug}/ (${meta?.name || slug}) khỏi máy?`
      : `Xóa môn ${meta?.name || slug} khỏi trình duyệt?`;
    if (!confirm(msg)) return;

    if (serverWritable) {
      try {
        const res = await fetch(`/api/subjects/${encodeURIComponent(slug)}`, { method: 'DELETE' });
        const payload = await res.json();
        if (!res.ok || !payload.ok) {
          toast(payload.error || 'Không xóa được môn học.');
          return;
        }
        subjects = payload.subjects || subjects.filter((s) => s.id !== slug);
      } catch {
        toast('Lỗi kết nối tới serve.py khi xóa môn.');
        return;
      }
    } else {
      const map = loadBrowserSubjects();
      delete map[slug];
      saveBrowserSubjects(map);
      subjects = subjects.filter((s) => s.id !== slug);
    }

    if (activeSubjectId === slug) {
      const nextId = subjects[0]?.id || 'qttcdn';
      await switchSubject(nextId);
    } else {
      renderSubjectHeader();
    }
    toast(`Đã xóa môn ${meta?.name || slug}.`);
  }
});

$('#copyPromptBtn').addEventListener('click', async () => {
  const text = $('#generatedPrompt').value;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      $('#generatedPrompt').select();
      document.execCommand('copy');
    }
    toast('Đã sao chép prompt mẫu.');
  } catch {
    $('#generatedPrompt').select();
    document.execCommand('copy');
    toast('Đã sao chép prompt mẫu.');
  }
});

$('#migFileInput').addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    $('#migJsonInput').value = String(reader.result || '');
    runImportValidation();
  };
  reader.readAsText(file, 'utf-8');
  e.target.value = '';
});

$('#migJsonInput').addEventListener('input', () => {
  validatedImport = null;
  $('#migImportChapterBtn').disabled = true;
  $('#migDownloadChapterBtn').disabled = true;
});

$('#migValidateBtn').addEventListener('click', runImportValidation);

$('#migImportChapterBtn').addEventListener('click', async () => {
  if (!validatedImport?.ok) return;
  const targetMeta = getSelectedTargetSubject();
  const slug = targetMeta.id;
  const targetCh = validatedImport.stats.targetCh;
  const chTitle = ($('#migChapterTitle')?.value || '').trim() || `Chương ${targetCh}`;
  const incoming = validatedImport.items.map((q) => ({ ...q, chapter: targetCh }));

  if (serverWritable) {
    try {
      const res = await fetch(`/api/subjects/${encodeURIComponent(slug)}/chapters/${targetCh}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: chTitle,
          subjectName: targetMeta.name,
          questions: incoming,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        toast(payload.error || 'Không ghi được file JSON.');
        return;
      }
      if (Array.isArray(payload.subjects)) subjects = payload.subjects;
      await switchSubject(slug);
      toast(`Đã lưu ${incoming.length} câu vào ${payload.file}`);
    } catch {
      toast('Lỗi kết nối tới serve.py khi lưu file chương.');
    }
  } else {
    const map = loadBrowserSubjects();
    if (!map[slug]) {
      map[slug] = {
        id: slug,
        name: targetMeta.name,
        shortName: targetMeta.shortName || targetMeta.name,
        desc: targetMeta.desc || '',
        formulas: slug === activeSubjectId ? formulas : [],
        essays: slug === activeSubjectId ? essays : [],
        chapters: slug === activeSubjectId ? chapters : [],
        chaptersData: {},
      };
    }
    map[slug].chaptersData[String(targetCh)] = incoming;
    const chList = Array.isArray(map[slug].chapters) ? [...map[slug].chapters] : [];
    const idx = chList.findIndex((c) => Number(c.id) === targetCh);
    if (idx >= 0) {
      chList[idx] = { ...chList[idx], title: chTitle, count: incoming.length };
    } else {
      chList.push({ id: targetCh, title: chTitle, desc: '', topics: [], count: incoming.length });
      chList.sort((a, b) => Number(a.id) - Number(b.id));
    }
    map[slug].chapters = chList;
    if (!saveBrowserSubjects(map)) return;

    await switchSubject(slug);
    toast(`Đã nạp ${incoming.length} câu vào Chương ${targetCh} (${targetMeta.name}) trên trình duyệt.`);
  }
});

$('#migDownloadChapterBtn').addEventListener('click', () => {
  if (!validatedImport?.ok) return;
  const targetCh = validatedImport.stats.targetCh;
  downloadJsonFile(`questions_chapter_${targetCh}.json`, validatedImport.items);
  toast(`Đã tải xuống questions_chapter_${targetCh}.json.`);
});

// --- Data Loading (Multi-subject with Disk API + Static + file:// fallback) ---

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
  if (select) {
    const current = select.value;
    select.innerHTML =
      '<option value="all">Tất cả chương</option>' +
      chapters.map((c) => `<option value="${c.id}">Chương ${c.id}: ${esc(c.title)}</option>`).join('');
    if ([...select.options].some((o) => o.value === current)) {
      select.value = current;
    }
  }

  const fSelect = $('#formulaChapter');
  if (fSelect) {
    const curF = fSelect.value;
    const fChs = [...new Set(formulas.map((f) => Number(f.ch)).filter(Boolean))].sort((a, b) => a - b);
    fSelect.innerHTML =
      '<option value="all">Tất cả chương</option>' +
      fChs.map((id) => `<option value="${id}">Chương ${id}</option>`).join('');
    if ([...fSelect.options].some((o) => o.value === curF)) {
      fSelect.value = curF;
    }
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

async function detectServerAndSubjects() {
  const browserMap = loadBrowserSubjects();
  let diskSubjects = null;

  if (location.protocol !== 'file:') {
    try {
      const hRes = await fetch('/api/health', { cache: 'no-store' });
      if (hRes.ok) {
        const hData = await hRes.json();
        serverWritable = Boolean(hData?.ok && hData?.writable);
      }
    } catch {
      serverWritable = false;
    }

    if (serverWritable) {
      // Auto-sync any subjects/chapters that were saved in browser storage while server was offline/old
      const pendingBrowserEntries = Object.values(browserMap);
      if (pendingBrowserEntries.length) {
        let syncedCount = 0;
        const remainingMap = { ...browserMap };
        for (const b of pendingBrowserEntries) {
          try {
            const createRes = await fetch('/api/subjects', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                id: b.id,
                name: b.name || b.id,
                shortName: b.shortName || b.name || b.id,
                desc: b.desc || '',
              }),
            });
            if (!createRes.ok) continue;

            const chList = Array.isArray(b.chapters) ? b.chapters : [];
            let allChOk = true;
            for (const [chKey, items] of Object.entries(b.chaptersData || {})) {
              if (!Array.isArray(items) || !items.length) continue;
              const chMeta = chList.find((c) => Number(c.id) === Number(chKey));
              const chRes = await fetch(`/api/subjects/${encodeURIComponent(b.id)}/chapters/${Number(chKey)}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  title: chMeta?.title || `Chương ${chKey}`,
                  subjectName: b.name || b.id,
                  questions: items,
                }),
              });
              if (!chRes.ok) allChOk = false;
            }

            if (allChOk) {
              delete remainingMap[b.id];
              syncedCount++;
            }
          } catch {}
        }

        if (syncedCount > 0) {
          saveBrowserSubjects(remainingMap);
          toast(`Đã đồng bộ ${syncedCount} môn lưu tạm trên trình duyệt vào thư mục data/.`);
        }
      }

      try {
        const sRes = await fetch('/api/subjects', { cache: 'no-store' });
        if (sRes.ok) {
          const sData = await sRes.json();
          if (Array.isArray(sData?.subjects) && sData.subjects.length) {
            diskSubjects = sData.subjects;
          }
        }
      } catch {}
    }

    if (!diskSubjects) {
      try {
        const idxRes = await fetch('./data/subjects.json', { cache: 'no-store' });
        if (idxRes.ok) {
          const idxData = await idxRes.json();
          if (Array.isArray(idxData) && idxData.length) {
            diskSubjects = idxData;
          }
        }
      } catch {}
    }
  }

  const merged = diskSubjects ? [...diskSubjects] : [{ ...DEFAULT_SUBJECT_META }];

  if (!serverWritable) {
    Object.values(browserMap).forEach((b) => {
      if (!merged.some((s) => s.id === b.id)) {
        const qCnt = Object.values(b.chaptersData || {}).reduce(
          (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
          0
        );
        merged.push({
          id: b.id,
          name: b.name || b.id,
          shortName: b.shortName || b.name || b.id,
          desc: b.desc || '',
          questionCount: qCnt,
        });
      }
    });
  }

  subjects = merged;
  if (!subjects.some((s) => s.id === activeSubjectId)) {
    saveActiveSubjectId(subjects[0]?.id || 'qttcdn');
  }
}

async function fetchSubjectContent(slug) {
  const basePath = `./data/${slug}`;
  let subjChapters = [];
  let subjFormulas = [];
  let subjEssays = [];
  let rawBank = [];

  if (location.protocol !== 'file:') {
    try {
      const mRes = await fetch(`${basePath}/subject.json`, { cache: 'no-store' });
      if (mRes.ok) {
        const meta = await mRes.json();
        subjFormulas = Array.isArray(meta.formulas) ? meta.formulas : [];
        subjEssays = Array.isArray(meta.essays) ? meta.essays : [];
      }
    } catch {}

    try {
      const cRes = await fetch(`${basePath}/chapters.json`, { cache: 'no-store' });
      if (cRes.ok) {
        const chMeta = await cRes.json();
        if (Array.isArray(chMeta)) {
          subjChapters = chMeta.map((c) => ({
            id: Number(c.id),
            title: c.title || `Chương ${c.id}`,
            desc: c.desc || '',
            topics: Array.isArray(c.topics) ? c.topics : [],
          }));
        }
      }
    } catch {}

    if (subjChapters.length) {
      const results = await Promise.all(
        subjChapters.map(async (c) => {
          const path = `${basePath}/questions_chapter_${c.id}.json`;
          const res = await fetch(path, { cache: 'no-store' });
          if (!res.ok) return { id: c.id, items: [] };
          try {
            const items = await res.json();
            if (!Array.isArray(items)) {
              return { id: c.id, error: `File data/${slug}/questions_chapter_${c.id}.json không đúng dạng mảng.`, items: [] };
            }
            return {
              id: c.id,
              items: items.map((q) => ({ ...q, chapter: q.chapter ?? q.ch ?? c.id })),
            };
          } catch {
            return { id: c.id, error: `Lỗi cú pháp JSON ở file data/${slug}/questions_chapter_${c.id}.json.`, items: [] };
          }
        })
      );

      const parseErr = results.find((r) => r.error);
      if (parseErr) toast(parseErr.error);
      rawBank = results.flatMap((r) => r.items);
    }
  } else if (slug === 'qttcdn') {
    subjChapters = DEFAULT_CHAPTERS.map((c) => ({ ...c, topics: [...c.topics] }));
    subjFormulas = DEFAULT_FORMULAS.map((f) => ({ ...f }));
    subjEssays = DEFAULT_ESSAYS.map((e) => ({ ...e, outline: [...e.outline] }));
    rawBank = await loadFallbackScript('./data/questions.js');
  }

  if (!serverWritable) {
    const browserEntry = loadBrowserSubjects()[slug];
    if (browserEntry) {
      if (Array.isArray(browserEntry.chapters) && browserEntry.chapters.length) {
        const chMap = new Map(subjChapters.map((c) => [c.id, c]));
        browserEntry.chapters.forEach((c) => {
          chMap.set(Number(c.id), {
            id: Number(c.id),
            title: c.title || `Chương ${c.id}`,
            desc: c.desc || '',
            topics: Array.isArray(c.topics) ? c.topics : [],
          });
        });
        subjChapters = [...chMap.values()].sort((a, b) => a.id - b.id);
      }

      const overChapters = browserEntry.chaptersData || {};
      const overriddenIds = new Set(Object.keys(overChapters).map(Number));
      if (overriddenIds.size) {
        rawBank = rawBank.filter((q) => !overriddenIds.has(Number(q.chapter ?? q.ch)));
        Object.entries(overChapters).forEach(([chKey, items]) => {
          if (Array.isArray(items)) {
            rawBank.push(...items.map((q) => ({ ...q, chapter: Number(chKey) })));
          }
        });
        rawBank.sort((a, b) => Number(a.chapter ?? a.ch) - Number(b.chapter ?? b.ch));
      }
    }
  }

  return { subjChapters, subjFormulas, subjEssays, rawBank };
}

async function switchSubject(slug) {
  clearInterval(examTimer);
  examSet = [];
  examAnswers = {};
  pendingChoices = {};
  bankPage = 1;
  practice = { title: '', items: [], index: 0, results: {}, pending: {}, finished: false, savedHistory: false };

  saveActiveSubjectId(slug);

  try {
    const { subjChapters, subjFormulas, subjEssays, rawBank } = await fetchSubjectContent(slug);
    chapters = subjChapters;
    formulas = subjFormulas;
    essays = subjEssays;
    questions = normalizeBank(rawBank);
  } catch (err) {
    console.error(err);
    chapters = [];
    formulas = [];
    essays = [];
    questions = [];
    toast('Không tải được dữ liệu môn học.');
  }

  state = loadState(activeSubjectId);
  examConfig = loadExamConfig(activeSubjectId);

  $('#examWorkspace')?.classList.add('hidden');
  $('#examResult')?.classList.add('hidden');
  $('#examIntro')?.classList.remove('hidden');

  syncChapterFilters();
  if ($('#chapterFilter')) $('#chapterFilter').value = 'all';
  syncTopicFilter();
  if ($('#topicFilter')) $('#topicFilter').value = 'all';
  if ($('#difficultyFilter')) $('#difficultyFilter').value = 'all';
  if ($('#setFilter')) $('#setFilter').value = 'all';
  if ($('#statusFilter')) $('#statusFilter').value = 'all';
  if ($('#bankSearch')) $('#bankSearch').value = '';

  renderSubjectHeader();
  renderPromptPreview();
  renderDashboard();
  renderFormulas();
  renderQuestions();
  renderEssays();
  renderQuizStats();
  renderExamConfig();

  if (activeView === 'practice') {
    if (questions.length) {
      startRandomPractice(20);
    } else {
      renderPractice();
    }
  }
}

async function initApp() {
  await detectServerAndSubjects();
  await switchSubject(activeSubjectId);

  const hashView = location.hash.replace('#', '');
  if (['practice', 'bank', 'exam', 'tearsheet', 'essay', 'migrate'].includes(hashView)) {
    go(hashView);
  }
}

initApp();

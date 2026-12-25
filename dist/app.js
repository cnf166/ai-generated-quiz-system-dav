"use strict";
(() => {
  // src/defaults.ts
  var DEFAULT_SUBJECT_META = {
    id: "qttcdn",
    name: "Qu\u1EA3n tr\u1ECB t\xE0i ch\xEDnh doanh nghi\u1EC7p (QTTCDN)",
    shortName: "QTTCDN",
    desc: "\xD4n t\u1EADp tr\u1EAFc nghi\u1EC7m Qu\u1EA3n tr\u1ECB t\xE0i ch\xEDnh doanh nghi\u1EC7p theo 5 ch\u01B0\u01A1ng."
  };
  var DEFAULT_CHAPTERS = [
    {
      id: 1,
      title: "T\u1ED5ng quan qu\u1EA3n tr\u1ECB t\xE0i ch\xEDnh doanh nghi\u1EC7p",
      desc: "Vai tr\xF2, nguy\xEAn l\xFD v\xE0 m\u1EE5c ti\xEAu c\u1EE7a qu\u1EA3n tr\u1ECB t\xE0i ch\xEDnh.",
      topics: [
        "T\xE0i ch\xEDnh doanh nghi\u1EC7p v\xE0 qu\u1EA3n tr\u1ECB t\xE0i ch\xEDnh doanh nghi\u1EC7p",
        "Ba quy\u1EBFt \u0111\u1ECBnh t\xE0i ch\xEDnh: \u0111\u1EA7u t\u01B0, t\xE0i tr\u1EE3 v\xE0 qu\u1EA3n l\xFD v\u1ED1n l\u01B0u \u0111\u1ED9ng",
        "C\xE1c lo\u1EA1i h\xECnh doanh nghi\u1EC7p",
        "T\u1EA7m quan tr\u1ECDng c\u1EE7a d\xF2ng ti\u1EC1n",
        "M\u1EE5c ti\xEAu qu\u1EA3n tr\u1ECB t\xE0i ch\xEDnh v\xE0 v\u1EA5n \u0111\u1EC1 \u0111\u1EA1i di\u1EC7n"
      ]
    },
    {
      id: 2,
      title: "B\xE1o c\xE1o t\xE0i ch\xEDnh",
      desc: "\u0110\u1ECDc, hi\u1EC3u v\xE0 ph\xE2n t\xEDch c\xE1c b\xE1o c\xE1o t\xE0i ch\xEDnh c\u01A1 b\u1EA3n.",
      topics: [
        "B\u1EA3ng c\xE2n \u0111\u1ED1i k\u1EBF to\xE1n: t\xE0i s\u1EA3n, n\u1EE3 ph\u1EA3i tr\u1EA3 v\xE0 v\u1ED1n ch\u1EE7 s\u1EDF h\u1EEFu",
        "B\xE1o c\xE1o thu nh\u1EADp v\xE0 c\xE1c ch\u1EC9 ti\xEAu l\u1EE3i nhu\u1EADn",
        "Thu\u1EBF: thu\u1EBF su\u1EA5t bi\xEAn v\xE0 thu\u1EBF su\u1EA5t trung b\xECnh",
        "V\u1ED1n lu\xE2n chuy\u1EC3n r\xF2ng (NWC)",
        "D\xF2ng ti\u1EC1n d\u01B0\u1EDBi g\xF3c \u0111\u1ED9 t\xE0i ch\xEDnh: OCF, NCS, change in NWC, CFFA"
      ]
    },
    {
      id: 3,
      title: "Ph\xE2n t\xEDch b\xE1o c\xE1o t\xE0i ch\xEDnh",
      desc: "Chu\u1EA9n h\xF3a b\xE1o c\xE1o, ph\xE2n t\xEDch t\u1EF7 s\u1ED1 v\xE0 m\xF4 h\xECnh t\u0103ng tr\u01B0\u1EDFng.",
      topics: [
        "B\xE1o c\xE1o t\xE0i ch\xEDnh theo t\u1EF7 tr\u1ECDng (common-size statements)",
        "Nh\xF3m t\u1EF7 s\u1ED1 thanh kho\u1EA3n, ho\u1EA1t \u0111\u1ED9ng, \u0111\xF2n b\u1EA9y v\xE0 sinh l\u1EE3i",
        "\u0110\u1ED3ng nh\u1EA5t th\u1EE9c Dupont",
        "C\xE1c m\xF4 h\xECnh t\xE0i ch\xEDnh v\xE0 EFN",
        "T\xE0i tr\u1EE3 t\u1EEB b\xEAn ngo\xE0i, IGR v\xE0 SGR"
      ]
    },
    {
      id: 4,
      title: "Ph\u01B0\u01A1ng ph\xE1p \u0111\u1ECBnh gi\xE1 d\xF2ng ti\u1EC1n chi\u1EBFt kh\u1EA5u (DCF)",
      desc: "Gi\xE1 tr\u1ECB th\u1EDDi gian c\u1EE7a ti\u1EC1n v\xE0 \u0111\u1ECBnh gi\xE1 c\xE1c d\xF2ng ti\u1EC1n.",
      topics: [
        "Gi\xE1 tr\u1ECB hi\u1EC7n t\u1EA1i (PV) v\xE0 gi\xE1 tr\u1ECB t\u01B0\u01A1ng lai (FV)",
        "L\xE3i \u0111\u01A1n, l\xE3i k\xE9p v\xE0 c\xE1c k\u1EF3 gh\xE9p l\xE3i",
        "Ni\xEAn kim th\xF4ng th\u01B0\u1EDDng v\xE0 ni\xEAn kim \u0111\u1EA7u k\u1EF3",
        "D\xF2ng ti\u1EC1n v\u0129nh c\u1EEDu v\xE0 d\xF2ng ti\u1EC1n t\u0103ng tr\u01B0\u1EDFng",
        "L\xE3i su\u1EA5t c\xF4ng b\u1ED1, EAR v\xE0 gh\xE9p l\xE3i li\xEAn t\u1EE5c"
      ]
    },
    {
      id: 5,
      title: "NPV v\xE0 c\xE1c quy t\u1EAFc \u0111\u1EA7u t\u01B0 kh\xE1c",
      desc: "\u0110\xE1nh gi\xE1 d\u1EF1 \xE1n v\xE0 l\u1EF1a ch\u1ECDn gi\u1EEFa c\xE1c ph\u01B0\u01A1ng \xE1n \u0111\u1EA7u t\u01B0.",
      topics: [
        "Gi\xE1 tr\u1ECB hi\u1EC7n t\u1EA1i thu\u1EA7n (NPV) v\xE0 nguy\xEAn t\u1EAFc quy\u1EBFt \u0111\u1ECBnh",
        "Th\u1EDDi gian thu h\u1ED3i v\u1ED1n v\xE0 thu h\u1ED3i v\u1ED1n c\xF3 chi\u1EBFt kh\u1EA5u",
        "T\u1EF7 su\u1EA5t sinh l\u1EE3i n\u1ED9i t\u1EA1i (IRR) v\xE0 c\xE1c v\u1EA5n \u0111\u1EC1 c\u1EE7a IRR",
        "Ch\u1EC9 s\u1ED1 kh\u1EA3 n\u0103ng sinh l\u1EE3i (PI)",
        "So s\xE1nh d\u1EF1 \xE1n lo\u1EA1i tr\u1EEB l\u1EABn nhau v\xE0 ph\xE2n t\xEDch d\xF2ng ti\u1EC1n t\u0103ng th\xEAm"
      ]
    }
  ];
  var DEFAULT_FORMULAS = [
    { ch: 2, name: "Ph\u01B0\u01A1ng tr\xECnh k\u1EBF to\xE1n", f: "Assets = Liabilities + Equity", desc: "T\u1ED5ng t\xE0i s\u1EA3n b\u1EB1ng t\u1ED5ng n\u1EE3 ph\u1EA3i tr\u1EA3 c\u1ED9ng v\u1ED1n ch\u1EE7 s\u1EDF h\u1EEFu." },
    { ch: 2, name: "V\u1ED1n lu\xE2n chuy\u1EC3n r\xF2ng", f: "NWC = Current Assets \u2212 Current Liabilities", desc: "Ch\xEAnh l\u1EC7ch gi\u1EEFa t\xE0i s\u1EA3n ng\u1EAFn h\u1EA1n v\xE0 n\u1EE3 ng\u1EAFn h\u1EA1n." },
    { ch: 2, name: "Thu nh\u1EADp r\xF2ng", f: "NI = Revenue \u2212 Expenses", desc: "Thu nh\u1EADp r\xF2ng b\u1EB1ng t\u1ED5ng doanh thu tr\u1EEB t\u1ED5ng chi ph\xED." },
    { ch: 2, name: "D\xF2ng ti\u1EC1n ho\u1EA1t \u0111\u1ED9ng", f: "OCF = EBIT + Depreciation \u2212 Taxes", desc: "C\xE1ch t\xEDnh OCF th\u01B0\u1EDDng d\xF9ng trong t\xE0i ch\xEDnh doanh nghi\u1EC7p." },
    { ch: 2, name: "Chi ti\xEAu v\u1ED1n r\xF2ng", f: "NCS = Ending NFA \u2212 Beginning NFA + Depreciation", desc: "NFA l\xE0 t\xE0i s\u1EA3n c\u1ED1 \u0111\u1ECBnh r\xF2ng." },
    { ch: 2, name: "D\xF2ng ti\u1EC1n t\u1EEB t\xE0i s\u1EA3n", f: "CFFA = OCF \u2212 NCS \u2212 Change in NWC", desc: "D\xF2ng ti\u1EC1n t\u1EA1o ra t\u1EEB t\xE0i s\u1EA3n c\u1EE7a doanh nghi\u1EC7p." },
    { ch: 2, name: "D\xF2ng ti\u1EC1n cho ch\u1EE7 n\u1EE3", f: "CF to Creditors = Interest \u2212 Net New Borrowing", desc: "Net new borrowing l\xE0 n\u1EE3 d\xE0i h\u1EA1n cu\u1ED1i k\u1EF3 tr\u1EEB \u0111\u1EA7u k\u1EF3." },
    { ch: 2, name: "D\xF2ng ti\u1EC1n cho c\u1ED5 \u0111\xF4ng", f: "CF to Stockholders = Dividends \u2212 Net New Equity", desc: "Net new equity l\xE0 v\u1ED1n c\u1ED5 ph\u1EA7n ph\xE1t h\xE0nh m\u1EDBi tr\u1EEB mua l\u1EA1i." },
    { ch: 3, name: "T\u1EF7 s\u1ED1 thanh to\xE1n hi\u1EC7n h\xE0nh", f: "CR = Current Assets / Current Liabilities", desc: "\u0110o l\u01B0\u1EDDng kh\u1EA3 n\u0103ng thanh to\xE1n ngh\u0129a v\u1EE5 ng\u1EAFn h\u1EA1n." },
    { ch: 3, name: "T\u1EF7 s\u1ED1 thanh to\xE1n nhanh", f: "QR = (CA \u2212 Inventory) / CL", desc: "Lo\u1EA1i h\xE0ng t\u1ED3n kho kh\u1ECFi t\xE0i s\u1EA3n ng\u1EAFn h\u1EA1n." },
    { ch: 3, name: "V\xF2ng quay h\xE0ng t\u1ED3n kho", f: "Inventory Turnover = COGS / Average Inventory", desc: "S\u1ED1 v\xF2ng h\xE0ng t\u1ED3n kho lu\xE2n chuy\u1EC3n trong k\u1EF3." },
    { ch: 3, name: "S\u1ED1 ng\xE0y l\u01B0u kho", f: "DSI = 365 / Inventory Turnover", desc: "S\u1ED1 ng\xE0y b\xECnh qu\xE2n h\xE0ng t\u1ED3n kho n\u1EB1m trong kho." },
    { ch: 3, name: "Bi\xEAn l\u1EE3i nhu\u1EADn", f: "Profit Margin = Net Income / Sales", desc: "T\u1EF7 l\u1EC7 l\u1EE3i nhu\u1EADn r\xF2ng tr\xEAn doanh thu." },
    { ch: 3, name: "ROA", f: "ROA = Net Income / Total Assets", desc: "T\u1EF7 su\u1EA5t sinh l\u1EE3i tr\xEAn t\u1ED5ng t\xE0i s\u1EA3n." },
    { ch: 3, name: "ROE", f: "ROE = Net Income / Equity", desc: "T\u1EF7 su\u1EA5t sinh l\u1EE3i tr\xEAn v\u1ED1n ch\u1EE7 s\u1EDF h\u1EEFu." },
    { ch: 3, name: "Dupont c\u01A1 b\u1EA3n", f: "ROE = Profit Margin \xD7 Asset Turnover \xD7 Equity Multiplier", desc: "Ph\xE2n r\xE3 ROE th\xE0nh bi\xEAn l\u1EE3i nhu\u1EADn, v\xF2ng quay t\xE0i s\u1EA3n v\xE0 \u0111\xF2n b\u1EA9y." },
    { ch: 3, name: "T\u1EF7 l\u1EC7 t\u0103ng tr\u01B0\u1EDFng n\u1ED9i t\u1EA1i", f: "IGR = (ROA \xD7 b) / (1 \u2212 ROA \xD7 b)", desc: "b l\xE0 t\u1EF7 l\u1EC7 l\u1EE3i nhu\u1EADn gi\u1EEF l\u1EA1i; gi\u1EA3 \u0111\u1ECBnh kh\xF4ng ph\xE1t h\xE0nh v\u1ED1n m\u1EDBi v\xE0 kh\xF4ng vay n\u1EE3 m\u1EDBi." },
    { ch: 3, name: "T\u1EF7 l\u1EC7 t\u0103ng tr\u01B0\u1EDFng b\u1EC1n v\u1EEFng", f: "SGR = (ROE \xD7 b) / (1 \u2212 ROE \xD7 b)", desc: "C\xF4ng th\u1EE9c c\xF3 m\u1EABu s\u1ED1 ph\u1EA3n \xE1nh t\u0103ng tr\u01B0\u1EDFng khi duy tr\xEC c\u1EA5u tr\xFAc v\u1ED1n." },
    { ch: 4, name: "Gi\xE1 tr\u1ECB hi\u1EC7n t\u1EA1i", f: "PV = FV / (1 + r)\u207F", desc: "Chi\u1EBFt kh\u1EA5u d\xF2ng ti\u1EC1n t\u01B0\u01A1ng lai v\u1EC1 th\u1EDDi \u0111i\u1EC3m hi\u1EC7n t\u1EA1i." },
    { ch: 4, name: "Gi\xE1 tr\u1ECB t\u01B0\u01A1ng lai", f: "FV = PV \xD7 (1 + r)\u207F", desc: "T\xEDnh gi\xE1 tr\u1ECB kho\u1EA3n ti\u1EC1n sau n k\u1EF3 gh\xE9p l\xE3i." },
    { ch: 4, name: "L\xE3i su\u1EA5t hi\u1EC7u d\u1EE5ng n\u0103m", f: "EAR = (1 + APR/m)^m \u2212 1", desc: "m l\xE0 s\u1ED1 l\u1EA7n gh\xE9p l\xE3i trong m\u1ED9t n\u0103m." },
    { ch: 4, name: "Gh\xE9p l\xE3i li\xEAn t\u1EE5c", f: "FV = PV \xD7 e^(r\xD7t)  |  PV = FV \xD7 e^(\u2212r\xD7t)", desc: "D\xF9ng khi l\xE3i \u0111\u01B0\u1EE3c gh\xE9p li\xEAn t\u1EE5c." },
    { ch: 4, name: "Ni\xEAn kim th\xF4ng th\u01B0\u1EDDng", f: "PV = C \xD7 [1 \u2212 1/(1+r)\u207F] / r", desc: "D\xF2ng ti\u1EC1n b\u1EB1ng nhau, tr\u1EA3 v\xE0o cu\u1ED1i m\u1ED7i k\u1EF3." },
    { ch: 4, name: "D\xF2ng ti\u1EC1n v\u0129nh c\u1EEDu", f: "PV = C / r", desc: "D\xF2ng ti\u1EC1n c\u1ED1 \u0111\u1ECBnh, ph\xE1t sinh v\xF4 h\u1EA1n v\xE0 kho\u1EA3n \u0111\u1EA7u ti\xEAn v\xE0o cu\u1ED1i k\u1EF3 k\u1EBF ti\u1EBFp." },
    { ch: 4, name: "D\xF2ng ti\u1EC1n v\u0129nh c\u1EEDu t\u0103ng tr\u01B0\u1EDFng", f: "PV = C\u2081 / (r \u2212 g)", desc: "\u0110i\u1EC1u ki\u1EC7n: r > g; C\u2081 l\xE0 d\xF2ng ti\u1EC1n k\u1EF3 ti\u1EBFp theo." },
    { ch: 5, name: "Gi\xE1 tr\u1ECB hi\u1EC7n t\u1EA1i thu\u1EA7n", f: "NPV = \u2212C\u2080 + \u03A3 [C\u209C / (1+r)\u1D57]", desc: "Ch\u1EA5p nh\u1EADn d\u1EF1 \xE1n \u0111\u1ED9c l\u1EADp n\u1EBFu NPV > 0." },
    { ch: 5, name: "Ch\u1EC9 s\u1ED1 kh\u1EA3 n\u0103ng sinh l\u1EE3i", f: "PI = PV of Future Cash Flows / Initial Investment", desc: "V\u1EDBi d\u1EF1 \xE1n \u0111\u1ED9c l\u1EADp, PI > 1 t\u01B0\u01A1ng \u1EE9ng NPV > 0." },
    { ch: 5, name: "T\u1EF7 su\u1EA5t sinh l\u1EE3i n\u1ED9i t\u1EA1i", f: "0 = \u2212C\u2080 + \u03A3 [C\u209C / (1+IRR)\u1D57]", desc: "IRR l\xE0 m\u1EE9c l\xE3i su\u1EA5t l\xE0m NPV b\u1EB1ng 0." },
    { ch: 5, name: "Th\u1EDDi gian thu h\u1ED3i v\u1ED1n", f: "Payback = th\u1EDDi \u0111i\u1EC3m d\xF2ng ti\u1EC1n t\xEDch l\u0169y \u2265 v\u1ED1n \u0111\u1EA7u t\u01B0 ban \u0111\u1EA7u", desc: "Kh\xF4ng chi\u1EBFt kh\u1EA5u d\xF2ng ti\u1EC1n; b\u1ECF qua d\xF2ng ti\u1EC1n sau th\u1EDDi \u0111i\u1EC3m ho\xE0n v\u1ED1n." }
  ];

  // src/utils.ts
  function $(selector) {
    return document.querySelector(selector);
  }
  function $$(selector) {
    return [...document.querySelectorAll(selector)];
  }
  function esc(str) {
    return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function padNum(n, width) {
    return String(Math.max(1, Number(n) || 1)).padStart(width, "0");
  }
  function slugifyVi(str) {
    return String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
  }
  function shuffleArr(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }
  function formatDateTime(isoStr) {
    try {
      return new Intl.DateTimeFormat("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(isoStr));
    } catch {
      return "\u2014";
    }
  }
  function formatTimer(seconds) {
    const safe = Math.max(0, seconds);
    const m = String(Math.floor(safe / 60)).padStart(2, "0");
    const s = String(safe % 60).padStart(2, "0");
    return `${m}:${s}`;
  }
  function formatSourceText(source) {
    if (!source) return "";
    const parts = [];
    if (source.chapter) parts.push(`Ch\u01B0\u01A1ng ${source.chapter}`);
    if (Array.isArray(source.pages) && source.pages.length) {
      parts.push(`trang ${source.pages.join(", ")}`);
    }
    return parts.length ? `Ngu\u1ED3n tham chi\u1EBFu: ${parts.join(", ")}` : "";
  }
  function diffTagClass(d) {
    if (d === "D\u1EC5") return "tag-easy";
    if (d === "Kh\xF3") return "tag-hard";
    return "tag-medium";
  }
  var toastTimer = null;
  function toast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    if (toastTimer !== null) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.classList.remove("show"), 2200);
  }
  function downloadJsonFile(filename, dataObj) {
    const blob = new Blob([`${JSON.stringify(dataObj, null, 2)}
`], {
      type: "application/json;charset=utf-8"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
  }

  // src/storage.ts
  var LEGACY_STORE = "qttcdn-study-v2";
  var ACTIVE_SUBJECT_KEY = "dav-quiz-active-subject";
  var BROWSER_SUBJECTS_KEY = "dav-quiz-browser-subjects-v1";
  var VALID_DIFFS = ["D\u1EC5", "Trung b\xECnh", "Kh\xF3"];
  var VALID_TYPES = ["all", "core", "calculation"];
  function stateKeyFor(subjectId) {
    return `dav-quiz-state:${subjectId || "qttcdn"}`;
  }
  function examCfgKeyFor(subjectId) {
    return `dav-quiz-exam-cfg:${subjectId || "qttcdn"}`;
  }
  function loadActiveSubjectId() {
    try {
      return localStorage.getItem(ACTIVE_SUBJECT_KEY) || "qttcdn";
    } catch {
      return "qttcdn";
    }
  }
  function persistActiveSubjectId(id) {
    try {
      localStorage.setItem(ACTIVE_SUBJECT_KEY, id || "qttcdn");
    } catch {
    }
  }
  function loadBrowserSubjects() {
    try {
      const raw = JSON.parse(localStorage.getItem(BROWSER_SUBJECTS_KEY) || "null");
      return raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
    } catch {
      return {};
    }
  }
  function persistBrowserSubjects(map) {
    try {
      localStorage.setItem(BROWSER_SUBJECTS_KEY, JSON.stringify(map));
      return true;
    } catch {
      toast("Kh\xF4ng \u0111\u1EE7 b\u1ED9 nh\u1EDB tr\xECnh duy\u1EC7t. H\xE3y t\u1EA3i file JSON v\u1EC1 ch\xE9p v\xE0o th\u01B0 m\u1EE5c data/.");
      return false;
    }
  }
  function loadStudyState(subjectId) {
    const fallback = { answers: {}, saved: [], examCount: 0, history: [] };
    try {
      let raw = localStorage.getItem(stateKeyFor(subjectId));
      if (!raw && subjectId === "qttcdn") {
        const legacy = localStorage.getItem(LEGACY_STORE);
        if (legacy) {
          localStorage.setItem(stateKeyFor("qttcdn"), legacy);
          raw = legacy;
        }
      }
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return fallback;
      return {
        answers: parsed.answers && typeof parsed.answers === "object" ? parsed.answers : {},
        saved: Array.isArray(parsed.saved) ? parsed.saved.map(Number) : [],
        examCount: Number(parsed.examCount) || 0,
        history: Array.isArray(parsed.history) ? parsed.history : []
      };
    } catch {
      return fallback;
    }
  }
  function persistStudyState(subjectId, state) {
    try {
      localStorage.setItem(stateKeyFor(subjectId), JSON.stringify(state));
    } catch {
    }
  }
  function loadExamConfig(subjectId, chapters) {
    const defaultChapters = chapters.length ? [chapters[0].id] : [1];
    const defaults = {
      count: 30,
      minutes: 90,
      scope: "all",
      chapters: defaultChapters,
      difficulties: [],
      type: "all"
    };
    try {
      const rawStr = localStorage.getItem(examCfgKeyFor(subjectId));
      if (!rawStr) return defaults;
      const raw = JSON.parse(rawStr);
      if (!raw || typeof raw !== "object") return defaults;
      const validDiffs = Array.isArray(raw.difficulties) ? raw.difficulties.filter((d) => VALID_DIFFS.includes(d)) : [];
      const validType = VALID_TYPES.includes(raw.type) ? raw.type : "all";
      return {
        count: Math.max(1, Number(raw.count) || 30),
        minutes: Math.max(1, Math.min(240, Number(raw.minutes) || 90)),
        scope: raw.scope === "custom" ? "custom" : "all",
        chapters: Array.isArray(raw.chapters) ? raw.chapters.map(Number).filter((n) => chapters.some((c) => c.id === n)) : defaultChapters,
        difficulties: validDiffs,
        type: validType
      };
    } catch {
      return defaults;
    }
  }
  function persistExamConfig(subjectId, config) {
    try {
      localStorage.setItem(examCfgKeyFor(subjectId), JSON.stringify(config));
    } catch {
    }
  }

  // src/state.ts
  var BANK_PAGE_SIZE = 25;
  var initialSubjectId = loadActiveSubjectId();
  var initialChapters = DEFAULT_CHAPTERS.map((c) => ({ ...c, topics: [...c.topics] }));
  var app = {
    subjects: [{ ...DEFAULT_SUBJECT_META }],
    activeSubjectId: initialSubjectId,
    serverWritable: false,
    chapters: initialChapters,
    formulas: DEFAULT_FORMULAS.map((f) => ({ ...f })),
    questions: [],
    state: loadStudyState(initialSubjectId),
    examConfig: loadExamConfig(initialSubjectId, initialChapters),
    activeView: "dashboard",
    promptMode: "chapter",
    validatedImport: null,
    bankPage: 1,
    pendingChoices: {},
    practice: {
      title: "",
      items: [],
      index: 0,
      results: {},
      pending: {},
      finished: false,
      savedHistory: false
    },
    examTimer: null,
    examRemaining: 5400,
    examSet: [],
    examAnswers: {},
    activeExamMeta: null
  };
  function getActiveSubjectMeta() {
    return app.subjects.find((s) => s.id === app.activeSubjectId) || app.subjects[0] || DEFAULT_SUBJECT_META;
  }
  function setActiveSubjectId(id) {
    app.activeSubjectId = id || "qttcdn";
    persistActiveSubjectId(app.activeSubjectId);
  }
  function saveExamConfig() {
    persistExamConfig(app.activeSubjectId, app.examConfig);
  }
  var onStateSavedCallback = null;
  function registerStateSavedListener(fn) {
    onStateSavedCallback = fn;
  }
  function saveState() {
    persistStudyState(app.activeSubjectId, app.state);
    onStateSavedCallback?.();
  }

  // src/api.ts
  function normalizeBank(bank) {
    return bank.map((q, idx) => {
      const rawOptions = Array.isArray(q.options) ? q.options.map((x) => typeof x === "string" ? x : String(x.text ?? "")) : Array.isArray(q.o) ? q.o : [];
      const answerIndex = typeof q.correctAnswer === "string" ? "ABCD".indexOf(q.correctAnswer.trim().toUpperCase()) : Number(q.a);
      return {
        id: idx + 1,
        code: q.id || `Q${idx + 1}`,
        ch: Number(q.ch ?? q.chapter ?? q.source?.chapter ?? 1),
        d: q.difficulty === "EASY" ? "D\u1EC5" : q.difficulty === "HARD" ? "Kh\xF3" : "Trung b\xECnh",
        type: String(q.type || "").toLowerCase() === "calculation" ? "calculation" : "core",
        q: q.question || q.q || "",
        o: rawOptions,
        a: answerIndex >= 0 && answerIndex <= 3 ? answerIndex : 0,
        formula: q.explanation?.formula || "",
        why: Array.isArray(q.explanation?.solution) ? q.explanation.solution.join(" ") : q.why || "",
        topic: q.topic || "",
        source: q.source || null,
        note: q.note
      };
    });
  }
  function loadFallbackScript(src) {
    return new Promise((resolve, reject) => {
      if (Array.isArray(window.QUESTION_BANK)) {
        resolve(window.QUESTION_BANK);
        return;
      }
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => {
        if (Array.isArray(window.QUESTION_BANK)) {
          resolve(window.QUESTION_BANK);
        } else {
          reject(new Error("D\u1EEF li\u1EC7u fallback kh\xF4ng h\u1EE3p l\u1EC7"));
        }
      };
      script.onerror = () => reject(new Error(`Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c ${src}`));
      document.head.appendChild(script);
    });
  }
  async function detectServerAndSubjects() {
    const browserMap = loadBrowserSubjects();
    let diskSubjects = null;
    if (location.protocol !== "file:") {
      try {
        const hRes = await fetch("/api/health", { cache: "no-store" });
        if (hRes.ok) {
          const hData = await hRes.json();
          app.serverWritable = Boolean(hData?.ok && hData?.writable);
        }
      } catch {
        app.serverWritable = false;
      }
      if (app.serverWritable) {
        const pendingEntries = Object.values(browserMap);
        if (pendingEntries.length) {
          let syncedCount = 0;
          const remainingMap = { ...browserMap };
          for (const entry of pendingEntries) {
            try {
              const createRes = await fetch("/api/subjects", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  id: entry.id,
                  name: entry.name || entry.id,
                  shortName: entry.shortName || entry.name || entry.id,
                  desc: entry.desc || ""
                })
              });
              if (!createRes.ok) continue;
              const chList = Array.isArray(entry.chapters) ? entry.chapters : [];
              let allChOk = true;
              for (const [chKey, items] of Object.entries(entry.chaptersData || {})) {
                if (!Array.isArray(items) || !items.length) continue;
                const chMeta = chList.find((c) => Number(c.id) === Number(chKey));
                const chRes = await fetch(
                  `/api/subjects/${encodeURIComponent(entry.id)}/chapters/${Number(chKey)}`,
                  {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      title: chMeta?.title || `Ch\u01B0\u01A1ng ${chKey}`,
                      subjectName: entry.name || entry.id,
                      questions: items
                    })
                  }
                );
                if (!chRes.ok) allChOk = false;
              }
              if (Array.isArray(entry.formulas) && entry.formulas.length) {
                const fRes = await fetch(`/api/subjects/${encodeURIComponent(entry.id)}/meta`, {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ formulas: entry.formulas, formulasMode: "replace" })
                });
                if (!fRes.ok) allChOk = false;
              }
              if (allChOk) {
                delete remainingMap[entry.id];
                syncedCount++;
              }
            } catch {
            }
          }
          if (syncedCount > 0) {
            persistBrowserSubjects(remainingMap);
            toast(`\u0110\xE3 \u0111\u1ED3ng b\u1ED9 ${syncedCount} m\xF4n l\u01B0u t\u1EA1m tr\xEAn tr\xECnh duy\u1EC7t v\xE0o th\u01B0 m\u1EE5c data/.`);
          }
        }
        try {
          const sRes = await fetch("/api/subjects", { cache: "no-store" });
          if (sRes.ok) {
            const sData = await sRes.json();
            if (Array.isArray(sData?.subjects) && sData.subjects.length) {
              diskSubjects = sData.subjects;
            }
          }
        } catch {
        }
      }
      if (!diskSubjects) {
        try {
          const idxRes = await fetch("./data/subjects.json", { cache: "no-store" });
          if (idxRes.ok) {
            const idxData = await idxRes.json();
            if (Array.isArray(idxData) && idxData.length) {
              diskSubjects = idxData;
            }
          }
        } catch {
        }
      }
    }
    const merged = diskSubjects ? [...diskSubjects] : [{ ...DEFAULT_SUBJECT_META }];
    if (!app.serverWritable) {
      Object.values(browserMap).forEach((entry) => {
        if (!merged.some((s) => s.id === entry.id)) {
          const qCnt = Object.values(entry.chaptersData || {}).reduce(
            (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
            0
          );
          merged.push({
            id: entry.id,
            name: entry.name || entry.id,
            shortName: entry.shortName || entry.name || entry.id,
            desc: entry.desc || "",
            questionCount: qCnt
          });
        }
      });
    }
    app.subjects = merged;
    if (!app.subjects.some((s) => s.id === app.activeSubjectId)) {
      setActiveSubjectId(app.subjects[0]?.id || "qttcdn");
    }
  }
  async function fetchSubjectContent(slug) {
    const basePath = `./data/${slug}`;
    let subjChapters = [];
    let subjFormulas = [];
    let rawBank = [];
    if (location.protocol !== "file:") {
      try {
        const mRes = await fetch(`${basePath}/subject.json`, { cache: "no-store" });
        if (mRes.ok) {
          const meta = await mRes.json();
          subjFormulas = Array.isArray(meta.formulas) ? meta.formulas : [];
        }
      } catch {
      }
      try {
        const cRes = await fetch(`${basePath}/chapters.json`, { cache: "no-store" });
        if (cRes.ok) {
          const chMeta = await cRes.json();
          if (Array.isArray(chMeta)) {
            subjChapters = chMeta.map((c) => ({
              id: Number(c.id),
              title: c.title || `Ch\u01B0\u01A1ng ${c.id}`,
              desc: c.desc || "",
              topics: Array.isArray(c.topics) ? c.topics : [],
              count: c.count
            }));
          }
        }
      } catch {
      }
      if (subjChapters.length) {
        const results = await Promise.all(
          subjChapters.map(async (c) => {
            const path = `${basePath}/questions_chapter_${c.id}.json`;
            const res = await fetch(path, { cache: "no-store" });
            if (!res.ok) return { id: c.id, items: [], error: void 0 };
            try {
              const items = await res.json();
              if (!Array.isArray(items)) {
                return {
                  id: c.id,
                  items: [],
                  error: `File data/${slug}/questions_chapter_${c.id}.json kh\xF4ng \u0111\xFAng d\u1EA1ng m\u1EA3ng.`
                };
              }
              return {
                id: c.id,
                items: items.map((q) => ({ ...q, chapter: q.chapter ?? q.ch ?? c.id })),
                error: void 0
              };
            } catch {
              return {
                id: c.id,
                items: [],
                error: `L\u1ED7i c\xFA ph\xE1p JSON \u1EDF file data/${slug}/questions_chapter_${c.id}.json.`
              };
            }
          })
        );
        const parseErr = results.find((r) => r.error);
        if (parseErr?.error) toast(parseErr.error);
        rawBank = results.flatMap((r) => r.items);
      }
    } else if (slug === "qttcdn") {
      subjChapters = DEFAULT_CHAPTERS.map((c) => ({ ...c, topics: [...c.topics] }));
      subjFormulas = DEFAULT_FORMULAS.map((f) => ({ ...f }));
      rawBank = await loadFallbackScript("./data/questions.js");
    }
    if (!app.serverWritable) {
      const browserEntry = loadBrowserSubjects()[slug];
      if (browserEntry) {
        if (Array.isArray(browserEntry.formulas) && browserEntry.formulas.length) {
          subjFormulas = browserEntry.formulas;
        }
        if (Array.isArray(browserEntry.chapters) && browserEntry.chapters.length) {
          const chMap = new Map(subjChapters.map((c) => [c.id, c]));
          browserEntry.chapters.forEach((c) => {
            chMap.set(Number(c.id), {
              id: Number(c.id),
              title: c.title || `Ch\u01B0\u01A1ng ${c.id}`,
              desc: c.desc || "",
              topics: Array.isArray(c.topics) ? c.topics : [],
              count: c.count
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
    return { subjChapters, subjFormulas, rawBank };
  }
  async function apiCreateSubject(id, name) {
    const res = await fetch("/api/subjects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, name, shortName: name })
    });
    const payload = await res.json();
    return { ok: Boolean(res.ok && payload.ok), subjects: payload.subjects, error: payload.error };
  }
  async function apiDeleteSubject(slug) {
    const res = await fetch(`/api/subjects/${encodeURIComponent(slug)}`, { method: "DELETE" });
    const payload = await res.json();
    return { ok: Boolean(res.ok && payload.ok), subjects: payload.subjects, error: payload.error };
  }
  async function apiSaveChapterQuestions(slug, chapterNum, title, subjectName, questions, mode = "replace") {
    const res = await fetch(`/api/subjects/${encodeURIComponent(slug)}/chapters/${chapterNum}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, subjectName, questions, mode })
    });
    const payload = await res.json();
    return {
      ok: Boolean(res.ok && payload.ok),
      file: payload.file,
      count: payload.count,
      added: payload.added,
      subjects: payload.subjects,
      error: payload.error
    };
  }
  async function apiSaveSubjectFormulas(slug, formulas, mode = "replace", metaPatch) {
    const res = await fetch(`/api/subjects/${encodeURIComponent(slug)}/meta`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...metaPatch,
        formulas,
        formulasMode: mode
      })
    });
    const payload = await res.json();
    return {
      ok: Boolean(res.ok && payload.ok),
      file: payload.file,
      formulaCount: payload.formulaCount,
      subjects: payload.subjects,
      error: payload.error
    };
  }

  // src/views/questionCard.ts
  function questionHTML(q, exam = false) {
    const saved = app.state.saved.includes(q.id);
    const bankAnswer = app.state.answers[q.id];
    const examAnswer = app.examAnswers[q.id];
    const pending = !exam && !bankAnswer ? app.pendingChoices[q.id] : void 0;
    const locked = Boolean(bankAnswer) && !exam;
    const srcText = formatSourceText(q.source);
    const optionsHTML = q.o.map((optionText, idx) => {
      let cls = "";
      if (bankAnswer && !exam) {
        if (idx === q.a) cls = "correct";
        else if (idx === bankAnswer.choice) cls = "incorrect";
      } else if (examAnswer && exam && idx === examAnswer.choice) {
        cls = "selected";
      } else if (!exam && !bankAnswer && idx === pending) {
        cls = "selected";
      }
      return `
        <button type="button" class="option ${cls}" data-choice="${idx}" ${locked ? "disabled" : ""}>
          <span class="letter">${"ABCD"[idx]}</span>
          <span>${esc(optionText)}</span>
        </button>
      `;
    }).join("");
    const actionsHTML = exam ? '<span class="muted small">Ch\u1ECDn m\u1ED9t \u0111\xE1p \xE1n</span>' : `
        <div class="question-actions-left">
          ${bankAnswer ? `<button type="button" class="btn btn-outline btn-sm retry-question" data-retry="${q.id}">\u21BA L\xE0m l\u1EA1i c\xE2u n\xE0y</button>` : '<button type="button" class="btn btn-primary btn-sm confirm-answer">Ki\u1EC3m tra \u0111\xE1p \xE1n</button>'}
        </div>
        <button type="button" class="save-question ${saved ? "saved" : ""}" data-save="${q.id}">
          ${saved ? "\u2605 \u0110\xE3 \u0111\xE1nh d\u1EA5u" : "\u2606 \u0110\xE1nh d\u1EA5u \xF4n l\u1EA1i"}
        </button>
      `;
    const feedbackHTML = bankAnswer && !exam ? `
          <div class="feedback ${bankAnswer.correct ? "good" : "bad"}">
            <span class="feedback-title">
              ${bankAnswer.correct ? "Ch\xEDnh x\xE1c" : "Ch\u01B0a ch\xEDnh x\xE1c"} \xB7 \u0110\xE1p \xE1n \u0111\xFAng: ${"ABCD"[q.a]}
            </span>
            ${q.formula ? `<div class="feedback-formula">C\xF4ng th\u1EE9c: ${esc(q.formula)}</div>` : ""}
            <div>${esc(q.why)}</div>
            ${srcText ? `<div class="feedback-source">${esc(srcText)}</div>` : ""}
          </div>
        ` : "";
    return `
    <article class="question-card" data-qid="${q.id}"${Number.isInteger(pending) ? ` data-selected="${pending}"` : ""}>
      <div class="question-meta">
        <span class="q-number">C\xE2u ${q.id}${q.code ? ` \xB7 ${esc(q.code)}` : ""}</span>
        <span class="tag">Ch\u01B0\u01A1ng ${q.ch}</span>
        ${q.topic ? `<span class="tag">${esc(q.topic)}</span>` : ""}
        <span class="tag ${diffTagClass(q.d)}">${q.d}</span>
        <span class="tag ${q.type === "calculation" ? "tag-calc" : ""}">
          ${q.type === "calculation" ? "CALCULATION" : "CONCEPT"}
        </span>
        ${saved ? '<span class="tag tag-saved">\u0110\xE3 \u0111\xE1nh d\u1EA5u</span>' : ""}
      </div>
      <p class="question-text">${esc(q.q)}</p>
      <div class="options">${optionsHTML}</div>
      <div class="question-actions">${actionsHTML}</div>
      ${feedbackHTML}
    </article>
  `;
  }

  // src/views/bank.ts
  function syncChapterFilters() {
    const select = $("#chapterFilter");
    if (select) {
      const current = select.value;
      select.innerHTML = '<option value="all">T\u1EA5t c\u1EA3 ch\u01B0\u01A1ng</option>' + app.chapters.map((c) => `<option value="${c.id}">Ch\u01B0\u01A1ng ${c.id}: ${esc(c.title)}</option>`).join("");
      if ([...select.options].some((o) => o.value === current)) {
        select.value = current;
      }
    }
    const fSelect = $("#formulaChapter");
    if (fSelect) {
      const curF = fSelect.value;
      const fChs = [...new Set(app.formulas.map((f) => Number(f.ch)).filter(Boolean))].sort((a, b) => a - b);
      fSelect.innerHTML = '<option value="all">T\u1EA5t c\u1EA3 ch\u01B0\u01A1ng</option>' + fChs.map((id) => `<option value="${id}">Ch\u01B0\u01A1ng ${id}</option>`).join("");
      if ([...fSelect.options].some((o) => o.value === curF)) {
        fSelect.value = curF;
      }
    }
  }
  function syncTopicFilter() {
    const topicSelect = $("#topicFilter");
    const chSelect = $("#chapterFilter");
    if (!topicSelect || !chSelect) return;
    const chVal = chSelect.value;
    const currentTopic = topicSelect.value;
    const counts = /* @__PURE__ */ new Map();
    app.questions.forEach((q) => {
      if (chVal !== "all" && String(q.ch) !== chVal) return;
      const t = (q.topic || "").trim();
      if (!t) return;
      counts.set(t, (counts.get(t) || 0) + 1);
    });
    const sortedTopics = [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0], "vi"));
    topicSelect.innerHTML = '<option value="all">T\u1EA5t c\u1EA3 ch\u1EE7 \u0111\u1EC1</option>' + sortedTopics.map(([topic, cnt]) => `<option value="${esc(topic)}">${esc(topic)} (${cnt})</option>`).join("");
    topicSelect.value = counts.has(currentTopic) ? currentTopic : "all";
  }
  function resetBankFilters(chapterVal = "all") {
    const chEl = $("#chapterFilter");
    if (chEl) chEl.value = chapterVal;
    syncTopicFilter();
    const topicEl = $("#topicFilter");
    const diffEl = $("#difficultyFilter");
    const setEl = $("#setFilter");
    const statusEl = $("#statusFilter");
    const searchEl = $("#bankSearch");
    if (topicEl) topicEl.value = "all";
    if (diffEl) diffEl.value = "all";
    if (setEl) setEl.value = "all";
    if (statusEl) statusEl.value = "all";
    if (searchEl) searchEl.value = "";
    app.bankPage = 1;
  }
  function getFilteredQuestions() {
    const chapter = $("#chapterFilter")?.value || "all";
    const topic = $("#topicFilter")?.value || "all";
    const difficulty = $("#difficultyFilter")?.value || "all";
    const status = $("#statusFilter")?.value || "all";
    const set = $("#setFilter")?.value || "all";
    const query = ($("#bankSearch")?.value || "").trim().toLowerCase();
    return app.questions.filter((q) => {
      if (chapter !== "all" && String(q.ch) !== chapter) return false;
      if (topic !== "all" && (q.topic || "").trim() !== topic) return false;
      if (difficulty !== "all" && q.d !== difficulty) return false;
      if (set !== "all" && (set === "core" ? q.type !== "core" : q.type !== "calculation")) {
        return false;
      }
      const answer = app.state.answers[q.id];
      if (status === "unanswered" && answer) return false;
      if (status === "correct" && !answer?.correct) return false;
      if (status === "wrong" && (!answer || answer.correct)) return false;
      if (status === "saved" && !app.state.saved.includes(q.id)) return false;
      if (query) {
        const hay = `${q.q} ${q.code || ""} ${q.topic || ""}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }
  function renderQuestions() {
    const list = getFilteredQuestions();
    const totalPages = Math.max(1, Math.ceil(list.length / BANK_PAGE_SIZE));
    if (app.bankPage > totalPages) app.bankPage = totalPages;
    if (app.bankPage < 1) app.bankPage = 1;
    const start = (app.bankPage - 1) * BANK_PAGE_SIZE;
    const pageItems = list.slice(start, start + BANK_PAGE_SIZE);
    const badge = $("#bankFilteredBadge");
    if (badge) badge.textContent = `${list.length} / ${app.questions.length} c\xE2u`;
    const practiceBtn = $("#practiceFilteredBtn");
    if (practiceBtn) {
      practiceBtn.textContent = `Luy\u1EC7n t\u1EADp b\u1ED9 l\u1ECDc n\xE0y (${list.length} c\xE2u)`;
      practiceBtn.disabled = list.length === 0;
    }
    const listEl = $("#questionList");
    if (listEl) listEl.innerHTML = pageItems.map((q) => questionHTML(q, false)).join("");
    $("#emptyQuestions")?.classList.toggle("hidden", list.length > 0);
    renderBankPagination(totalPages);
  }
  function renderBankPagination(totalPages) {
    const nav = $("#bankPagination");
    if (!nav) return;
    if (totalPages <= 1) {
      nav.classList.add("hidden");
      nav.innerHTML = "";
      return;
    }
    nav.classList.remove("hidden");
    const pages = [];
    for (let p = 1; p <= totalPages; p++) {
      if (p === 1 || p === totalPages || Math.abs(p - app.bankPage) <= 2) {
        pages.push(p);
      } else if (pages[pages.length - 1] !== "...") {
        pages.push("...");
      }
    }
    nav.innerHTML = [
      `<button type="button" class="page-btn" data-page="${app.bankPage - 1}" ${app.bankPage === 1 ? "disabled" : ""}>\u2039 Tr\u01B0\u1EDBc</button>`,
      ...pages.map(
        (p) => p === "..." ? '<span class="muted small" style="padding:0 4px">\u2026</span>' : `<button type="button" class="page-btn ${p === app.bankPage ? "active" : ""}" data-page="${p}">${p}</button>`
      ),
      `<button type="button" class="page-btn" data-page="${app.bankPage + 1}" ${app.bankPage === totalPages ? "disabled" : ""}>Sau \u203A</button>`
    ].join("");
  }
  function renderQuizStats() {
    const vals = Object.values(app.state.answers);
    const done = vals.length;
    const correct = vals.filter((x) => x.correct).length;
    const total = app.questions.length;
    const pct = total ? done / total * 100 : 0;
    const answeredEl = $("#quizAnswered");
    if (answeredEl) answeredEl.textContent = `\u0110\xE3 l\xE0m ${done} / ${total}`;
    const progressText = $("#quizProgressText");
    if (progressText) progressText.textContent = `Ti\u1EBFn \u0111\u1ED9: ${Math.round(pct)}%`;
    const scoreText = $("#quizScoreText");
    if (scoreText) scoreText.textContent = `\u0110\xFAng ${correct} \xB7 Sai ${done - correct}`;
    const progressBar = $("#quizProgressBar");
    if (progressBar) progressBar.style.width = `${pct}%`;
  }
  function bindBankEvents(deps) {
    $("#chapterFilter")?.addEventListener("change", () => {
      syncTopicFilter();
      app.bankPage = 1;
      renderQuestions();
    });
    ["topicFilter", "difficultyFilter", "statusFilter", "setFilter"].forEach((id) => {
      $(`#${id}`)?.addEventListener("change", () => {
        app.bankPage = 1;
        renderQuestions();
      });
    });
    $("#bankSearch")?.addEventListener("input", () => {
      app.bankPage = 1;
      renderQuestions();
    });
    $("#resetFilters")?.addEventListener("click", () => {
      resetBankFilters("all");
      renderQuestions();
    });
    $("#practiceFilteredBtn")?.addEventListener("click", () => {
      const list = getFilteredQuestions();
      if (!list.length) {
        toast("Kh\xF4ng c\xF3 c\xE2u h\u1ECFi ph\xF9 h\u1EE3p \u0111\u1EC3 luy\u1EC7n t\u1EADp.");
        return;
      }
      const parts = [];
      const ch = $("#chapterFilter")?.value || "all";
      const topic = $("#topicFilter")?.value || "all";
      const diff = $("#difficultyFilter")?.value || "all";
      const set = $("#setFilter")?.value || "all";
      if (ch !== "all") parts.push(`Ch\u01B0\u01A1ng ${ch}`);
      if (topic !== "all") parts.push(topic);
      if (diff !== "all") parts.push(diff);
      if (set === "core") parts.push("CONCEPT");
      if (set === "calculation") parts.push("CALCULATION");
      const label = parts.length ? parts.join(" \xB7 ") : "B\u1ED9 l\u1ECDc ng\xE2n h\xE0ng";
      deps.startPracticeSession({
        title: `${label} (${list.length} c\xE2u)`,
        items: list,
        shuffle: false
      });
    });
    $("#clearFilteredAnswers")?.addEventListener("click", () => {
      const targets = getFilteredQuestions().filter((q) => Boolean(app.state.answers[q.id]));
      if (!targets.length) {
        toast("Kh\xF4ng c\xF3 c\xE2u n\xE0o \u0111\xE3 tr\u1EA3 l\u1EDDi trong b\u1ED9 l\u1ECDc hi\u1EC7n t\u1EA1i.");
        return;
      }
      if (!confirm(`L\xE0m s\u1EA1ch \u0111\xE1p \xE1n \u0111\xE3 ch\u1ECDn c\u1EE7a ${targets.length} c\xE2u \u0111ang l\u1ECDc \u0111\u1EC3 l\xE0m l\u1EA1i?`)) {
        return;
      }
      targets.forEach((q) => {
        delete app.state.answers[q.id];
        delete app.pendingChoices[q.id];
      });
      saveState();
      renderQuestions();
      toast(`\u0110\xE3 l\xE0m s\u1EA1ch ${targets.length} c\xE2u h\u1ECFi.`);
    });
    $("#clearAllAnswers")?.addEventListener("click", () => {
      const count = Object.keys(app.state.answers).length;
      if (!count) {
        toast("Ch\u01B0a c\xF3 c\xE2u tr\u1EA3 l\u1EDDi n\xE0o c\u1EA7n x\xF3a.");
        return;
      }
      if (!confirm(`X\xF3a to\xE0n b\u1ED9 ${count} \u0111\xE1p \xE1n \u0111\xE3 tr\u1EA3 l\u1EDDi \u0111\u1EC3 \xF4n l\u1EA1i t\u1EEB \u0111\u1EA7u?`)) {
        return;
      }
      app.state.answers = {};
      app.pendingChoices = {};
      saveState();
      renderQuestions();
      toast(`\u0110\xE3 l\xE0m s\u1EA1ch to\xE0n b\u1ED9 ${count} c\xE2u h\u1ECFi.`);
    });
    $("#bankPagination")?.addEventListener("click", (e) => {
      const btn = e.target?.closest("[data-page]");
      if (!btn || btn.disabled) return;
      app.bankPage = Number(btn.dataset.page);
      renderQuestions();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    $("#questionList")?.addEventListener("click", (e) => {
      const target = e.target;
      const card = target?.closest(".question-card");
      if (!card) return;
      const id = Number(card.dataset.qid);
      const q = app.questions.find((item) => item.id === id);
      if (!q) return;
      const choiceBtn = target?.closest("[data-choice]");
      if (choiceBtn) {
        if (app.state.answers[id]) return;
        const choice = Number(choiceBtn.dataset.choice);
        app.pendingChoices[id] = choice;
        card.querySelectorAll(".option").forEach((btn) => btn.classList.remove("selected"));
        choiceBtn.classList.add("selected");
        card.dataset.selected = String(choice);
        return;
      }
      const statusVal = $("#statusFilter")?.value || "all";
      if (target?.closest(".confirm-answer")) {
        if (app.state.answers[id]) return;
        const choice = app.pendingChoices[id];
        if (!Number.isInteger(choice)) {
          toast("H\xE3y ch\u1ECDn m\u1ED9t ph\u01B0\u01A1ng \xE1n tr\u01B0\u1EDBc khi ki\u1EC3m tra.");
          return;
        }
        delete app.pendingChoices[id];
        app.state.answers[id] = { choice, correct: choice === q.a };
        saveState();
        if (statusVal === "all") {
          card.outerHTML = questionHTML(q, false);
        } else {
          renderQuestions();
        }
        toast(choice === q.a ? "Ch\xEDnh x\xE1c." : "Ch\u01B0a ch\xEDnh x\xE1c. Xem gi\u1EA3i th\xEDch b\xEAn d\u01B0\u1EDBi.");
        return;
      }
      if (target?.closest("[data-retry]")) {
        delete app.state.answers[id];
        delete app.pendingChoices[id];
        saveState();
        if (statusVal === "all") {
          card.outerHTML = questionHTML(q, false);
        } else {
          renderQuestions();
        }
        toast("\u0110\xE3 l\xE0m s\u1EA1ch c\xE2u h\u1ECFi, b\u1EA1n c\xF3 th\u1EC3 ch\u1ECDn l\u1EA1i \u0111\xE1p \xE1n.");
        return;
      }
      if (target?.closest("[data-save]")) {
        const isSaved = app.state.saved.includes(id);
        app.state.saved = isSaved ? app.state.saved.filter((x) => x !== id) : [...app.state.saved, id];
        saveState();
        if (statusVal === "saved") {
          renderQuestions();
        } else {
          card.outerHTML = questionHTML(q, false);
        }
        toast(isSaved ? "\u0110\xE3 b\u1ECF \u0111\xE1nh d\u1EA5u." : "\u0110\xE3 th\xEAm v\xE0o danh s\xE1ch \xF4n l\u1EA1i.");
      }
    });
  }

  // src/views/dashboard.ts
  function renderDashboard() {
    const vals = Object.values(app.state.answers);
    const done = vals.length;
    const correct = vals.filter((x) => x.correct).length;
    const wrong = done - correct;
    const total = app.questions.length;
    const pct = total ? done / total * 100 : 0;
    const setText = (sel, val) => {
      const el = $(sel);
      if (el) el.textContent = String(val);
    };
    setText("#statTotalQuestions", total);
    setText("#statTotalChapters", app.chapters.length);
    setText("#statDone", done);
    setText("#statCorrect", correct);
    setText("#statWrong", wrong);
    setText("#statAccuracy", done ? `${Math.round(correct / done * 100)}%` : "\u2014");
    setText("#statSessions", app.state.history.length);
    setText("#statDonePct", `${Math.round(pct)}%`);
    const doneBar = $("#doneBar");
    if (doneBar) doneBar.style.width = `${pct}%`;
    setText("#dashboardChapterMeta", `${app.chapters.length} ch\u01B0\u01A1ng \xB7 ${total} c\xE2u h\u1ECFi`);
    setText("#sideUnansweredCount", Math.max(0, total - done));
    setText("#sideWrongCount", wrong);
    setText("#sideFormulaCount", app.formulas.length);
    const chapterProgress = $("#chapterProgress");
    if (chapterProgress) {
      if (!app.chapters.length) {
        chapterProgress.innerHTML = '<div class="empty-state">M\xF4n n\xE0y ch\u01B0a c\xF3 ch\u01B0\u01A1ng n\xE0o. M\u1EDF m\u1EE5c <strong>Qu\u1EA3n l\xFD m\xF4n</strong> \u0111\u1EC3 t\u1EA1o prompt v\xE0 n\u1EA1p c\xE2u h\u1ECFi JSON v\xE0o th\u01B0 m\u1EE5c m\xF4n.</div>';
      } else {
        chapterProgress.innerHTML = app.chapters.map((c) => {
          const qs = app.questions.filter((q) => q.ch === c.id);
          const answered = qs.filter((q) => Boolean(app.state.answers[q.id]));
          const chCorrect = answered.filter((q) => app.state.answers[q.id]?.correct).length;
          const chPct = qs.length ? answered.length / qs.length * 100 : 0;
          const accText = answered.length ? ` \xB7 \u0110\xFAng ${Math.round(chCorrect / answered.length * 100)}%` : "";
          const topicsBlock = c.topics.length ? `
              <details class="chapter-topics-details">
                <summary>N\u1ED9i dung tr\u1ECDng t\xE2m (${c.topics.length} ch\u1EE7 \u0111\u1EC1)</summary>
                <ul class="chapter-topics-list">
                  ${c.topics.map((t) => `<li>${esc(t)}</li>`).join("")}
                </ul>
              </details>
            ` : "";
          return `
            <div class="chapter-item">
              <div class="chapter-top">
                <div class="chapter-title-wrap">
                  <div class="chapter-title-line">
                    <span class="chapter-num">Ch\u01B0\u01A1ng ${c.id}</span>
                    <span class="chapter-name">${esc(c.title)}</span>
                    <span class="tag">${qs.length} c\xE2u</span>
                  </div>
                  ${c.desc ? `<p class="chapter-desc">${esc(c.desc)}</p>` : ""}
                </div>
                <div class="chapter-actions">
                  <button type="button" class="btn btn-primary btn-sm" data-practice-ch="${c.id}">Luy\u1EC7n ch\u01B0\u01A1ng n\xE0y</button>
                  <button type="button" class="btn btn-outline btn-sm" data-bank-ch="${c.id}">Xem ng\xE2n h\xE0ng</button>
                </div>
              </div>
              <div class="chapter-progress-row">
                <div class="progress-bar"><span style="width:${chPct}%"></span></div>
                <span class="chapter-stats-text mono">${answered.length}/${qs.length} (${Math.round(chPct)}%)${accText}</span>
              </div>
              ${topicsBlock}
            </div>
          `;
        }).join("");
      }
    }
    renderRecentSessions();
  }
  function renderRecentSessions() {
    const container = $("#recentSessions");
    const clearBtn = $("#clearHistoryBtn");
    if (!container || !clearBtn) return;
    const history = [...app.state.history].reverse().slice(0, 10);
    clearBtn.classList.toggle("hidden", history.length === 0);
    if (!history.length) {
      container.innerHTML = '<div class="empty-state">Ch\u01B0a c\xF3 phi\xEAn luy\u1EC7n t\u1EADp ho\u1EB7c thi th\u1EED n\xE0o \u0111\u01B0\u1EE3c ho\xE0n th\xE0nh.</div>';
      return;
    }
    const rows = history.map((item) => {
      const total = item.total || 0;
      const correct = item.correct || 0;
      const acc = total ? Math.round(correct / total * 100) : 0;
      const kind = item.mode === "practice" ? "Luy\u1EC7n t\u1EADp" : "Thi th\u1EED";
      const scoreBadge = item.mode === "practice" ? `<span class="badge ${acc >= 70 ? "badge-success" : acc >= 50 ? "badge-primary" : "badge-danger"}">${acc}%</span>` : `<span class="badge ${item.score >= 7 ? "badge-success" : item.score >= 5 ? "badge-primary" : "badge-danger"}">${Number(item.score || 0).toFixed(1)}/10</span>`;
      return `
        <tr>
          <td class="mono muted">${formatDateTime(item.date)}</td>
          <td>
            <span class="tag">${kind}</span>
            <span>${esc(item.scope || "T\u1ED5ng h\u1EE3p")}</span>
          </td>
          <td class="mono">${correct}/${total} \u0111\xFAng</td>
          <td>${scoreBadge}</td>
        </tr>
      `;
    }).join("");
    container.innerHTML = `
    <div class="table-wrap">
      <table class="session-table">
        <thead>
          <tr>
            <th>Th\u1EDDi gian</th>
            <th>Ph\u1EA1m vi</th>
            <th>K\u1EBFt qu\u1EA3</th>
            <th>\u0110\xE1nh gi\xE1</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
  }
  function bindDashboardEvents(deps) {
    $("#chapterProgress")?.addEventListener("click", (e) => {
      const target = e.target;
      const practiceBtn = target?.closest("[data-practice-ch]");
      if (practiceBtn) {
        const chId = Number(practiceBtn.dataset.practiceCh);
        const ch = app.chapters.find((c) => c.id === chId);
        const items = app.questions.filter((q) => q.ch === chId);
        if (!items.length) {
          toast("Ch\u01B0\u01A1ng n\xE0y ch\u01B0a c\xF3 c\xE2u h\u1ECFi.");
          return;
        }
        deps.startPracticeSession({
          title: `Ch\u01B0\u01A1ng ${chId}: ${ch ? ch.title : ""}`,
          items,
          shuffle: false
        });
        return;
      }
      const bankBtn = target?.closest("[data-bank-ch]");
      if (bankBtn?.dataset.bankCh) {
        deps.openBankForChapter(bankBtn.dataset.bankCh);
      }
    });
    $("#clearHistoryBtn")?.addEventListener("click", () => {
      if (!confirm("X\xF3a l\u1ECBch s\u1EED c\xE1c phi\xEAn luy\u1EC7n t\u1EADp v\xE0 thi th\u1EED g\u1EA7n \u0111\xE2y?")) return;
      app.state.history = [];
      saveState();
      toast("\u0110\xE3 x\xF3a l\u1ECBch s\u1EED phi\xEAn h\u1ECDc.");
    });
    $("#quickRandomPractice")?.addEventListener("click", () => deps.startRandomPractice(20));
    $("#sideRandomPractice")?.addEventListener("click", () => deps.startRandomPractice(20));
    $("#sideUnansweredPractice")?.addEventListener("click", () => {
      const pool = app.questions.filter((q) => !app.state.answers[q.id]);
      if (!pool.length) {
        toast("B\u1EA1n \u0111\xE3 l\xE0m h\u1EBFt t\u1EA5t c\u1EA3 c\xE2u h\u1ECFi trong ng\xE2n h\xE0ng.");
        return;
      }
      deps.startPracticeSession({
        title: "Luy\u1EC7n c\xE2u ch\u01B0a l\xE0m",
        items: shuffleArr(pool).slice(0, 20),
        shuffle: false
      });
    });
    $("#sideWrongPractice")?.addEventListener("click", () => {
      const pool = app.questions.filter((q) => {
        const ans = app.state.answers[q.id];
        return Boolean(ans && !ans.correct);
      });
      if (!pool.length) {
        toast("Hi\u1EC7n kh\xF4ng c\xF3 c\xE2u l\xE0m sai n\xE0o c\u1EA7n \xF4n l\u1EA1i.");
        return;
      }
      deps.startPracticeSession({
        title: `\xD4n l\u1EA1i c\xE2u l\xE0m sai (${pool.length} c\xE2u)`,
        items: pool,
        shuffle: true
      });
    });
  }

  // src/views/exam.ts
  function getExamPool(cfg = app.examConfig) {
    return app.questions.filter((q) => {
      if (cfg.scope === "custom" && !cfg.chapters.includes(q.ch)) return false;
      if (cfg.difficulties.length && !cfg.difficulties.includes(q.d)) return false;
      if (cfg.type !== "all" && q.type !== cfg.type) return false;
      return true;
    });
  }
  function formatScopeSummary(cfg = app.examConfig) {
    if (cfg.scope === "all") return "T\u1ED5ng h\u1EE3p t\u1EA5t c\u1EA3 ch\u01B0\u01A1ng";
    const sorted = [...cfg.chapters].sort((a, b) => a - b);
    return sorted.length ? `Ch\u01B0\u01A1ng ${sorted.join(", ")}` : "Ch\u01B0a ch\u1ECDn ch\u01B0\u01A1ng";
  }
  function formatDiffSummary(cfg = app.examConfig) {
    return cfg.difficulties.length ? cfg.difficulties.join(" \xB7 ") : "T\u1ED5ng h\u1EE3p m\u1EE9c \u0111\u1ED9";
  }
  function formatTypeSummary(cfg = app.examConfig) {
    if (cfg.type === "core") return "CONCEPT";
    if (cfg.type === "calculation") return "CALCULATION";
    return "T\u1EA5t c\u1EA3 d\u1EA1ng";
  }
  function renderExamConfig() {
    const pool = getExamPool();
    const requested = Math.max(1, Math.min(500, Number(app.examConfig.count) || 1));
    const actual = Math.min(requested, pool.length);
    const mins = Math.max(1, Math.min(240, Number(app.examConfig.minutes) || 1));
    $$("#examScopeGroup [data-scope]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.scope === app.examConfig.scope);
    });
    const picker = $("#examChapterPicker");
    if (picker) {
      picker.classList.toggle("hidden", app.examConfig.scope !== "custom");
      const baseWithoutCh = app.questions.filter(
        (q) => (!app.examConfig.difficulties.length || app.examConfig.difficulties.includes(q.d)) && (app.examConfig.type === "all" || q.type === app.examConfig.type)
      );
      picker.innerHTML = app.chapters.map((c) => {
        const cnt = baseWithoutCh.filter((q) => q.ch === c.id).length;
        const active = app.examConfig.chapters.includes(c.id);
        return `
          <button type="button" class="cfg-chapter-chip ${active ? "active" : ""}" data-exam-ch="${c.id}">
            <span>Ch\u01B0\u01A1ng ${c.id}</span>
            <small>${cnt} c\xE2u</small>
          </button>
        `;
      }).join("");
    }
    $$("#examDiffGroup [data-diff]").forEach((btn) => {
      const d = btn.dataset.diff;
      const active = d === "all" ? app.examConfig.difficulties.length === 0 : app.examConfig.difficulties.includes(d);
      btn.classList.toggle("active", active);
    });
    $$("#examTypeGroup [data-type]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.type === app.examConfig.type);
    });
    const countInput = $("#examCountInput");
    const timeInput = $("#examTimeInput");
    if (countInput && document.activeElement !== countInput) countInput.value = String(requested);
    if (timeInput && document.activeElement !== timeInput) timeInput.value = String(mins);
    $$("#examCountPresets [data-count]").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.count) === requested);
    });
    $$("#examTimePresets [data-time]").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.time) === mins);
    });
    const setText = (sel, val) => {
      const el = $(sel);
      if (el) el.textContent = String(val);
    };
    setText("#examFactCount", actual);
    setText("#examFactTime", `${mins} ph\xFAt`);
    setText("#examFactPool", pool.length);
    setText("#examArtScope", formatScopeSummary());
    setText("#examEyebrow", `${actual} c\xE2u \xB7 ${mins} ph\xFAt`);
    const hint = $("#examPoolHint");
    const startBtn = $("#startExam");
    if (!hint || !startBtn) return;
    if (!app.questions.length) {
      hint.className = "cfg-pool-hint warn";
      hint.textContent = "M\xF4n n\xE0y ch\u01B0a c\xF3 c\xE2u h\u1ECFi n\xE0o. H\xE3y n\u1EA1p c\xE2u h\u1ECFi \u1EDF m\u1EE5c Qu\u1EA3n l\xFD m\xF4n.";
      startBtn.disabled = true;
    } else if (app.examConfig.scope === "custom" && !app.examConfig.chapters.length) {
      hint.className = "cfg-pool-hint error";
      hint.textContent = "H\xE3y ch\u1ECDn \xEDt nh\u1EA5t 1 ch\u01B0\u01A1ng \u0111\u1EC3 t\u1EA1o \u0111\u1EC1 thi.";
      startBtn.disabled = true;
    } else if (!pool.length) {
      hint.className = "cfg-pool-hint error";
      hint.textContent = "Kh\xF4ng c\xF3 c\xE2u h\u1ECFi n\xE0o kh\u1EDBp v\u1EDBi b\u1ED9 l\u1ECDc hi\u1EC7n t\u1EA1i. H\xE3y n\u1EDBi r\u1ED9ng ch\u01B0\u01A1ng, m\u1EE9c \u0111\u1ED9 ho\u1EB7c d\u1EA1ng c\xE2u h\u1ECFi.";
      startBtn.disabled = true;
    } else if (requested > pool.length) {
      hint.className = "cfg-pool-hint warn";
      hint.textContent = `Kho c\xE2u h\u1ECFi kh\u1EDBp b\u1ED9 l\u1ECDc hi\u1EC7n c\xF3 ${pool.length} c\xE2u (\xEDt h\u01A1n ${requested} c\xE2u y\xEAu c\u1EA7u). \u0110\u1EC1 thi s\u1EBD l\u1EA5y t\u1ED1i \u0111a ${pool.length} c\xE2u.`;
      startBtn.disabled = false;
    } else {
      hint.className = "cfg-pool-hint";
      hint.textContent = `S\u1EB5n s\xE0ng l\u1EA5y ng\u1EABu nhi\xEAn ${actual}/${pool.length} c\xE2u \xB7 ${formatScopeSummary()} \xB7 ${formatDiffSummary()} \xB7 ${formatTypeSummary()}.`;
      startBtn.disabled = false;
    }
  }
  function clearExamTimer() {
    if (app.examTimer !== null) {
      window.clearInterval(app.examTimer);
      app.examTimer = null;
    }
  }
  function showExamIntro() {
    clearExamTimer();
    app.examSet = [];
    $("#examWorkspace")?.classList.add("hidden");
    $("#examResult")?.classList.add("hidden");
    $("#examIntro")?.classList.remove("hidden");
    renderExamConfig();
  }
  function startExam() {
    if (!app.questions.length) {
      toast("Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c ng\xE2n h\xE0ng c\xE2u h\u1ECFi.");
      return;
    }
    if (app.examConfig.scope === "custom" && !app.examConfig.chapters.length) {
      toast("H\xE3y ch\u1ECDn \xEDt nh\u1EA5t 1 ch\u01B0\u01A1ng.");
      return;
    }
    const pool = getExamPool();
    if (!pool.length) {
      toast("Kh\xF4ng c\xF3 c\xE2u h\u1ECFi ph\xF9 h\u1EE3p v\u1EDBi b\u1ED9 l\u1ECDc hi\u1EC7n t\u1EA1i.");
      return;
    }
    const count = Math.min(Math.max(1, Number(app.examConfig.count) || 30), pool.length);
    const mins = Math.max(1, Math.min(240, Number(app.examConfig.minutes) || 90));
    app.examSet = shuffleArr(pool).slice(0, count);
    app.examAnswers = {};
    app.examRemaining = mins * 60;
    app.activeExamMeta = {
      count: app.examSet.length,
      minutes: mins,
      scope: formatScopeSummary(),
      diff: formatDiffSummary(),
      type: formatTypeSummary()
    };
    $("#examIntro")?.classList.add("hidden");
    $("#examResult")?.classList.add("hidden");
    const workspace = $("#examWorkspace");
    if (workspace) {
      workspace.classList.remove("hidden");
      workspace.innerHTML = `
      <div class="exam-work-head">
        <div>
          <strong>\u0110\u1EC1 thi th\u1EED \xB7 ${app.activeExamMeta.count} c\xE2u (${app.activeExamMeta.minutes} ph\xFAt)</strong>
          <div class="muted small">${app.activeExamMeta.scope} \xB7 ${app.activeExamMeta.diff} \xB7 ${app.activeExamMeta.type}</div>
        </div>
        <div class="exam-work-right">
          <button type="button" class="btn btn-outline btn-sm" id="cancelExam">\u2190 C\u1EA5u h\xECnh l\u1EA1i</button>
          <div>
            <div class="muted small">C\xF2n l\u1EA1i</div>
            <div class="timer" id="examTimer">${formatTimer(app.examRemaining)}</div>
          </div>
        </div>
      </div>
      <div class="exam-questions">${app.examSet.map((q) => questionHTML(q, true)).join("")}</div>
      <div class="exam-submit-row">
        <span class="muted" id="examProgress">0 / ${app.examSet.length} c\xE2u \u0111\xE3 ch\u1ECDn</span>
        <button type="button" class="btn btn-primary" id="submitExam">N\u1ED9p b\xE0i thi \u2192</button>
      </div>
    `;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    clearExamTimer();
    const warnAt = Math.min(300, Math.ceil(app.examRemaining * 0.2));
    app.examTimer = window.setInterval(() => {
      app.examRemaining--;
      const timerEl = $("#examTimer");
      if (timerEl) {
        timerEl.textContent = formatTimer(app.examRemaining);
        if (app.examRemaining <= warnAt) timerEl.classList.add("warning");
      }
      if (app.examRemaining <= 0) finishExam();
    }, 1e3);
  }
  function finishExam() {
    if (!app.examSet.length) return;
    clearExamTimer();
    const snapshot = [...app.examSet];
    const correct = snapshot.filter((q) => app.examAnswers[q.id]?.choice === q.a).length;
    const answered = Object.keys(app.examAnswers).length;
    const score = correct / snapshot.length * 10;
    const meta = app.activeExamMeta || {
      count: snapshot.length,
      minutes: app.examConfig.minutes,
      scope: formatScopeSummary(),
      diff: formatDiffSummary(),
      type: formatTypeSummary()
    };
    app.state.examCount++;
    app.state.history.push({
      mode: "exam",
      date: (/* @__PURE__ */ new Date()).toISOString(),
      correct,
      answered,
      total: snapshot.length,
      minutes: meta.minutes,
      scope: meta.scope,
      score: Number(score.toFixed(2))
    });
    snapshot.forEach((q) => {
      const ans = app.examAnswers[q.id];
      if (ans) {
        app.state.answers[q.id] = {
          choice: ans.choice,
          correct: ans.choice === q.a
        };
      }
    });
    saveState();
    const reviewRows = snapshot.map((q, idx) => {
      const a = app.examAnswers[q.id];
      const tag = !a ? '<span class="tag">B\u1ECF tr\u1ED1ng</span>' : a.choice === q.a ? '<span class="tag tag-easy">\u0110\xFAng</span>' : `<span class="tag tag-hard">Sai (Ch\u1ECDn ${"ABCD"[a.choice]}, \u0111\xFAng ${"ABCD"[q.a]})</span>`;
      return `
        <div class="summary-review-row">
          <span class="mono small muted">#${idx + 1}</span>
          <span class="q-snippet">${esc(q.q)}</span>
          ${tag}
        </div>
      `;
    }).join("");
    $("#examWorkspace")?.classList.add("hidden");
    const resultEl = $("#examResult");
    if (resultEl) {
      resultEl.classList.remove("hidden");
      resultEl.innerHTML = `
      <div class="card summary-card">
        <div class="section-header">
          <div>
            <h1>K\u1EBFt qu\u1EA3 thi th\u1EED</h1>
            <p class="muted">${meta.scope} \xB7 ${meta.diff} \xB7 ${meta.type} \xB7 ${meta.minutes} ph\xFAt</p>
          </div>
        </div>

        <div class="summary-grid">
          <div class="summary-box">
            <strong>${score.toFixed(1)} / 10</strong>
            <span>\u0110i\u1EC3m quy \u0111\u1ED5i</span>
          </div>
          <div class="summary-box">
            <strong class="text-success">${correct}</strong>
            <span>C\xE2u \u0111\xFAng</span>
          </div>
          <div class="summary-box">
            <strong class="text-danger">${snapshot.length - correct}</strong>
            <span>Sai / b\u1ECF tr\u1ED1ng</span>
          </div>
          <div class="summary-box">
            <strong>${answered}/${snapshot.length}</strong>
            <span>\u0110\xE3 tr\u1EA3 l\u1EDDi</span>
          </div>
        </div>

        <div class="summary-actions">
          <button type="button" class="btn btn-primary btn-sm" id="reviewExam">Xem l\u1EA1i trong ng\xE2n h\xE0ng</button>
          <button type="button" class="btn btn-outline btn-sm" id="againExam">L\xE0m \u0111\u1EC1 kh\xE1c (c\xF9ng c\u1EA5u h\xECnh)</button>
          <button type="button" class="btn btn-outline btn-sm" id="reconfigExam">C\u1EA5u h\xECnh \u0111\u1EC1 m\u1EDBi</button>
        </div>

        <div class="summary-review-list">
          <h3>Chi ti\u1EBFt b\xE0i l\xE0m</h3>
          ${reviewRows}
        </div>
      </div>
    `;
    }
    app.examSet = [];
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function bindExamEvents(deps) {
    $("#examIntro")?.addEventListener("click", (e) => {
      const target = e.target;
      const scopeBtn = target?.closest("[data-scope]");
      if (scopeBtn?.dataset.scope) {
        app.examConfig.scope = scopeBtn.dataset.scope;
        if (app.examConfig.scope === "custom" && !app.examConfig.chapters.length) {
          app.examConfig.chapters = [app.chapters[0]?.id || 1];
        }
        saveExamConfig();
        renderExamConfig();
        return;
      }
      const chBtn = target?.closest("[data-exam-ch]");
      if (chBtn?.dataset.examCh) {
        const ch = Number(chBtn.dataset.examCh);
        app.examConfig.chapters = app.examConfig.chapters.includes(ch) ? app.examConfig.chapters.filter((x) => x !== ch) : [...app.examConfig.chapters, ch];
        saveExamConfig();
        renderExamConfig();
        return;
      }
      const diffBtn = target?.closest("[data-diff]");
      if (diffBtn?.dataset.diff) {
        const d = diffBtn.dataset.diff;
        if (d === "all") {
          app.examConfig.difficulties = [];
        } else {
          const diffVal = d;
          app.examConfig.difficulties = app.examConfig.difficulties.includes(diffVal) ? app.examConfig.difficulties.filter((x) => x !== diffVal) : [...app.examConfig.difficulties, diffVal];
          if (app.examConfig.difficulties.length === 3) app.examConfig.difficulties = [];
        }
        saveExamConfig();
        renderExamConfig();
        return;
      }
      const typeBtn = target?.closest("[data-type]");
      if (typeBtn?.dataset.type) {
        app.examConfig.type = typeBtn.dataset.type;
        saveExamConfig();
        renderExamConfig();
        return;
      }
      const countBtn = target?.closest("[data-count]");
      if (countBtn?.dataset.count) {
        app.examConfig.count = Number(countBtn.dataset.count);
        const countInput = $("#examCountInput");
        if (countInput) countInput.value = String(app.examConfig.count);
        saveExamConfig();
        renderExamConfig();
        return;
      }
      const timeBtn = target?.closest("[data-time]");
      if (timeBtn?.dataset.time) {
        app.examConfig.minutes = Number(timeBtn.dataset.time);
        const timeInput = $("#examTimeInput");
        if (timeInput) timeInput.value = String(app.examConfig.minutes);
        saveExamConfig();
        renderExamConfig();
      }
    });
    $("#examCountInput")?.addEventListener("input", (e) => {
      const v = parseInt(e.target.value, 10);
      if (Number.isFinite(v) && v >= 1) {
        app.examConfig.count = Math.min(500, v);
        saveExamConfig();
        renderExamConfig();
      }
    });
    $("#examCountInput")?.addEventListener("blur", (e) => {
      const el = e.target;
      const v = Math.max(1, Math.min(500, parseInt(el.value, 10) || 30));
      app.examConfig.count = v;
      el.value = String(v);
      saveExamConfig();
      renderExamConfig();
    });
    $("#examTimeInput")?.addEventListener("input", (e) => {
      const v = parseInt(e.target.value, 10);
      if (Number.isFinite(v) && v >= 1) {
        app.examConfig.minutes = Math.min(240, v);
        saveExamConfig();
        renderExamConfig();
      }
    });
    $("#examTimeInput")?.addEventListener("blur", (e) => {
      const el = e.target;
      const v = Math.max(1, Math.min(240, parseInt(el.value, 10) || 90));
      app.examConfig.minutes = v;
      el.value = String(v);
      saveExamConfig();
      renderExamConfig();
    });
    $("#startExam")?.addEventListener("click", startExam);
    $("#examWorkspace")?.addEventListener("click", (e) => {
      const target = e.target;
      if (target?.closest("#cancelExam")) {
        if (!Object.keys(app.examAnswers).length || confirm("H\u1EE7y b\xE0i thi hi\u1EC7n t\u1EA1i v\xE0 quay l\u1EA1i m\xE0n h\xECnh c\u1EA5u h\xECnh?")) {
          showExamIntro();
        }
        return;
      }
      const card = target?.closest(".question-card");
      const choiceBtn = target?.closest("[data-choice]");
      if (choiceBtn && card) {
        const id = Number(card.dataset.qid);
        const choice = Number(choiceBtn.dataset.choice);
        app.examAnswers[id] = { choice };
        card.querySelectorAll(".option").forEach((btn) => {
          btn.classList.toggle("selected", Number(btn.dataset.choice) === choice);
        });
        const progress = $("#examProgress");
        if (progress) {
          progress.textContent = `${Object.keys(app.examAnswers).length} / ${app.examSet.length} c\xE2u \u0111\xE3 ch\u1ECDn`;
        }
        return;
      }
      if (target?.closest("#submitExam")) {
        if (!confirm("B\u1EA1n ch\u1EAFc ch\u1EAFn mu\u1ED1n n\u1ED9p b\xE0i?")) return;
        finishExam();
      }
    });
    $("#examResult")?.addEventListener("click", (e) => {
      const target = e.target;
      if (target?.id === "reviewExam") deps.resetBankAndOpen();
      if (target?.id === "againExam") startExam();
      if (target?.id === "reconfigExam") showExamIntro();
    });
  }

  // src/views/migrate.ts
  function renderSubjectHeader() {
    const meta = getActiveSubjectMeta();
    const labelEl = $("#activeSubjectLabel");
    if (labelEl) labelEl.textContent = `${meta.name}:`;
    const descEl = $("#activeSubjectDesc");
    if (descEl) {
      descEl.textContent = meta.desc || "\xD4n t\u1EADp tr\u1EAFc nghi\u1EC7m theo ch\u01B0\u01A1ng, ti\u1EBFn \u0111\u1ED9 \u0111\u01B0\u1EE3c l\u01B0u ri\xEAng cho t\u1EEBng m\xF4n.";
    }
    document.title = `DAV Quiz \u2014 ${meta.shortName || meta.name}`;
    const navSelect = $("#subjectSwitcher");
    if (navSelect) {
      navSelect.innerHTML = app.subjects.map((s) => `<option value="${esc(s.id)}">${esc(s.shortName || s.name)}</option>`).join("") + '<option value="__manage__">+ Qu\u1EA3n l\xFD / Th\xEAm m\xF4n...</option>';
      navSelect.value = app.subjects.some((s) => s.id === app.activeSubjectId) ? app.activeSubjectId : app.subjects[0]?.id || "qttcdn";
    }
    const targetSelect = $("#migTargetSubject");
    if (targetSelect) {
      const prev = targetSelect.value;
      targetSelect.innerHTML = app.subjects.map((s) => `<option value="${esc(s.id)}">${esc(s.name)} (data/${esc(s.id)}/)</option>`).join("");
      targetSelect.value = app.subjects.some((s) => s.id === prev) ? prev : app.activeSubjectId;
    }
    const badge = $("#migServerBadge");
    if (badge) {
      if (app.serverWritable) {
        badge.className = "badge badge-success";
        badge.textContent = "K\u1EBFt n\u1ED1i data/ (ghi file tr\u1EF1c ti\u1EBFp)";
      } else {
        badge.className = "badge badge-info";
        badge.textContent = "Ch\u1EBF \u0111\u1ED9 t\u0129nh (l\u01B0u tr\xECnh duy\u1EC7t)";
      }
    }
    const intro = $("#migImportIntro");
    if (intro) {
      intro.innerHTML = app.serverWritable ? "D\xE1n nguy\xEAn \u0111o\u1EA1n AI tr\u1EA3 v\u1EC1 v\xE0o \xF4 d\u01B0\u1EDBi \u0111\xE2y (web t\u1EF1 nh\u1EADn di\u1EC7n l\xE0 <strong>c\xE2u h\u1ECFi tr\u1EAFc nghi\u1EC7m</strong> hay <strong>b\u1EA3ng c\xF4ng th\u1EE9c cho <code>subject.json</code></strong> v\xE0 t\u1EF1 b\u1ECF khung <code>```json</code> n\u1EBFu c\xF3), r\u1ED3i l\u01B0u th\u1EB3ng v\xE0o th\u01B0 m\u1EE5c <code>data/&lt;ma-mon&gt;/</code>." : "B\u1EA1n \u0111ang m\u1EDF \u1EDF ch\u1EBF \u0111\u1ED9 t\u0129nh (kh\xF4ng qua <code>serve.py</code>). Web v\u1EABn t\u1EF1 nh\u1EADn di\u1EC7n c\xE2u h\u1ECFi ho\u1EB7c b\u1EA3ng c\xF4ng th\u1EE9c, l\u01B0u t\u1EA1m theo t\u1EEBng m\xF4n tr\xEAn tr\xECnh duy\u1EC7t v\xE0 cho t\u1EA3i file <code>.json</code> ho\xE0n ch\u1EC9nh \u0111\u1EC3 ch\xE9p v\xE0o <code>data/</code>.";
    }
    renderSubjectLibrary();
  }
  function renderSubjectLibrary() {
    const listEl = $("#subjectLibraryList");
    if (!listEl) return;
    listEl.innerHTML = app.subjects.map((s) => {
      const isActive = s.id === app.activeSubjectId;
      const countText = typeof s.questionCount === "number" ? `${s.questionCount} c\xE2u` : isActive ? `${app.questions.length} c\xE2u` : "";
      return `
        <div class="subject-lib-item ${isActive ? "is-active" : ""}">
          <div class="subject-lib-info">
            <strong title="${esc(s.name)}">${esc(s.name)}</strong>
            <small>data/${esc(s.id)}/${countText ? ` \xB7 ${countText}` : ""}</small>
          </div>
          <div class="subject-lib-actions">
            ${isActive ? '<span class="tag tag-calc">\u0110ang m\u1EDF</span>' : `<button type="button" class="btn btn-outline btn-sm" data-open-subject="${esc(s.id)}">M\u1EDF</button>`}
            ${app.subjects.length > 1 ? `<button type="button" class="btn btn-danger-outline btn-sm" data-delete-subject="${esc(s.id)}" title="X\xF3a m\xF4n n\xE0y">\u2715</button>` : ""}
          </div>
        </div>
      `;
    }).join("");
  }
  function getSelectedTargetSubject() {
    const targetId = $("#migTargetSubject")?.value || app.activeSubjectId;
    return app.subjects.find((s) => s.id === targetId) || getActiveSubjectMeta();
  }
  function buildPromptText() {
    const targetMeta = getSelectedTargetSubject();
    const subj = targetMeta?.name || "[T\xCAN M\xD4N H\u1ECCC]";
    const chNum = Math.max(1, Number($("#migChapterNum")?.value) || 1);
    const chTitle = ($("#migChapterTitle")?.value || "").trim() || "[T\xCAN CH\u01AF\u01A0NG]";
    const count = Math.max(5, Math.min(150, Number($("#migCount")?.value) || 50));
    const existingInCh = targetMeta.id === app.activeSubjectId ? app.questions.filter((q) => q.ch === chNum).length : 0;
    const startIdx = app.promptMode === "continue" && existingInCh > 0 ? existingInCh + 1 : 1;
    const endIdx = startIdx + count - 1;
    const typeMode = $("#migTypeMode")?.value || "concept";
    const chCode = padNum(chNum, 2);
    const startId = `CH${chCode}_Q${padNum(startIdx, 3)}`;
    const endId = `CH${chCode}_Q${padNum(endIdx, 3)}`;
    if (app.promptMode === "meta") {
      const formulaCount = Math.max(5, Math.min(80, Number($("#migCount")?.value) || 20));
      return `D\u1EF1a tr\xEAn \u0111\u1EC1 c\u01B0\u01A1ng v\xE0 t\xE0i li\u1EC7u m\xF4n ${subj} t\xF4i g\u1EEDi k\xE8m, h\xE3y t\u1EA1o kho\u1EA3ng ${formulaCount} m\u1EE5c c\xF4ng th\u1EE9c ho\u1EB7c kh\xE1i ni\u1EC7m tr\u1ECDng t\xE2m cho b\u1EA3ng tra c\u1EE9u (Tear sheet) b\u1EB1ng ti\u1EBFng Vi\u1EC7t.

Y\xEAu c\u1EA7u:
- Ph\u1EE7 \u0111\u1EC1u c\xE1c ch\u01B0\u01A1ng c\xF3 trong t\xE0i li\u1EC7u, \u0111i\u1EC1n \u0111\xFAng s\u1ED1 ch\u01B0\u01A1ng v\xE0o tr\u01B0\u1EDDng "ch".
- "f" ghi ng\u1EAFn g\u1ECDn bi\u1EC3u th\u1EE9c, c\xF4ng th\u1EE9c ho\u1EB7c quy t\u1EAFc c\u1ED1t l\xF5i.
- "desc" gi\u1EA3i th\xEDch ng\u1EAFn g\u1ECDn 1 c\xE2u \xFD ngh\u0129a ho\u1EB7c \u0111i\u1EC1u ki\u1EC7n \xE1p d\u1EE5ng.
- Ch\u1EC9 tr\u1EA3 v\u1EC1 \u0111\xFAng JSON theo m\u1EABu d\u01B0\u1EDBi \u0111\xE2y, kh\xF4ng vi\u1EBFt th\xEAm l\u1EDDi gi\u1EA3i th\xEDch b\xEAn ngo\xE0i.

M\u1EABu:
{
  "formulas": [
    {
      "ch": 1,
      "name": "T\xEAn c\xF4ng th\u1EE9c ho\u1EB7c kh\xE1i ni\u1EC7m",
      "f": "Bi\u1EC3u th\u1EE9c ho\u1EB7c t\xF3m t\u1EAFt c\u1ED1t l\xF5i",
      "desc": "Gi\u1EA3i th\xEDch ng\u1EAFn g\u1ECDn \xFD ngh\u0129a ho\u1EB7c c\xE1ch d\xF9ng."
    }
  ]
}`;
    }
    const typeRule = typeMode === "mixed" ? '- D\u1EA1ng c\xE2u h\u1ECFi: d\xF9ng "CONCEPT" cho c\xE2u l\xFD thuy\u1EBFt v\xE0 "CALCULATION" cho c\xE2u t\xEDnh to\xE1n.\n- C\xE2u t\xEDnh to\xE1n c\u1EA7n t\xEDnh t\u1EEBng b\u01B0\u1EDBc tr\u01B0\u1EDBc r\u1ED3i m\u1EDBi \u0111\u1EB7t k\u1EBFt qu\u1EA3 \u0111\xFAng v\xE0o m\u1ED9t trong 4 \u0111\xE1p \xE1n.' : '- D\u1EA1ng c\xE2u h\u1ECFi: \u0111\u1EC3 to\xE0n b\u1ED9 l\xE0 "CONCEPT".';
    if (app.promptMode === "continue") {
      return `Ti\u1EBFp t\u1EE5c t\u1EA1o th\xEAm ${count} c\xE2u h\u1ECFi tr\u1EAFc nghi\u1EC7m cho Ch\u01B0\u01A1ng ${chNum}: ${chTitle} (m\xF4n ${subj}), \u0111\xE1nh m\xE3 t\u1EEB ${startId} \u0111\u1EBFn ${endId}.

Y\xEAu c\u1EA7u:
- Kh\xF4ng l\u1EB7p l\u1EA1i c\xE2u h\u1ECFi ho\u1EB7c t\xECnh hu\u1ED1ng \u0111\xE3 t\u1EA1o \u1EDF \u0111\u1EE3t tr\u01B0\u1EDBc; khai th\xE1c c\xE1c \xFD c\xF2n l\u1EA1i trong slide.
- \u0110\u1ED9 kh\xF3 chia \u0111\u1EC1u: kho\u1EA3ng 35% EASY, 45% MEDIUM, 20% HARD.
${typeRule}
- \u0110\xE1p \xE1n \u0111\xFAng chia \u0111\u1EC1u A, B, C, D.
- Ch\u1EC9 tr\u1EA3 v\u1EC1 \u0111\xFAng m\u1EA3ng JSON [ ... ] theo \u0111\xFAng m\u1EABu \u0111\u1EE3t tr\u01B0\u1EDBc, kh\xF4ng vi\u1EBFt th\xEAm l\u1EDDi gi\u1EA3i th\xEDch b\xEAn ngo\xE0i.`;
    }
    return `D\u1EF1a v\xE0o t\xE0i li\u1EC7u Ch\u01B0\u01A1ng ${chNum}: ${chTitle} (m\xF4n ${subj}) t\xF4i g\u1EEDi k\xE8m, h\xE3y t\u1EA1o ${count} c\xE2u h\u1ECFi tr\u1EAFc nghi\u1EC7m b\u1EB1ng ti\u1EBFng Vi\u1EC7t, \u0111\xE1nh m\xE3 t\u1EEB ${startId} \u0111\u1EBFn ${endId}.

Y\xEAu c\u1EA7u:
- \u0110\u1ED9 kh\xF3 chia \u0111\u1EC1u: kho\u1EA3ng 35% EASY, 45% MEDIUM, 20% HARD.
${typeRule}
- \u0110\xE1p \xE1n \u0111\xFAng chia \u0111\u1EC1u A, B, C, D.
- Ch\u1EC9 tr\u1EA3 v\u1EC1 \u0111\xFAng m\u1EA3ng JSON, kh\xF4ng vi\u1EBFt th\xEAm l\u1EDDi gi\u1EA3i th\xEDch b\xEAn ngo\xE0i.

M\u1EABu m\u1ED7i c\xE2u:
[
  {
    "id": "${startId}",
    "chapter": ${chNum},
    "topic": "T\xEAn m\u1EE5c ki\u1EBFn th\u1EE9c",
    "difficulty": "EASY",
    "type": "CONCEPT",
    "question": "N\u1ED9i dung c\xE2u h\u1ECFi?",
    "options": [
      { "id": "A", "text": "\u0110\xE1p \xE1n A" },
      { "id": "B", "text": "\u0110\xE1p \xE1n B" },
      { "id": "C", "text": "\u0110\xE1p \xE1n C" },
      { "id": "D", "text": "\u0110\xE1p \xE1n D" }
    ],
    "correctAnswer": "B",
    "explanation": {
      "concept": "\xDD ch\xEDnh",
      "formula": "",
      "solution": ["Gi\u1EA3i th\xEDch ng\u1EAFn v\xEC sao \u0111\xE1p \xE1n B \u0111\xFAng."],
      "conclusion": "\u0110\xE1p \xE1n \u0111\xFAng: B."
    },
    "source": {
      "chapter": ${chNum},
      "pages": [3]
    }
  }
]`;
  }
  function renderPromptPreview() {
    const isMeta = app.promptMode === "meta";
    $$("#promptFields [data-question-only]").forEach((el) => {
      el.classList.toggle("hidden", isMeta);
    });
    const countLabel = $("#migCountLabel");
    if (countLabel) {
      countLabel.textContent = isMeta ? "S\u1ED1 m\u1EE5c c\xF4ng th\u1EE9c (n\xEAn 15\u201330 m\u1EE5c)" : "S\u1ED1 c\xE2u (n\xEAn 50\u201375 c\xE2u/l\u1EA7n)";
    }
    const out = $("#generatedPrompt");
    if (out) out.value = buildPromptText();
    $$("#promptModeGroup [data-pmode]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.pmode === app.promptMode);
    });
    if (!app.validatedImport) {
      const chNum = Math.max(1, Number($("#migChapterNum")?.value) || 1);
      const dlBtn = $("#migDownloadChapterBtn");
      if (dlBtn) {
        dlBtn.textContent = isMeta ? "T\u1EA3i file subject.json" : `T\u1EA3i file questions_chapter_${chNum}.json`;
      }
    }
  }
  function stripCodeFences(raw) {
    let text = String(raw || "").trim();
    if (text.startsWith("```")) {
      text = text.replace(/^```[a-zA-Z]*\s*/, "").replace(/\s*```$/, "").trim();
    }
    return text;
  }
  function validateFormulaList(rawList, metaPatch) {
    if (!rawList.length) {
      return { ok: false, errors: ["Danh s\xE1ch c\xF4ng th\u1EE9c (formulas) kh\xF4ng \u0111\u01B0\u1EE3c r\u1ED7ng."] };
    }
    const defaultCh = Math.max(1, Number($("#migChapterNum")?.value) || 1);
    const errors = [];
    const formulas = [];
    const chaptersFound = /* @__PURE__ */ new Set();
    rawList.forEach((entry, idx) => {
      if (!entry || typeof entry !== "object") {
        errors.push(`M\u1EE5c #${idx + 1}: kh\xF4ng ph\u1EA3i \u0111\u1ED1i t\u01B0\u1EE3ng JSON h\u1EE3p l\u1EC7.`);
        return;
      }
      const item = entry;
      const name = String(item.name ?? item.title ?? "").trim();
      const f = String(item.f ?? item.formula ?? "").trim();
      const desc = String(item.desc ?? item.description ?? "").trim();
      const ch = Math.max(1, Number(item.ch ?? item.chapter ?? defaultCh) || defaultCh);
      if (!name) errors.push(`M\u1EE5c #${idx + 1}: thi\u1EBFu t\xEAn c\xF4ng th\u1EE9c/kh\xE1i ni\u1EC7m (name).`);
      if (!f) errors.push(`M\u1EE5c #${idx + 1}: thi\u1EBFu bi\u1EC3u th\u1EE9c/t\xF3m t\u1EAFt (f).`);
      chaptersFound.add(ch);
      formulas.push({ ch, name, f, desc });
    });
    if (errors.length) {
      return { ok: false, errors };
    }
    return {
      kind: "formulas",
      ok: true,
      formulas,
      metaPatch,
      stats: {
        total: formulas.length,
        chapters: [...chaptersFound].sort((a, b) => a - b)
      }
    };
  }
  function looksLikeFormulaArray(arr) {
    const first = arr[0];
    if (!first || typeof first !== "object") return false;
    const obj = first;
    const hasFormulaFields = ("f" in obj || "formula" in obj) && ("name" in obj || "title" in obj);
    const hasQuestionFields = "question" in obj || "options" in obj || "o" in obj;
    return hasFormulaFields && !hasQuestionFields;
  }
  function validateImportedJson(rawText) {
    const cleaned = stripCodeFences(rawText);
    if (!cleaned) {
      return { ok: false, errors: ["B\u1EA1n ch\u01B0a d\xE1n n\u1ED9i dung JSON v\xE0o \xF4 ki\u1EC3m tra."] };
    }
    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      return {
        ok: false,
        errors: [
          `L\u1ED7i c\xFA ph\xE1p JSON: ${msg}. H\xE3y copy \u0111o\u1EA1n n\xE0y g\u1EEDi AI nh\u1EDD s\u1EEDa d\u1EA5u ngo\u1EB7c ho\u1EB7c d\u1EA5u ph\u1EA9y th\u1EEBa.`
        ]
      };
    }
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      const obj = parsed;
      if (Array.isArray(obj.formulas)) {
        const metaPatch = {};
        if (typeof obj.name === "string" && obj.name.trim()) metaPatch.name = obj.name.trim();
        if (typeof obj.shortName === "string" && obj.shortName.trim()) metaPatch.shortName = obj.shortName.trim();
        if (typeof obj.desc === "string" && obj.desc.trim()) metaPatch.desc = obj.desc.trim();
        return validateFormulaList(
          obj.formulas,
          Object.keys(metaPatch).length ? metaPatch : void 0
        );
      }
      return {
        ok: false,
        errors: [
          'JSON d\u1EA1ng \u0111\u1ED1i t\u01B0\u1EE3ng c\u1EA7n ch\u1EE9a m\u1EA3ng "formulas": [ ... ]. N\u1EBFu n\u1EA1p c\xE2u h\u1ECFi tr\u1EAFc nghi\u1EC7m, h\xE3y d\xF9ng m\u1EA3ng [ { "question": ... } ].'
        ]
      };
    }
    if (!Array.isArray(parsed) || !parsed.length) {
      return {
        ok: false,
        errors: ['D\u1EEF li\u1EC7u ph\u1EA3i l\xE0 m\u1EA3ng c\xE2u h\u1ECFi [ ... ] ho\u1EB7c \u0111\u1ED1i t\u01B0\u1EE3ng b\u1EA3ng c\xF4ng th\u1EE9c { "formulas": [ ... ] }.']
      };
    }
    if (looksLikeFormulaArray(parsed)) {
      return validateFormulaList(parsed);
    }
    const defaultCh = Math.max(1, Number($("#migChapterNum")?.value) || 1);
    const errors = [];
    const normalizedRaw = [];
    let easy = 0;
    let medium = 0;
    let hard = 0;
    let calc = 0;
    let concept = 0;
    const chaptersFound = /* @__PURE__ */ new Set();
    parsed.forEach((rawItem, idx) => {
      if (!rawItem || typeof rawItem !== "object") {
        errors.push(`C\xE2u #${idx + 1}: kh\xF4ng ph\u1EA3i \u0111\u1ED1i t\u01B0\u1EE3ng JSON h\u1EE3p l\u1EC7.`);
        return;
      }
      const item = rawItem;
      const qText = (item.question || item.q || "").trim();
      if (!qText) errors.push(`C\xE2u #${idx + 1}: thi\u1EBFu n\u1ED9i dung c\xE2u h\u1ECFi (question).`);
      const opts = Array.isArray(item.options) ? item.options : Array.isArray(item.o) ? item.o : null;
      if (!opts || opts.length !== 4) {
        errors.push(`C\xE2u #${idx + 1}: ph\u1EA3i c\xF3 \u0111\xFAng 4 \u0111\xE1p \xE1n (options).`);
      }
      const ansIdx = typeof item.correctAnswer === "string" ? "ABCD".indexOf(item.correctAnswer.trim().toUpperCase()) : Number.isInteger(item.a) ? Number(item.a) : -1;
      if (ansIdx < 0 || ansIdx > 3) {
        errors.push(`C\xE2u #${idx + 1}: \u0111\xE1p \xE1n \u0111\xFAng (correctAnswer) ph\u1EA3i l\xE0 A, B, C ho\u1EB7c D.`);
      }
      const ch = Number(item.chapter ?? item.ch ?? item.source?.chapter ?? defaultCh) || defaultCh;
      chaptersFound.add(ch);
      const diffRaw = String(item.difficulty || "MEDIUM").toUpperCase();
      const diff = diffRaw === "EASY" || diffRaw === "HARD" || diffRaw === "MEDIUM" ? diffRaw : "MEDIUM";
      if (diff === "EASY") easy++;
      else if (diff === "HARD") hard++;
      else medium++;
      const isCalc = String(item.type || "").toLowerCase() === "calculation";
      if (isCalc) calc++;
      else concept++;
      const formattedOpts = (opts || []).map(
        (o, i) => typeof o === "string" ? { id: "ABCD"[i] || String(i), text: o } : { id: o.id || "ABCD"[i] || String(i), text: String(o.text ?? "") }
      );
      const letters = ["A", "B", "C", "D"];
      const correctLetter = letters[ansIdx >= 0 && ansIdx <= 3 ? ansIdx : 0];
      normalizedRaw.push({
        id: item.id || `CH${padNum(ch, 2)}_Q${padNum(idx + 1, 3)}`,
        chapter: ch,
        topic: String(item.topic || "").trim(),
        difficulty: diff,
        type: isCalc ? "CALCULATION" : "CONCEPT",
        question: qText,
        options: formattedOpts,
        correctAnswer: correctLetter,
        explanation: {
          concept: item.explanation?.concept || item.topic || "",
          formula: item.explanation?.formula || "",
          solution: Array.isArray(item.explanation?.solution) ? item.explanation.solution : [item.why || ""],
          conclusion: item.explanation?.conclusion || `\u0110\xE1p \xE1n \u0111\xFAng: ${correctLetter}.`
        },
        source: item.source || { chapter: ch, pages: [] }
      });
    });
    if (errors.length) {
      return { ok: false, errors };
    }
    return {
      kind: "questions",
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
        concept
      }
    };
  }
  function runImportValidation() {
    const statusEl = $("#migCheckStatus");
    const importBtn = $("#migImportChapterBtn");
    const appendBtn = $("#migAppendBtn");
    const dlBtn = $("#migDownloadChapterBtn");
    const inputEl = $("#migJsonInput");
    if (!statusEl || !importBtn || !appendBtn || !dlBtn || !inputEl) return;
    const targetMeta = getSelectedTargetSubject();
    const res = validateImportedJson(inputEl.value);
    statusEl.classList.remove("hidden");
    if (!res.ok) {
      app.validatedImport = null;
      importBtn.disabled = true;
      importBtn.className = "btn btn-primary btn-sm";
      appendBtn.disabled = true;
      appendBtn.classList.add("hidden");
      dlBtn.disabled = true;
      statusEl.className = "cfg-pool-hint error mt-12";
      statusEl.textContent = res.errors.slice(0, 4).join(" ");
      return;
    }
    app.validatedImport = res;
    importBtn.disabled = false;
    dlBtn.disabled = false;
    const isTargetActive = targetMeta.id === app.activeSubjectId;
    if (res.kind === "formulas") {
      const s2 = res.stats;
      const existingCount2 = isTargetActive ? app.formulas.length : -1;
      const showAppend2 = existingCount2 !== 0;
      if (showAppend2) {
        appendBtn.classList.remove("hidden");
        appendBtn.disabled = false;
        appendBtn.className = "btn btn-primary btn-sm";
        appendBtn.textContent = existingCount2 > 0 ? `N\u1ED1i th\xEAm v\xE0o c\xF4ng th\u1EE9c (hi\u1EC7n c\xF3 ${existingCount2} m\u1EE5c)` : "N\u1ED1i th\xEAm v\xE0o b\u1EA3ng c\xF4ng th\u1EE9c hi\u1EC7n c\xF3";
        importBtn.className = "btn btn-danger-outline btn-sm";
        importBtn.textContent = app.serverWritable ? `Ghi \u0111\xE8 to\xE0n b\u1ED9 data/${targetMeta.id}/subject.json` : `Ghi \u0111\xE8 b\u1EA3ng c\xF4ng th\u1EE9c (${s2.total} m\u1EE5c)`;
      } else {
        appendBtn.classList.add("hidden");
        appendBtn.disabled = true;
        importBtn.className = "btn btn-primary btn-sm";
        importBtn.textContent = app.serverWritable ? `L\u01B0u b\u1EA3ng c\xF4ng th\u1EE9c v\xE0o data/${targetMeta.id}/subject.json` : `L\u01B0u b\u1EA3ng c\xF4ng th\u1EE9c v\xE0o tr\xECnh duy\u1EC7t (${s2.total} m\u1EE5c)`;
      }
      dlBtn.textContent = "T\u1EA3i file subject.json";
      statusEl.className = "cfg-pool-hint mt-12";
      statusEl.textContent = `H\u1EE3p l\u1EC7 (B\u1EA3ng c\xF4ng th\u1EE9c): ${s2.total} m\u1EE5c (Ch\u01B0\u01A1ng ${s2.chapters.join(", ")}) cho m\xF4n ${targetMeta.name}.${showAppend2 ? ' Ch\u1ECDn "N\u1ED1i th\xEAm" \u0111\u1EC3 gi\u1EEF c\xF4ng th\u1EE9c c\u0169 ho\u1EB7c "Ghi \u0111\xE8" \u0111\u1EC3 thay to\xE0n b\u1ED9.' : ""}`;
      return;
    }
    const s = res.stats;
    const existingCount = isTargetActive ? app.questions.filter((q) => q.ch === s.targetCh).length : -1;
    const showAppend = existingCount !== 0;
    if (showAppend) {
      appendBtn.classList.remove("hidden");
      appendBtn.disabled = false;
      appendBtn.className = "btn btn-primary btn-sm";
      appendBtn.textContent = existingCount > 0 ? `N\u1ED1i th\xEAm v\xE0o Ch\u01B0\u01A1ng ${s.targetCh} (hi\u1EC7n c\xF3 ${existingCount} c\xE2u)` : `N\u1ED1i th\xEAm v\xE0o Ch\u01B0\u01A1ng ${s.targetCh} hi\u1EC7n c\xF3`;
      importBtn.className = "btn btn-danger-outline btn-sm";
      importBtn.textContent = app.serverWritable ? `Ghi \u0111\xE8 to\xE0n b\u1ED9 questions_chapter_${s.targetCh}.json` : `Ghi \u0111\xE8 Ch\u01B0\u01A1ng ${s.targetCh} (${s.total} c\xE2u)`;
    } else {
      appendBtn.classList.add("hidden");
      appendBtn.disabled = true;
      importBtn.className = "btn btn-primary btn-sm";
      importBtn.textContent = app.serverWritable ? `L\u01B0u v\xE0o data/${targetMeta.id}/questions_chapter_${s.targetCh}.json` : `N\u1EA1p Ch\u01B0\u01A1ng ${s.targetCh} v\xE0o tr\xECnh duy\u1EC7t (${s.total} c\xE2u)`;
    }
    dlBtn.textContent = `T\u1EA3i file questions_chapter_${s.targetCh}.json`;
    statusEl.className = "cfg-pool-hint mt-12";
    statusEl.textContent = `H\u1EE3p l\u1EC7 (C\xE2u h\u1ECFi tr\u1EAFc nghi\u1EC7m): ${s.total} c\xE2u (Ch\u01B0\u01A1ng ${s.chapters.join(", ")}) \xB7 ${s.easy} D\u1EC5 / ${s.medium} Trung b\xECnh / ${s.hard} Kh\xF3 \xB7 ${s.concept} CONCEPT / ${s.calc} CALCULATION.`;
  }
  async function saveValidatedQuestions(mode, deps) {
    if (!app.validatedImport || app.validatedImport.kind !== "questions") return;
    const targetMeta = getSelectedTargetSubject();
    const slug = targetMeta.id;
    const targetCh = app.validatedImport.stats.targetCh;
    const chTitle = ($("#migChapterTitle")?.value || "").trim() || `Ch\u01B0\u01A1ng ${targetCh}`;
    const incoming = app.validatedImport.items.map((q) => ({
      ...q,
      chapter: targetCh
    }));
    if (app.serverWritable) {
      try {
        const res = await apiSaveChapterQuestions(
          slug,
          targetCh,
          chTitle,
          targetMeta.name,
          incoming,
          mode
        );
        if (!res.ok) {
          toast(res.error || "Kh\xF4ng ghi \u0111\u01B0\u1EE3c file JSON.");
          return;
        }
        if (Array.isArray(res.subjects)) app.subjects = res.subjects;
        await deps.switchSubject(slug);
        const fileLabel = res.file || `data/${slug}/questions_chapter_${targetCh}.json`;
        toast(
          mode === "append" ? `\u0110\xE3 n\u1ED1i th\xEAm ${res.added ?? incoming.length} c\xE2u v\xE0o ${fileLabel} (t\u1ED5ng ${res.count ?? incoming.length} c\xE2u).` : `\u0110\xE3 l\u01B0u ${incoming.length} c\xE2u v\xE0o ${fileLabel}.`
        );
      } catch {
        toast("L\u1ED7i k\u1EBFt n\u1ED1i t\u1EDBi serve.py khi l\u01B0u file ch\u01B0\u01A1ng.");
      }
    } else {
      const map = loadBrowserSubjects();
      if (!map[slug]) {
        map[slug] = {
          id: slug,
          name: targetMeta.name,
          shortName: targetMeta.shortName || targetMeta.name,
          desc: targetMeta.desc || "",
          formulas: slug === app.activeSubjectId ? [...app.formulas] : [],
          chapters: slug === app.activeSubjectId ? [...app.chapters] : [],
          chaptersData: {}
        };
      }
      let finalItems = incoming;
      if (mode === "append") {
        const prevSaved = map[slug].chaptersData[String(targetCh)];
        const existingList = Array.isArray(prevSaved) ? prevSaved : slug === app.activeSubjectId ? app.questions.filter((q) => q.ch === targetCh).map((q) => ({
          id: q.code,
          chapter: q.ch,
          topic: q.topic,
          difficulty: q.d === "D\u1EC5" ? "EASY" : q.d === "Kh\xF3" ? "HARD" : "MEDIUM",
          type: q.type === "calculation" ? "CALCULATION" : "CONCEPT",
          question: q.q,
          options: q.o.map((text, idx2) => ({ id: "ABCD"[idx2] || String(idx2), text })),
          correctAnswer: ["A", "B", "C", "D"][q.a] || "A",
          explanation: {
            concept: q.topic,
            formula: q.formula,
            solution: q.why ? [q.why] : [],
            conclusion: `\u0110\xE1p \xE1n \u0111\xFAng: ${"ABCD"[q.a] || "A"}.`
          },
          source: q.source || { chapter: q.ch, pages: [] }
        })) : [];
        const usedIds = new Set(existingList.map((q) => q.id));
        let nextNum = existingList.length + 1;
        const dedupedIncoming = incoming.map((item) => {
          let qid = item.id;
          if (!qid || usedIds.has(qid)) {
            while (usedIds.has(`CH${padNum(targetCh, 2)}_Q${padNum(nextNum, 3)}`)) nextNum++;
            qid = `CH${padNum(targetCh, 2)}_Q${padNum(nextNum, 3)}`;
            nextNum++;
          }
          usedIds.add(qid);
          return { ...item, id: qid };
        });
        finalItems = [...existingList, ...dedupedIncoming];
      }
      map[slug].chaptersData[String(targetCh)] = finalItems;
      const chList = Array.isArray(map[slug].chapters) ? [...map[slug].chapters] : [];
      const idx = chList.findIndex((c) => Number(c.id) === targetCh);
      if (idx >= 0) {
        chList[idx] = {
          ...chList[idx],
          title: chTitle !== `Ch\u01B0\u01A1ng ${targetCh}` ? chTitle : chList[idx].title,
          count: finalItems.length
        };
      } else {
        chList.push({ id: targetCh, title: chTitle, desc: "", topics: [], count: finalItems.length });
        chList.sort((a, b) => Number(a.id) - Number(b.id));
      }
      map[slug].chapters = chList;
      if (!persistBrowserSubjects(map)) return;
      await deps.switchSubject(slug);
      toast(
        mode === "append" ? `\u0110\xE3 n\u1ED1i th\xEAm ${incoming.length} c\xE2u v\xE0o Ch\u01B0\u01A1ng ${targetCh} (t\u1ED5ng ${finalItems.length} c\xE2u) tr\xEAn tr\xECnh duy\u1EC7t.` : `\u0110\xE3 n\u1EA1p ${incoming.length} c\xE2u v\xE0o Ch\u01B0\u01A1ng ${targetCh} (${targetMeta.name}) tr\xEAn tr\xECnh duy\u1EC7t.`
      );
    }
  }
  async function saveValidatedFormulas(mode, deps) {
    if (!app.validatedImport || app.validatedImport.kind !== "formulas") return;
    const targetMeta = getSelectedTargetSubject();
    const slug = targetMeta.id;
    const incomingFormulas = app.validatedImport.formulas;
    const metaPatch = app.validatedImport.metaPatch;
    if (app.serverWritable) {
      try {
        const res = await apiSaveSubjectFormulas(slug, incomingFormulas, mode, metaPatch);
        if (!res.ok) {
          toast(res.error || "Kh\xF4ng ghi \u0111\u01B0\u1EE3c b\u1EA3ng c\xF4ng th\u1EE9c v\xE0o subject.json.");
          return;
        }
        if (Array.isArray(res.subjects)) app.subjects = res.subjects;
        await deps.switchSubject(slug);
        toast(
          mode === "append" ? `\u0110\xE3 n\u1ED1i th\xEAm ${incomingFormulas.length} c\xF4ng th\u1EE9c v\xE0o data/${slug}/subject.json (t\u1ED5ng ${res.formulaCount ?? app.formulas.length}).` : `\u0110\xE3 l\u01B0u ${incomingFormulas.length} c\xF4ng th\u1EE9c v\xE0o data/${slug}/subject.json.`
        );
      } catch {
        toast("L\u1ED7i k\u1EBFt n\u1ED1i t\u1EDBi serve.py khi l\u01B0u subject.json.");
      }
    } else {
      const map = loadBrowserSubjects();
      if (!map[slug]) {
        map[slug] = {
          id: slug,
          name: targetMeta.name,
          shortName: targetMeta.shortName || targetMeta.name,
          desc: targetMeta.desc || "",
          formulas: slug === app.activeSubjectId ? [...app.formulas] : [],
          chapters: slug === app.activeSubjectId ? [...app.chapters] : [],
          chaptersData: {}
        };
      }
      map[slug].formulas = mode === "append" ? [...map[slug].formulas || [], ...incomingFormulas] : incomingFormulas;
      if (!persistBrowserSubjects(map)) return;
      await deps.switchSubject(slug);
      toast(`\u0110\xE3 l\u01B0u ${incomingFormulas.length} c\xF4ng th\u1EE9c cho ${targetMeta.name} tr\xEAn tr\xECnh duy\u1EC7t.`);
    }
  }
  function bindMigrateEvents(deps) {
    $("#promptModeGroup")?.addEventListener("click", (e) => {
      const btn = e.target?.closest("[data-pmode]");
      if (!btn?.dataset.pmode) return;
      app.promptMode = btn.dataset.pmode;
      const countEl = $("#migCount");
      if (countEl) {
        if (app.promptMode === "meta" && Number(countEl.value) === 50) countEl.value = "20";
        if (app.promptMode !== "meta" && Number(countEl.value) === 20) countEl.value = "50";
      }
      renderPromptPreview();
    });
    ["migTargetSubject", "migChapterTitle", "migChapterNum", "migCount", "migTypeMode"].forEach(
      (id) => {
        const el = $(`#${id}`);
        if (!el) return;
        const sync = () => {
          renderPromptPreview();
          if (app.validatedImport?.ok) runImportValidation();
        };
        el.addEventListener("input", sync);
        el.addEventListener("change", sync);
      }
    );
    $("#newSubjectName")?.addEventListener("input", (e) => {
      const slugEl = $("#newSubjectSlug");
      if (slugEl && !slugEl.dataset.manual) {
        slugEl.value = slugifyVi(e.target.value);
      }
    });
    $("#newSubjectSlug")?.addEventListener("input", (e) => {
      const el = e.target;
      el.dataset.manual = el.value.trim() ? "1" : "";
    });
    $("#createSubjectBtn")?.addEventListener("click", async () => {
      const nameInput = $("#newSubjectName");
      const slugInput = $("#newSubjectSlug");
      const name = (nameInput?.value || "").trim();
      const slug = slugifyVi(slugInput?.value || "" || name);
      if (!name) {
        toast("H\xE3y nh\u1EADp t\xEAn m\xF4n h\u1ECDc m\u1EDBi.");
        return;
      }
      if (!slug) {
        toast("M\xE3 th\u01B0 m\u1EE5c kh\xF4ng h\u1EE3p l\u1EC7 (d\xF9ng ch\u1EEF kh\xF4ng d\u1EA5u, s\u1ED1 v\xE0 d\u1EA5u g\u1EA1ch ngang).");
        return;
      }
      if (app.serverWritable) {
        try {
          const res = await apiCreateSubject(slug, name);
          if (!res.ok) {
            toast(res.error || "Kh\xF4ng t\u1EA1o \u0111\u01B0\u1EE3c th\u01B0 m\u1EE5c m\xF4n h\u1ECDc.");
            return;
          }
          if (res.subjects) app.subjects = res.subjects;
        } catch {
          toast("L\u1ED7i k\u1EBFt n\u1ED1i t\u1EDBi serve.py khi t\u1EA1o m\xF4n m\u1EDBi.");
          return;
        }
      } else {
        const map = loadBrowserSubjects();
        if (!map[slug]) {
          map[slug] = {
            id: slug,
            name,
            shortName: name,
            desc: `\xD4n t\u1EADp tr\u1EAFc nghi\u1EC7m m\xF4n ${name}.`,
            formulas: [],
            chapters: [],
            chaptersData: {}
          };
        }
        if (!persistBrowserSubjects(map)) return;
        if (!app.subjects.some((s) => s.id === slug)) {
          app.subjects.push({ id: slug, name, shortName: name, desc: map[slug].desc, questionCount: 0 });
        }
      }
      if (nameInput) nameInput.value = "";
      if (slugInput) {
        slugInput.value = "";
        slugInput.dataset.manual = "";
      }
      await deps.switchSubject(slug);
      const targetSel = $("#migTargetSubject");
      if (targetSel) targetSel.value = slug;
      renderPromptPreview();
      toast(
        app.serverWritable ? `\u0110\xE3 t\u1EA1o th\u01B0 m\u1EE5c data/${slug}/ v\xE0 chuy\u1EC3n sang m\xF4n m\u1EDBi.` : `\u0110\xE3 t\u1EA1o m\xF4n ${name} tr\xEAn tr\xECnh duy\u1EC7t.`
      );
    });
    $("#subjectLibraryList")?.addEventListener("click", async (e) => {
      const target = e.target;
      const openBtn = target?.closest("[data-open-subject]");
      if (openBtn?.dataset.openSubject) {
        await deps.switchSubject(openBtn.dataset.openSubject);
        toast(`\u0110\xE3 chuy\u1EC3n sang m\xF4n: ${getActiveSubjectMeta().name}`);
        return;
      }
      const delBtn = target?.closest("[data-delete-subject]");
      if (delBtn?.dataset.deleteSubject) {
        const slug = delBtn.dataset.deleteSubject;
        const meta = app.subjects.find((s) => s.id === slug);
        const msg = app.serverWritable ? `X\xF3a h\u1EB3n th\u01B0 m\u1EE5c data/${slug}/ (${meta?.name || slug}) kh\u1ECFi m\xE1y?` : `X\xF3a m\xF4n ${meta?.name || slug} kh\u1ECFi tr\xECnh duy\u1EC7t?`;
        if (!confirm(msg)) return;
        if (app.serverWritable) {
          try {
            const res = await apiDeleteSubject(slug);
            if (!res.ok) {
              toast(res.error || "Kh\xF4ng x\xF3a \u0111\u01B0\u1EE3c m\xF4n h\u1ECDc.");
              return;
            }
            app.subjects = res.subjects || app.subjects.filter((s) => s.id !== slug);
          } catch {
            toast("L\u1ED7i k\u1EBFt n\u1ED1i t\u1EDBi serve.py khi x\xF3a m\xF4n.");
            return;
          }
        } else {
          const map = loadBrowserSubjects();
          delete map[slug];
          persistBrowserSubjects(map);
          app.subjects = app.subjects.filter((s) => s.id !== slug);
        }
        if (app.activeSubjectId === slug) {
          const nextId = app.subjects[0]?.id || "qttcdn";
          await deps.switchSubject(nextId);
        } else {
          renderSubjectHeader();
        }
        toast(`\u0110\xE3 x\xF3a m\xF4n ${meta?.name || slug}.`);
      }
    });
    $("#copyPromptBtn")?.addEventListener("click", async () => {
      const out = $("#generatedPrompt");
      if (!out) return;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(out.value);
        } else {
          out.select();
          document.execCommand("copy");
        }
        toast("\u0110\xE3 sao ch\xE9p prompt m\u1EABu.");
      } catch {
        out.select();
        document.execCommand("copy");
        toast("\u0110\xE3 sao ch\xE9p prompt m\u1EABu.");
      }
    });
    $("#migFileInput")?.addEventListener("change", (e) => {
      const input = e.target;
      const file = input.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const box = $("#migJsonInput");
        if (box) box.value = String(reader.result || "");
        runImportValidation();
      };
      reader.readAsText(file, "utf-8");
      input.value = "";
    });
    $("#migJsonInput")?.addEventListener("input", () => {
      app.validatedImport = null;
      const importBtn = $("#migImportChapterBtn");
      const appendBtn = $("#migAppendBtn");
      const dlBtn = $("#migDownloadChapterBtn");
      if (importBtn) importBtn.disabled = true;
      if (appendBtn) {
        appendBtn.disabled = true;
        appendBtn.classList.add("hidden");
      }
      if (dlBtn) dlBtn.disabled = true;
    });
    $("#migValidateBtn")?.addEventListener("click", runImportValidation);
    $("#migAppendBtn")?.addEventListener("click", async () => {
      if (!app.validatedImport?.ok) return;
      if (app.validatedImport.kind === "formulas") {
        await saveValidatedFormulas("append", deps);
      } else {
        await saveValidatedQuestions("append", deps);
      }
    });
    $("#migImportChapterBtn")?.addEventListener("click", async () => {
      if (!app.validatedImport?.ok) return;
      const targetMeta = getSelectedTargetSubject();
      const isTargetActive = targetMeta.id === app.activeSubjectId;
      if (app.validatedImport.kind === "formulas") {
        const existing2 = isTargetActive ? app.formulas.length : -1;
        if (existing2 !== 0) {
          const msg = existing2 > 0 ? `M\xF4n ${targetMeta.name} hi\u1EC7n c\xF3 ${existing2} c\xF4ng th\u1EE9c. Ghi \u0111\xE8 s\u1EBD x\xF3a to\xE0n b\u1ED9 v\xE0 thay b\u1EB1ng ${app.validatedImport.formulas.length} c\xF4ng th\u1EE9c m\u1EDBi (b\u1EA5m H\u1EE7y n\u1EBFu b\u1EA1n mu\u1ED1n d\xF9ng n\xFAt N\u1ED1i th\xEAm). Ti\u1EBFp t\u1EE5c ghi \u0111\xE8?` : `Ghi \u0111\xE8 to\xE0n b\u1ED9 b\u1EA3ng c\xF4ng th\u1EE9c c\u1EE7a m\xF4n ${targetMeta.name} b\u1EB1ng ${app.validatedImport.formulas.length} c\xF4ng th\u1EE9c m\u1EDBi?`;
          if (!confirm(msg)) return;
        }
        await saveValidatedFormulas("replace", deps);
        return;
      }
      const ch = app.validatedImport.stats.targetCh;
      const existing = isTargetActive ? app.questions.filter((q) => q.ch === ch).length : -1;
      if (existing !== 0) {
        const msg = existing > 0 ? `Ch\u01B0\u01A1ng ${ch} hi\u1EC7n c\xF3 ${existing} c\xE2u h\u1ECFi. Ghi \u0111\xE8 s\u1EBD thay to\xE0n b\u1ED9 b\u1EB1ng ${app.validatedImport.items.length} c\xE2u m\u1EDBi (b\u1EA5m H\u1EE7y n\u1EBFu b\u1EA1n mu\u1ED1n d\xF9ng n\xFAt N\u1ED1i th\xEAm). Ti\u1EBFp t\u1EE5c ghi \u0111\xE8?` : `Ghi \u0111\xE8 to\xE0n b\u1ED9 Ch\u01B0\u01A1ng ${ch} c\u1EE7a m\xF4n ${targetMeta.name} b\u1EB1ng ${app.validatedImport.items.length} c\xE2u m\u1EDBi?`;
        if (!confirm(msg)) return;
      }
      await saveValidatedQuestions("replace", deps);
    });
    $("#migDownloadChapterBtn")?.addEventListener("click", () => {
      if (!app.validatedImport?.ok) return;
      if (app.validatedImport.kind === "formulas") {
        const targetMeta = getSelectedTargetSubject();
        const subjectFile = {
          id: targetMeta.id,
          name: app.validatedImport.metaPatch?.name || targetMeta.name,
          shortName: app.validatedImport.metaPatch?.shortName || targetMeta.shortName || targetMeta.name,
          desc: app.validatedImport.metaPatch?.desc || targetMeta.desc || `\xD4n t\u1EADp tr\u1EAFc nghi\u1EC7m m\xF4n ${targetMeta.name}.`,
          formulas: app.validatedImport.formulas
        };
        downloadJsonFile("subject.json", subjectFile);
        toast("\u0110\xE3 t\u1EA3i xu\u1ED1ng subject.json ho\xE0n ch\u1EC9nh.");
        return;
      }
      const targetCh = app.validatedImport.stats.targetCh;
      downloadJsonFile(`questions_chapter_${targetCh}.json`, app.validatedImport.items);
      toast(`\u0110\xE3 t\u1EA3i xu\u1ED1ng questions_chapter_${targetCh}.json.`);
    });
  }

  // src/views/practice.ts
  var goFn = () => {
  };
  function startRandomPractice(count = 20) {
    if (!app.questions.length) {
      toast("Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c ng\xE2n h\xE0ng c\xE2u h\u1ECFi.");
      return;
    }
    const size = Math.min(count, app.questions.length);
    startPracticeSession({
      title: `Luy\u1EC7n t\u1EADp ng\u1EABu nhi\xEAn (${size} c\xE2u)`,
      items: shuffleArr(app.questions).slice(0, size),
      shuffle: false
    });
  }
  function startPracticeSession(opts) {
    if (!opts.items || !opts.items.length) {
      toast("Kh\xF4ng c\xF3 c\xE2u h\u1ECFi n\xE0o \u0111\u1EC3 b\u1EAFt \u0111\u1EA7u phi\xEAn luy\u1EC7n t\u1EADp.");
      return;
    }
    app.practice = {
      title: opts.title,
      items: opts.shuffle ? shuffleArr(opts.items) : [...opts.items],
      index: 0,
      results: {},
      pending: {},
      finished: false,
      savedHistory: false
    };
    goFn("practice");
  }
  function renderPractice() {
    const body = $("#practiceBody");
    const summary = $("#practiceSummary");
    const finishBtn = $("#practiceFinishBtn");
    const titleEl = $("#practiceSessionTitle");
    const metaEl = $("#practiceSessionMeta");
    if (!body || !summary || !finishBtn || !titleEl || !metaEl) return;
    if (!app.practice.items.length) {
      titleEl.textContent = "Luy\u1EC7n t\u1EADp";
      metaEl.textContent = "Ch\u01B0a c\xF3 c\xE2u h\u1ECFi n\xE0o \u0111\u01B0\u1EE3c n\u1EA1p.";
      body.classList.add("hidden");
      summary.classList.remove("hidden");
      summary.innerHTML = '<div class="card empty-state">Ch\u01B0a c\xF3 c\xE2u h\u1ECFi trong phi\xEAn luy\u1EC7n t\u1EADp. H\xE3y ch\u1ECDn ng\u1EABu nhi\xEAn ho\u1EB7c l\u1ECDc t\u1EEB Ng\xE2n h\xE0ng c\xE2u h\u1ECFi.</div>';
      finishBtn.disabled = true;
      return;
    }
    const total = app.practice.items.length;
    const resultEntries = Object.values(app.practice.results);
    const answeredCount = resultEntries.length;
    const correctCount = resultEntries.filter((r) => r.correct).length;
    const wrongCount = answeredCount - correctCount;
    titleEl.textContent = app.practice.title;
    metaEl.textContent = `${total} c\xE2u h\u1ECFi \xB7 \u0110\xE3 ki\u1EC3m tra ${answeredCount}/${total}`;
    finishBtn.disabled = app.practice.finished;
    if (app.practice.finished) {
      body.classList.add("hidden");
      summary.classList.remove("hidden");
      renderPracticeSummary();
      return;
    }
    body.classList.remove("hidden");
    summary.classList.add("hidden");
    const q = app.practice.items[app.practice.index];
    if (!q) return;
    const res = app.practice.results[q.id];
    const pendingChoice = app.practice.pending[q.id];
    const saved = app.state.saved.includes(q.id);
    const isLast = app.practice.index === total - 1;
    const chObj = app.chapters.find((c) => c.id === q.ch);
    const srcText = formatSourceText(q.source);
    const optionsHTML = q.o.map((optionText, idx) => {
      let cls = "";
      if (res) {
        if (idx === q.a) cls = "correct";
        else if (idx === res.choice) cls = "incorrect";
      } else if (idx === pendingChoice) {
        cls = "selected";
      }
      return `
        <button type="button" class="option ${cls}" data-p-choice="${idx}" ${res ? "disabled" : ""}>
          <span class="letter">${"ABCD"[idx]}</span>
          <span>${esc(optionText)}</span>
        </button>
      `;
    }).join("");
    const explanationHTML = res ? `
      <div class="feedback ${res.correct ? "good" : "bad"}">
        <span class="feedback-title">
          ${res.correct ? "Ch\xEDnh x\xE1c" : "Ch\u01B0a ch\xEDnh x\xE1c"} \xB7 \u0110\xE1p \xE1n \u0111\xFAng: ${"ABCD"[q.a]}
        </span>
        ${q.formula ? `<div class="feedback-formula">C\xF4ng th\u1EE9c: ${esc(q.formula)}</div>` : ""}
        <div>${esc(q.why)}</div>
        ${srcText ? `<div class="feedback-source">${esc(srcText)}</div>` : ""}
      </div>
    ` : "";
    const cardEl = $("#practiceQuestionCard");
    if (cardEl) {
      cardEl.innerHTML = `
      <div class="practice-head">
        <div class="practice-breadcrumb">
          <span class="chapter-num">Ch\u01B0\u01A1ng ${q.ch}</span>
          ${q.topic ? `<span>${esc(q.topic)}</span>` : chObj ? `<span>${esc(chObj.title)}</span>` : ""}
          <span class="tag ${diffTagClass(q.d)}">${q.d}</span>
          <span class="tag ${q.type === "calculation" ? "tag-calc" : ""}">
            ${q.type === "calculation" ? "CALCULATION" : "CONCEPT"}
          </span>
          ${q.code ? `<span class="muted mono small">${esc(q.code)}</span>` : ""}
        </div>
        <div class="practice-q-index">C\xE2u ${app.practice.index + 1} / ${total}</div>
      </div>

      <p class="practice-question-text">${esc(q.q)}</p>

      <div class="options">${optionsHTML}</div>

      ${explanationHTML}

      <div class="practice-actions">
        <div class="practice-actions-left">
          ${res ? '<button type="button" class="btn btn-outline btn-sm" id="practiceRetryBtn">\u21BA L\xE0m l\u1EA1i c\xE2u n\xE0y</button>' : '<button type="button" class="btn btn-primary btn-sm" id="practiceCheckBtn">Ki\u1EC3m tra \u0111\xE1p \xE1n</button>'}
          <button type="button" class="save-question ${saved ? "saved" : ""}" id="practiceSaveBtn">
            ${saved ? "\u2605 \u0110\xE3 \u0111\xE1nh d\u1EA5u" : "\u2606 \u0110\xE1nh d\u1EA5u \xF4n l\u1EA1i"}
          </button>
        </div>
        <div class="practice-actions-right">
          <button type="button" class="btn btn-outline btn-sm" id="practicePrevBtn" ${app.practice.index === 0 ? "disabled" : ""}>
            \u2190 C\xE2u tr\u01B0\u1EDBc
          </button>
          ${isLast ? '<button type="button" class="btn btn-primary btn-sm" id="practiceNextFinishBtn">Ho\xE0n th\xE0nh phi\xEAn \u2192</button>' : '<button type="button" class="btn btn-outline btn-sm" id="practiceNextBtn">C\xE2u ti\u1EBFp \u2192</button>'}
        </div>
      </div>
    `;
    }
    const counterEl = $("#practiceCounter");
    if (counterEl) counterEl.textContent = `${answeredCount} / ${total}`;
    const barEl = $("#practiceProgressBar");
    if (barEl) barEl.style.width = `${total ? answeredCount / total * 100 : 0}%`;
    const corrEl = $("#practiceCorrectCount");
    if (corrEl) corrEl.textContent = String(correctCount);
    const wrongEl = $("#practiceWrongCount");
    if (wrongEl) wrongEl.textContent = String(wrongCount);
    const leftEl = $("#practiceLeftCount");
    if (leftEl) leftEl.textContent = String(total - answeredCount);
    const navGrid = $("#practiceNavGrid");
    if (navGrid) {
      navGrid.innerHTML = app.practice.items.map((item, idx) => {
        const r = app.practice.results[item.id];
        const classes = ["q-nav-btn"];
        if (idx === app.practice.index) classes.push("current");
        if (r) classes.push(r.correct ? "is-correct" : "is-wrong");
        return `<button type="button" class="${classes.join(" ")}" data-p-jump="${idx}">${idx + 1}</button>`;
      }).join("");
    }
  }
  function finishPracticeSession() {
    if (!app.practice.items.length) return;
    const total = app.practice.items.length;
    const entries = Object.values(app.practice.results);
    const answered = entries.length;
    const correct = entries.filter((r) => r.correct).length;
    if (!app.practice.savedHistory && answered > 0) {
      app.state.history.push({
        mode: "practice",
        date: (/* @__PURE__ */ new Date()).toISOString(),
        scope: app.practice.title,
        correct,
        answered,
        total,
        score: Number((correct / total * 10).toFixed(2))
      });
      app.practice.savedHistory = true;
      saveState();
    }
    app.practice.finished = true;
    renderPractice();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function renderPracticeSummary() {
    const summaryEl = $("#practiceSummary");
    if (!summaryEl) return;
    const total = app.practice.items.length;
    const entries = Object.values(app.practice.results);
    const answered = entries.length;
    const correct = entries.filter((r) => r.correct).length;
    const wrong = answered - correct;
    const unanswered = total - answered;
    const acc = answered ? Math.round(correct / answered * 100) : 0;
    const reviewRows = app.practice.items.map((q, idx) => {
      const r = app.practice.results[q.id];
      const statusTag = !r ? '<span class="tag">Ch\u01B0a l\xE0m</span>' : r.correct ? '<span class="tag tag-easy">\u0110\xFAng</span>' : `<span class="tag tag-hard">Sai (\u0110\xE1p \xE1n ${"ABCD"[q.a]})</span>`;
      return `
        <div class="summary-review-row">
          <span class="mono small muted">#${idx + 1}</span>
          <span class="q-snippet">${esc(q.q)}</span>
          ${statusTag}
          <button type="button" class="btn-link" data-summary-jump="${idx}">Xem c\xE2u</button>
        </div>
      `;
    }).join("");
    summaryEl.innerHTML = `
    <div class="card summary-card">
      <div class="section-header">
        <div>
          <h1>K\u1EBFt qu\u1EA3 phi\xEAn luy\u1EC7n t\u1EADp</h1>
          <p class="muted">${esc(app.practice.title)} \xB7 \u0110\xE3 tr\u1EA3 l\u1EDDi ${answered}/${total} c\xE2u</p>
        </div>
      </div>

      <div class="summary-grid">
        <div class="summary-box">
          <strong>${answered ? `${acc}%` : "\u2014"}</strong>
          <span>\u0110\u1ED9 ch\xEDnh x\xE1c</span>
        </div>
        <div class="summary-box">
          <strong class="text-success">${correct}</strong>
          <span>C\xE2u \u0111\xFAng</span>
        </div>
        <div class="summary-box">
          <strong class="text-danger">${wrong}</strong>
          <span>C\xE2u sai</span>
        </div>
        <div class="summary-box">
          <strong>${unanswered}</strong>
          <span>Ch\u01B0a tr\u1EA3 l\u1EDDi</span>
        </div>
      </div>

      <div class="summary-actions">
        ${wrong > 0 ? '<button type="button" class="btn btn-primary btn-sm" id="summaryRetryWrong">Luy\u1EC7n l\u1EA1i c\xE1c c\xE2u sai</button>' : ""}
        <button type="button" class="btn btn-outline btn-sm" id="summaryBackToSession">Quay l\u1EA1i xem c\xE2u h\u1ECFi</button>
        <button type="button" class="btn btn-outline btn-sm" id="summaryNewRandom">Phi\xEAn ng\u1EABu nhi\xEAn m\u1EDBi</button>
        <button type="button" class="btn btn-outline btn-sm" id="summaryGoDash">V\u1EC1 t\u1ED5ng quan</button>
      </div>

      <div class="summary-review-list">
        <h3>Chi ti\u1EBFt c\xE1c c\xE2u trong phi\xEAn</h3>
        ${reviewRows}
      </div>
    </div>
  `;
  }
  function bindPracticeEvents(deps) {
    goFn = deps.go;
    $("#practiceNewRandom")?.addEventListener("click", () => startRandomPractice(20));
    $("#practiceFinishBtn")?.addEventListener("click", finishPracticeSession);
    $("#practiceNavGrid")?.addEventListener("click", (e) => {
      const btn = e.target?.closest("[data-p-jump]");
      if (!btn) return;
      app.practice.index = Number(btn.dataset.pJump);
      renderPractice();
    });
    $("#practiceQuestionCard")?.addEventListener("click", (e) => {
      const q = app.practice.items[app.practice.index];
      if (!q) return;
      const target = e.target;
      const choiceBtn = target?.closest("[data-p-choice]");
      if (choiceBtn) {
        if (app.practice.results[q.id]) return;
        app.practice.pending[q.id] = Number(choiceBtn.dataset.pChoice);
        renderPractice();
        return;
      }
      if (target?.closest("#practiceCheckBtn")) {
        const choice = app.practice.pending[q.id];
        if (!Number.isInteger(choice)) {
          toast("H\xE3y ch\u1ECDn m\u1ED9t \u0111\xE1p \xE1n tr\u01B0\u1EDBc khi ki\u1EC3m tra.");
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
      if (target?.closest("#practiceRetryBtn")) {
        delete app.practice.results[q.id];
        delete app.practice.pending[q.id];
        delete app.state.answers[q.id];
        saveState();
        renderPractice();
        toast("\u0110\xE3 l\xE0m s\u1EA1ch c\xE2u h\u1ECFi \u0111\u1EC3 b\u1EA1n ch\u1ECDn l\u1EA1i.");
        return;
      }
      if (target?.closest("#practiceSaveBtn")) {
        const isSaved = app.state.saved.includes(q.id);
        app.state.saved = isSaved ? app.state.saved.filter((x) => x !== q.id) : [...app.state.saved, q.id];
        saveState();
        renderPractice();
        toast(isSaved ? "\u0110\xE3 b\u1ECF \u0111\xE1nh d\u1EA5u." : "\u0110\xE3 th\xEAm v\xE0o danh s\xE1ch \xF4n l\u1EA1i.");
        return;
      }
      if (target?.closest("#practicePrevBtn")) {
        if (app.practice.index > 0) {
          app.practice.index--;
          renderPractice();
        }
        return;
      }
      if (target?.closest("#practiceNextBtn")) {
        if (app.practice.index < app.practice.items.length - 1) {
          app.practice.index++;
          renderPractice();
        }
        return;
      }
      if (target?.closest("#practiceNextFinishBtn")) {
        finishPracticeSession();
      }
    });
    $("#practiceSummary")?.addEventListener("click", (e) => {
      const target = e.target;
      const jumpBtn = target?.closest("[data-summary-jump]");
      if (jumpBtn) {
        app.practice.finished = false;
        app.practice.index = Number(jumpBtn.dataset.summaryJump);
        renderPractice();
        return;
      }
      if (target?.closest("#summaryRetryWrong")) {
        const wrongItems = app.practice.items.filter((q) => {
          const r = app.practice.results[q.id];
          return Boolean(r && !r.correct);
        });
        if (!wrongItems.length) return;
        startPracticeSession({
          title: `L\xE0m l\u1EA1i c\xE2u sai (${wrongItems.length} c\xE2u)`,
          items: wrongItems,
          shuffle: false
        });
        return;
      }
      if (target?.closest("#summaryBackToSession")) {
        app.practice.finished = false;
        renderPractice();
        return;
      }
      if (target?.closest("#summaryNewRandom")) {
        startRandomPractice(20);
        return;
      }
      if (target?.closest("#summaryGoDash")) {
        deps.go("dashboard");
      }
    });
  }

  // src/views/reference.ts
  function renderFormulas() {
    const grid = $("#formulaGrid");
    if (!grid) return;
    const query = ($("#formulaSearch")?.value || "").toLowerCase();
    const chapter = $("#formulaChapter")?.value || "all";
    const list = app.formulas.filter(
      (f) => (chapter === "all" || String(f.ch) === chapter) && `${f.name} ${f.f} ${f.desc}`.toLowerCase().includes(query)
    );
    grid.innerHTML = list.map(
      (f) => `
          <article class="formula-card">
            <div class="formula-card-top">
              <h3>${esc(f.name)}</h3>
              <span class="tag">Ch\u01B0\u01A1ng ${f.ch}</span>
            </div>
            <div class="formula">${esc(f.f)}</div>
            <p>${esc(f.desc)}</p>
          </article>
        `
    ).join("") || '<div class="card empty-state">M\xF4n n\xE0y ch\u01B0a c\xF3 c\xF4ng th\u1EE9c ph\xF9 h\u1EE3p. B\u1EA1n c\xF3 th\u1EC3 t\u1EA1o v\xE0 n\u1EA1p b\u1EA3ng c\xF4ng th\u1EE9c \u1EDF m\u1EE5c Qu\u1EA3n l\xFD m\xF4n.</div>';
  }
  function bindReferenceEvents() {
    $("#formulaSearch")?.addEventListener("input", renderFormulas);
    $("#formulaChapter")?.addEventListener("change", renderFormulas);
  }

  // src/main.ts
  var VALID_VIEWS = [
    "dashboard",
    "practice",
    "bank",
    "exam",
    "tearsheet",
    "migrate"
  ];
  function go(view) {
    app.activeView = view;
    $$(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${view}`));
    $$(".nav-link").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
    const nav = $(".main-nav");
    nav?.classList.remove("open");
    $("#mobileMenu")?.setAttribute("aria-expanded", "false");
    if (view === "dashboard") renderDashboard();
    if (view === "practice") {
      if (!app.practice.items.length && app.questions.length) {
        startRandomPractice(20);
        return;
      }
      renderPractice();
    }
    if (view === "bank") renderQuestions();
    if (view === "exam") renderExamConfig();
    if (view === "tearsheet") renderFormulas();
    if (view === "migrate") {
      renderPromptPreview();
      renderSubjectHeader();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  async function switchSubject(slug) {
    clearExamTimer();
    app.examSet = [];
    app.examAnswers = {};
    app.pendingChoices = {};
    app.bankPage = 1;
    app.practice = {
      title: "",
      items: [],
      index: 0,
      results: {},
      pending: {},
      finished: false,
      savedHistory: false
    };
    setActiveSubjectId(slug);
    try {
      const { subjChapters, subjFormulas, rawBank } = await fetchSubjectContent(slug);
      app.chapters = subjChapters;
      app.formulas = subjFormulas;
      app.questions = normalizeBank(rawBank);
    } catch (err) {
      console.error(err);
      app.chapters = [];
      app.formulas = [];
      app.questions = [];
      toast("Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u m\xF4n h\u1ECDc.");
    }
    app.state = loadStudyState(app.activeSubjectId);
    app.examConfig = loadExamConfig(app.activeSubjectId, app.chapters);
    $("#examWorkspace")?.classList.add("hidden");
    $("#examResult")?.classList.add("hidden");
    $("#examIntro")?.classList.remove("hidden");
    syncChapterFilters();
    resetBankFilters("all");
    renderSubjectHeader();
    renderPromptPreview();
    renderDashboard();
    renderFormulas();
    renderQuestions();
    renderQuizStats();
    renderExamConfig();
    if (app.activeView === "practice") {
      if (app.questions.length) {
        startRandomPractice(20);
      } else {
        renderPractice();
      }
    }
  }
  function bindGlobalEvents() {
    $$(".nav-link").forEach((btn) => {
      btn.addEventListener("click", () => {
        const view = btn.dataset.view;
        if (view && VALID_VIEWS.includes(view)) go(view);
      });
    });
    $$("[data-go]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const view = btn.dataset.go;
        if (view && VALID_VIEWS.includes(view)) go(view);
      });
    });
    $(".brand")?.addEventListener("click", (e) => {
      e.preventDefault();
      go("dashboard");
    });
    $("#mobileMenu")?.addEventListener("click", () => {
      const nav = $(".main-nav");
      if (!nav) return;
      const open = nav.classList.toggle("open");
      $("#mobileMenu")?.setAttribute("aria-expanded", String(open));
    });
    $("#subjectSwitcher")?.addEventListener("change", async (e) => {
      const select = e.target;
      const val = select.value;
      if (val === "__manage__") {
        select.value = app.activeSubjectId;
        go("migrate");
        return;
      }
      await switchSubject(val);
    });
  }
  async function initApp() {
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
        go("bank");
      }
    });
    bindPracticeEvents({ go });
    bindBankEvents({ go, startPracticeSession });
    bindExamEvents({
      go,
      resetBankAndOpen: () => {
        resetBankFilters("all");
        go("bank");
      }
    });
    bindReferenceEvents();
    bindMigrateEvents({ switchSubject });
    await detectServerAndSubjects();
    await switchSubject(app.activeSubjectId);
    const hashView = location.hash.replace("#", "");
    if (VALID_VIEWS.includes(hashView) && hashView !== "dashboard") {
      go(hashView);
    }
  }
  void initApp();
})();

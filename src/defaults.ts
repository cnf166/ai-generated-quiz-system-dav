import type { Chapter, Essay, Formula, SubjectMeta } from './types';

export const DEFAULT_SUBJECT_META: SubjectMeta = {
  id: 'qttcdn',
  name: 'Quản trị tài chính doanh nghiệp (QTTCDN)',
  shortName: 'QTTCDN',
  desc: 'Ôn tập trắc nghiệm Quản trị tài chính doanh nghiệp theo 5 chương.',
};

export const DEFAULT_CHAPTERS: Chapter[] = [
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

export const DEFAULT_FORMULAS: Formula[] = [
  { ch: 2, name: 'Phương trình kế toán', f: 'Assets = Liabilities + Equity', desc: 'Tổng tài sản bằng tổng nợ phải trả cộng vốn chủ sở hữu.' },
  { ch: 2, name: 'Vốn luân chuyển ròng', f: 'NWC = Current Assets − Current Liabilities', desc: 'Chênh lệch giữa tài sản ngắn hạn và nợ ngắn hạn.' },
  { ch: 2, name: 'Thu nhập ròng', f: 'NI = Revenue − Expenses', desc: 'Thu nhập ròng bằng tổng doanh thu trừ tổng chi phí.' },
  { ch: 2, name: 'Dòng tiền hoạt động', f: 'OCF = EBIT + Depreciation − Taxes', desc: 'Cách tính OCF thường dùng trong tài chính doanh nghiệp.' },
  { ch: 2, name: 'Chi tiêu vốn ròng', f: 'NCS = Ending NFA − Beginning NFA + Depreciation', desc: 'NFA là tài sản cố định ròng.' },
  { ch: 2, name: 'Dòng tiền từ tài sản', f: 'CFFA = OCF − NCS − Change in NWC', desc: 'Dòng tiền tạo ra từ tài sản của doanh nghiệp.' },
  { ch: 2, name: 'Dòng tiền cho chủ nợ', f: 'CF to Creditors = Interest − Net New Borrowing', desc: 'Net new borrowing là nợ dài hạn cuối kỳ trừ đầu kỳ.' },
  { ch: 2, name: 'Dòng tiền cho cổ đông', f: 'CF to Stockholders = Dividends − Net New Equity', desc: 'Net new equity là vốn cổ phần phát hành mới trừ mua lại.' },
  { ch: 3, name: 'Tỷ số thanh toán hiện hành', f: 'CR = Current Assets / Current Liabilities', desc: 'Đo lường khả năng thanh toán nghĩa vụ ngắn hạn.' },
  { ch: 3, name: 'Tỷ số thanh toán nhanh', f: 'QR = (CA − Inventory) / CL', desc: 'Loại hàng tồn kho khỏi tài sản ngắn hạn.' },
  { ch: 3, name: 'Vòng quay hàng tồn kho', f: 'Inventory Turnover = COGS / Average Inventory', desc: 'Số vòng hàng tồn kho luân chuyển trong kỳ.' },
  { ch: 3, name: 'Số ngày lưu kho', f: 'DSI = 365 / Inventory Turnover', desc: 'Số ngày bình quân hàng tồn kho nằm trong kho.' },
  { ch: 3, name: 'Biên lợi nhuận', f: 'Profit Margin = Net Income / Sales', desc: 'Tỷ lệ lợi nhuận ròng trên doanh thu.' },
  { ch: 3, name: 'ROA', f: 'ROA = Net Income / Total Assets', desc: 'Tỷ suất sinh lợi trên tổng tài sản.' },
  { ch: 3, name: 'ROE', f: 'ROE = Net Income / Equity', desc: 'Tỷ suất sinh lợi trên vốn chủ sở hữu.' },
  { ch: 3, name: 'Dupont cơ bản', f: 'ROE = Profit Margin × Asset Turnover × Equity Multiplier', desc: 'Phân rã ROE thành biên lợi nhuận, vòng quay tài sản và đòn bẩy.' },
  { ch: 3, name: 'Tỷ lệ tăng trưởng nội tại', f: 'IGR = (ROA × b) / (1 − ROA × b)', desc: 'b là tỷ lệ lợi nhuận giữ lại; giả định không phát hành vốn mới và không vay nợ mới.' },
  { ch: 3, name: 'Tỷ lệ tăng trưởng bền vững', f: 'SGR = (ROE × b) / (1 − ROE × b)', desc: 'Công thức có mẫu số phản ánh tăng trưởng khi duy trì cấu trúc vốn.' },
  { ch: 4, name: 'Giá trị hiện tại', f: 'PV = FV / (1 + r)ⁿ', desc: 'Chiết khấu dòng tiền tương lai về thời điểm hiện tại.' },
  { ch: 4, name: 'Giá trị tương lai', f: 'FV = PV × (1 + r)ⁿ', desc: 'Tính giá trị khoản tiền sau n kỳ ghép lãi.' },
  { ch: 4, name: 'Lãi suất hiệu dụng năm', f: 'EAR = (1 + APR/m)^m − 1', desc: 'm là số lần ghép lãi trong một năm.' },
  { ch: 4, name: 'Ghép lãi liên tục', f: 'FV = PV × e^(r×t)  |  PV = FV × e^(−r×t)', desc: 'Dùng khi lãi được ghép liên tục.' },
  { ch: 4, name: 'Niên kim thông thường', f: 'PV = C × [1 − 1/(1+r)ⁿ] / r', desc: 'Dòng tiền bằng nhau, trả vào cuối mỗi kỳ.' },
  { ch: 4, name: 'Dòng tiền vĩnh cửu', f: 'PV = C / r', desc: 'Dòng tiền cố định, phát sinh vô hạn và khoản đầu tiên vào cuối kỳ kế tiếp.' },
  { ch: 4, name: 'Dòng tiền vĩnh cửu tăng trưởng', f: 'PV = C₁ / (r − g)', desc: 'Điều kiện: r > g; C₁ là dòng tiền kỳ tiếp theo.' },
  { ch: 5, name: 'Giá trị hiện tại thuần', f: 'NPV = −C₀ + Σ [Cₜ / (1+r)ᵗ]', desc: 'Chấp nhận dự án độc lập nếu NPV > 0.' },
  { ch: 5, name: 'Chỉ số khả năng sinh lợi', f: 'PI = PV of Future Cash Flows / Initial Investment', desc: 'Với dự án độc lập, PI > 1 tương ứng NPV > 0.' },
  { ch: 5, name: 'Tỷ suất sinh lợi nội tại', f: '0 = −C₀ + Σ [Cₜ / (1+IRR)ᵗ]', desc: 'IRR là mức lãi suất làm NPV bằng 0.' },
  { ch: 5, name: 'Thời gian thu hồi vốn', f: 'Payback = thời điểm dòng tiền tích lũy ≥ vốn đầu tư ban đầu', desc: 'Không chiết khấu dòng tiền; bỏ qua dòng tiền sau thời điểm hoàn vốn.' },
];

export const DEFAULT_ESSAYS: Essay[] = [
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

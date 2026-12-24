# Hệ thống Ôn tập & Thi thử Trắc nghiệm Offline (AI-Generated Quiz System)

Ứng dụng web tĩnh (HTML/CSS/JS thuần, không cần backend hay database) hỗ trợ ôn tập kiến thức, tra cứu công thức (Tear sheet), luyện trắc nghiệm theo chương/độ khó, luyện dàn ý tự luận và thi thử tính giờ 90 phút.

Tài liệu này hướng dẫn cách chạy ứng dụng và **quy trình dùng Prompt mẫu** để thay toàn bộ ngân hàng dữ liệu hiện tại (môn *Quản trị tài chính doanh nghiệp — QTTCDN*) bằng **bất kỳ môn học nào khác**.

---

## 1. Cách chạy nhanh

- **Linux / macOS:** mở Terminal tại thư mục dự án và chạy:
  ```bash
  ./start.sh
  ```
- **Windows:** nhấp đúp vào `start.bat`.
- **Mở trực tiếp:** có thể mở thẳng `index.html` bằng trình duyệt (dữ liệu sẽ tự nạp từ bản fallback `data/questions.js`).

Mặc định server chạy tại `http://localhost:8000` (tự động chuyển cổng nếu cổng 8000 đang bận bởi ứng dụng khác và tự mở trình duyệt).

---

## 2. Cấu trúc dự án & các file dữ liệu

```text
.
├── index.html          # Giao diện chính, tên môn học và bộ lọc số chương
├── styles.css          # Giao diện dark/light mode
├── app.js              # Logic ứng dụng + dữ liệu chapters, formulas, essays
├── serve.py            # HTTP server cục bộ (IPv4/IPv6, no-cache, auto-port)
├── start.sh / start.bat
└── data/
    ├── questions.json  # Ngân hàng câu hỏi trắc nghiệm chính (dùng khi chạy server)
    ├── questions.js    # Bản JS fallback của questions.json (dùng khi mở file://)
    └── chapters.json   # Danh mục tóm tắt các chương & số lượng câu
```

### Schema bắt buộc của `data/questions.json`

`data/questions.json` là một mảng JSON (`[...]`). Mỗi phần tử câu hỏi cần tuân thủ đúng cấu trúc sau để `app.js` đọc được chính xác:

```json
{
  "id": "CH01_Q001",
  "ch": 1,
  "topic": "Tên chủ đề / mục kiến thức",
  "type": "core",
  "difficulty": "EASY",
  "question": "Nội dung câu hỏi đầy đủ, rõ ràng?",
  "options": [
    { "id": "A", "text": "Phương án A" },
    { "id": "B", "text": "Phương án B" },
    { "id": "C", "text": "Phương án C" },
    { "id": "D", "text": "Phương án D" }
  ],
  "correctAnswer": "D",
  "explanation": {
    "concept": "Khái niệm liên quan",
    "formula": "Công thức (để rỗng \"\" nếu là câu lý thuyết)",
    "solution": [
      "Bước 1 hoặc giải thích lý do đáp án đúng.",
      "Bước 2 (nếu có) hoặc lý do loại phương án gây nhiễu."
    ],
    "conclusion": "Đáp án đúng: D."
  },
  "source": {
    "chapter": 1,
    "pages": [2]
  }
}
```

#### Quy ước quan trọng về trường dữ liệu
- **`id`**: bắt buộc có hậu tố `Q` + số thứ tự tăng dần **duy nhất trên toàn bộ file** (ví dụ: Chương 1 là `CH01_Q001`–`CH01_Q100`, Chương 2 là `CH02_Q101`–`CH02_Q200`, ...). `app.js` tách số sau chữ `Q` để định danh câu hỏi và lưu tiến độ vào `localStorage`.
- **`ch`**: số nguyên chỉ số chương (`1`, `2`, `3`, ...).
- **`difficulty`**: chỉ dùng 1 trong 3 giá trị: `"EASY"` (Dễ), `"MEDIUM"` (Trung bình), `"HARD"` (Khó).
- **`type`**: `"core"` (Kiến thức trọng tâm) hoặc `"calculation"` (Bài tập tính toán / tình huống).
- **`options`**: mảng **đúng 4 phương án** theo thứ tự `A`, `B`, `C`, `D`.
- **`correctAnswer`**: `"A"`, `"B"`, `"C"` hoặc `"D"`.
- **`explanation.solution`**: mảng chuỗi (`string[]`), sẽ được ghép lại để hiển thị phần giải thích sau khi người dùng xác nhận đáp án.

---

## 3. Quy trình Prompt mẫu để tạo dữ liệu cho môn học mới

Để chất lượng câu hỏi cao và không bị AI cắt ngang JSON, hãy thực hiện theo **3 bước** sau với tài liệu đầu vào của môn mới (slide PDF, giáo trình, đề cương, đề mẫu).

### Bước 1: Trích xuất khung môn học (`chapters`, `formulas`, `essays`)

Đính kèm đề cương/slide của môn mới và dùng prompt sau:

```text
Bạn là giảng viên đại học biên soạn học liệu ôn thi cho môn [TÊN MÔN HỌC].
Dựa trên tài liệu tôi đính kèm, hãy tạo 3 mảng JavaScript đúng cấu trúc dưới đây để nạp vào ứng dụng ôn tập (chỉ trả về code hợp lệ, viết bằng tiếng Việt chuẩn học thuật):

1. `const chapters = [...]`:
Mỗi chương có dạng:
{ id: 1, title: 'Tên chương', desc: 'Mô tả ngắn 1 câu', topics: ['Chủ đề 1', 'Chủ đề 2', 'Chủ đề 3', 'Chủ đề 4', 'Chủ đề 5'] }

2. `const formulas = [...]` (hoặc bảng tra cứu công thức / khái niệm cốt lõi cho mục Tear sheet):
Mỗi mục có dạng:
{ ch: 1, name: 'Tên công thức / khái niệm', f: 'Biểu thức hoặc tóm tắt cốt lõi ngắn gọn', desc: 'Giải thích ý nghĩa và điều kiện áp dụng' }
Hãy tạo khoảng 20–30 mục phủ đều các chương.

3. `const essays = [...]` (câu hỏi tự luận trọng tâm):
Mỗi chương 1–2 câu có dạng:
{ ch: 1, title: 'Đề bài tự luận', level: 'Lý thuyết | Phân tích | So sánh | Vận dụng', outline: ['Ý triển khai 1', 'Ý triển khai 2', 'Ý triển khai 3', 'Ý triển khai 4'] }

Yêu cầu:
- Bám sát nội dung tài liệu đính kèm, không bịa kiến thức ngoài phạm vi môn học.
- Ghi rõ ký hiệu chuyên ngành chuẩn của môn học.
```

---

### Bước 2: Sinh ngân hàng câu hỏi trắc nghiệm theo từng đợt (Batch Prompt)

> **Lưu ý:** Không nên yêu cầu AI sinh 300–500 câu trong một lượt vì output dễ bị cắt ngắn hoặc lặp câu. Hãy chạy theo **từng chương**, mỗi đợt **25–50 câu**, nối số thứ tự `Qxxx` liên tiếp nhau.

Đính kèm slide/PDF của **Chương X** và dùng prompt sau (thay các phần trong ngoặc `[...]`):

```text
Bạn là chuyên gia ra đề thi đại học môn [TÊN MÔN HỌC].
Dựa chặt chẽ vào tài liệu Chương [SỐ CHƯƠNG]: [TÊN CHƯƠNG] tôi đính kèm, hãy sinh [SỐ LƯỢNG, VD: 25] câu hỏi trắc nghiệm chất lượng cao.

Phạm vi ID cho đợt này: từ `CH[0X]_Q[START]` đến `CH[0X]_Q[END]` (ví dụ: `CH01_Q001` đến `CH01_Q025`).

Phân bổ yêu cầu:
- Độ khó: khoảng 35% "EASY", 45% "MEDIUM", 20% "HARD".
- Dạng câu hỏi: khoảng [TỶ LỆ, VD: 70%] "core" (lý thuyết/hiểu bản chất/tình huống) và [VD: 30%] "calculation" (bài tập tính toán/áp dụng công thức — nếu môn không có tính toán thì để toàn bộ "core").
- Phân bố đáp án đúng (`correctAnswer`): chia đều giữa A, B, C, D, không lặp cùng một đáp án quá 3 câu liên tiếp.
- Phủ đều các mục kiến thức trong chương, không trùng lặp ý với các câu đã có.

Quy tắc chất lượng:
1. Chỉ có DUY NHẤT 1 đáp án đúng hoàn toàn; 3 phương án nhiễu phải hợp lý, độ dài tương đương, tránh kiểu "Tất cả đều đúng" trừ khi thực sự cần thiết.
2. Với câu `calculation`: tự tính toán từng bước ra kết quả chính xác trước, sau đó mới đặt kết quả đúng vào 1 trong 4 đáp án và ghi rõ công thức + phép tính từng bước trong `explanation.solution`.
3. Ghi số trang PDF/slide gần đúng vào `source.pages`.

Định dạng đầu ra:
CHỈ trả về một mảng JSON hợp lệ (UTF-8, không thêm lời giải thích ngoài khối JSON, không dùng dấu phẩy thừa), mỗi phần tử đúng schema sau:
[
  {
    "id": "CH01_Q001",
    "ch": 1,
    "topic": "Tên chủ đề cụ thể",
    "type": "core",
    "difficulty": "EASY",
    "question": "Nội dung câu hỏi?",
    "options": [
      { "id": "A", "text": "Phương án A" },
      { "id": "B", "text": "Phương án B" },
      { "id": "C", "text": "Phương án C" },
      { "id": "D", "text": "Phương án D" }
    ],
    "correctAnswer": "B",
    "explanation": {
      "concept": "Khái niệm trọng tâm",
      "formula": "",
      "solution": [
        "Giải thích ngắn gọn, chính xác vì sao B đúng."
      ],
      "conclusion": "Đáp án đúng: B."
    },
    "source": {
      "chapter": 1,
      "pages": [3]
    }
  }
]
```

**Prompt tiếp nối cho đợt sau của cùng chương (tránh trùng câu):**

```text
Tiếp tục sinh đợt tiếp theo cho Chương [SỐ CHƯƠNG] từ `CH[0X]_Q[START]` đến `CH[0X]_Q[END]`.
Giữ nguyên schema JSON và các quy tắc trên.
KHÔNG lặp lại các câu hỏi hoặc cùng một tình huống với danh sách chủ đề/câu đã tạo trước đó; ưu tiên khai thác các chi tiết, ngoại lệ, so sánh và bài tập biến thể ở phần còn lại của chương.
```

---

### Bước 3: Prompt rà soát & hậu kiểm đáp án (QA Prompt)

Sau khi sinh xong mỗi chương (đặc biệt với môn có bài tập tính toán), dán mảng JSON đó vào một phiên chat mới để AI tự kiểm định:

```text
Hãy đóng vai phản biện đề thi môn [TÊN MÔN HỌC] và kiểm tra toàn bộ mảng JSON câu hỏi sau:
1. Kiểm tra lại phép tính ở mọi câu `type: "calculation"`: tính độc lập lại từ dữ kiện đề bài xem `correctAnswer` và số liệu trong `options` có khớp hoàn toàn với `explanation.solution` không.
2. Phát hiện các câu mơ hồ, có từ 2 đáp án có thể đúng, hoặc bị trùng lặp nội dung.
3. Kiểm tra lỗi schema: thiếu trường, `options` khác 4 phần tử, `correctAnswer` không thuộc A/B/C/D, hoặc trùng `id`.

Trả về:
- Danh sách ngắn gọn các `id` có lỗi và lý do.
- Mảng JSON đã được sửa lỗi hoàn chỉnh cho các câu đó (giữ nguyên schema).
```

---

## 4. Ghép file, kiểm tra hợp lệ và đồng bộ `data/questions.js`

Sau khi ghép tất cả các chương vào file `data/questions.json`, hãy chạy 2 lệnh Python sau tại thư mục gốc của dự án.

### 4.1. Kiểm tra lỗi schema & thống kê ngân hàng câu hỏi

```bash
python3 -c "
import json, re
from collections import Counter

with open('data/questions.json', encoding='utf-8') as f:
    bank = json.load(f)

errors, nums = [], []
for i, q in enumerate(bank):
    m = re.search(r'Q(\d+)$', str(q.get('id', '')))
    if not m:
        errors.append(f'Index {i}: id không đúng dạng *Q<số> ({q.get(\"id\")})')
    else:
        nums.append(int(m.group(1)))
    if not isinstance(q.get('ch'), int):
        errors.append(f'Index {i}: ch phải là số nguyên')
    if q.get('difficulty') not in ('EASY', 'MEDIUM', 'HARD'):
        errors.append(f'Index {i}: difficulty không hợp lệ ({q.get(\"difficulty\")})')
    if q.get('type') not in ('core', 'calculation'):
        errors.append(f'Index {i}: type không hợp lệ ({q.get(\"type\")})')
    if q.get('correctAnswer') not in ('A', 'B', 'C', 'D'):
        errors.append(f'Index {i}: correctAnswer không hợp lệ ({q.get(\"correctAnswer\")})')
    opts = q.get('options')
    if not isinstance(opts, list) or len(opts) != 4 or any(not isinstance(o, dict) or 'text' not in o for o in opts):
        errors.append(f'Index {i}: options phải có đúng 4 phần tử chứa trường text')
    sol = q.get('explanation', {}).get('solution')
    if not isinstance(sol, list) or not sol:
        errors.append(f'Index {i}: explanation.solution phải là mảng không rỗng')

dups = [k for k, v in Counter(nums).items() if v > 1]
if dups:
    errors.append(f'Trùng số thứ tự Q: {dups[:10]}')

print('Tổng số câu:', len(bank))
print('Theo chương:', dict(sorted(Counter(q.get('ch') for q in bank).items())))
print('Theo độ khó:', dict(Counter(q.get('difficulty') for q in bank)))
print('Theo loại:', dict(Counter(q.get('type') for q in bank)))
print('Theo đáp án:', dict(sorted(Counter(q.get('correctAnswer') for q in bank).items())))
print('Số lỗi phát hiện:', len(errors))
for e in errors[:20]:
    print('  -', e)
"
```

### 4.2. Tạo lại `data/questions.js` (bắt buộc nếu muốn mở trực tiếp `index.html`)

Mỗi khi cập nhật `data/questions.json`, chạy lệnh sau để đồng bộ bản fallback `data/questions.js`:

```bash
python3 -c "
import json
with open('data/questions.json', encoding='utf-8') as f:
    data = json.load(f)
with open('data/questions.js', 'w', encoding='utf-8') as f:
    f.write('window.QUESTION_BANK = ')
    json.dump(data, f, ensure_ascii=False)
    f.write(';\n')
print('Đã cập nhật data/questions.js với', len(data), 'câu hỏi.')
"
```

---

## 5. Checklist cập nhật khi chuyển sang môn học mới

Sau khi thay `data/questions.json` và chạy lệnh tạo lại `data/questions.js`, hãy cập nhật thêm các vị trí sau:

1. **`data/chapters.json`**: cập nhật danh sách chương và số câu (`count`) tương ứng của môn mới.
2. **`app.js`**:
   - Thay mảng `chapters`, `formulas`, `essays` bằng kết quả ở **Bước 1**.
   - Đổi hằng số `const STORE = 'qttcdn-study-v1';` sang mã môn mới (ví dụ: `'ktvm-study-v1'`) để tách biệt dữ liệu tiến độ đã lưu trong trình duyệt.
   - *(Tùy chọn)* Trong `startExam()`, điều chỉnh số câu mỗi đề thi thử (`.slice(0, 20)` -> ví dụ `.slice(0, 30)`) và thời gian thi (`examRemaining = 5400` giây = 90 phút) cho khớp cấu trúc đề thi môn mới.
3. **`index.html`**:
   - Đổi `<title>`, tên thương hiệu ở `.brand`, thanh `.exam-strip`, ghi chú `.notice`, và thẻ mô tả ở `#view-exam`.
   - Cập nhật số lượng mục công thức trên thẻ thống kê ở Dashboard (mặc định đang ghi `24 mục`).
   - Nếu môn mới **không phải 5 chương**, cập nhật danh sách `<option>` trong hai thẻ `<select id="formulaChapter">` và `<select id="chapterFilter">`.
4. **Kiểm tra chạy thực tế**:
   - Chạy `./start.sh` (hoặc `start.bat`), kiểm tra đủ 6 tab: **Tổng quan**, **Kiến thức**, **Tear sheet**, **Trắc nghiệm**, **Tự luận**, **Thi thử 90'**.
   - Mở DevTools (`F12` → tab **Console**) để chắc chắn không có lỗi JavaScript.

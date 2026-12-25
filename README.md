# Web ôn tập và thi thử trắc nghiệm

Web chạy thẳng trên máy tính, không cần mạng hay tài khoản. Dữ liệu có sẵn là 500 câu môn Quản trị tài chính doanh nghiệp, chia thành 5 file theo 5 chương. Bạn có thể thay sang môn khác bằng cách nhờ ChatGPT, Gemini hoặc Claude tạo câu hỏi từ slide rồi dán vào từng file chương.

## Cài Python (chỉ cần làm một lần)

Web cần Python để chạy `start.bat` hoặc `start.sh`. Nếu máy bạn đã có sẵn Python thì bỏ qua bước này.

- Windows: tải bản mới nhất tại https://www.python.org/downloads/. Khi mở bộ cài, tích ô **Add python.exe to PATH** ở góc dưới rồi bấm **Install Now** và chọn **Yes**.
  - [Video hướng dẫn cài trên Windows](https://www.youtube.com/watch?v=H_4wrR3wWM8)
- macOS: tải file cài `.pkg` tại cùng trang đó, bấm mở và cài như ứng dụng bình thường.
  - [Video hướng dẫn cài trên macOS](https://www.youtube.com/watch?v=UN38d21cbBg)
- Linux (Ubuntu/Debian): thường đã có sẵn Python 3. Nếu chưa có, mở Terminal và chạy `sudo apt update && sudo apt install -y python3`.

## Cách mở

- Windows: bấm đúp `start.bat`, trình duyệt sẽ tự mở.
- macOS hoặc Linux: mở Terminal, bạn gõ `cd `  này rồi gõ `./start.sh`.


Khi đã sửa câu hỏi trong thư mục `data/`, hãy mở web bằng `start.bat` hoặc `start.sh` để web đọc trực tiếp các file bạn vừa thay.

## Các file câu hỏi nằm ở đâu

Trong thư mục `data/` có hai loại file bạn cần quan tâm:

- `data/chapters.json`: danh sách số chương và tên từng chương.
- `data/questions_chapter_1.json` đến `data/questions_chapter_5.json`: câu hỏi của từng chương, mỗi chương một file riêng.

Khi mở qua `start.bat` hoặc `start.sh`, web tự đọc lần lượt từng file `questions_chapter_*.json` theo danh sách trong `chapters.json`. Bạn không cần gộp chung các chương lại.

## Cách thay câu hỏi sang môn học khác

### 1. Tạo câu hỏi từng chương bằng AI

Tải slide hoặc PDF của một chương lên ChatGPT, Gemini hoặc Claude rồi dán đoạn mẫu dưới đây (thay phần trong ngoặc vuông). Nên tạo mỗi lần 50 đến 75 câu. Đòi mấy trăm câu một lượt thì AI hay cắt dở hoặc lặp ý.

```text
Dựa vào tài liệu Chương [SỐ CHƯƠNG]: [TÊN CHƯƠNG] tôi gửi kèm, hãy tạo [số câu bạn tự nhập] câu hỏi trắc nghiệm bằng tiếng Việt.

Yêu cầu:
- Độ khó chia đều: khoảng 35% EASY, 45% MEDIUM, 20% HARD.
- Dạng câu hỏi: dùng "CONCEPT" cho câu lý thuyết và "CALCULATION" cho câu tính toán (môn không có bài tập tính thì để hết "CONCEPT").
- Đáp án đúng chia đều A, B, C, D.
- Câu tính toán cần tính từng bước trước rồi mới đặt kết quả đúng vào một trong 4 đáp án.
- Chỉ trả về đúng mảng JSON, không viết thêm lời giải thích bên ngoài.

Mẫu mỗi câu:
[
  {
    "id": "CH01_Q001",
    "chapter": 1,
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
      "chapter": 1,
      "pages": [3]
    }
  }
]
```

Nếu một chương bạn chia làm 2 hoặc 3 lần tạo, nhớ nhắn AI ghép các lần trong cùng chương đó thành một đoạn `[ ... ]` chung rồi mới chép sang máy.

### 2. Dán vào đúng file của từng chương

- Mở thư mục `data/`, bấm chuột phải vào `questions_chapter_1.json` rồi mở bằng Notepad (Windows) hoặc TextEdit (Mac).
- Xóa hết nội dung cũ, dán đoạn câu hỏi Chương 1 vừa tạo vào rồi bấm lưu (`Ctrl+S` hoặc `Cmd+S`).
- Làm giống vậy cho `questions_chapter_2.json`, `questions_chapter_3.json`...
- Nếu web đang mở sẵn, bấm `F5` để xem câu hỏi mới.

### 3. Sửa tên chương hoặc thêm, bớt số chương

Mở file `data/chapters.json` bằng Notepad hoặc TextEdit. File này chỉ có mấy dòng ghi số thứ tự (`id`) và tên chương (`title`).

- Đổi tên chương: sửa thẳng chữ trong phần `"title"`.
- Môn mới ít hơn 5 chương (ví dụ 4 chương): xóa mục `"id": 5` trong `chapters.json`.
- Môn mới nhiều hơn 5 chương (ví dụ 6 chương): thêm một mục `"id": 6` vào `chapters.json`, rồi tạo thêm file `data/questions_chapter_6.json` cùng định dạng.

### 4. Đổi tên môn, bảng công thức và câu tự luận (không bắt buộc)

Tên môn, bảng công thức và dàn ý tự luận nằm trong `app.js` và `index.html`. Nếu không quen sửa file code, bạn gửi hai file đó cùng đề cương môn mới cho AI, nhờ sửa tên môn, mảng `formulas` và `essays` rồi chép đè lại.

## Vài lưu ý khi dùng

- Câu tính toán nên bấm máy soát lại. AI hay nhầm ở bước cuối.
- Nếu web báo lỗi cú pháp ở một file chương sau khi dán, copy lại nội dung file đó gửi AI bảo sửa giúp dấu ngoặc hoặc dấu phẩy.
- Mục **Trắc nghiệm** có nút làm lại từng câu hoặc xóa đáp án cũ để ôn lại.
- Mục **Thi thử** cho tự chỉnh số câu, số phút, mức độ và chọn chương.

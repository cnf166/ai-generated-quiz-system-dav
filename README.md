# DAV Quiz — Web ôn tập và thi thử trắc nghiệm tự host

Web chạy trực tiếp trên máy tính, không cần mạng hay tài khoản. Trong máy có sẵn 500 câu môn Quản trị tài chính doanh nghiệp (`data/qttcdn/`). Bạn có thể tạo thêm nhiều môn học khác; mỗi môn nằm trong một thư mục riêng và có tiến độ, lịch sử học độc lập.

## Cài Python (chỉ cần làm một lần)

Web cần Python để chạy `start.bat` hoặc `start.sh`. Nếu máy bạn đã có sẵn Python thì bỏ qua bước này.

- Windows: tải bản mới nhất tại https://www.python.org/downloads/. Khi mở bộ cài, tích ô **Add python.exe to PATH** ở góc dưới rồi bấm **Install Now** và chọn **Yes**.
  - [Video hướng dẫn cài trên Windows](https://www.youtube.com/watch?v=H_4wrR3wWM8)
- macOS: tải file cài `.pkg` tại cùng trang đó, bấm mở và cài như ứng dụng bình thường.
  - [Video hướng dẫn cài trên macOS](https://www.youtube.com/watch?v=UN38d21cbBg)
- Linux (Ubuntu/Debian): thường đã có sẵn Python 3. Nếu chưa có, mở Terminal và chạy `sudo apt update && sudo apt install -y python3`.

## Cách mở

- Windows: bấm đúp `start.bat`, trình duyệt sẽ tự mở.
- macOS hoặc Linux: mở Terminal tại thư mục này rồi gõ `./start.sh`.

Nên mở bằng `start.bat` hoặc `start.sh` để web đọc và ghi trực tiếp vào thư mục `data/`.

## Cấu trúc thư mục dữ liệu

Mỗi môn học nằm trong một thư mục con bên trong `data/`:

```text
data/
├── subjects.json                  # Danh sách các môn học
└── qttcdn/
    ├── subject.json               # Tên môn và bảng công thức / khái niệm
    ├── chapters.json              # Danh sách chương
    ├── questions_chapter_1.json   # Câu hỏi từng chương
    └── ...
```

## Cách thêm môn học mới (làm ngay trên web)

Bạn không cần mở Notepad hay sửa tay file JSON. Mở web bằng `start.bat` hoặc `start.sh`, bấm vào mục **Quản lý môn** trên thanh menu rồi làm 3 bước:

1. **Tạo môn mới:** ở cột bên phải, nhập tên môn (ví dụ *Luật quốc tế*) rồi bấm **+ Tạo môn mới**. Web sẽ tự tạo thư mục `data/luat-quoc-te/`.
2. **Lấy prompt gửi cho AI:** chọn môn vừa tạo, nhập số chương, tên chương và số câu (nên tạo 50 đến 75 câu mỗi lần), rồi bấm **Sao chép prompt**. Tải slide hoặc PDF chương đó lên ChatGPT, Gemini hoặc Claude và dán prompt vào. Muốn tạo thêm bảng công thức/khái niệm cho môn đó, chọn mục **Bảng công thức** ở Bước 1.
3. **Kiểm tra và lưu thẳng vào máy:** dán đoạn JSON AI trả về vào ô Bước 2 rồi bấm **Kiểm tra JSON**. Web tự phân biệt là câu hỏi trắc nghiệm hay bảng công thức, rồi lưu thẳng vào `data/<ma-mon>/questions_chapter_X.json` hoặc ghép tự động vào `data/<ma-mon>/subject.json` (không cần mở file tự sửa).

Nếu một chương dài và phải tạo 2 hoặc 3 đợt, bạn chọn chế độ **Tạo đợt tiếp** ở Bước 1, rồi ở Bước 2 bấm **Nối thêm vào Chương X hiện có** để web tự nối thêm câu hỏi mới vào cuối chương mà không ghi đè đợt trước.

## Chuyển môn và quản lý tiến độ

- Đổi môn học bất cứ lúc nào bằng ô chọn môn ở góc trái thanh menu.
- Lịch sử làm bài, câu đúng sai và câu đánh dấu của từng môn được lưu riêng, không bị lẫn nhau.
- Trong mục **Ngân hàng**, bạn lọc được theo chương, chủ đề, độ khó, dạng câu hỏi và có nút xóa đáp án cũ khi muốn ôn lại từ đầu.
- Trong mục **Thi thử**, bạn tự chỉnh được số câu, số phút, độ khó và chọn thi gộp hay theo từng chương.

## Vài lưu ý nhỏ

- Câu tính toán nên bấm máy soát lại. AI hay nhầm ở bước cuối.
- Nếu web báo lỗi cú pháp JSON khi kiểm tra, copy lại đoạn đó gửi AI nhờ sửa dấu ngoặc hoặc dấu phẩy rồi dán lại.

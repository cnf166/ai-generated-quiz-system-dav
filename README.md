# DAV Quiz (bản cộng đồng tự host)

> **Lưu ý:** Dự án này do sinh viên làm để chia sẻ cho nhau ôn thi, không thuộc và không đại diện cho Học viện Ngoại giao (DAV). Câu hỏi tạo bằng AI chỉ dùng để tự luyện, bạn nên đối chiếu lại với slide và giáo trình trên lớp.

Web chạy thẳng trên máy tính của bạn, không cần mạng và không cần tạo tài khoản. Hiện trong máy có sẵn dữ liệu mẫu để dùng thử. Bạn có thể tạo thêm nhiều môn khác; mỗi môn nằm trong một thư mục riêng và giữ lịch sử học độc lập.

## Bảo mật và an toàn dữ liệu

Nhiều bạn ngại mở file `.bat` hoặc `.sh` vì sợ dính mã độc hay lộ dữ liệu. Web này hoạt động rất đơn giản:

- Chạy ngay trên máy bạn. Không gửi bài làm, điểm số hay slide ra máy chủ ngoài.
- Tiến độ ôn tập lưu trong trình duyệt. Không cần tài khoản, không theo dõi người dùng.
- File `serve.py` chỉ nhận lệnh ghi từ chính máy bạn (`localhost`) và chỉ đụng tới file JSON trong thư mục `data/`. Người khác cùng mạng Wi-Fi không tự ý sửa hay xóa dữ liệu của bạn được.
- Mã nguồn mở hết trong thư mục tải về. Chưa yên tâm thì bạn cứ gửi `serve.py`, `start.bat`, `start.sh` cho ChatGPT hoặc Gemini kiểm tra trước khi chạy.
- Riêng bước gửi slide lên ChatGPT, Gemini hoặc Claude để tạo câu hỏi thì dữ liệu đi theo chính sách của bên AI bạn chọn, không đi qua web này.

## Cài Python (chỉ cần làm một lần)

Web cần Python để chạy `start.bat` hoặc `start.sh`. Máy đã có sẵn Python thì bỏ qua bước này.

- Windows: tải bản mới nhất tại https://www.python.org/downloads/. Khi mở bộ cài, tích ô **Add python.exe to PATH** ở góc dưới rồi bấm **Install Now** và chọn **Yes**.
  - [Video hướng dẫn cài trên Windows](https://www.youtube.com/watch?v=H_4wrR3wWM8)
- macOS: tải file cài `.pkg` tại trang trên, mở lên và cài như ứng dụng bình thường.
  - [Video hướng dẫn cài trên macOS](https://www.youtube.com/watch?v=UN38d21cbBg)
- Linux (Ubuntu/Debian): đa số máy đã có sẵn Python 3. Nếu chưa, mở Terminal và chạy `sudo apt update && sudo apt install -y python3`.

## Cách mở

- **Windows:** bấm chuột phải vào file `start.bat`, chọn **Run as administrator** (Chạy với quyền quản trị). Nếu hiện hộp thoại hỏi quyền thì bấm **Yes**. Trình duyệt sẽ tự mở trang web. (Máy nào không bị chặn quyền thì bấm đúp thẳng `start.bat` cũng được.)

  ![Hướng dẫn chạy start.bat bằng Run as administrator trên Windows](assets/window.jpeg)

- **macOS hoặc Linux:** (sẽ có hướng dẫn trong video)
  1. Mở ứng dụng **Terminal**.
  2. Gõ `cd ` (có một dấu cách ở sau), rồi kéo thả nguyên thư mục dự án vào cửa sổ Terminal để tự điền đường dẫn, sau đó bấm **Enter**.
  3. Gõ `./start.sh` và bấm **Enter** để chạy. (Nếu lần đầu báo lỗi không có quyền chạy, gõ `chmod +x start.sh` rồi chạy lại `./start.sh`.)

Nhớ mở bằng `start.bat` hoặc `start.sh` để web lưu được môn mới và câu hỏi trực tiếp vào thư mục `data/`.

## Cách thêm môn học mới trên web

Bạn không cần sửa tay file code hay mở Notepad ghép JSON. Vào mục **Quản lý môn** trên thanh menu rồi làm 3 bước:

1. **Tạo môn mới:** nhập tên môn ở cột bên phải (ví dụ *Luật quốc tế*) và bấm **+ Tạo môn mới**. Web tự tạo thư mục riêng trong `data/`.
2. **Lấy prompt gửi AI:** chọn môn vừa tạo, điền số chương, tên chương và số câu (nên tạo 50 đến 75 câu mỗi lần), rồi bấm **Sao chép prompt**. Tải slide hoặc PDF chương đó lên ChatGPT, Gemini hoặc Claude rồi dán prompt vào. Muốn tạo thêm bảng công thức hay khái niệm tra nhanh, bạn bấm sang mục **Bảng công thức** ở Bước 1.
3. **Kiểm tra và lưu:** dán đoạn JSON AI trả về vào ô Bước 2 rồi bấm **Kiểm tra JSON**. Web tự nhận ra đó là câu hỏi trắc nghiệm hay bảng công thức để lưu đúng chỗ vào thư mục môn.

Khi một chương dài và phải tạo thành 2 hoặc 3 đợt, bạn dùng chế độ **Tạo đợt tiếp** ở Bước 1. Lúc lưu đợt sau, bấm nút màu xanh **Nối thêm** để cộng dồn vào cuối chương thay vì ghi đè đợt đầu. Cách nối thêm này dùng được cho cả câu hỏi lẫn bảng công thức.

## Cách dùng hằng ngày

- Đổi môn bằng ô chọn ở góc trái thanh menu. Tiến độ từng môn tách riêng.
- Mục **Luyện tập** hiện từng câu và mở giải thích ngay sau khi kiểm tra đáp án.
- Mục **Ngân hàng** lọc theo chương, chủ đề, độ khó, dạng câu hỏi, kèm nút xóa đáp án cũ để ôn lại từ đầu.
- Mục **Thi thử** cho tự chỉnh số câu, số phút, độ khó và phạm vi chương.

## Vài lưu ý nhỏ

- Câu có tính toán nên bấm máy kiểm lại. AI hay cộng trừ nhầm ở bước cuối.
- Nếu web báo lỗi cú pháp JSON khi dán vào, copy lại đoạn đó gửi AI nhờ sửa dấu ngoặc hoặc dấu phẩy rồi dán lại.
- Muốn chia sẻ bộ môn đã soạn cho bạn cùng lớp, chỉ cần nén thư mục con của môn đó trong `data/` (hoặc cả thư mục dự án) gửi đi là dùng được ngay.

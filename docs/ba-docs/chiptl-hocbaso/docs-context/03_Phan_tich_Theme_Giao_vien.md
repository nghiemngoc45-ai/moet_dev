# Phân tích đối chiếu nghiệp vụ — Theme 2: Giáo viên

| | |
|---|---|
| **Mã dự án** | HBS |
| **Ngày** | 02/07/2026 |
| **Người phân tích** | Claude (AI review hỗ trợ BA) |
| **Phạm vi** | Epic 2.1 → 2.4 (US 2.1.1.1 → 2.4.1.4), vai trò GVBM / GVCN |

> Xem tổng quan chung tại `01_Tong_quan_doi_chieu_he_thong_hoc_ba_so.md`.

---

## 1. Epic 2.1 — GVBM xác nhận hoặc ký dữ liệu môn

Xem danh sách môn/lớp được phân công, xác nhận điểm (nếu cấu hình = Xác nhận), ký số (nếu cấu hình = Ký số), gửi yêu cầu điều chỉnh khi phát hiện sai, nhận thông báo (US 2.1.1.1–2.1.1.5).

**Đánh giá:** Thiết kế "GVBM chỉ Xác nhận hoặc Ký số tùy cấu hình" (US 2.1.1.2, 2.1.1.3, có ghi chú "Mặc định dự án có thể dùng Xác nhận; vẫn thiết kế mở rộng") phản ánh đúng thực tế triển khai tại Việt Nam — phần lớn các tỉnh/trường **không** yêu cầu GVBM ký số riêng (tốn thời gian, tăng rủi ro tắc nghẽn quy trình với trường có hàng chục GVBM/lớp), chỉ cần xác nhận để chuyển trách nhiệm sang GVCN. Đây là điểm thiết kế hợp lý, không nên thay đổi.

**Điểm cần làm rõ:**
- US 2.1.1.4 "gửi yêu cầu điều chỉnh khi phát hiện dữ liệu điểm sai... dữ liệu được sửa tại **module nguồn**" — đúng nguyên tắc (không sửa điểm trong Học bạ số), nhưng tài liệu chưa mô tả **SLA/cơ chế theo dõi** yêu cầu điều chỉnh này có bị "treo" hay không nếu module KQHT không phản hồi. Vì đây là điểm nghẽn liên module (Học bạ số phụ thuộc vào một module khác xử lý xong mới đồng bộ lại được), nên cần ít nhất một trạng thái "Chờ điều chỉnh từ KQHT" hiển thị được trên dashboard Epic 1.1, hiện tại chưa thấy liên kết 2 chiều này.
- Không có story nào cho tình huống **GVBM phụ trách môn nhưng học sinh học chương trình đặc thù** (ví dụ môn tự chọn, môn không tính điểm ở một số khối theo Thông tư 27 cấp Tiểu học) — điều này liên quan đến khoảng trống đã nêu ở file `01` về việc thiếu phân biệt rubric đánh giá theo cấp học.

## 2. Epic 2.2 — GVCN hoàn thiện học bạ

Xem danh sách học bạ lớp chủ nhiệm kèm trạng thái từng học sinh, bổ sung nhận xét/rèn luyện-hạnh kiểm/khen thưởng/kỷ luật, lưu nháp, xem trước PDF, xem danh sách chưa đủ điều kiện ký kèm lý do (US 2.2.1.1–2.2.1.5).

**Đánh giá:** Đây là Epic có nội dung **gần nhất với "lõi nghiệp vụ đặc thù ngành giáo dục"** của toàn bộ tài liệu — và cũng chính là nơi độ chi tiết còn yếu nhất.

**Vấn đề domain-correctness cụ thể — US 2.2.1.2 (bổ sung nhận xét, rèn luyện/hạnh kiểm, khen thưởng, kỷ luật):**

Đây là story quan trọng bậc nhất vì nó định nghĩa **nội dung thật sự** của học bạ (khác với các story khác chủ yếu là quy trình/ký duyệt). Theo thực tế đánh giá học sinh hiện hành tại Việt Nam, nội dung này **khác nhau rất nhiều theo cấp học**:

| Cấp học | Cách đánh giá thực tế | Trong tài liệu HBS |
|---|---|---|
| Tiểu học | Đánh giá theo **phẩm chất** (yêu nước, nhân ái, chăm chỉ, trung thực, trách nhiệm) và **năng lực** (tự chủ-tự học, giao tiếp-hợp tác, giải quyết vấn đề-sáng tạo, cùng năng lực đặc thù từng môn), mức đánh giá là **Tốt/Đạt/Cần cố gắng**; không xếp loại "hạnh kiểm" theo thang người lớn, không cho điểm số hầu hết các môn (trừ 1 số bài kiểm tra định kỳ cuối kỳ ở một số môn theo quy định) | Chỉ nói chung "rèn luyện/hạnh kiểm" — **không khớp thuật ngữ** "phẩm chất/năng lực" dùng cho Tiểu học |
| THCS/THPT | Đánh giá **hạnh kiểm/rèn luyện** theo 4 mức Tốt/Khá/Đạt/Chưa đạt, kết hợp **điểm trung bình môn theo thang 10** và xếp loại học lực | Khớp với thuật ngữ "hạnh kiểm/rèn luyện" nhưng chưa nêu rõ 4 mức chuẩn |

Vì tài liệu US/AC viết **chung một story cho tất cả cấp học** mà không tách rubric, nên bản thân user story ở mức "Là GVCN, tôi muốn bổ sung nhận xét, rèn luyện/hạnh kiểm..." không sai về mặt hành động nghiệp vụ, nhưng **Mockup/Field Spec tương ứng trong tài liệu AC lại dùng field placeholder chung chung** ("Thông tin cấu hình/nội dung" — xem `05_Van_de_chat_luong_tai_lieu.md`) thay vì liệt kê rõ: đây là danh sách phẩm chất/năng lực có mức đánh giá cố định (Tiểu học) hay là ô nhận xét tự do + hạnh kiểm dropdown 4 mức (THCS/THPT). **Đây là khoảng trống domain-correctness rõ ràng nhất trong toàn bộ tài liệu** vì nó ảnh hưởng trực tiếp tới việc mẫu học bạ có đúng quy định hay không.

**Các điểm tích cực khác của Epic 2.2:**
- US 2.2.1.3 "lưu nháp... bản nháp không hiển thị cho HS/PH" — đúng nguyên tắc bảo vệ dữ liệu chưa hoàn thiện.
- US 2.2.1.4 "xem trước học bạ theo mẫu in/PDF trước khi ký... preview phải hiển thị chữ ký/dấu ở trạng thái dự kiến hoặc placeholder" — chi tiết UX tốt, giúp GVCN kiểm tra trình bày thực tế trước khi cam kết ký số (một bước hay bị bỏ qua trong nhiều hệ thống thực tế, dẫn đến GVCN ký mà không biết bản in ra sao).
- US 2.2.1.5 "danh sách học bạ chưa đủ điều kiện ký kèm lý do" — đúng nhu cầu vận hành thực tế theo lớp có 40-50 học sinh.

## 3. Epic 2.3 — GVCN ký số, xử lý học bạ trả về/thu hồi

Ký số từng học bạ / ký hàng loạt, xác thực PIN/OTP trước khi ký, nhận và xử lý lý do khi HT trả về, xử lý sau mở khóa (thu hồi), ký lại (US 2.3.1.1–2.3.1.6).

**Đánh giá:** Phần thiết kế tốt, khớp với UX thực tế của các dịch vụ ký số từ xa (VNPT-CA, Viettel-CA...):
- Ký hàng loạt có loại trừ học bạ không đủ điều kiện và hiển thị lý do (US 2.3.1.2) — tránh lỗi "ký nhầm/ký sót" thường gặp khi thao tác hàng loạt.
- Giới hạn số lần thử xác thực PIN/OTP (US 2.3.1.3) — đúng chuẩn bảo mật chống ký thay trái phép.
- US 2.3.1.5 nhắc lại đúng nguyên tắc: "nếu sai điểm, GVCN **không sửa điểm** mà chờ QTV đồng bộ lại KQHT" — nhất quán với BR1 xuyên suốt toàn tài liệu.

**Điểm cần làm rõ:** US 2.3.1.4 (nhận lý do khi HT trả về) và US 2.2.1.5 (danh sách chưa đủ điều kiện ký) là hai nguồn thông tin "lý do cần xử lý" khác nhau (một do hệ thống validate tự động, một do con người — HT — nhập tay). Tài liệu chưa nói rõ 2 luồng này có hiển thị gộp trên cùng một màn hình "việc cần làm" của GVCN hay tách biệt — nếu tách biệt, GVCN dễ bỏ sót một trong hai.

## 4. Epic 2.4 — Tra cứu, in, theo dõi lớp

GVCN tra cứu học bạ học sinh trong lớp, in hàng loạt theo lớp, theo dõi việc cần xử lý theo deadline, xuất danh sách trạng thái học bạ lớp (US 2.4.1.1–2.4.1.4).

**Đánh giá:** Phù hợp, không có vấn đề domain-correctness đáng kể. US 2.4.1.1 giới hạn đúng phạm vi ("chỉ trong phạm vi lớp được phân công"). US 2.4.1.4 có ghi chú "không xuất dữ liệu vượt phạm vi lớp" — nhất quán với nguyên tắc RBAC + data scope toàn hệ thống.

**Điểm nhỏ cần lưu ý:** US 2.4.1.2 "in học bạ... khi có yêu cầu chính thức" không định nghĩa "yêu cầu chính thức" là gì (ai xác nhận đó là yêu cầu hợp lệ, có cần ghi nhận vào audit log ai đã in, in cho mục đích gì) — với một tài liệu có tính pháp lý cao, hành vi in bản cứng từ bản ký số nên được coi ngang mức độ nhạy cảm như "tải PDF" (US 3.2.1.1 đã có audit), nhưng US 2.4.1.2 hiện tại không có yêu cầu ghi log tương ứng.

---

## Tóm tắt các điểm cần xử lý ưu tiên (Theme Giáo viên)

| # | Vấn đề | Mức ảnh hưởng | Epic liên quan |
|---|---|---|---|
| 1 | US 2.2.1.2 chưa tách rubric đánh giá theo cấp học (phẩm chất/năng lực Tiểu học vs hạnh kiểm/điểm số THCS-THPT) — ảnh hưởng trực tiếp đến field thật của học bạ | **Cao** | 2.2 |
| 2 | Chưa liên kết trạng thái "yêu cầu điều chỉnh điểm" của GVBM với dashboard vận hành để tránh bị treo âm thầm | **Trung bình** | 2.1, 1.1 |
| 3 | Hai nguồn "lý do cần xử lý" (validate hệ thống vs HT trả về) chưa rõ có gộp màn hình hay không | **Thấp–Trung bình** | 2.2, 2.3 |
| 4 | In học bạ hàng loạt (US 2.4.1.2) chưa yêu cầu audit log tương xứng với mức nhạy cảm | **Thấp–Trung bình** | 2.4 |

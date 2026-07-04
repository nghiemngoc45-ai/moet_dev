# Phân tích đối chiếu nghiệp vụ — Theme 3: Học sinh & Phụ huynh

| | |
|---|---|
| **Mã dự án** | HBS |
| **Ngày** | 02/07/2026 |
| **Người phân tích** | Claude (AI review hỗ trợ BA) |
| **Phạm vi** | Epic 3.1 → 3.3 (US 3.1.1.1 → 3.3.1.3), vai trò Học sinh (HS) / Phụ huynh (PH) |

> Xem tổng quan chung tại `01_Tong_quan_doi_chieu_he_thong_hoc_ba_so.md`.

---

## 1. Epic 3.1 — Tra cứu học bạ đã phát hành

HS tra cứu học bạ của chính mình, PH đã liên kết hợp lệ tra cứu học bạ của con, xem chi tiết đầy đủ, chỉ thấy phiên bản hiện hành (US 3.1.1.1–3.1.1.4).

**Đánh giá:** Đúng nguyên tắc cốt lõi của một hệ thống học bạ có giá trị pháp lý — **chỉ hiển thị bản đã phát hành, không hiển thị bản nháp/bản thu hồi** (US 3.1.1.1 ghi rõ, US 3.1.1.4 nhắc lại) — nhất quán với BR4 xuyên suốt tài liệu. Đây là điểm rất quan trọng để tránh trường hợp học sinh/phụ huynh nhầm bản chưa chính thức với bản chính thức, một lỗi thường gặp ở các hệ thống chuyển đổi số vội vàng.

**Khoảng trống về mô hình "phụ huynh — người đại diện":**

Đây là điểm cần lưu ý kỹ nhất của Theme này. US 3.1.1.2 chỉ nói "PH đã liên kết hợp lệ" mà toàn bộ tài liệu (cả US và AC) **không có bất kỳ story nào mô tả quy trình liên kết PH–HS được thiết lập, xác thực và thu hồi như thế nào**. Đây là một khoảng trống nghiêm trọng vì:

- Việc "liên kết phụ huynh–học sinh" tự nó là một nghiệp vụ có rủi ro bảo mật cao (nếu liên kết sai người, người lạ có thể xem được hồ sơ học tập của trẻ vị thành niên).
- Các hệ thống lớn (vnEdu, SMAS) đều có quy trình liên kết rõ ràng: nhà trường xác nhận quan hệ phụ huynh–học sinh (qua hồ sơ nhập học, thường dựa trên thông tin CMND/CCCD của phụ huynh khớp với hồ sơ khai khi nhập học) trước khi cấp quyền truy cập, không để phụ huynh tự khai và tự liên kết mà không qua xác nhận.
- Xu hướng hiện nay là liên kết qua tài khoản định danh điện tử quốc gia (VNeID) để đảm bảo đúng người, đúng quan hệ huyết thống/giám hộ hợp pháp — tài liệu hoàn toàn chưa đề cập.
- Trường hợp đặc biệt (cha mẹ ly hôn, một bên bị hạn chế quyền thăm nom, học sinh do người giám hộ khác nuôi dưỡng) — quy tắc "liên kết hợp lệ" cần định nghĩa rõ ai có thẩm quyền xác nhận và có thể thu hồi liên kết khi cần, tài liệu chưa có story nào cho việc **thu hồi/hủy liên kết PH-HS**.

→ Đây nên được coi là một Epic còn thiếu, không chỉ là một ghi chú nhỏ, vì nó là tiền đề bảo mật cho toàn bộ Epic 3.1–3.3.

## 2. Epic 3.2 — Tải PDF, trích lục, xác thực học bạ

Tải PDF có chữ ký/dấu/mã xác thực, xuất trích lục có mã xác thực, quét QR/nhập mã xác thực để kiểm tra tính hợp lệ, tải lại sau phát hành lại (US 3.2.1.1–3.2.1.4).

**Đánh giá:** Phù hợp với thực tế và tương đồng với mô hình eTranscript quốc tế (xem file `01`, mục 2.3): PDF có chữ ký số nhúng + mã xác thực độc lập để bên thứ ba (trường nhận, đơn vị tuyển sinh) kiểm tra không cần đăng nhập hệ thống. US 3.2.1.1 "không cho tải phiên bản đã thu hồi" nhất quán với nguyên tắc chỉ hiển thị bản hiện hành.

**Điểm cần làm rõ:**
- US 3.2.1.2 "xuất trích lục học bạ... có thể có thời hạn hiệu lực tùy nghiệp vụ" — để ngỏ như một "tùy nghiệp vụ" là hợp lý ở giai đoạn User Story, nhưng đây là quyết định cần chốt sớm vì ảnh hưởng đến thiết kế mã xác thực (mã có hết hạn cần cơ chế khác với mã vĩnh viễn). Nên đưa vào danh sách câu hỏi mở cần trả lời trước khi thiết kế kỹ thuật (xem file `06`).
- US 3.2.1.3 "quét QR hoặc nhập mã xác thực... đơn vị tiếp nhận" — nguồn/stakeholder ghi "HS, PH, đơn vị tiếp nhận" nhưng "đơn vị tiếp nhận" (ví dụ trường mới khi chuyển trường, đơn vị tuyển sinh) lại không phải là actor có tài khoản trong hệ thống (không xuất hiện ở Epic nào khác) — cần làm rõ đây là một trang tra cứu công khai không cần đăng nhập hay có luồng nghiệp vụ riêng cho "đơn vị tiếp nhận".

## 3. Epic 3.3 — Thông báo và hỗ trợ sử dụng học bạ

Thông báo khi phát hành/phát hành lại, thông báo khi đang thu hồi/tạm thời chưa thể tải, hướng dẫn liên hệ nhà trường khi phát hiện sai sót (US 3.3.1.1–3.3.1.3).

**Đánh giá:** Phù hợp và thể hiện đúng nguyên tắc phân quyền: US 3.3.1.3 ghi rõ "HS/PH **không có quyền chỉnh sửa** học bạ" — chỉ có thể phản ánh qua kênh liên hệ, đúng với mô hình học bạ có giá trị pháp lý (không cho phép người ngoài trường chỉnh sửa hồ sơ chính thức).

**Điểm nhỏ:** Story này đều ở mức MoSCoW Should/Could, nghĩa là không phải ưu tiên bắt buộc giai đoạn đầu — hợp lý cho MVP, nhưng nên lưu ý US 3.3.1.2 (thông báo khi đang thu hồi) nếu bị hoãn triển khai, HS/PH sẽ **không được thông báo** vì sao học bạ đột nhiên không tải được nữa (khi trường thu hồi) — có thể gây khiếu nại/hoang mang không cần thiết. Nên cân nhắc nâng mức ưu tiên tối thiểu của US 3.3.1.2 lên Must nếu Epic 1.7 (thu hồi) được triển khai ở MVP, vì hai epic này phụ thuộc lẫn nhau về trải nghiệm.

---

## Tóm tắt các điểm cần xử lý ưu tiên (Theme Học sinh/Phụ huynh)

| # | Vấn đề | Mức ảnh hưởng | Epic liên quan |
|---|---|---|---|
| 1 | Thiếu hoàn toàn quy trình thiết lập/xác thực/thu hồi liên kết Phụ huynh–Học sinh | **Cao** — rủi ro bảo mật/riêng tư dữ liệu trẻ em | 3.1 |
| 2 | Chưa chốt thời hạn hiệu lực của trích lục và cơ chế mã xác thực tương ứng | **Trung bình** | 3.2 |
| 3 | "Đơn vị tiếp nhận" trong xác thực QR chưa rõ là actor có tài khoản hay trang công khai | **Trung bình** | 3.2 |
| 4 | US 3.3.1.2 (thông báo khi thu hồi) ở mức Could nhưng phụ thuộc chặt vào Epic 1.7 — nên xem lại độ ưu tiên | **Thấp–Trung bình** | 3.3, 1.7 |

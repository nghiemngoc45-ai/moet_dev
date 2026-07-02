# Phân tích đối chiếu nghiệp vụ — Theme 1: Nhà trường

| | |
|---|---|
| **Mã dự án** | HBS |
| **Ngày** | 02/07/2026 |
| **Người phân tích** | Claude (AI review hỗ trợ BA) |
| **Phạm vi** | Epic 1.1 → 1.7 (US 1.1.1.1 → 1.7.1.9), vai trò QTV / HT-BGH |

> Xem tổng quan chung tại `01_Tong_quan_doi_chieu_he_thong_hoc_ba_so.md`.

---

## 1. Epic 1.1 — Tổng quan & điều phối tiến độ

Dashboard tổng số lớp/học sinh/học bạ theo trạng thái, drill-down, cảnh báo chậm deadline, xuất danh sách lỗi (US 1.1.1.1–1.1.1.4).

**Đánh giá:** Đúng nhu cầu vận hành thực tế — Hiệu trưởng/QTV cần một màn hình duy nhất để biết "lớp nào đang tắc ở bước nào" thay vì hỏi từng GVCN. Đây là tính năng mà cả vnEdu lẫn SMAS đều coi là trung tâm vận hành.

**Khoảng trống:**
- Chưa có KPI riêng cho "học bạ bị **trả về**" hay "học bạ đang **chờ thu hồi**" trên dashboard tổng quan — 2 trạng thái này quan trọng để BGH biết tắc nghẽn không chỉ do chậm mà do bị từ chối/lỗi. Epic 1.7 có nói tới báo cáo trạng thái thu hồi (US 1.7.1.5) nhưng tách khỏi dashboard vận hành ở Epic 1.1, nên rủi ro là hai luồng dữ liệu không nhất quán nếu không dùng chung một nguồn trạng thái.

## 2. Epic 1.2 — Khởi tạo dữ liệu học bạ

Thiết lập năm học/học kỳ, đồng bộ danh sách học sinh/lớp/phân công GVCN-GVBM, kiểm tra dữ liệu nền, khởi tạo hàng loạt, khởi tạo bổ sung cho học sinh chuyển đến (chống trùng), khóa năm học/học kỳ (US 1.2.1.1–1.2.1.6).

**Đánh giá:** Đúng thứ tự nghiệp vụ chuẩn (thiết lập khung thời gian → đồng bộ dữ liệu nền → validate → khởi tạo hàng loạt). Việc chống trùng học bạ theo "học sinh + năm học + trường" (BR8) là quy tắc đúng và cần thiết.

**Khoảng trống quan trọng:**
- **Thiếu chiều ngược lại của US 1.2.1.5**: tài liệu có "khởi tạo bổ sung cho học sinh **chuyển đến**" nhưng không có story tương ứng cho học sinh **chuyển đi/thôi học giữa năm** — cụ thể: học bạ của học sinh đó xử lý thế nào (đóng trạng thái? xuất dữ liệu bàn giao cho trường mới? có tiếp tục hiển thị trên hệ thống trường cũ không?). Đây là tình huống xảy ra thường xuyên trong thực tế (đặc biệt đầu năm học) và có ảnh hưởng trực tiếp đến tính đầy đủ hồ sơ học sinh.
- **Chưa có xử lý học sinh lưu ban/ở lại lớp**: học bạ của học sinh lưu ban cần được đánh dấu để không nhầm với học bạ năm học mới của một học sinh khác trong cùng lớp, và dữ liệu năm học trước phải giữ nguyên liên kết. Không thấy story nào đề cập.
- US 1.2.1.3 "kiểm tra dữ liệu nền... học sinh thiếu mã" — không rõ "mã" ở đây là mã học sinh nội bộ trường hay mã định danh phổ cập giáo dục do ngành cấp (2 khái niệm khác nhau, học bạ số cấp quốc gia thường bắt buộc phải có mã định danh ngành để đối chiếu liên trường). Cần làm rõ trong Business Rules thay vì để chung chung.

## 3. Epic 1.3 — Thông tin nhà trường

Cập nhật thông tin pháp lý trường (mã trường, tên, cấp học, địa chỉ, đơn vị quản lý), thông tin người ký (HT/người ủy quyền), logo/header/footer PDF, khóa thông tin đã dùng trong học bạ phát hành (US 1.3.1.1–1.3.1.4).

**Đánh giá:** Đúng — các trường này khớp với phần "trang bìa" bắt buộc của mẫu học bạ giấy hiện hành (mã trường, tên trường theo đúng quyết định thành lập, cấp quản lý trực tiếp — Sở/Phòng GD&ĐT). Quy tắc "khóa thông tin đã dùng trong học bạ đã phát hành, không thay đổi hồi tố" (US 1.3.1.4) là điểm rất tốt, đảm bảo tính toàn vẹn pháp lý của bản đã ký.

**Khoảng trống:** Không thấy đề cập trường hợp trường **đổi tên/sáp nhập/chia tách** (khá phổ biến ở Việt Nam theo lộ trình sáp nhập đơn vị hành chính) — học bạ cũ đã phát hành dưới tên trường cũ cần được xử lý ra sao khi tra cứu sau này (vẫn hiển thị tên trường tại thời điểm ký, hay theo tên trường hiện tại)? Nên bổ sung ít nhất một business rule cho tình huống này vì đây là rủi ro có xác suất xảy ra không nhỏ trong vòng đời một học bạ (lưu trữ nhiều năm).

## 4. Epic 1.4 — Cấu hình học bạ & workflow ký số

Cấu hình mẫu học bạ theo cấp học/năm học, trường bắt buộc/hiển thị-ẩn, ngày ký, phân công người ký (kể cả ký thay có thời hạn), workflow mặc định (GVBM → GVCN → HT), deadline từng bước (US 1.4.1.1–1.4.1.7).

**Đánh giá:** Đây là Epic quan trọng nhất về mặt domain-correctness, và cũng là nơi có rủi ro lớn nhất.

**Vấn đề cần làm rõ:**

1. **US 1.4.1.1 + 1.4.1.2 — ranh giới giữa "mẫu bắt buộc theo quy định" và "tùy chỉnh của trường".** AC hiện tại chỉ nói QTV "cấu hình trường hiển thị/ẩn theo cấp học" mà không có ràng buộc nào phân biệt trường dữ liệu nào thuộc nội dung đánh giá cốt lõi theo quy định của Bộ GD&ĐT (Thông tư 27/2020 với Tiểu học, Thông tư 22/2021 với THCS/THPT — các trường này **không được phép ẩn/xóa** dù trường muốn) với trường tùy chọn riêng của từng trường (ví dụ thêm ghi chú ngoại khóa). Nếu không tách rõ 2 nhóm field này ngay từ model cấu hình, hệ thống có nguy cơ cho phép tạo ra học bạ **không đúng mẫu quy định**, dẫn tới học bạ không được công nhận giá trị pháp lý khi nộp lên Sở/Bộ.
   → Khuyến nghị: bổ sung một business rule "trường thuộc mẫu chuẩn của Bộ GD&ĐT theo cấp học = luôn bắt buộc, không cấu hình được; trường mở rộng của trường = tùy chọn."

2. **US 1.4.1.6 — thứ tự ký "GVBM → GVCN → HT" là workflow mặc định, được ghi chú "vẫn mở rộng được theo cấp học/địa phương".** Đây là thiết kế đúng đắn (vì thực tế nhiều tỉnh/cấp học không bắt GVBM ký), nhưng tài liệu chưa có story nào mô tả **ai** có quyền override workflow mặc định theo địa phương, và giới hạn của việc mở rộng này (có được đổi thứ tự HT trước GVCN không, hay chỉ được bật/tắt bước GVBM?). Nên làm rõ để tránh hiểu nhầm "mở rộng" thành "tùy ý".

3. **Không thấy đề cập đến quy định ký số theo Nghị định về chữ ký số/giao dịch điện tử** (chứng thư số hợp lệ, thời hạn hiệu lực, thuật toán, định dạng chữ ký PAdES cho PDF...) — mặc dù US 1.7.1.7 có nhắc "quản lý chứng thư số, cảnh báo hết hạn" ở mức nghiệp vụ, nhưng chưa có ghi chú nào về việc cần tuân thủ khung pháp lý chữ ký số hiện hành của Việt Nam làm căn cứ. Phụ lục B của tài liệu AC cũng tự nhận: "*Các story liên quan ký số cần xác nhận cụ thể nhà cung cấp CA, phương thức ký và quy định chữ ký theo cấp học/địa phương*" — nghĩa là chính tác giả tài liệu cũng đã nhận diện đây là điểm còn thiếu, chưa chốt.

## 5. Epic 1.5 — Quản lý cán bộ, lớp học, học sinh

Danh sách cán bộ theo năm học/trạng thái công tác, gán GVCN/GVBM, lịch sử phân công, danh sách lớp theo tiến độ, danh sách học sinh theo trạng thái đang học/chuyển đến/chuyển đi/thôi học (US 1.5.1.1–1.5.1.5).

**Đánh giá:** Tốt — US 1.5.1.5 đã có nêu "trạng thái đang học/chuyển đến/chuyển đi/thôi học" ở mức liệt kê, đây là điểm tích cực bù lại phần thiếu ở Epic 1.2 (mục 2 ở trên). Tuy nhiên **US 1.5.1.5 chỉ dừng ở "xem danh sách"**, chưa có story nghiệp vụ nào xử lý **hành động** khi học sinh chuyển sang trạng thái "chuyển đi/thôi học" ảnh hưởng thế nào đến học bạ đang xử lý dở (đang ký, chưa ký) của học sinh đó — đây chính là khoảng trống đã nêu ở Epic 1.2, cần một Epic/story riêng xử lý "vòng đời học bạ khi học sinh thay đổi trạng thái học tập giữa năm".

## 6. Epic 1.6 — Đồng bộ KQHT, ký duyệt, phát hành, nộp dữ liệu

Đây là luồng lõi: tiếp nhận & validate KQHT → áp dụng vào học bạ → GVCN/GVBM xử lý → HT kiểm tra/trả về/ký → phát hành (ngay hoặc đặt lịch) → đóng gói nộp Sở/Bộ/CSDL ngành → theo dõi trạng thái nộp/nộp lại (US 1.6.1.1–1.6.1.9).

**Đánh giá:** Đây là phần thiết kế **tốt nhất** của toàn bộ tài liệu về mặt domain-correctness:
- Nguyên tắc "Học bạ số không cho sửa điểm trực tiếp" được nhắc lại nhất quán (BR1) — đúng và quan trọng.
- HT có quyền "trả về GVCN kèm lý do" trước khi ký cuối (US 1.6.1.5) — đúng mô hình kiểm soát chất lượng 2 lớp (GVCN xác nhận → HT phúc tra) thay vì HT ký mù theo GVCN.
- Đồng bộ lại KQHT có so sánh trước/sau và **reset xác nhận/ký môn liên quan nếu điểm đổi** (US 1.6.1.4) — đây là một quy tắc rất quan trọng và dễ bị bỏ sót trong thực tế (nếu không reset chữ ký khi dữ liệu nguồn thay đổi, học bạ đã ký sẽ mất tính toàn vẹn ký số vì nội dung ký không còn khớp nội dung hiển thị). Tài liệu đã lường trước đúng vấn đề này — điểm cộng lớn.

**Khoảng trống:**
- US 1.6.1.8 (nộp lên Sở/Bộ/CSDL ngành) — Interface Spec (block f) trong AC chỉ ghi generic `POST /api/hoc-ba/submit`, không có đặc tả chuẩn dữ liệu trao đổi. Trong thực tế, việc nộp dữ liệu lên hệ thống ngành thường phải tuân theo **chuẩn kết nối và định dạng dữ liệu do Bộ GD&ĐT/Cục CNTT công bố** (tương tự cách các phần mềm vnEdu/SMAS/MISA phải đăng ký kết nối CSDL ngành theo đặc tả riêng, không tự do định dạng). Đây là rủi ro tích hợp cần làm rõ sớm, không thể để đến giai đoạn kỹ thuật mới phát hiện.
- Không có story nào cho tình huống "học sinh cuối cấp" (lớp 5, lớp 9, lớp 12) — học bạ năm học cuối cùng của một cấp học thường có xử lý khác biệt (đóng hồ sơ toàn cấp, tổng hợp xét lên lớp/tốt nghiệp, đôi khi có thêm trường "kết quả tốt nghiệp/xét lên lớp"). Nếu mẫu học bạ theo Thông tư 27/22 có yêu cầu riêng cho năm cuối cấp mà hệ thống không hỗ trợ, sẽ phải làm lại cấu hình mẫu sau này.

## 7. Epic 1.7 — Thu hồi, báo cáo, bảo mật, tích hợp

Yêu cầu/duyệt thu hồi, đồng bộ lại + nộp lại sau thu hồi, lịch sử phiên bản, báo cáo tổng hợp, quản lý tài khoản/RBAC/data scope, quản lý chứng thư số, audit log, cấu hình tích hợp (US 1.7.1.1–1.7.1.9).

**Đánh giá:** Về nguyên tắc thiết kế là đúng chuẩn cho một hệ thống có giá trị pháp lý: không hard-delete, giữ lịch sử phiên bản, HS/PH chỉ thấy bản hiện hành (US 1.7.1.4), audit log đầy đủ ai/khi nào/hành động/dữ liệu trước-sau (US 1.7.1.8).

**Khoảng trống cần lưu ý:**
- **Thẩm quyền phê duyệt thu hồi (US 1.7.1.1, 1.7.1.2) đặt hoàn toàn trong tay HT/QTV của trường.** Như đã nêu ở file `01`, khi học bạ **đã nộp lên CSDL ngành cấp Sở/Bộ**, việc một trường tự thu hồi mà không có cơ chế đồng bộ/thông báo cho phía Sở/Bộ có thể tạo ra tình trạng dữ liệu lệch pha giữa hệ thống trường và hệ thống ngành (trường đã thu hồi + ký lại, nhưng bản cũ vẫn nằm ở kho dữ liệu ngành cho tới khi nộp lại thành công). US 1.7.1.3 có nói "nộp lại học bạ sau phát hành lại nếu học bạ đã từng nộp" — vậy cần bổ sung rõ ràng: **trong khoảng thời gian giữa lúc thu hồi và lúc nộp lại thành công, trạng thái ở phía CSDL ngành hiển thị ra sao?** Đây là một khoảng trống trạng thái (state gap) cần có business rule riêng.
- Bảo mật/phân quyền (US 1.7.1.6, "RBAC + data scope") không đề cập đến yêu cầu bảo vệ dữ liệu cá nhân trẻ em theo quy định hiện hành về bảo vệ dữ liệu cá nhân (xử lý dữ liệu của người dưới 16 tuổi cần có các biện pháp/đánh giá tác động riêng). Đây là NFR quan trọng bị thiếu — xem thêm `06_Khuyen_nghi_va_cau_hoi_mo.md`.
- US 1.7.1.9 (cấu hình tích hợp KQHT/Sở-Bộ/kênh thông báo) gộp chung 3 loại tích hợp rất khác nhau (nội bộ, liên ngành, thông báo) vào 1 story Should — có thể quá lớn so với 1 story (vi phạm tiêu chí "Small" của INVEST mà chính tài liệu US tự đặt ra ở Phụ lục A), nên cân nhắc tách thành các story độc lập cho từng loại tích hợp để dễ ước lượng và triển khai độc lập.

---

## Tóm tắt các điểm cần xử lý ưu tiên (Theme Nhà trường)

| # | Vấn đề | Mức ảnh hưởng | Epic liên quan |
|---|---|---|---|
| 1 | Chưa phân biệt trường dữ liệu bắt buộc theo quy định Bộ GD&ĐT vs trường tùy chọn của trường trong cấu hình mẫu học bạ | **Cao** — rủi ro sai lệch pháp lý | 1.4 |
| 2 | Thiếu xử lý học sinh chuyển đi/thôi học/lưu ban giữa năm ảnh hưởng đến học bạ đang xử lý dở | **Cao** — thiếu hồ sơ nghiệp vụ | 1.2, 1.5 |
| 3 | Thiếu đặc tả chuẩn dữ liệu khi nộp lên CSDL ngành (Sở/Bộ) | **Cao** — rủi ro tích hợp | 1.6 |
| 4 | Khoảng trống trạng thái giữa lúc thu hồi và nộp lại ở phía CSDL ngành | **Trung bình** | 1.7 |
| 5 | Chưa xử lý học bạ năm cuối cấp (lớp 5/9/12) | **Trung bình** | 1.6 |
| 6 | Chưa có business rule cho trường hợp trường đổi tên/sáp nhập | **Thấp–Trung bình** | 1.3 |

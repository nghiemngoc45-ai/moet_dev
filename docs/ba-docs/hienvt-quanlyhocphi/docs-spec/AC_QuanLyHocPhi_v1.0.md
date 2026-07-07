Viet Culture Media Corporation

Business Analyst - VHV Acceptance Criteria & Specifications

# Acceptance Criteria & Specifications

Quản lý học phí — Toàn bộ Module

| Mã dự án | AC-HOCPHI |
| --- | --- |
| Phiên bản | v1.0 |
| Ngày | 25/06/2026 |
| BA phụ trách | VHV |
| Người review | [Tên] |
| Trạng thái review | Chưa review |

Tài liệu tổ chức theo từng user story. Mỗi story luôn có block (b) Acceptance Criteria. Các block còn lại (a, c, d, e, f, g) chỉ thêm khi bị kích hoạt.

Nguyên tắc vừa đủ: Xóa các block không bị kích hoạt khỏi story. Viết thừa cũng là lỗi chất lượng như viết thiếu.

### Lịch sử thay đổi

| Version | Ngày | Người sửa | Nội dung thay đổi |
| --- | --- | --- | --- |
| 1.0 | 25/06/2026 | VHV | Khởi tạo tài liệu AC theo template chuẩn, chuyển đổi từ bản nháp AC_QuanLyHocPhi.pdf |
|  |  |  |  |

### Hướng dẫn block theo story

| Block | Bắt buộc? | Thêm khi… |
| --- | --- | --- |
| a. BPMN / Process Flow | Khi cần | Luồng nhiều bước / vai trò / nhánh rẽ |
| b. Acceptance Criteria | Luôn | — |
| c. Mockup / Field Spec | Khi cần | Có UI mới hoặc form nhập liệu |
| d. Business Rules | Khi cần | Có logic / tính toán / điều kiện phức tạp |
| e. State Transitions | Khi cần | Thực thể có vòng đời nhiều trạng thái |
| f. Interface / API | Khi cần | Có tích hợp hệ thống ngoài |
| g. NFR (feature) | Khi cần | Ràng buộc phi chức năng riêng |

# PHẦN 1 — SƠ ĐỒ PHÂN RÃ CHỨC NĂNG (FDD)

### 1.1. Biểu đồ phân rã chức năng (Function Decomposition Diagram)

[Chèn sơ đồ phân rã chức năng dạng ảnh nếu có.]

### 1.2. Mô tả chi tiết sơ đồ phân rã chức năng

1. Module Tổng quan & Thống kê trực quan (Dashboard & Analytics)

Cung cấp giao diện tổng quan chiến lược cho Ban Giám Hiệu và giao diện tác nghiệp cho Kế toán/Thu ngân. BGH có các biểu đồ phân tích đa chiều (pie chart tỷ lệ thu, bar chart doanh thu theo tháng, line chart xu hướng nhiều năm, bảng đối chiếu miễn giảm). Kế toán có danh sách nợ quá hạn theo thứ tự ưu tiên và thanh tiến trình thu tiền hằng ngày. Trung tâm cảnh báo thông minh tự động quét dữ liệu và phát cảnh báo: sắp đến hạn (7 ngày), nợ quá hạn >30 ngày chưa cam kết, miễn giảm sắp hết hiệu lực (15 ngày).

2. Module Tra cứu & Hồ sơ Học phí 360° (Advanced Search & Profile Viewer)

Cung cấp công cụ tìm kiếm thông minh hỗ trợ không dấu/có dấu với autocomplete <0.3 giây và bộ lọc đa tiêu chí có thể lưu cấu hình. Hồ sơ học sinh được hiển thị theo cấu trúc Tab: Thông tin chung / Lịch sử học phí / Miễn giảm & Học bổng / Công nợ. Tích hợp Timeline trực quan hóa toàn bộ dòng chảy tài chính từ khi nhập học. Hỗ trợ xuất biên lai PDF điện tử và danh sách Excel theo cột hiển thị.

3. Module Luồng Thu tiền & Xử lý Thanh toán (Payment Collection Workflow)

Hỗ trợ thu tiền mặt tại quầy với gom khoản, xác nhận, ký số HSM và phát hành HĐ điện tử tức thì. Tích hợp thanh toán trực tuyến qua VietQR động và tự động gạch nợ qua Webhook ngân hàng thời gian thực. Quy trình hoàn trả được kiểm soát chặt: FIFO, so sánh song song biên lai gốc/hoàn trả, duyệt chi và xử lý từ chối với lý do bắt buộc.

4. Module Cấu hình Học phí & Chính sách Miễn Giảm (Fee Configuration & Policy)

Admin cấu hình bảng học phí theo khối/cấp/năm học và deadline nộp tiền định kỳ. Bảng ánh xạ trạng thái giao dịch kỹ thuật sang ngôn ngữ tự nhiên dễ hiểu. Tích hợp HĐ điện tử gộp theo NĐ 70/2025/NĐ-CP. Quản lý chính sách miễn giảm theo NĐ 81/2021/NĐ-CP với upload minh chứng pháp lý bắt buộc và tự động tính lại học phí sau phê duyệt. Xuất báo cáo dự toán kinh phí đề nghị cấp bù.

5. Module Quản trị Tài khoản, Phân quyền & Bảo mật (IAM & Compliance)

Xác thực tập trung qua SSO/OAuth2 OIDC, khóa tài khoản tự động sau 5 lần sai liên tiếp (15 phút). Scope dữ liệu nghiêm ngặt: Kế toán chỉ xem dữ liệu khối/lớp được phân công bằng văn bản. Audit Log bất biến ghi toàn bộ hành động với đầy đủ trường metadata, không thể sửa/xóa, lưu trữ ≥5 năm. Data Masking CCCD và số tài khoản ngân hàng theo NĐ 13/2023/NĐ-CP.

6. Module Quản lý Vòng đời Học phí & Trạng thái Học sinh (Fee Lifecycle Tracking)

Progress Bar hiển thị trực tiếp trong danh sách lớp tình trạng đóng học phí mỗi học sinh. Thông báo tự động cho GVCN khi phát hiện HS nợ >30 ngày chưa có cam kết. Lọc nhanh HS bảo lưu/tạm nghỉ để xử lý hoàn trả. Tự động khóa tài khoản và khởi tạo phiếu quyết toán cuối cùng khi HS chuyển trường.

7. Module Tiện ích mở rộng & Trải nghiệm người dùng (UX/UI Optimizations)

Dashboard responsive tự động co giãn mượt mà trên mọi thiết bị (Desktop/Tablet/Mobile). Toggle Light/Dark Mode ghi nhớ theo tài khoản cá nhân. Sticky Header cho mọi bảng dữ liệu dài, giúp không nhầm lẫn cột khi cuộn hàng nghìn dòng.

# PHẦN 2 — ACCEPTANCE CRITERIA

# 1. THEME 1. TỔNG QUAN & THỐNG KÊ TRỰC QUAN (DASHBOARD & ANALYTICS)

## 1.1. Epic: Dashboard chiến lược dành cho Ban Giám Hiệu (BGH)

### US1.1.1a — BGH xem biểu đồ tỷ lệ học sinh đã/chưa hoàn thành nghĩa vụ học phí

Là thành viên Ban Giám Hiệu, tôi muốn xem biểu đồ tỷ lệ học sinh đã/chưa hoàn thành nghĩa vụ học phí để có thể nắm nhanh tình hình thu học phí toàn trường.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | BGH đã đăng nhập thành công và dữ liệu học phí học kỳ hiện tại đã được ghi nhận trong hệ thống | BGH mở Dashboard >> Tổng quan >> Biểu đồ tỷ lệ thu học phí | Hệ thống hiển thị Pie/Donut Chart mặc định toàn trường, gồm 2 phần "Đã hoàn thành" (xanh lá) và "Còn nợ" (đỏ/cam), kèm % và số lượng học sinh mỗi phần |
| AC2 | Biểu đồ đang hiển thị dữ liệu toàn trường | BGH chọn dropdown Khối lớp (10/11/12/Tất cả) rồi chọn tiếp Lớp chi tiết | Biểu đồ cập nhật tức thì theo bộ lọc đã chọn, không cần nhấn nút Tìm |
| AC3 | BGH đang xem biểu đồ tỷ lệ | BGH click vào một phần của biểu đồ (vd "Còn nợ") | Hệ thống drill-down sang danh sách học sinh thuộc phần đó; khi hover vào biểu đồ, tooltip hiển thị số lượng tuyệt đối và % tương ứng |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Dropdown Khối lớp | Dropdown | — | Yes | No | Khối 10 / 11 / 12 / Tất cả |
| 2 | Dropdown Lớp | Dropdown | — | Yes | No | Hiển thị sau khi chọn Khối, liệt kê các lớp thuộc khối đó |
| 3 | Pie/Donut Chart | Chart | — | No | — | 2 phần Đã hoàn thành (xanh lá) / Còn nợ (đỏ/cam), hiển thị % và số lượng |

### US1.1.1b — BGH xem biểu đồ cột chồng doanh thu học phí theo tháng

Là thành viên Ban Giám Hiệu, tôi muốn xem biểu đồ cột chồng doanh thu học phí theo tháng để có thể theo dõi xu hướng thu theo từng loại khoản thu.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | BGH đã đăng nhập và có dữ liệu giao dịch học phí đã ghi nhận trong hệ thống | BGH mở Dashboard >> Phân tích >> Biểu đồ doanh thu theo tháng | Hệ thống hiển thị Stacked Bar Chart với trục X là tháng (T1–T12 năm học hiện tại), trục Y là tổng tiền (VNĐ), phân theo 4 lớp màu: Học phí chính quy / Tiền bán trú / BHYT học sinh / Hoạt động ngoại khóa |
| AC2 | Biểu đồ đang hiển thị | BGH hover vào một lớp màu trong cột tháng bất kỳ | Tooltip hiển thị chi tiết số tiền của từng khoản thu tương ứng |
| AC3 | Biểu đồ đang hiển thị | BGH click vào một cột tháng | Hệ thống drill-down sang danh sách giao dịch của tháng đó |
| AC4 | Một tháng trong năm học chưa phát sinh giao dịch nào | BGH xem biểu đồ tại tháng đó | Hệ thống vẫn hiển thị cột với giá trị 0, không ẩn cột khỏi biểu đồ |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Dropdown Năm học | Dropdown | — | Yes | No | Mặc định chọn năm học hiện tại, có thể đổi sang năm học khác |
| 2 | Stacked Bar Chart | Chart | — | No | — | Trục X: tháng T1-T12; Trục Y: tổng tiền VNĐ; 4 lớp màu theo loại khoản thu |

### US1.1.1c — BGH xem biểu đồ đường xu hướng tổng nguồn thu học phí qua các năm học

Là thành viên Ban Giám Hiệu, tôi muốn xem biểu đồ đường xu hướng tổng nguồn thu học phí qua các năm học để có thể đánh giá tăng trưởng nguồn thu theo thời gian.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | BGH đã đăng nhập và hệ thống có dữ liệu từ ít nhất 2 năm học đã hoàn tất | BGH mở Dashboard >> Phân tích >> Xu hướng nguồn thu nhiều năm | Hệ thống hiển thị Line Chart với trục X là các năm học liên tiếp, trục Y là tổng doanh thu (VNĐ); hover vào từng điểm hiển thị tooltip giá trị chính xác và % tăng trưởng so với năm trước |
| AC2 | Hệ thống chỉ có dữ liệu của 1 năm học | BGH mở màn hình xu hướng nguồn thu nhiều năm | Hệ thống ẩn biểu đồ và hiển thị thông báo "Cần ít nhất 2 năm học để xem xu hướng" |
| AC3 | Biểu đồ xu hướng đang hiển thị đủ dữ liệu | BGH nhấn nút xuất biểu đồ | Hệ thống xuất được file PNG hoặc PDF của biểu đồ |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

### US1.1.1d — BGH xem bảng đối chiếu tỷ lệ miễn giảm học phí so với dự toán quỹ

Là thành viên Ban Giám Hiệu, tôi muốn xem bảng đối chiếu tỷ lệ miễn giảm học phí so với dự toán quỹ để có thể kiểm soát ngân sách hỗ trợ tài chính.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | BGH đã đăng nhập và Admin đã cấu hình dự toán quỹ hỗ trợ tài chính cho từng diện chính sách | BGH mở Dashboard >> Phân tích >> Bảng đối chiếu miễn giảm | Hệ thống hiển thị bảng gồm cột Diện chính sách / Số HS thụ hưởng / Dự toán quỹ (VNĐ) / Thực chi (VNĐ) / Tỷ lệ thực chi/dự toán (%), phân loại theo Thương binh / Hộ nghèo / Học bổng, kèm dòng tổng cộng ở cuối bảng |
| AC2 | Một dòng chính sách có Thực chi vượt quá Dự toán quỹ | BGH xem bảng đối chiếu | Dòng đó được highlight màu đỏ |
| AC3 | Người dùng không phải BGH hoặc Kế toán trưởng | Người dùng cố truy cập bảng đối chiếu miễn giảm | Hệ thống không cho phép xem bảng này |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Thực chi (VNĐ) của một diện chính sách vượt quá Dự toán quỹ (VNĐ) | Highlight đỏ dòng tương ứng trong bảng đối chiếu |  |
| BR2 | Người dùng không thuộc vai trò BGH hoặc Kế toán trưởng | Từ chối quyền xem bảng đối chiếu miễn giảm |  |

## 1.2. Epic: Dashboard tác nghiệp dành cho Kế toán/Thu ngân

### US1.2.1a — Kế toán viên xem danh sách học sinh nợ học phí quá hạn theo thứ tự ưu tiên

Là Kế toán viên, tôi muốn xem danh sách học sinh nợ học phí quá hạn theo thứ tự ưu tiên để có thể xử lý thu hồi công nợ hiệu quả.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán đã đăng nhập thành công và đã được phân công quản lý khối/lớp cụ thể | Kế toán mở Dashboard >> Danh sách nợ quá hạn | Hệ thống hiển thị bảng gồm STT / Họ tên HS / Lớp / Số ngày nợ / Tổng tiền còn thiếu (VNĐ) / Hành động, sắp xếp mặc định theo Số ngày nợ giảm dần |
| AC2 | Danh sách nợ quá hạn đang hiển thị | Kế toán quan sát danh sách | Hệ thống chỉ hiển thị học sinh thuộc khối/lớp được phân công bằng văn bản, không hiển thị học sinh ngoài phạm vi phân công |
| AC3 | Kế toán đang xem một dòng học sinh nợ | Kế toán nhấn nút [Liên hệ PH] | Hệ thống gửi nhắc nhở đến phụ huynh của học sinh đó |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Bảng danh sách nợ | Table | — | No | — | Cột: STT / Họ tên HS / Lớp / Số ngày nợ / Tổng tiền còn thiếu / Hành động |
| 2 | Nút [Liên hệ PH] | Button | — | No | — | Hiển thị trên mỗi dòng để gửi nhắc nhở phụ huynh |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Kế toán xem danh sách nợ quá hạn | Chỉ hiển thị học sinh trong khối/lớp được phân công bằng văn bản, ẩn học sinh ngoài phạm vi |  |

### US1.2.1b — Kế toán viên xem tiến trình thu tiền học phí trong ngày làm việc hiện tại

Là Kế toán viên, tôi muốn xem tiến trình thu tiền học phí trong ngày để có thể đối chiếu với chỉ tiêu kế hoạch thu tuần.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán đã đăng nhập và Admin đã cấu hình chỉ tiêu kế hoạch thu tiền theo tuần | Kế toán mở Dashboard >> Tiến độ thu tiền hôm nay | Hệ thống hiển thị Progress Bar thể hiện % (Tổng tiền đã thu hôm nay / Chỉ tiêu kế hoạch tuần), kèm số tiền đã thu, chỉ tiêu tuần và % hoàn thành |
| AC2 | Progress Bar đang hiển thị với các mốc màu | Kế toán quan sát % hoàn thành | Progress Bar hiển thị màu Xanh khi <80%, Vàng khi 80–99%, Xanh đậm khi ≥100% |
| AC3 | Admin chưa cấu hình chỉ tiêu kế hoạch thu tuần | Kế toán mở màn hình tiến độ thu tiền | Hệ thống ẩn Progress Bar, chỉ hiển thị số tiền đã thu trong ngày |
| AC4 | Một giao dịch thu tiền mới được ghi nhận thành công | Hệ thống xử lý xong giao dịch | Progress Bar cập nhật realtime ngay sau giao dịch |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Progress Bar tiến độ thu tiền | Progress Bar | — | No | — | Màu Xanh (<80%) / Vàng (80-99%) / Xanh đậm (≥100%) |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Admin chưa cấu hình chỉ tiêu kế hoạch thu tuần | Ẩn Progress Bar, chỉ hiển thị số tiền đã thu trong ngày |  |

## 1.3. Epic: Trung tâm Cảnh báo sớm & Nhắc nhở thông minh (Smart Notifications)

### US1.3.1a — Kế toán viên xem danh sách học sinh sắp đến hạn đóng học phí (trong 7 ngày)

Là Kế toán viên, tôi muốn xem danh sách học sinh sắp đến hạn đóng học phí trong 7 ngày để có thể chủ động gửi nhắc nhở phụ huynh.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán đã đăng nhập và hệ thống đã cấu hình deadline đóng học phí theo kỳ | Kế toán mở Dashboard >> Cảnh báo & Nhắc nhở >> Sắp đến hạn | Hệ thống liệt kê học sinh có hạn đóng ≤ 7 ngày kể từ ngày hiện tại và chưa thanh toán, hiển thị cột Họ tên / Lớp / Hạn đóng / Số tiền còn lại / Kênh liên hệ PH |
| AC2 | Kế toán đang xem danh sách cảnh báo sắp đến hạn | Kế toán tích chọn 1 hoặc nhiều học sinh rồi nhấn [Gửi nhắc nhở] | Hệ thống gửi nhắc nhở qua kênh SMS/Zalo OA/App và ghi log thời gian, người gửi cho mỗi lần gửi |
| AC3 | Danh sách cảnh báo đang hiển thị | Kế toán quan sát danh sách | Hệ thống chỉ hiển thị học sinh trong phạm vi phân công của Kế toán đó |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Bảng danh sách cảnh báo | Table | — | No | — | Cột: Họ tên / Lớp / Hạn đóng / Số tiền còn lại / Kênh liên hệ PH |
| 2 | Checkbox chọn HS | Checkbox | — | Yes | No | Chọn 1 hoặc nhiều học sinh |
| 3 | Nút [Gửi nhắc nhở] | Button | — | No | — | Gửi qua kênh SMS / Zalo OA / App |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Hệ thống quét dữ liệu hằng ngày vào giờ cố định do Admin cấu hình | Cập nhật lại danh sách học sinh sắp đến hạn (≤7 ngày, chưa thanh toán) |  |
| BR2 | Kế toán gửi nhắc nhở cho học sinh | Ghi log đầy đủ thời gian gửi và người gửi |  |

### US1.3.1b — Kế toán viên xem cảnh báo học sinh nợ học phí quá hạn trên 30 ngày chưa có cam kết

Là Kế toán viên, tôi muốn xem cảnh báo học sinh nợ quá hạn trên 30 ngày chưa có cam kết để có thể báo cáo BGH kịp thời.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán đã đăng nhập | Kế toán mở Dashboard >> Cảnh báo & Nhắc nhở >> Nợ quá hạn nghiêm trọng | Hệ thống hiển thị danh sách học sinh nợ học phí > 30 ngày VÀ chưa có biên bản cam kết lộ trình xử lý nợ từ phụ huynh, mỗi dòng có badge màu đỏ nổi bật, cột Họ tên / Lớp / Số ngày nợ / Tổng nợ (VNĐ) / Trạng thái cam kết |
| AC2 | Kế toán đang xem một trường hợp trong danh sách | Kế toán nhấn nút [Tạo hồ sơ báo cáo BGH] | Hệ thống tạo hồ sơ báo cáo cho trường hợp đó gửi lên BGH |
| AC3 | Một học sinh đang nằm trong danh sách cảnh báo nợ quá hạn nghiêm trọng | Kế toán upload biên bản cam kết cho học sinh đó | Học sinh tự động được loại khỏi danh sách cảnh báo này |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Bảng cảnh báo nợ quá hạn nghiêm trọng | Table | — | No | — | Cột: Họ tên / Lớp / Số ngày nợ / Tổng nợ / Trạng thái cam kết, badge đỏ nổi bật mỗi dòng |
| 2 | Nút [Tạo hồ sơ báo cáo BGH] | Button | — | No | — | Tạo hồ sơ báo cáo cho từng trường hợp |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Học sinh nợ học phí > 30 ngày VÀ chưa có biên bản cam kết | Đưa vào danh sách cảnh báo nợ quá hạn nghiêm trọng |  |
| BR2 | Kế toán upload biên bản cam kết cho học sinh đang trong danh sách cảnh báo | Học sinh tự động ra khỏi danh sách cảnh báo |  |

### US1.3.1c — Kế toán viên xem cảnh báo học sinh có miễn giảm/học bổng sắp hết hiệu lực (15 ngày)

Là Kế toán viên, tôi muốn xem cảnh báo học sinh có miễn giảm/học bổng sắp hết hiệu lực trong 15 ngày để có thể nhắc phụ huynh chuẩn bị hồ sơ gia hạn.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán đã đăng nhập và hệ thống đã cấu hình, gán chính sách miễn giảm/học bổng cho học sinh | Kế toán mở Dashboard >> Cảnh báo & Nhắc nhở >> Miễn giảm sắp hết hạn | Hệ thống hiển thị danh sách học sinh có quyết định miễn giảm/học bổng hết hiệu lực trong ≤ 15 ngày, gom nhóm theo diện miễn giảm, cột Họ tên / Lớp / Diện miễn giảm / Ngày hết hiệu lực / Liên hệ PH |
| AC2 | Kế toán đang xem danh sách cảnh báo miễn giảm sắp hết hạn | Kế toán nhấn nút [Gửi thông báo PH] | Hệ thống gửi thông báo nhắc phụ huynh chuẩn bị hồ sơ gia hạn |
| AC3 | Một học sinh trong danh sách được duyệt quyết định gia hạn miễn giảm | Hệ thống ghi nhận quyết định gia hạn được duyệt | Danh sách cảnh báo tự động cập nhật, loại học sinh đó khỏi cảnh báo |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Bảng cảnh báo miễn giảm sắp hết hạn | Table | — | No | — | Cột: Họ tên / Lớp / Diện miễn giảm / Ngày hết hiệu lực / Liên hệ PH, gom nhóm theo diện miễn giảm |
| 2 | Nút [Gửi thông báo PH] | Button | — | No | — | Nhắc phụ huynh chuẩn bị hồ sơ gia hạn |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Hệ thống quét hằng ngày và phát hiện quyết định miễn giảm/học bổng hết hiệu lực trong ≤15 ngày | Đưa học sinh vào danh sách cảnh báo, gom nhóm theo diện miễn giảm |  |
| BR2 | Có quyết định gia hạn được duyệt cho học sinh trong danh sách cảnh báo | Tự động cập nhật, loại học sinh khỏi danh sách cảnh báo |  |

# 2. THEME 2. TRA CỨU & HỒ SƠ HỌC PHÍ 360° (ADVANCED SEARCH & PROFILE VIEWER)

## 2.1. Epic: Công cụ tìm kiếm Elastic và Bộ lọc động đa tầng

### US2.1.1a — Người dùng tìm kiếm học sinh bằng từ khóa (autocomplete)

Là người dùng hệ thống, tôi muốn tìm kiếm học sinh bằng từ khóa với gợi ý tự động để có thể mở nhanh hồ sơ học phí của học sinh.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Người dùng đã đăng nhập | Người dùng nhập từ khóa có dấu hoặc không dấu (vd "Minh" hoặc "minh") vào thanh tìm kiếm chung trên header | Hệ thống trả về kết quả dạng Autocomplete trong vòng dưới 0.3 giây, tìm đồng thời trên Họ tên HS / SĐT phụ huynh / Mã HS / Lớp |
| AC2 | Kết quả autocomplete đang hiển thị | Người dùng quan sát dropdown gợi ý | Dropdown hiển thị tối đa 10 gợi ý, mỗi gợi ý gồm Họ tên / Lớp / Mã HS |
| AC3 | Dropdown gợi ý đang hiển thị | Người dùng click vào một gợi ý | Hệ thống mở hồ sơ học phí 360° của học sinh tương ứng |
| AC4 | Người dùng là Kế toán được phân công khối/lớp cụ thể | Kế toán tìm kiếm học sinh ngoài phạm vi phân công | Hệ thống không trả về kết quả cho học sinh đó, kết quả tìm kiếm bị giới hạn theo scope phân quyền |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Thanh tìm kiếm chung | Display | — | No | — | Hiển thị cố định trên header toàn hệ thống, hỗ trợ từ khóa có dấu/không dấu |
| 2 | Dropdown kết quả autocomplete | Dropdown | — | Yes | No | Tối đa 10 gợi ý, mỗi gợi ý gồm Họ tên / Lớp / Mã HS |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Kế toán tìm kiếm học sinh | Kết quả chỉ giới hạn trong lớp/khối được phân công |  |

### US2.1.1b — Ban Giám Hiệu lọc danh sách học phí bằng bộ lọc đa tiêu chí

Là thành viên Ban Giám Hiệu, tôi muốn lọc danh sách học phí bằng nhiều tiêu chí kết hợp để có thể thu hẹp phạm vi dữ liệu cần xem.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Người dùng có quyền BGH đã đăng nhập | BGH mở Tra cứu >> Bộ lọc nâng cao | Hệ thống hiển thị các tiêu chí lọc: Khối (10/11/12/Tất cả), Lớp (phụ thuộc Khối), Trạng thái (Còn nợ/Đã đóng đủ/Đóng một phần), Loại miễn giảm, Năm học |
| AC2 | Bộ lọc nâng cao đang hiển thị | BGH kết hợp chọn nhiều tiêu chí đồng thời | Kết quả danh sách cập nhật realtime theo các tiêu chí đã chọn, đồng thời hiển thị tổng số kết quả tìm được |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Bộ lọc đa tầng | Display | — | No | — | Khối / Lớp (phụ thuộc Khối) / Trạng thái / Loại miễn giảm / Năm học |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | BGH chọn nhiều tiêu chí lọc cùng lúc | Áp dụng kết hợp AND giữa các tiêu chí, cập nhật kết quả realtime |  |

### US2.1.1c — Kế toán lưu và tái sử dụng cấu hình bộ lọc

Là Kế toán viên, tôi muốn lưu lại cấu hình bộ lọc đã thiết lập để có thể tái sử dụng nhanh cho lần tra cứu sau.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán đã đăng nhập và đã thiết lập bộ lọc nâng cao | Kế toán nhấn [Lưu bộ lọc] và nhập tên (vd "Danh sách nợ học phí kỳ I 2025") | Bộ lọc được lưu theo tài khoản cá nhân của Kế toán |
| AC2 | Kế toán đã có bộ lọc đã lưu trước đó | Kế toán mở dropdown [Bộ lọc đã lưu] và chọn một bộ lọc | Hệ thống áp dụng ngay bộ lọc đã chọn mà không cần cấu hình lại |
| AC3 | Kế toán đã lưu đủ 20 bộ lọc | Kế toán cố lưu thêm bộ lọc thứ 21 | Hệ thống không cho lưu thêm, mỗi tài khoản chỉ được lưu tối đa 20 bộ lọc |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Nút [Lưu bộ lọc] | Button | — | No | — | Mở popup nhập tên bộ lọc |
| 2 | Dropdown [Bộ lọc đã lưu] | Dropdown | — | Yes | No | Danh sách bộ lọc đã lưu của tài khoản, có thể đổi tên/xóa |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Tài khoản đã lưu đủ 20 bộ lọc | Không cho phép lưu thêm bộ lọc mới |  |

## 2.2. Epic: Giao diện hiển thị Hồ sơ học phí chi tiết 360° (Profile Viewer)

### US2.2.1a — Kế toán viên xem Tab thông tin chung của hồ sơ học sinh

Là Kế toán viên, tôi muốn xem tab thông tin chung của hồ sơ học sinh để có thể nắm thông tin định danh cơ bản.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán đã đăng nhập và đã tìm, mở hồ sơ học sinh cụ thể | Kế toán mở Tab [Thông tin chung] | Hệ thống hiển thị ảnh chân dung, Mã HS, Họ tên đầy đủ, Ngày sinh, Tên lớp hiện tại, Họ tên phụ huynh, SĐT liên hệ, Địa chỉ thường trú ở chế độ Read-only |
| AC2 | Kế toán đang xem Tab thông tin chung | Kế toán cố chỉnh sửa thông tin định danh | Hệ thống không cho phép chỉnh sửa vì toàn bộ màn hình là Read-only, chỉ Admin mới có quyền cập nhật |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Tab Thông tin chung | Tab | — | No | — | Ảnh chân dung / Mã HS / Họ tên / Ngày sinh / Lớp / Họ tên PH / SĐT / Địa chỉ, Read-only |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Người dùng không phải Admin | Không cho phép chỉnh sửa thông tin định danh học sinh |  |

### US2.2.1b — Kế toán viên xem Tab lịch sử học phí của học sinh

Là Kế toán viên, tôi muốn xem tab lịch sử học phí của học sinh để có thể theo dõi toàn bộ giao dịch đã phát sinh.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán đã đăng nhập và đã mở hồ sơ học sinh | Kế toán mở Tab [Lịch sử học phí] | Hệ thống hiển thị bảng gồm Kỳ thu / Loại khoản thu / Số tiền phải đóng / Số tiền đã đóng / Trạng thái thanh toán / Ngày giờ giao dịch / Số biên lai-HĐ điện tử, sắp xếp theo ngày giao dịch mới nhất lên đầu |
| AC2 | Bảng lịch sử học phí đang hiển thị | Kế toán click vào một số biên lai | Hệ thống mở chi tiết hoặc cho tải PDF biên lai đó |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Bảng lịch sử giao dịch | Table | — | No | — | Cột: Kỳ thu / Loại khoản thu / Số tiền phải đóng / Số tiền đã đóng / Trạng thái / Ngày giờ GD / Số biên lai; badge màu: xanh=đã đóng đủ, vàng=đóng một phần, đỏ=còn nợ |

### US2.2.1c — Ban Giám Hiệu xem Tab miễn giảm & học bổng của học sinh

Là thành viên Ban Giám Hiệu, tôi muốn xem tab miễn giảm & học bổng của học sinh để có thể kiểm tra chính sách ưu đãi đang áp dụng.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | BGH đã đăng nhập và đã mở hồ sơ học sinh | BGH mở Tab [Miễn giảm & Học bổng] | Hệ thống hiển thị Diện miễn giảm đang áp dụng, Tỷ lệ % miễn giảm, Số tiền được giảm trừ thực tế, Số quyết định pháp lý kèm ngày ký, Thời hạn hiệu lực, Đơn vị ban hành quyết định căn cứ theo Nghị định 81/2021/NĐ-CP |
| AC2 | Tab miễn giảm & học bổng đang hiển thị | BGH nhấn icon xem tài liệu đính kèm quyết định | Hệ thống preview tài liệu inline ngay trong trang, không cần tải về máy |
| AC3 | Quyết định miễn giảm của học sinh đã hết thời hạn hiệu lực | BGH xem Tab miễn giảm & học bổng | Hệ thống hiển thị badge "Hết hiệu lực" màu đỏ |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Tab Miễn giảm & Học bổng | Tab | — | No | — | Diện miễn giảm / Tỷ lệ % / Số tiền giảm trừ / Số QĐ pháp lý / Thời hạn hiệu lực / Đơn vị ban hành |
| 2 | Icon xem tài liệu đính kèm | Icon | — | No | — | Preview inline PDF/ảnh, không cần tải về máy |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Quyết định miễn giảm đã hết thời hạn hiệu lực | Hiển thị badge "Hết hiệu lực" màu đỏ | Căn cứ Nghị định 81/2021/NĐ-CP |

### US2.2.1d — Kế toán viên xem Tab công nợ của học sinh

Là Kế toán viên, tôi muốn xem tab công nợ của học sinh để có thể nắm tổng nợ tích lũy và chi tiết từng khoản nợ quá hạn.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán đã đăng nhập và đã mở hồ sơ học sinh | Kế toán mở Tab [Công nợ] | Hệ thống hiển thị Tổng số nợ tích lũy (VNĐ), chi tiết từng khoản nợ quá hạn theo kỳ, Số ngày nợ tính đến hiện tại, Tiền phạt chậm đóng (nếu có quy định), sắp xếp giảm dần theo thời gian (nợ gần nhất lên đầu) |
| AC2 | Một giao dịch mới liên quan đến công nợ vừa được ghi nhận | Hệ thống xử lý xong giao dịch | Tổng nợ tự động cập nhật realtime trên Tab công nợ |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Tab Công nợ | Tab | — | No | — | Tổng nợ tích lũy / Chi tiết nợ theo kỳ / Số ngày nợ / Tiền phạt chậm đóng |

## 2.3. Epic: Trực quan hóa Dòng thời gian đóng học phí (Payment Timeline)

### US2.3.1a — Ban Giám Hiệu xem sơ đồ Timeline lịch sử đóng học phí của học sinh

Là thành viên Ban Giám Hiệu, tôi muốn xem sơ đồ Timeline lịch sử đóng học phí của học sinh để có thể nhìn tổng quan toàn bộ dòng chảy tài chính từ khi nhập học.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | BGH đã đăng nhập và đã mở hồ sơ học sinh | BGH mở Tab [Timeline] | Hệ thống hiển thị Timeline từ trái sang phải theo thời gian gồm: Mốc ngày nhập học, các kỳ đã đóng (kèm số phiếu thu và ngày giao dịch), các quyết định miễn giảm đã áp dụng, các khoản hoàn trả (nếu có); mỗi loại mốc có màu riêng (xanh lá=đúng hạn, đỏ=muộn, cam=hoàn trả, tím=miễn giảm) |
| AC2 | Timeline đang hiển thị | BGH hover vào một mốc | Tooltip hiển thị chi tiết giao dịch của mốc đó |
| AC3 | Timeline đang hiển thị | BGH click vào mốc kỳ đóng | Hệ thống điều hướng sang Tab Lịch sử học phí tương ứng |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Timeline trực quan | Timeline | — | No | — | 4 loại mốc: nhập học / kỳ đã đóng / quyết định miễn giảm / hoàn trả; màu: xanh lá=đúng hạn, đỏ=muộn, cam=hoàn trả, tím=miễn giảm |

## 2.4. Epic: Trích xuất hồ sơ chuẩn hóa hành chính (Data Export)

### US2.4.1a — Kế toán viên xuất biên lai thu tiền điện tử dưới định dạng PDF

Là Kế toán viên, tôi muốn xuất biên lai thu tiền điện tử dưới dạng PDF để có thể cung cấp chứng từ hợp lệ cho phụ huynh.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán đã đăng nhập và giao dịch đã được ghi nhận thành công, đã ký số HSM | Kế toán mở Tab Lịch sử học phí và nhấn [Xuất biên lai] | Hệ thống xuất file PDF gồm Header logo trường + con dấu số, tiêu đề "BIÊN LAI THU TIỀN", thông tin HS (Họ tên/Mã HS/Lớp), chi tiết khoản thu (loại khoản/số tiền/ngày GD/chữ ký số HSM), tự động điền toàn bộ thông tin không cần nhập tay, tên file theo mẫu BienLai_[MaHS]_[NgayGD].pdf |
| AC2 | Giao dịch chưa hoàn tất (chưa ký số HSM) | Kế toán tìm nút [Xuất biên lai] | Nút [Xuất biên lai] không hiển thị vì giao dịch chưa hoàn tất |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Giao dịch chưa hoàn tất ký số HSM | Ẩn nút [Xuất biên lai] |  |
| BR2 | Kế toán xuất biên lai thành công | Đặt tên file theo mẫu BienLai_[MaHS]_[NgayGD].pdf |  |

### US2.4.1b — Kế toán viên xuất danh sách học phí ra file Excel

Là Kế toán viên, tôi muốn xuất danh sách học phí ra file Excel để có thể xử lý, báo cáo dữ liệu ngoài hệ thống.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán đã đăng nhập và đang xem danh sách học phí (đã áp bộ lọc nếu cần) | Kế toán nhấn nút [Xuất Excel] | Hệ thống xuất file .xlsx theo đúng các cột đang hiển thị trên màn hình, bao gồm đầy đủ dữ liệu theo bộ lọc hiện đang áp dụng, tên file theo mẫu DanhSachHocPhi_[NamHoc]_[NgayXuat].xlsx |
| AC2 | Danh sách học phí đang lọc có hơn 50.000 dòng | Kế toán nhấn [Xuất Excel] | Hệ thống giới hạn tối đa 50.000 dòng cho mỗi lần xuất |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Số dòng dữ liệu cần xuất vượt quá 50.000 | Giới hạn tối đa 50.000 dòng mỗi lần xuất |  |
| BR2 | Kế toán xuất file Excel | File phải mở được bằng Microsoft Excel và Google Sheets |  |

# 3. THEME 3. LUỒNG THU TIỀN & XỬ LÝ THANH TOÁN (PAYMENT COLLECTION WORKFLOW)

## 3.1. Epic: Khởi tạo và Theo dõi phiếu thu học phí tại quầy (Phía Kế toán)

### US3.1.1a — Kế toán viên thu tiền mặt tại quầy từ hồ sơ học sinh

Là Kế toán viên, tôi muốn thu tiền mặt tại quầy từ hồ sơ học sinh để có thể ghi nhận khoản thu và tính tiền thừa/thiếu chính xác.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán đã đăng nhập, đang xem hồ sơ học sinh cần thu tiền và học sinh có ít nhất 1 khoản thu còn nợ | Kế toán nhấn nút [Thanh toán] | Hệ thống hiển thị danh sách khoản thu còn nợ (tích chọn sẵn toàn bộ theo mặc định) và ô nhập số tiền mặt thực nhận |
| AC2 | Kế toán đang ở màn hình giao dịch tại quầy | Kế toán nhập số tiền mặt thực nhận từ phụ huynh | Hệ thống tự động tính và hiển thị Tiền thừa (màu xanh) hoặc Tiền thiếu (màu đỏ) |
| AC3 | Kế toán đang nhập số tiền mặt thực nhận | Kế toán nhập số tiền âm hoặc bằng 0 | Hệ thống không cho phép nhập giá trị đó |
| AC4 | Danh sách khoản thu đang tích chọn toàn bộ theo mặc định | Phụ huynh chỉ muốn đóng một phần | Kế toán có thể bỏ tích chọn khoản thu chưa đóng đủ |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Danh sách khoản thu còn nợ | Table | — | No | — | Tích chọn sẵn toàn bộ theo mặc định, có thể bỏ tích chọn |
| 2 | Ô nhập số tiền mặt thực nhận | Text Input | Không cho phép giá trị âm hoặc bằng 0 | Yes | Yes | Number, Required, không cho phép giá trị âm hoặc bằng 0 |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Số tiền mặt nhập vào ≤ 0 | Không cho phép nhập, hiển thị lỗi |  |

### US3.1.1b — Kế toán viên gom nhiều khoản thu vào một giao dịch thanh toán duy nhất

Là Kế toán viên, tôi muốn gom nhiều khoản thu vào một giao dịch thanh toán duy nhất để có thể phát hành một biên lai gộp duy nhất cho phụ huynh.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán đã đăng nhập, đang ở màn hình giao dịch | Kế toán tích chọn nhiều khoản thu: Học phí chính quy / Tiền ăn bán trú / BHYT / Đồng phục | Tổng tiền phải đóng tự động cộng dồn theo các khoản đã chọn |
| AC2 | Kế toán đã chọn các khoản thu cần gộp | Kế toán nhấn [Xác nhận thanh toán] | Hệ thống phát hành 1 biên lai/hóa đơn gộp duy nhất cho toàn bộ khoản đã thanh toán |
| AC3 | Kế toán chưa chọn khoản thu nào | Kế toán nhấn [Xác nhận thanh toán] | Hệ thống không cho phép xác nhận vì phải chọn ít nhất 1 khoản thu |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Checkbox chọn khoản thu | Checkbox | — | Yes | No | Học phí chính quy / Tiền ăn bán trú / BHYT / Đồng phục |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Chưa chọn khoản thu nào | Chặn thao tác [Xác nhận thanh toán] |  |
| BR2 | Phụ huynh thanh toán gộp nhiều khoản | Chỉ thực hiện 1 lần thanh toán và nhận 1 biên lai/hóa đơn duy nhất |  |

### US3.1.1c — Kế toán viên xác nhận giao dịch và kích hoạt ký số HSM để phát hành HĐ điện tử

Là Kế toán viên, tôi muốn xác nhận giao dịch và kích hoạt ký số HSM để có thể phát hành hóa đơn điện tử hợp lệ ngay lập tức.

a. BPMN / Process Flow

Thêm khi: luồng nghiệp vụ có nhiều bước, nhiều vai trò, hoặc có nhánh rẽ / ngoại lệ.

Bước 1: Popup hiển thị tổng tiền thanh toán, Kế toán xem lại và xác nhận. Bước 2: Hệ thống kích hoạt ký số tự động qua HSM của nhà trường. Bước 3: Phát hành biên lai/HĐ điện tử hợp lệ ngay sau khi ký số thành công. Bước 4: In hoặc gửi điện tử cho phụ huynh.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán đã chọn khoản thu, nhập số tiền nhận và hệ thống HSM đang hoạt động bình thường | Kế toán nhấn [Xác nhận thanh toán] | Popup hiển thị tổng tiền thanh toán để Kế toán xem lại và xác nhận, sau đó hệ thống kích hoạt ký số tự động qua HSM, phát hành biên lai/HĐ điện tử hợp lệ và in hoặc gửi điện tử cho phụ huynh |
| AC2 | Popup xác nhận tổng tiền đang hiển thị | Kế toán cố bỏ qua bước xác nhận | Hệ thống không cho phép bỏ qua bước xác nhận tổng tiền |
| AC3 | Kế toán đã xác nhận tổng tiền | Hệ thống ký số HSM thất bại | Hệ thống hiển thị lỗi rõ ràng, không ghi nhận giao dịch, Kế toán phải thử lại |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Ký số HSM thất bại | Hiển thị lỗi rõ ràng, không ghi nhận giao dịch, yêu cầu Kế toán thử lại |  |

### US3.1.1d — Phụ huynh nhận thông báo xác nhận thanh toán thành công

Là phụ huynh học sinh, tôi muốn nhận thông báo xác nhận thanh toán thành công để có thể an tâm về giao dịch vừa thực hiện.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Giao dịch học phí đã được hệ thống ghi nhận thành công | Hệ thống xử lý xong giao dịch (tự động, không cần thao tác) | Hệ thống gửi thông báo xác nhận thanh toán thành công gồm số tiền, ngày giờ và link tra cứu hóa đơn điện tử trong vòng 60 giây, qua kênh SMS/Zalo OA/App vnEdu Connect |
| AC2 | Thông báo xác nhận đã được gửi cho một giao dịch | Hệ thống xử lý lại cùng giao dịch đó | Hệ thống không gửi lại thông báo lần thứ 2 cho cùng một giao dịch |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Giao dịch đã gửi thông báo xác nhận | Không gửi thông báo lần thứ 2 cho cùng giao dịch |  |
| BR2 | Giao dịch ghi nhận thành công | Gửi thông báo trong vòng 60 giây |  |

### US3.1.1e — Phụ huynh thanh toán trực tuyến bằng mã VietQR động

Là phụ huynh học sinh, tôi muốn thanh toán trực tuyến bằng mã VietQR động để có thể đóng học phí nhanh chóng mà không cần nhập tay.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Phụ huynh đã đăng nhập App vnEdu Connect và học sinh có khoản học phí chưa thanh toán | Phụ huynh vào Học phí >> Thanh toán trực tuyến >> Quét mã QR | Hệ thống tự động sinh mã VietQR động nhúng Họ tên HS, Lớp, Kỳ thu, Số biên lai, Số tiền chính xác cần thanh toán |
| AC2 | Mã VietQR động đã được sinh | Phụ huynh quét mã bằng app ngân hàng để chuyển khoản | Giao dịch được thực hiện với số tiền chính xác, không cần nhập tay |
| AC3 | Mã VietQR động đã sinh quá 15 phút | Phụ huynh vẫn ở màn hình thanh toán | Hệ thống tự động làm mới mã QR |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Mã VietQR động | QR Code | — | No | — | Nhúng: Họ tên HS / Lớp / Kỳ thu / Số biên lai / Số tiền; hiệu lực 15 phút rồi tự làm mới |

### US3.1.1f — Hệ thống tự động gạch nợ khi nhận Webhook chuyển khoản thành công

Là Kế toán viên, tôi muốn hệ thống tự động gạch nợ khi nhận Webhook chuyển khoản thành công để có thể giảm tải thao tác đối soát thủ công.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Hệ thống đã tích hợp với ngân hàng/cổng trung gian thanh toán và Webhook endpoint đang hoạt động bình thường | Ngân hàng/cổng thanh toán gửi tín hiệu Webhook chuyển khoản thành công (tự động, không cần thao tác thủ công) | Hệ thống tự động đối soát và gạch nợ tương ứng cho học sinh trong thời gian thực, cập nhật trạng thái công nợ trên giao diện Kế toán |
| AC2 | Một giao dịch Webhook đã được xử lý gạch nợ thành công | Ngân hàng gửi lại cùng tín hiệu Webhook đó nhiều lần | Hệ thống chỉ gạch nợ đúng 1 lần cho giao dịch đó (idempotent), không gạch nợ trùng |
| AC3 | Webhook nhận được không đối soát được với giao dịch nào | Hệ thống xử lý Webhook đó | Hệ thống đưa giao dịch vào hàng chờ xử lý thủ công của Kế toán |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Cùng một giao dịch Webhook được gửi nhiều lần | Chỉ gạch nợ đúng 1 lần (idempotent) |  |
| BR2 | Mọi Webhook nhận được (thành công và thất bại) | Ghi log đầy đủ |  |
| BR3 | Webhook không đối soát được với giao dịch nào | Đưa vào hàng chờ xử lý thủ công của Kế toán |  |

## 3.2. Epic: Thẩm định, Duyệt và Đóng yêu cầu Hoàn trả (Phía Admin/Kế toán)

### US3.2.1a — Kế toán viên quản lý danh sách yêu cầu hoàn trả học phí theo FIFO

Là Kế toán viên, tôi muốn quản lý danh sách yêu cầu hoàn trả học phí theo thứ tự FIFO để có thể xử lý công bằng theo thời gian tạo yêu cầu.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán đã đăng nhập | Kế toán mở Quản lý >> Yêu cầu hoàn trả | Hệ thống hiển thị danh sách phân loại theo Tab Chờ xử lý / Đã tiếp nhận / Đã hoàn trả / Từ chối, có badge số lượng trên tab Chờ xử lý, sắp xếp FIFO theo ngày tạo yêu cầu tăng dần |
| AC2 | Danh sách yêu cầu hoàn trả đang hiển thị | Kế toán lọc theo Mã học sinh hoặc Loại khoản thu | Danh sách cập nhật theo bộ lọc đã chọn |
| AC3 | Kế toán không có chỉ đạo từ Kế toán trưởng | Kế toán cố thay đổi thứ tự xử lý yêu cầu | Hệ thống không cho phép thay đổi thứ tự xử lý |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Tab phân loại | Tab | — | No | — | Chờ xử lý / Đã tiếp nhận / Đã hoàn trả / Từ chối; badge số lượng trên tab Chờ xử lý |
| 2 | Bộ lọc | Display | — | No | — | Theo Mã học sinh, theo Loại khoản thu |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Không có chỉ đạo từ Kế toán trưởng | Không được tự ý thay đổi thứ tự xử lý (giữ nguyên FIFO) |  |

### US3.2.1b — Kế toán viên xem chi tiết yêu cầu hoàn trả với màn hình so sánh song song

Là Kế toán viên, tôi muốn xem chi tiết yêu cầu hoàn trả với màn hình so sánh song song để có thể đối chiếu biên lai gốc và giá trị hoàn trả đề nghị.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán đang ở màn hình danh sách yêu cầu hoàn trả | Kế toán click xem chi tiết một yêu cầu | Hệ thống hiển thị layout chia đôi: bên trái là thông tin biên lai gốc (ngày, số tiền, khoản thu, HS), bên phải là giá trị hoàn trả đề nghị và tài liệu minh chứng đính kèm |
| AC2 | Màn hình so sánh song song đang hiển thị | Kế toán xem tài liệu minh chứng đính kèm | Hệ thống cho xem trực tiếp file PDF/ảnh ngay trong trang, không cần tải về máy |
| AC3 | Kế toán đang xem chi tiết yêu cầu hoàn trả | Kế toán cố chỉnh sửa thông tin biên lai gốc | Hệ thống không cho phép chỉnh sửa thông tin biên lai gốc tại màn hình này |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layout so sánh song song | Layout | — | No | — | Trái: biên lai gốc (ngày/số tiền/khoản thu/HS); Phải: giá trị hoàn trả đề nghị + tài liệu minh chứng |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Kế toán xem chi tiết yêu cầu hoàn trả | Không thể chỉnh sửa thông tin biên lai gốc; có thể ghi chú nội bộ trước khi chuyển Kế toán trưởng duyệt |  |

### US3.2.1c — Kế toán trưởng duyệt chi yêu cầu hoàn trả học phí hợp lệ

Là Kế toán trưởng, tôi muốn duyệt chi yêu cầu hoàn trả học phí hợp lệ để có thể hoàn tất quy trình hoàn tiền cho phụ huynh.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán trưởng đã đăng nhập và xác nhận yêu cầu hoàn trả là hợp lệ | Kế toán trưởng nhấn [Duyệt chi] | Trạng thái yêu cầu chuyển sang "Đã hoàn trả", hệ thống tự động giảm trừ số dư công nợ của học sinh tức thì và gửi thông báo xác nhận hoàn tiền cho phụ huynh |
| AC2 | Người dùng không phải Kế toán trưởng | Người dùng cố nhấn [Duyệt chi] | Hệ thống không cho phép, chỉ Kế toán trưởng mới có quyền duyệt chi |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Người dùng không phải Kế toán trưởng | Không cấp quyền nhấn [Duyệt chi] |  |
| BR2 | Kế toán trưởng duyệt chi thành công | Ghi log đầy đủ thời gian duyệt, tài khoản duyệt, số tiền hoàn trả |  |

### US3.2.1d — Kế toán viên từ chối yêu cầu hoàn trả và gửi phản hồi cho phụ huynh

Là Kế toán viên, tôi muốn từ chối yêu cầu hoàn trả không hợp lệ kèm lý do rõ ràng để có thể phản hồi minh bạch cho phụ huynh.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán đang xem chi tiết yêu cầu hoàn trả | Kế toán nhấn [Từ chối] và nhập lý do từ chối | Trạng thái chuyển sang "Từ chối" và hệ thống tự động gửi phản hồi chi tiết kèm lý do cho phụ huynh qua SMS/Zalo |
| AC2 | Kế toán nhấn [Từ chối] | Kế toán để trống trường lý do từ chối | Hệ thống không cho phép lưu, bắt buộc phải nhập lý do |
| AC3 | Yêu cầu hoàn trả đã bị từ chối | Phụ huynh bổ sung/điều chỉnh hồ sơ | Phụ huynh có thể nộp lại yêu cầu hoàn trả |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Trường nhập lý do từ chối | Text Input | Không được để trống | Yes | Yes | Text area, Required, không được để trống |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Trường lý do từ chối để trống | Không cho phép lưu thao tác từ chối |  |

# 4. THEME 4. CẤU HÌNH HỌC PHÍ & CHÍNH SÁCH MIỄN GIẢM (FEE CONFIGURATION & POLICY)

## 4.1. Epic: Cấu hình mức học phí và danh mục khoản thu (Fee Orchestration)

### US4.1.1a — Quản trị viên tài chính thiết lập bảng học phí và deadline đóng tiền theo từng năm học

Là Quản trị viên tài chính, tôi muốn thiết lập bảng học phí và deadline đóng tiền theo từng năm học để có thể chuẩn hóa mức thu áp dụng toàn trường.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Quản trị viên tài chính đã đăng nhập | Quản trị viên mở Cấu hình >> Bảng học phí, chọn năm học áp dụng, nhập mức học phí theo Khối lớp/Cấp học và cấu hình deadline (Kỳ I hạn 30/09, Kỳ II hạn 28/02) | Hệ thống lưu cấu hình và tự động tính tổng số tiền phải đóng của mỗi học sinh theo cấu hình mới |
| AC2 | Quản trị viên đã nhập xong thay đổi mức học phí | Quản trị viên nhấn Lưu | Hệ thống hiển thị confirm dialog xác nhận trước khi lưu thay đổi mức học phí |
| AC3 | Mức học phí mới đã được lưu và áp dụng | Hệ thống tính lại số tiền phải đóng | Thay đổi chỉ áp dụng từ kỳ thu tiếp theo, không ảnh hưởng đến giao dịch đã ghi nhận trước đó |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Dropdown Năm học áp dụng | Dropdown | — | Yes | No | Chọn năm học cần cấu hình |
| 2 | Bảng nhập mức học phí | Table | — | No | — | Theo từng Khối lớp / Cấp học |
| 3 | Cấu hình deadline | Display | — | No | — | Kỳ I (hạn 30/09), Kỳ II (hạn 28/02 hằng năm) |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Thay đổi mức học phí được lưu | Chỉ áp dụng từ kỳ thu tiếp theo, không ảnh hưởng giao dịch đã ghi nhận |  |
| BR2 | Quản trị viên lưu thay đổi mức học phí | Bắt buộc xác nhận qua confirm dialog trước khi lưu |  |

### US4.1.1b — Quản trị viên tài chính cấu hình bảng ánh xạ trạng thái giao dịch

Là Quản trị viên tài chính, tôi muốn cấu hình bảng ánh xạ trạng thái giao dịch để có thể hiển thị trạng thái kỹ thuật bằng ngôn ngữ tự nhiên dễ hiểu cho người dùng cuối.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Quản trị viên tài chính đã đăng nhập | Quản trị viên mở Cấu hình >> Trạng thái giao dịch và thực hiện CRUD ánh xạ Mã trạng thái kỹ thuật (vd PAID_PARTIAL) → Chuỗi hiển thị tiếng Việt (vd "Đã đóng một phần") | Hệ thống preview realtime chuỗi hiển thị khi nhập, và lưu ánh xạ |
| AC2 | Quản trị viên để trống chuỗi hiển thị | Quản trị viên nhấn Lưu | Hệ thống không cho phép lưu vì chuỗi hiển thị không được để trống |
| AC3 | Quản trị viên đã lưu thay đổi ánh xạ trạng thái | Người dùng cuối xem giao diện có trạng thái đó | Thay đổi có hiệu lực ngay trên toàn bộ giao diện người dùng cuối |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Bảng ánh xạ trạng thái | Table | — | No | — | CRUD: Mã trạng thái kỹ thuật (duy nhất) → Chuỗi hiển thị tiếng Việt, preview realtime |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Chuỗi hiển thị để trống | Không cho phép lưu |  |
| BR2 | Mã trạng thái kỹ thuật | Phải là duy nhất trong hệ thống |  |

### US4.1.1c — Quản trị viên tài chính tích hợp tính năng gộp hóa đơn dịch vụ và biên lai học phí

Là Quản trị viên tài chính, tôi muốn cấu hình gộp hóa đơn dịch vụ và biên lai học phí để có thể đáp ứng quy định hóa đơn điện tử hiện hành.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Quản trị viên tài chính đã đăng nhập và hệ thống đã kết nối thành công với cổng hóa đơn điện tử | Quản trị viên mở Cấu hình >> Hóa đơn điện tử >> Cấu hình gộp HĐ và bật Toggle gộp hóa đơn | Hệ thống bật tính năng tự động gộp HĐ dịch vụ và biên lai học phí, định dạng HĐ gộp đáp ứng Nghị định 70/2025/NĐ-CP |
| AC2 | Toggle gộp hóa đơn đã được bật | Có giao dịch mới phát sinh | Mọi giao dịch mới tự động phát hành HĐ gộp |
| AC3 | Quản trị viên thay đổi cấu hình gộp hóa đơn | Đã có giao dịch cũ tồn tại trước đó | Giao dịch cũ không bị ảnh hưởng bởi thay đổi cấu hình |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Toggle bật/tắt gộp hóa đơn | Toggle | — | Yes | No | Bật/tắt tính năng tự động gộp HĐ dịch vụ và biên lai học phí |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Toggle gộp hóa đơn đang bật | Mọi giao dịch mới tự động phát hành HĐ gộp theo NĐ 70/2025/NĐ-CP |  |
| BR2 | Thay đổi cấu hình gộp hóa đơn | Không ảnh hưởng đến giao dịch cũ đã phát hành trước đó |  |

## 4.2. Epic: Quản lý Miễn giảm & Học bổng (Exemption & Scholarship Management)

### US4.2.1a — Quản trị viên tài chính thiết lập danh mục chính sách miễn giảm học phí

Là Quản trị viên tài chính, tôi muốn thiết lập danh mục chính sách miễn giảm học phí để có thể áp dụng đúng quy định Nghị định 81/2021/NĐ-CP.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Quản trị viên tài chính đã đăng nhập | Quản trị viên mở Cấu hình >> Chính sách miễn giảm và tạo mới chính sách gồm Tên diện miễn giảm / Tỷ lệ % khấu trừ / Căn cứ văn bản pháp lý (vd Diện miễn 100%, giảm 70%, giảm 50% theo NĐ 81/2021/NĐ-CP) | Hệ thống lưu chính sách và tự động áp dụng công thức tính giảm trừ khi chính sách được gán vào hồ sơ học sinh |
| AC2 | Một chính sách miễn giảm đang được áp dụng cho ít nhất 1 học sinh | Quản trị viên cố xóa chính sách đó | Hệ thống không cho phép xóa |
| AC3 | Quản trị viên thay đổi một chính sách miễn giảm | Hệ thống lưu thay đổi | Mọi thay đổi chính sách được ghi log |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Form chính sách miễn giảm | Text Input | Theo mô tả nghiệp vụ | Yes | No | Tên diện miễn giảm / Tỷ lệ % khấu trừ / Căn cứ văn bản pháp lý |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Chính sách đang được áp dụng cho ≥1 học sinh | Không cho phép xóa chính sách đó | Căn cứ NĐ 81/2021/NĐ-CP |
| BR2 | Bất kỳ thay đổi nào trên chính sách miễn giảm | Ghi log đầy đủ |  |

### US4.2.1b — Kế toán viên upload minh chứng pháp lý khi cập nhật thông tin miễn giảm học phí

Là Kế toán viên, tôi muốn upload minh chứng pháp lý khi cập nhật thông tin miễn giảm để có thể đảm bảo hồ sơ có căn cứ hợp lệ.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán đã đăng nhập và đang cập nhật miễn giảm cho học sinh thuộc diện bắt buộc có minh chứng (Hộ nghèo/Con thương binh/Học bổng tài năng) | Kế toán nhấn [Upload minh chứng] và chọn file .png/.jpg/.pdf dưới 5MB | Hệ thống lưu file đính kèm, hiển thị tên file kèm nút xóa (thay thế file) |
| AC2 | Kế toán cập nhật thông tin miễn giảm cho diện bắt buộc có minh chứng | Kế toán chưa upload minh chứng nào | Hệ thống không cho lưu thông tin miễn giảm, hiển thị lỗi "Vui lòng upload minh chứng pháp lý cho diện [X]" |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Nút [Upload minh chứng] | Button | — | No | Yes | Chấp nhận .png/.jpg/.pdf, tối đa 5MB/file, Required cho diện Hộ nghèo/Con thương binh/Học bổng tài năng |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Diện miễn giảm bắt buộc có minh chứng nhưng chưa upload | Chặn lưu thông tin miễn giảm, hiển thị lỗi rõ ràng |  |

### US4.2.1c — Hệ thống tự động tính lại học phí sau khi BGH phê duyệt chính sách miễn giảm

Là Kế toán viên, tôi muốn hệ thống tự động tính lại học phí sau khi BGH phê duyệt chính sách miễn giảm để có thể cập nhật số tiền phải nộp chính xác cho học sinh.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | BGH đã phê duyệt quyết định áp dụng chính sách miễn giảm cho học sinh | BGH nhấn [Phê duyệt] (tự động kích hoạt) | Hệ thống tự động tính lại số tiền học phí còn phải nộp của học sinh trong các kỳ thu tiếp theo và hiển thị chi tiết số tiền được miễn giảm trên biên lai thu tiền |
| AC2 | Hệ thống vừa tính lại học phí sau phê duyệt | Học sinh đã có các kỳ đã thanh toán trước khi phê duyệt | Việc tính lại không ảnh hưởng ngược lại các kỳ đã thanh toán trước khi phê duyệt |
| AC3 | Chính sách miễn giảm vừa được duyệt | Hệ thống xử lý xong | Phụ huynh nhận được thông báo xác nhận về quyền lợi miễn giảm được duyệt |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Chính sách miễn giảm được phê duyệt | Không ảnh hưởng ngược lại các kỳ đã thanh toán trước khi phê duyệt |  |

### US4.2.1d — Kế toán viên xuất báo cáo dự toán kinh phí đề nghị cấp bù miễn giảm học phí

Là Kế toán viên, tôi muốn xuất báo cáo dự toán kinh phí đề nghị cấp bù miễn giảm học phí để có thể gửi cơ quan quản lý theo đúng biểu mẫu quy định.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán đã đăng nhập và có dữ liệu học sinh được hưởng chính sách miễn giảm | Kế toán mở Báo cáo >> Dự toán miễn giảm học phí, chọn bộ lọc Năm học/Học kỳ/Diện miễn giảm rồi nhấn [Xuất báo cáo] | Hệ thống tự động tổng hợp danh sách học sinh được hưởng chính sách miễn giảm theo biểu mẫu đề nghị cấp bù tiền miễn, giảm học phí theo NĐ 81/2021/NĐ-CP, xuất định dạng Excel (.xlsx) và PDF |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Bộ lọc báo cáo | Display | — | No | — | Năm học / Học kỳ / Diện miễn giảm |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Báo cáo dự toán kinh phí được xuất | Dữ liệu phải khớp 100% với hồ sơ đã phê duyệt trong hệ thống | Theo biểu mẫu NĐ 81/2021/NĐ-CP |

# 5. THEME 5. QUẢN TRỊ TÀI KHOẢN, PHÂN QUYỀN & BẢO MẬT THÔNG TIN (IAM & COMPLIANCE)

## 5.1. Epic: Xác thực tập trung và Ma trận phân quyền động (RBAC Matrix)

### US5.1.1a — Người dùng đăng nhập vào cổng quản trị học phí qua SSO / OAuth2

Là người dùng hệ thống, tôi muốn đăng nhập qua SSO/OAuth2 để có thể truy cập hệ thống học phí mà không cần tạo tài khoản riêng.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Người dùng chưa đăng nhập và hệ thống SSO/OAuth2 của nhà trường đang hoạt động | Người dùng đăng nhập tại trang đăng nhập hệ thống bằng SSO định danh ngành giáo dục hoặc OAuth2/OIDC | Hệ thống xác thực thành công qua tài khoản dùng chung của nhà trường, không cần tạo/quản lý tài khoản-mật khẩu riêng cho hệ thống học phí |
| AC2 | Người dùng đã đăng nhập nhưng không thao tác trong [X] phút (Admin cấu hình) | Phiên đăng nhập hết hạn | Hệ thống tự động redirect người dùng về trang đăng nhập |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Người dùng không hoạt động quá [X] phút cấu hình | Hết hạn phiên đăng nhập, tự động redirect về trang đăng nhập |  |

### US5.1.1b — Hệ thống tự động khóa tài khoản tạm thời 15 phút sau 5 lần đăng nhập sai

Là quản trị viên bảo mật, tôi muốn hệ thống tự động khóa tài khoản sau 5 lần đăng nhập sai để có thể ngăn chặn tấn công brute-force.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Người dùng đang ở trang đăng nhập | Người dùng nhập sai mật khẩu 5 lần liên tiếp | Hệ thống khóa tài khoản tạm thời 15 phút, hiển thị thông báo "Tài khoản bị khóa tạm thời. Thử lại sau [X] phút [XX] giây" kèm đồng hồ đếm ngược |
| AC2 | Tài khoản đã bị khóa tạm thời đủ 15 phút | Người dùng thử đăng nhập lại | Tài khoản tự động mở khóa |
| AC3 | Tài khoản đang bị khóa tạm thời | Admin muốn mở khóa sớm cho người dùng | Admin có thể mở khóa thủ công trước thời hạn từ trang quản trị |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Đồng hồ đếm ngược | Countdown | — | No | — | Hiển thị thời gian còn lại của lệnh khóa tạm thời |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | 5 lần nhập sai mật khẩu liên tiếp | Khóa tài khoản tạm thời 15 phút |  |
| BR2 | Mỗi lần đăng nhập thất bại | Ghi log thời gian, IP, user agent |  |

### US5.1.1c — Hệ thống tự động giới hạn phạm vi dữ liệu của Kế toán theo lớp được phân công

Là quản trị viên bảo mật, tôi muốn hệ thống tự động giới hạn phạm vi dữ liệu của Kế toán theo lớp được phân công để có thể đảm bảo nguyên tắc truy cập tối thiểu.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán đã đăng nhập và Admin đã thiết lập phân công lớp/khối cho tài khoản đó bằng văn bản | Kế toán truy cập phân hệ tra cứu nâng cao hoặc thanh tìm kiếm chung (tự động áp dụng) | Hệ thống chỉ hiển thị dữ liệu thuộc khối/lớp được phân công, không trả kết quả học sinh ngoài phạm vi |
| AC2 | Kế toán chỉ được phân công một số lớp/khối nhất định | Kế toán truy cập URL trực tiếp của học sinh ngoài phạm vi phân công | Hệ thống redirect sang trang "Không có quyền truy cập" |
| AC3 | Admin vừa thay đổi phân công lớp/khối cho Kế toán | Kế toán đăng nhập lần tiếp theo | Scope dữ liệu cập nhật theo phân công mới ngay từ lần đăng nhập đó |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Kế toán truy cập URL trực tiếp của HS ngoài phạm vi phân công | Redirect sang trang "Không có quyền truy cập" |  |
| BR2 | Admin thay đổi phân công lớp/khối | Scope cập nhật ngay lần đăng nhập tiếp theo của Kế toán |  |

## 5.2. Epic: Nhật ký kiểm toán tài chính và Tuân thủ bảo vệ dữ liệu cá nhân (GDPR/NĐ 13)

### US5.2.1a — Quản trị viên hệ thống xem nhật ký kiểm toán (Audit Log) bất biến

Là Quản trị viên hệ thống, tôi muốn xem nhật ký kiểm toán bất biến để có thể truy vết mọi hành động trong hệ thống khi cần.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Quản trị viên hệ thống đã đăng nhập | Quản trị viên mở Hệ thống >> Nhật ký kiểm toán | Hệ thống hiển thị mỗi dòng log gồm Thời gian thực hiện / Tài khoản thực hiện / Loại hành động (Xem/Sửa/Xuất/Duyệt/Từ chối) / Mã HS chịu ảnh hưởng / Số tiền GD (nếu có) / IP và thiết bị truy cập |
| AC2 | Danh sách Audit Log đang hiển thị | Quản trị viên lọc theo Khoảng thời gian/Tài khoản/Loại hành động/Mã HS | Hệ thống hiển thị kết quả log khớp bộ lọc |
| AC3 | Bất kỳ người dùng nào kể cả Admin | Người dùng cố sửa hoặc xóa một dòng log | Hệ thống không cho phép, Audit Log là read-only tuyệt đối |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Bộ lọc Audit Log | Display | — | No | — | Khoảng thời gian / Tài khoản / Loại hành động / Mã HS |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Bất kỳ ai kể cả Admin | Không thể sửa hoặc xóa Audit Log |  |
| BR2 | Dữ liệu Audit Log | Lưu trữ tối thiểu 5 năm theo quy định |  |

### US5.2.1b — Hệ thống áp dụng Data Masking thông tin nhạy cảm của phụ huynh học sinh

Là quản trị viên bảo mật, tôi muốn hệ thống che mờ thông tin nhạy cảm của phụ huynh học sinh để có thể tuân thủ Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Người dùng đã đăng nhập với bất kỳ vai trò nào | Người dùng xem màn hình tìm kiếm chung có thông tin CCCD hoặc số tài khoản ngân hàng (tự động áp dụng) | Hệ thống che mờ CCCD dạng "XXX...XXX[4 số cuối]" và số tài khoản ngân hàng dạng "****[4 số cuối]" |
| AC2 | Người dùng là BGH hoặc Kế toán trưởng | Người dùng muốn xem thông tin đầy đủ | Hệ thống yêu cầu xác thực lại mật khẩu hoặc OTP trước khi hiển thị chi tiết hồ sơ nhạy cảm |
| AC3 | Người dùng không phải BGH hoặc Kế toán trưởng | Người dùng cố xem thông tin nhạy cảm đầy đủ | Hệ thống không cho phép xem đầy đủ |
| AC4 | Người dùng xem thông tin nhạy cảm đầy đủ thành công | Hệ thống xử lý yêu cầu xem | Mọi lần xem thông tin đầy đủ được ghi vào Audit Log |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Hiển thị CCCD che mờ | Display | — | No | — | Dạng XXX...XXX[4 số cuối] (che 8 chữ số giữa) |
| 2 | Hiển thị số TK ngân hàng che mờ | Display | — | No | — | Dạng ****[4 số cuối] |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Người dùng không phải BGH/Kế toán trưởng | Không được xem thông tin nhạy cảm đầy đủ | Tuân thủ NĐ 13/2023/NĐ-CP |
| BR2 | BGH/Kế toán trưởng xem thông tin đầy đủ | Bắt buộc xác thực mật khẩu/OTP, ghi vào Audit Log |  |

# 6. THEME 6. QUẢN LÝ VÒNG ĐỜI HỌC PHÍ & TRẠNG THÁI HỌC SINH (FEE LIFECYCLE TRACKING)

## 6.1. Epic: Theo dõi trạng thái nợ và nhắc đóng học phí

### US6.1.1a — Kế toán xem thanh tiến trình (Progress Bar) tình trạng đóng học phí ngay trong danh sách lớp

Là Kế toán viên, tôi muốn xem thanh tiến trình đóng học phí ngay trong danh sách lớp để có thể nắm nhanh tình trạng từng học sinh.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán đã đăng nhập và đang xem danh sách lớp | Kế toán quan sát cột [Tiến độ học phí] | Hệ thống hiển thị Progress Bar với label "Đã đóng X/Y kỳ" (vd 3/4 kỳ), màu Xanh lá (đủ kỳ)/Vàng (còn thiếu)/Đỏ (nợ từ 2 kỳ trở lên) |
| AC2 | Progress Bar đang hiển thị trong danh sách lớp | Kế toán click vào Progress Bar của một học sinh | Hệ thống mở hồ sơ học phí 360° của học sinh đó |
| AC3 | Một giao dịch thu tiền mới được ghi nhận cho học sinh | Hệ thống xử lý xong giao dịch | Progress Bar cập nhật realtime |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Progress Bar tiến độ học phí | Progress Bar | — | No | — | Label "Đã đóng X/Y kỳ"; màu Xanh lá=đủ kỳ, Vàng=còn thiếu, Đỏ=nợ ≥2 kỳ |

### US6.1.1b — Hệ thống tự động gửi thông báo cho Giáo viên chủ nhiệm khi phát hiện học sinh nợ quá hạn trên 30 ngày

Là Giáo viên chủ nhiệm, tôi muốn nhận thông báo tự động khi lớp mình có học sinh nợ quá hạn trên 30 ngày để có thể phối hợp nhắc nhở phụ huynh.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Hệ thống phát hiện học sinh trong lớp có khoản nợ > 30 ngày chưa nộp biên bản cam kết | Hệ thống tự động gửi thông báo (không cần thao tác thủ công) | GVCN nhận push notification trên App gồm danh sách học sinh có khoản nợ >30 ngày với Họ tên/Số ngày nợ/Tổng tiền nợ |
| AC2 | Vẫn còn trường hợp học sinh thỏa điều kiện nợ quá hạn | Sang ngày tiếp theo | Hệ thống gửi lại thông báo 1 lần/ngày cho các trường hợp còn tồn tại |
| AC3 | GVCN không muốn nhận thông báo nữa | GVCN vào trang Cài đặt tài khoản | GVCN có thể tắt nhận thông báo |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Vẫn còn học sinh thỏa điều kiện nợ >30 ngày | Gửi thông báo 1 lần/ngày cho GVCN phụ trách |  |

## 6.2. Epic: Theo dõi biến động học sinh (chuyển trường, bảo lưu, thôi học)

### US6.2.1a — Ban Giám Hiệu lọc nhanh danh sách học sinh đang bảo lưu/tạm ngưng học tập

Là thành viên Ban Giám Hiệu, tôi muốn lọc nhanh danh sách học sinh đang bảo lưu/tạm ngưng học tập để có thể xử lý hoàn trả học phí kịp thời.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | BGH đã đăng nhập | BGH mở Quản lý học sinh >> Bộ lọc [Trạng thái đặc thù] và chọn Tạm ngưng học tập/Bảo lưu/Tạm nghỉ dài hạn | Hệ thống hiển thị danh sách gồm STT/Họ tên/Lớp/Trạng thái/Ngày bắt đầu/Học phí đã đóng/Học phí cần hoàn trả |
| AC2 | Một học sinh trong danh sách có Học phí thực đóng lớn hơn thực học | BGH xem dòng học sinh đó | Hệ thống hiển thị nút [Tạo phiếu hoàn trả] |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Bộ lọc Trạng thái đặc thù | Display | — | No | — | Tạm ngưng học tập / Bảo lưu / Tạm nghỉ dài hạn |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Học phí thực đóng > học phí thực học của học sinh bảo lưu/tạm nghỉ | Hiển thị nút [Tạo phiếu hoàn trả] | Dữ liệu phải đồng bộ với hệ thống quản lý học sinh |

### US6.2.1b — Kế toán viên — hệ thống tự động khóa tài khoản và tạo phiếu quyết toán khi học sinh chuyển trường

Là Kế toán viên, tôi muốn hệ thống tự động khóa tài khoản và tạo phiếu quyết toán khi học sinh chuyển trường để có thể hoàn tất nghĩa vụ tài chính đúng quy trình.

a. BPMN / Process Flow

Thêm khi: luồng nghiệp vụ có nhiều bước, nhiều vai trò, hoặc có nhánh rẽ / ngoại lệ.

Bước 1: Tự động khóa tài khoản truy cập của HS và phụ huynh. Bước 2: Tự động khởi tạo phiếu tổng kết quyết toán học phí cuối cùng. Bước 3: Phiếu ghi nhận số dư công nợ còn nợ (nếu có) hoặc số tiền cần hoàn trả lại. Bước 4: Phiếu quyết toán chuyển đến hàng xử lý của Kế toán.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Trạng thái học sinh được cập nhật thành "Đã chuyển trường" trên hệ thống quản lý học sinh | Hệ thống nhận sự kiện cập nhật (tự động) | Hệ thống tự động khóa tài khoản truy cập của HS/PH, khởi tạo phiếu tổng kết quyết toán học phí cuối cùng ghi nhận số dư công nợ còn nợ hoặc số tiền cần hoàn trả, chuyển phiếu đến hàng xử lý của Kế toán |
| AC2 | Tài khoản HS/PH đã bị khóa do chuyển trường | HS/PH cố đăng nhập lại | Hệ thống không cho phép đăng nhập hoặc xem dữ liệu |
| AC3 | Phiếu quyết toán đã được chuyển đến hàng xử lý của Kế toán | Kế toán xử lý phiếu | Phiếu quyết toán phải được xử lý trong vòng 24 giờ |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Học sinh chuyển trường và tài khoản đã bị khóa | HS/PH không thể đăng nhập hoặc xem dữ liệu |  |
| BR2 | Phiếu quyết toán được tạo tự động | Kế toán phải xử lý trong vòng 24 giờ |  |

# 7. THEME 7. TIỆN ÍCH MỞ RỘNG & TRẢI NGHIỆM NGƯỜI DÙNG (UX/UI & PERFORMANCE OPTIMIZATIONS)

## 7.1. Epic: Tối ưu hiển thị và Khả năng tiếp cận (Responsive & Accessibility)

### US7.1.1a — Ban Giám Hiệu xem Dashboard học phí trên máy tính bảng và thiết bị di động

Là thành viên Ban Giám Hiệu, tôi muốn xem Dashboard học phí trên máy tính bảng và thiết bị di động để có thể theo dõi tình hình học phí mọi lúc mọi nơi.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | BGH đã đăng nhập và truy cập bằng máy tính bảng hoặc thiết bị di động cá nhân | BGH mở Dashboard >> Tổng quan | Hệ thống áp dụng layout responsive: Desktop (≥1280px) hiển thị đầy đủ song song; Tablet (768-1279px) biểu đồ tự co giãn, bảng cuộn ngang; Mobile (<768px) biểu đồ xếp dọc, KPI Cards xếp stack, không mất dữ liệu hoặc cắt xén nội dung |
| AC2 | BGH đang xem Dashboard trên mobile | BGH thực hiện cử chỉ pinch trên biểu đồ | Biểu đồ zoom-in/zoom-out theo cử chỉ |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Chuyển đổi breakpoint (Desktop/Tablet/Mobile) | Không được mất dữ liệu hoặc cắt xén nội dung |  |
| BR2 | Mọi button/link trên giao diện responsive | Kích thước tối thiểu 44×44px (touch-friendly) |  |

### US7.1.1b — Người dùng chuyển đổi nhanh giữa Light Mode và Dark Mode

Là người dùng hệ thống, tôi muốn chuyển đổi nhanh giữa Light Mode và Dark Mode để có thể tùy chỉnh giao diện theo sở thích cá nhân.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Người dùng đã đăng nhập | Người dùng nhấn Icon [Chế độ hiển thị] ở góc trên phải hoặc Menu tài khoản >> Giao diện | Hệ thống chuyển đổi ngay lập tức Light Mode/Dark Mode toàn bộ giao diện mà không cần reload trang, và ghi nhớ cấu hình theo tài khoản cá nhân |
| AC2 | Người dùng đã chọn Dark Mode và logout | Người dùng đăng nhập lại | Hệ thống giữ nguyên Dark Mode đã chọn trước đó |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

c. Mockup (optional)

Thêm khi: có màn hình mới hoặc thay đổi UI, hoặc có form nhập liệu cần validate.

ID = số thứ tự tương ứng trên mockup. Validation = các lớp kiểm tra ở front-end (độ dài, định dạng, bắt buộc…).

| ID# | Component | Type | Validation | Editable | Required | Description |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Icon [Chế độ hiển thị] | Icon | — | No | — | Toggle 1-click giữa Light Mode và Dark Mode |

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Dark Mode được bật | Áp dụng cho tất cả màn hình: Dashboard/Danh sách/Hồ sơ/Cấu hình, đạt chuẩn contrast WCAG 2.1 AA |  |

### US7.1.1c — Kế toán viên xem bảng danh sách học sinh dài mà không bị nhầm lẫn cột nhờ Sticky Header

Là Kế toán viên, tôi muốn tiêu đề bảng luôn cố định khi cuộn bảng dữ liệu dài để có thể không nhầm lẫn cột khi xem hàng nghìn dòng.

b. Acceptance Criteria (bắt buộc)

Viết theo Given / When / Then. Phủ đủ happy path + negative + edge case. Mỗi tiêu chí phải pass/fail rõ ràng.

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| --- | --- | --- | --- |
| AC1 | Kế toán đã đăng nhập và đang xem bảng danh sách học sinh có nhiều dòng dữ liệu (>20 dòng) | Kế toán cuộn dọc bảng dữ liệu | Thanh tiêu đề bảng (Họ tên/Lớp/Trạng thái/Số tiền đóng) giữ cố định ở phía trên màn hình, luôn hiển thị dù cuộn đến dòng cuối cùng |
| AC2 | Bảng dữ liệu có ít hơn 20 dòng | Kế toán xem bảng đó | Header không áp dụng sticky để tránh layout rối |

Gợi ý phủ: AC1 happy path; AC2 nhập sai / thiếu quyền; AC3 giá trị biên / rỗng / trùng / đồng thời.

d. Business Rules / Decision Table (optional)

Thêm khi: có logic, tính toán, duyệt nhiều bậc, hoặc điều kiện nghiệp vụ phức tạp. Mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ.

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| --- | --- | --- | --- |
| BR1 | Bảng dữ liệu có > 20 dòng | Áp dụng Sticky Header |  |
| BR2 | Bảng dữ liệu có < 20 dòng | Không áp dụng Sticky Header |  |

# Acceptance Criteria & Specifications

**Moet_CSVC — Module Cơ sở Vật chất (CSVC)**

| | |
|---|---|
| **Mã dự án** | Moet_CSVC |
| **Phiên bản** | v1.8 |
| **Ngày** | 04/07/2026 |
| **BA phụ trách** | Trangtth |
| **Người review** | *(chưa xác định)* |
| **Trạng thái review** | Chưa review |

Tài liệu tổ chức theo từng user story (tham chiếu *02_User_Stories.md* v0.3). Mỗi story luôn có block (b) Acceptance Criteria. Các block còn lại (a, c, d, e, f, g) chỉ thêm khi bị kích hoạt.



## Lịch sử thay đổi

| Version | Ngày | Người sửa | Nội dung thay đổi |
|---|---|---|---|
| v0.1 | 01/07/2026 | Trangtth | Khởi tạo AC & Specs cho toàn bộ 27 user story đang hoạt động trong 02_User_Stories.md v0.3 (mô hình 1 vai trò Admin trường/BGH trường, đặt phòng/mượn trả/báo hỏng theo cơ chế nhập hộ) |
| v0.2 | 01/07/2026 | Trangtth | Đồng bộ theo 02_User_Stories.md v0.4: xóa AC stub của Epic 0.2/US 0.2.1 và Epic 0.3/US 0.3.1 (đã xóa hẳn khỏi User Stories, không còn tồn tại để viết AC); gộp AC của US 0.1.5 (kéo-thả widget) vào US 0.4.1; đổi số thứ tự Epic 0.4 thành mục 1.2 |
| v0.3 | 01/07/2026 | Trangtth | Đồng bộ theo 02_User_Stories.md v0.6: xóa mục 1.2 Epic 0.4/US 0.4.1 (Tùy chỉnh hiển thị & sắp xếp widget) — tính năng không còn trong phạm vi tài liệu |
| v0.4 | 02/07/2026 | Trangtth | Đồng bộ theo 02_User_Stories.md v0.7 và code thực tế (`asset-catalog.tsx`, `asset-inventory.tsx`, `facilities.types.ts`): viết lại toàn bộ Epic 2.1 (mô hình Tài sản + N Đơn vị/mã QR, thêm US 2.1.4) và Epic 2.2 (tách US 2.2.1 thành 5 story theo quy trình thực tế: tạo đợt, bắt đầu & nhập kết quả, hoàn tất & chênh lệch, xác nhận/từ chối, kiểm kê lại) |
| v0.5 | 03/07/2026 | Trangtth | Thêm AC cho Epic 2.0 (Quản lý khai báo — Loại tài sản, US 2.0.1–2.0.4) theo 02_User_Stories.md v0.8; cập nhật US 2.1.2 (Mockup Loại tài sản đổi từ dropdown cố định 6 giá trị sang dropdown nguồn từ danh mục Epic 2.0) |
| v0.6 | 03/07/2026 | Trangtth | Rà soát lại Epic 2.2 (Kiểm kê Tài sản) theo đúng code `asset-inventory.tsx` hiện tại — bổ sung các chi tiết còn thiếu: (1) cột "Sau kiểm kê" có 5 chỉ tiêu chứ không phải 4 (thêm "Thanh lý"); (2) mỗi dòng tài sản có Ghi chú (≤200 ký tự) và Tệp đính kèm (tối đa 5 file, ≤10MB/file, định dạng pdf/doc/docx/jpg/jpeg/png) nhập cùng lúc với kết quả kiểm kê; (3) US 2.2.3 bắt buộc đính kèm "Biên bản kiểm kê" (1 file) trước khi hệ thống cho gửi duyệt; (4) sửa công thức Chênh lệch ở US 2.2.3 cho khớp code (gồm cả Thừa và Thanh lý); (5) BPMN bước 3 cập nhật số chỉ tiêu nhập |
| v0.7 | 03/07/2026 | Trangtth | Viết lại toàn bộ Epic 1.2 (Đặt phòng / Lịch sử dụng, US 1.2.1–1.2.4) theo code thực tế `room-booking.tsx`: bỏ hẳn trạng thái "Chờ xác nhận/Đã xác nhận/Từ chối" và mọi AC/BR/State Transitions liên quan; trạng thái mới (Sắp sử dụng/Đang sử dụng/Đã trả phòng) suy ra tự động theo thời gian thực, không phân biệt phòng thường/phòng đặc biệt; US 1.2.3 đổi hẳn nội dung từ "Xác nhận/Từ chối yêu cầu đặt phòng đặc biệt" thành "Trả phòng" (tự động khi hết giờ + trả sớm thủ công có dialog xác nhận, không cần lý do); US 1.2.2 bổ sung field SĐT (không bắt buộc), Mục đích (không bắt buộc, ≤500 ký tự), lọc dropdown Phòng theo phòng trống trong khung giờ, bỏ giới hạn "5 lịch chờ xác nhận/giáo viên"; US 1.2.4 bỏ ràng buộc "≥2 tiếng trước giờ sử dụng" và phân biệt hủy theo yêu cầu GV/chủ động, thêm AC/BR cho hành động "Xóa" (khác Hủy lịch — xóa hẳn bản ghi, không cần lý do, áp dụng mọi trạng thái); cập nhật AC4/BR2 của US 1.1.2 (loại phòng Lab/Hội trường không còn ảnh hưởng luồng xác nhận) |
| v0.8 | 03/07/2026 | Trangtth | Đồng bộ theo 02_User_Stories.md v1.1 và code thực tế `asset-catalog.tsx` / `equipment-loan.tsx` / `facilities.types.ts`: viết lại toàn bộ Epic 2.1 (US 2.1.1–2.1.4) — đổi bộ trạng thái đơn vị từ "Đang dùng/Hỏng/Đang sửa/Thanh lý" (1 chiều) sang mô hình 2 chiều **Tình trạng tài sản** (Mới/Hỏng/Mất/Thanh lý, nhập tay) và **Trạng thái sử dụng** (Sẵn sàng sử dụng/Đang sử dụng, suy ra tự động từ `AssetUnit.usageHistory`); US 2.1.4 bổ sung bộ lọc Trạng thái sử dụng + Tình trạng tài sản trên panel đơn vị, badge tình trạng bỏ icon, tab "Lịch sử tình trạng" bổ sung field người thao tác (họ tên - tài khoản); viết lại toàn bộ Epic 3.1 (US 3.1.1–3.1.2) — bỏ hẳn trạng thái/bước "Chờ cấp", phiếu mượn cho chọn nhiều loại tài sản kèm số lượng/loại thay vì 1 thiết bị/phiếu, danh sách chọn chỉ gồm đơn vị Mới + Sẵn sàng sử dụng, ghi nhận trả không còn field "Tình trạng khi trả" và không tự động tạo yêu cầu sửa chữa — chỉ tự chuyển đơn vị về "Sẵn sàng sử dụng" |
| v0.9 | 03/07/2026 | Trangtth | Đồng bộ theo 02_User_Stories.md v1.2 và code thực tế `room-catalog.tsx` / `facilities.types.ts`: rút gọn bộ trạng thái phòng (Epic 1.1, US 1.1.1–1.1.4) từ 3 giá trị "Hoạt động / Bảo trì / Đóng cửa" xuống còn 2 giá trị **Đang sử dụng / Ngừng sử dụng** — bỏ hẳn trạng thái trung gian "Bảo trì" và mọi AC/Mockup/BR/State Transitions liên quan; US 1.1.1 chỉ còn lọc/hiển thị 2 màu (xanh lá / đỏ); US 1.1.3 rút gọn State Transitions còn 2 chiều (Đang sử dụng ↔ Ngừng sử dụng); US 1.1.4 (Vô hiệu hóa) đổi đích soft-delete từ "Đóng cửa" sang "Ngừng sử dụng"; widget Dashboard US 0.1.3 (Mockup ID#1) bỏ trạng thái "Bảo trì" khỏi timeline slot |
| v1.0 | 03/07/2026 | Trangtth | Đồng bộ theo 02_User_Stories.md v1.3 và code thực tế `maintenance-request.tsx` / `facilities.types.ts`: viết lại toàn bộ Epic 4.1 (Yêu cầu Sửa chữa) thành 1 story duy nhất US 4.1.1 "Tạo và xử lý yêu cầu sửa chữa" — bỏ hẳn đối tượng "Phòng" (chỉ còn Tài sản/Thiết bị, chỉ chọn được tài sản đang có đơn vị Tình trạng "Hỏng"); thêm AC/Mockup cho Số lượng cần sửa (giới hạn theo số lượng đang hỏng) và Số điện thoại người xử lý (không bắt buộc); Người xử lý đổi thành bắt buộc ngay lúc tạo; đổi bước "Phân công kỹ thuật viên" thành **Tiếp nhận** (1 bước xác nhận, không nhập lại thông tin); bỏ hẳn AC1/AC2/BR1/BR2/State Transitions liên quan SLA "Khẩn cấp trong 2 tiếng" và cảnh báo tự động sau 3 ngày (chưa triển khai); bỏ hẳn US 4.1.2 (đánh giá sao, chưa triển khai); thêm AC/Mockup cho Đính kèm ảnh (đã có trong bản cũ, giữ nguyên ≤5 ảnh/≤5MB), Xem chi tiết (modal đầy đủ field) và Xóa (mọi trạng thái, có xác nhận); xóa tham chiếu "yêu cầu SC khẩn cấp" khỏi Dependency của US 0.1.4 (02_User_Stories.md) và "% SLA xử lý đúng hạn" khỏi US 7.1.3 |
| v1.1 | 03/07/2026 | Trangtth | Đồng bộ theo 02_User_Stories.md v1.4 và code thực tế `asset-disposal.tsx` / `facilities.types.ts`: viết lại toàn bộ Epic 6.1 (Thanh lý Tài sản) — bỏ hẳn bước "Tự phê duyệt" khỏi BPMN, AC, Mockup, BR và State Transitions; trạng thái đề xuất chỉ còn **Đề xuất → Đã thanh lý** (không còn "Chờ duyệt/Đã duyệt/Từ chối"); Mockup "Tài sản đề xuất thanh lý" đổi từ dropdown/search tự do sang dropdown lọc sẵn tài sản đang có đơn vị "Hỏng" (tự điền tên/giá trị còn lại), thêm field Số lượng thanh lý (≤ số lượng đang hỏng); "Lý do thanh lý" đổi từ text ràng buộc 2 giá trị cố định sang textarea tự do; "Đính kèm biên bản thanh lý" đổi từ 1 file sang **nhiều file** (tối đa 5 file, ≤10MB/file, PDF/Word/ảnh); thêm AC/Mockup cho Xem chi tiết (modal đầy đủ field + danh sách biên bản) và Xóa đề xuất (mọi trạng thái, có xác nhận) |
| v1.2 | 04/07/2026 | Trangtth | Đồng bộ theo 02_User_Stories.md v1.5 và code thực tế `procurement-plan.tsx` / `goods-receipt.tsx` / `facilities.types.ts`: viết lại toàn bộ Epic 5.1 (Kế hoạch Mua sắm) và Epic 5.2 (Nhập kho). **US 5.1.1**: BPMN/AC/Mockup/BR/State Transitions viết lại theo mô hình kế hoạch **nhiều dòng tài sản** (`ProcurementPlanItem[]`) thay vì 1 hạng mục/kế hoạch; bỏ field "Năm học"; mã kế hoạch tự sinh (`MS-{năm}-seq`), không cho nhập tay; thêm field "Ngày đề xuất" (bắt buộc); thêm 2 bước chọn Loại tài sản (multi-select) rồi chọn Tài sản thuộc các loại đó (multi-select, lọc gộp); "Duyệt một phần" đổi hẳn cơ chế — từ 1 ô nhập text tự do thành drawer liệt kê lại từng dòng tài sản để sửa Số lượng duyệt (≤ số lượng đề xuất) và Dự toán duyệt riêng từng dòng. **US 5.2.1**: viết lại BPMN/AC/Mockup/BR/State Transitions — bỏ field "Mã phiếu" (tự sinh `NK-{YYMM}-seq`); "Kế hoạch mua sắm liên kết" đổi từ dropdown đơn giản sang dropdown **chỉ hiển thị kế hoạch còn số lượng chưa nhập kho** (loại trừ tài sản/kế hoạch đã nhập đủ); thêm cơ chế 1 kế hoạch được nhập kho qua **nhiều phiếu** cho tới khi hết số lượng đã duyệt (BR mới thay cho luật "1 kế hoạch — 1 phiếu" ngầm định trước đây); bỏ trạng thái "Nháp" — tạo phiếu là "Đã ghi nhận" ngay; thay hành động Xóa bằng **Hủy phiếu** → "Đã hủy" (trả lại số lượng cho kế hoạch); thêm Xem chi tiết (drawer) và File đính kèm (nhiều file, PDF/Word/ảnh, ≤10MB/file) thay cho "chứng từ hóa đơn" mô tả chung chung trước đây |
| v1.3 | 04/07/2026 | Trangtth | Thêm AC đầy đủ cho Epic 2.3: Cấp phát / Thu hồi Tài sản (US 2.3.1–2.3.2, mục 3.3) theo 02_User_Stories.md v1.6 và code thực tế `asset-assignment.tsx` / `facilities.types.ts` — đặt sau Epic 2.2 để không đổi số mục Epic đã có (menu thực tế trong code nằm ngay sau "Danh mục tài sản", trước "Kiểm kê tài sản"). US 2.3.1 (Tạo phiếu cấp phát): mô hình gần giống US 3.1.1 (Tạo phiếu mượn) — nhiều loại tài sản/phiếu, tự chọn N đơn vị theo điều kiện Mới + Sẵn sàng sử dụng — nhưng Người nhận/SĐT bắt buộc, có Vị trí (dropdown Phòng) thay cho borrowerType, không có hạn trả, không giới hạn số phiếu/người nhận. US 2.3.2 (Sửa/Xóa/Thu hồi): thu hồi hỗ trợ **một phần** — form liệt kê từng tài sản kèm ô nhập số lượng thu hồi (mặc định = số lượng đang cấp phát), Lý do bắt buộc; 3 trạng thái phiếu Đang cấp phát/Thu hồi một phần/Đã thu hồi; mỗi lượt thu hồi lưu 1 dòng lịch sử riêng (`AssetAssignmentRevocation`) |
| v1.4 | 04/07/2026 | Trangtth | Đồng bộ theo 02_User_Stories.md v1.7 và code thực tế `maintenance-request.tsx` / `facilities.types.ts` (menu đổi tên "Sửa chữa/bảo trì", `maintenance-schedule.tsx` đã xóa hẳn): **gộp Epic 4.1 (Yêu cầu Sửa chữa) và Epic 4.2 (Bảo trì Định kỳ) thành 1 Epic 4.1 "Sửa chữa / Bảo trì" duy nhất** — US 4.1.1 đổi tên "Tạo và xử lý yêu cầu sửa chữa/bảo trì"; BPMN thêm bước "Chọn Loại yêu cầu" ngay sau khi phát sinh nhu cầu; AC/Mockup/BR viết lại toàn bộ theo field mới **Loại yêu cầu** (Sửa chữa/Bảo trì, radio, chọn đầu tiên) — quyết định điều kiện lọc dropdown Tài sản (Sửa chữa: chỉ tài sản đang Hỏng; Bảo trì: tài sản bất kỳ), giới hạn Số lượng (theo số lượng đang hỏng hoặc theo tổng số lượng tài sản) và nhãn textarea mô tả ("Mô tả sự cố" / "Lý do bảo trì"); các field còn lại (Mức ưu tiên, Người xử lý + SĐT, Đính kèm ảnh, Chi phí, mã yêu cầu `SC-...`) dùng chung cho cả 2 loại; thêm AC bộ lọc "Loại" trên danh sách; **xóa hẳn Epic 4.2/US 4.2.1** và toàn bộ AC/Mockup/BR liên quan lập lịch định kỳ tự động (Tần suất, Ngày đến hạn, tự tính Sắp đến hạn/Đến hạn/Quá hạn, nhắc trước 7 ngày) — Bảo trì giờ tạo thủ công từng đợt, không còn tự sinh theo lịch |
| v1.5 | 04/07/2026 | Trangtth | Đồng bộ Epic 7.1 (Báo cáo & Thống kê) theo 02_User_Stories.md v1.8 và code thực tế `facilities-reports.tsx`: **bỏ hẳn US 7.1.2 (Báo cáo sử dụng phòng)** — không còn tab tương ứng trên UI; đổi số **US 7.1.3 → US 7.1.2** (Báo cáo bảo trì/sửa chữa); viết lại toàn bộ AC/Mockup của **US 7.1.1** — bỏ AC1/Mockup#2 cũ về "giá trị nguyên giá, giá trị còn lại" (không còn hiển thị), thay bằng thẻ tổng hợp số lượng theo Trạng thái sử dụng/Tình trạng tài sản (Sẵn sàng sử dụng/Đang sử dụng/Hỏng/Mất/Thanh lý — đồng bộ US 2.1.1/2.1.3) và bảng "Theo loại tài sản" liệt kê Tổng số + số lượng từng trạng thái cho mỗi loại; header màn hình đổi bố cục — bộ lọc kỳ và 2 nút Xuất Excel/PDF chuyển lên cùng hàng với tiêu đề (thêm AC mới AC5 mô tả bố cục) |
| v1.6 | 04/07/2026 | Trangtth | Bổ sung logic **"Vị trí hiệu lực"** vào US 2.1.1 và US 2.1.4 (Epic 2.1) theo code `asset-catalog.tsx` (hàm `getUnitEffectiveLocation`) — hệ quả của Epic 2.3 (Cấp phát/Thu hồi): cột "Vị trí" của 1 đơn vị (`AssetUnit`) không còn là giá trị tĩnh `unit.location`, mà suy ra tại thời điểm xem — nếu đơn vị đang có bản ghi `assignmentHistory` còn mở (phiếu cấp phát chưa thu hồi, US 2.3.1), hiển thị Vị trí của phiếu đó; ngược lại hiển thị `unit.location` gốc. Cập nhật đoạn mô tả model dữ liệu đầu Epic 2.1; US 2.1.1 thêm AC1b + sửa Mockup ID#5 (cột "Vị trí" trong bảng); US 2.1.4 thêm AC8 + BR5 + sửa Mockup ID#1/ID#4 (panel thông tin, danh sách đơn vị) — áp dụng cho cả xuất Excel |
| v1.7 | 04/07/2026 | Trangtth | Bổ sung bộ lọc **theo khoảng thời gian (Từ ngày – Đến ngày)** cho US 1.2.1 (Xem lịch sử dụng phòng, Epic 1.2) theo 02_User_Stories.md v1.10 và code `room-booking.tsx` — lọc theo Ngày đặt; thêm AC6 và Mockup ID#4 (2 date input), đánh lại số Mockup ID#5/#6 (Bảng danh sách, Nút Xuất Excel) |
| v1.8 | 04/07/2026 | Trangtth | Mở rộng bộ lọc **theo khoảng thời gian (Từ ngày – Đến ngày)** sang 7 US còn lại theo 02_User_Stories.md v1.11 và code thực tế tương ứng — thêm 1 AC (hoặc 1 BR ở US 2.2.1 do chưa có block AC cấp danh sách) mô tả lọc theo field ngày phù hợp, kết hợp được với các bộ lọc sẵn có: **US 2.3.1** (Cấp phát/Thu hồi, AC7 — Ngày cấp phát, `asset-assignment.tsx`), **US 2.2.1** (Kiểm kê tài sản, BR3 — Ngày bắt đầu, `asset-inventory.tsx`), **US 3.1.1** (Mượn/Trả, AC6 — Ngày mượn, `equipment-loan.tsx`), **US 4.1.1** (Sửa chữa/Bảo trì, AC12 — Ngày tạo, `maintenance-request.tsx`), **US 6.1.1** (Thanh lý tài sản, AC9 — Ngày đề xuất, `asset-disposal.tsx`), **US 5.1.1** (Kế hoạch mua sắm, AC13 — Ngày đề xuất, `procurement-plan.tsx`), **US 5.2.1** (Nhập kho, AC11 — Ngày nhập, `goods-receipt.tsx`) |

## Hướng dẫn block theo story

| Block | Bắt buộc? | Thêm khi… |
|---|---|---|
| a. BPMN / Process Flow | Khi cần | Luồng nhiều bước / nhiều bước chuyển giao / nhánh rẽ |
| b. Acceptance Criteria | Luôn | — |
| c. Mockup / Field Spec | Khi cần | Có UI mới hoặc form nhập liệu |
| d. Business Rules | Khi cần | Có logic / tính toán / điều kiện phức tạp |
| e. State Transitions | Khi cần | Thực thể có vòng đời nhiều trạng thái |
| f. Interface / API | Khi cần | Có tích hợp hệ thống ngoài — *(không xuất hiện trong tài liệu này)* |
| g. NFR (feature) | Khi cần | Ràng buộc phi chức năng khác với NFR nền ở Project Brief |

---

## 1. Theme 0: Dashboard — Trang tổng quan

### 1.1. Epic 0.1: Dashboard Admin trường (BGH trường)

#### 1.1.1. US 0.1.1 — Xem KPI tổng quan CSVC

*Là Admin trường (BGH trường), tôi muốn xem các chỉ số KPI tổng quan khi vào Dashboard, để có thể nắm nhanh tình trạng cơ sở vật chất toàn trường mà không cần vào từng màn hình.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Đã đăng nhập, có dữ liệu phòng/tài sản/công việc | Mở trang Dashboard | Hiển thị đủ thẻ KPI: Phòng theo trạng thái, Tài sản theo trạng thái, Công việc cần làm, Lịch đặt phòng hôm nay — tính tại thời điểm mở trang, không dùng cache cũ |
| AC2 | Hôm nay là T7/CN hoặc ngày nghỉ lễ trong danh mục | Hệ thống tính các chỉ số theo "ngày học" | Ngày hiện tại bị loại trừ khỏi phép tính liên quan ngày học |
| AC3 | Thẻ KPI nhóm "Công việc" có giá trị > 0 | Dashboard render | Thẻ hiển thị màu cảnh báo thay vì màu mặc định |
| AC4 | Trường mới khởi tạo, chưa có dữ liệu ở một module | Mở Dashboard | Thẻ KPI tương ứng hiển thị "0", không lỗi trắng trang |
| AC5 | Đang xem Dashboard | Bấm "Làm mới" | Toàn bộ KPI được truy vấn lại real-time (không phục vụ từ cache) |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Thẻ KPI "Phòng" | display card | — | Không | — | Số phòng theo trạng thái; click sang danh sách phòng đã lọc |
| 2 | Thẻ KPI "Tài sản" | display card | — | Không | — | Số tài sản theo trạng thái; click sang danh sách tài sản |
| 3 | Thẻ KPI "Công việc cần làm" | display card + badge màu | — | Không | — | > 0 → màu cảnh báo (xem BR2) |
| 4 | Thẻ KPI "Lịch đặt phòng hôm nay" | display card | — | Không | — | Số lịch đã xác nhận trong ngày |
| 5 | Nút "Làm mới" | button | — | — | — | Reload toàn bộ KPI, bỏ qua cache |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Ngày hiện tại ∈ {T7, CN, ngày lễ trong danh mục} | Không tính vào "ngày học" khi tính KPI/SLA theo ngày học | Cần danh mục lịch nghỉ lễ (xem Giả định ở Project Brief) |
| BR2 | Giá trị thẻ KPI "Công việc" > 0 | Hiển thị màu cảnh báo | Ngưỡng phân mức cam/đỏ cần xác nhận thêm với Admin trường thực tế |

---

#### 1.1.2. US 0.1.2 — Widget: Việc cần làm hôm nay

*Là Admin trường (BGH trường), tôi muốn thấy danh sách công việc cần xử lý hôm nay ngay trên Dashboard, để có thể không bỏ sót việc quan trọng.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Có ≤ 10 việc cần làm (yêu cầu sửa chữa/bảo trì khẩn cấp chưa tiếp nhận, mượn quá hạn, đề xuất thanh lý chưa xác nhận, mua sắm/kiểm kê chờ xử lý) | Mở widget | Hiển thị đủ danh sách, sắp xếp theo mức ưu tiên/hạn xử lý |
| AC2 | Có > 10 việc cần làm | Mở widget | Hiển thị tối đa 10 mục + link "Xem thêm" dẫn tới danh sách đầy đủ |
| AC3 | Một việc trong danh sách vừa được xử lý xong (VD: xác nhận đặt phòng) | Không cần reload trang | Mục đó tự biến mất khỏi widget (real-time) |
| AC4 | Không có việc cần làm nào | Mở widget | Hiển thị trạng thái rỗng ("Không có việc cần xử lý hôm nay"), không lỗi |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Danh sách việc cần làm | list | tối đa 10 dòng | Không | — | Mỗi dòng: loại việc, mô tả ngắn, hạn xử lý, link tới màn hình xử lý |
| 2 | Link "Xem thêm" | link | hiện khi > 10 mục | — | — | Dẫn tới danh sách đầy đủ, có phân trang |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Số việc cần làm > 10 | Chỉ hiển thị 10 mục ưu tiên cao nhất + "Xem thêm" | Giới hạn hiệu năng, xem thêm 01_Project_Brief mục 6 (rủi ro #3) |
| BR2 | Một việc được xử lý xong | Loại khỏi danh sách ngay (real-time), không cần refresh thủ công | |

---

#### 1.1.3. US 0.1.3 — Widget: Lịch sử dụng phòng hôm nay

*Là Admin trường (BGH trường), tôi muốn thấy lịch sử dụng phòng trong ngày ngay trên Dashboard, để có thể biết phòng nào đang bận, phòng nào đang trống mà không cần vào màn hình lịch.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Có lịch đặt phòng trong ngày | Mở widget | Hiển thị timeline 7:00–18:00 với các slot đã đặt, có đường kẻ chỉ giờ hiện tại |
| AC2 | Không có lịch đặt phòng nào hôm nay | Mở widget | Timeline hiển thị toàn bộ slot ở trạng thái Trống |
| AC3 | Đang xem timeline | Bấm "Xem lịch đầy đủ" | Chuyển sang màn hình lịch sử dụng phòng (US 1.2.1) |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Timeline 7:00–18:00 | timeline | — | Không | — | Slot màu theo trạng thái Đã đặt/Trống |
| 2 | Đường kẻ giờ hiện tại | indicator | — | — | — | Cập nhật theo thời gian thực |
| 3 | Link "Xem lịch đầy đủ" | link | — | — | — | Sang US 1.2.1 |

---

#### 1.1.4. US 0.1.4 — Widget: Cảnh báo & Nhắc nhở

*Là Admin trường (BGH trường), tôi muốn nhận cảnh báo sớm về các vấn đề tiềm ẩn, để có thể xử lý trước khi ảnh hưởng đến hoạt động dạy học.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Có thiết bị mượn quá hạn, kiểm kê quá hạn, hoặc tài sản gần hết khấu hao | Mở widget | Hiển thị đủ cảnh báo, phân loại theo mức độ (Đỏ/Cam/Vàng) |
| AC2 | Có cảnh báo mức Đỏ | Bấm nút đóng/dismiss trên cảnh báo đó | Hệ thống từ chối, cảnh báo Đỏ chỉ biến mất khi vấn đề được xử lý thực sự |
| AC3 | Có cảnh báo đang hiển thị | Mở menu CSVC ở bất kỳ màn hình nào | Badge số lượng cảnh báo hiển thị trên menu |
| AC4 | Không có cảnh báo nào | Mở widget | Hiển thị trạng thái rỗng, badge trên menu không hiển thị |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Cảnh báo ở mức Đỏ | Không cho phép dismiss thủ công | Ràng buộc nền, xem 01_Project_Brief mục 5.2 |
| BR2 | Có ≥ 1 cảnh báo đang mở | Hiển thị badge số lượng trên menu CSVC | Badge hiển thị ngay cả khi chưa vào Dashboard |

---

## 2. Theme I: Quản lý Phòng / Không gian

### 2.1. Epic 1.1: Danh mục Phòng

#### 2.1.1. US 1.1.1 — Xem danh sách phòng

*Là Admin trường (BGH trường), tôi muốn xem danh sách tất cả các phòng, để có thể nắm tổng quan tình trạng phòng trong trường.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Có danh sách phòng trong hệ thống | Mở màn hình danh sách phòng | Hiển thị đủ phòng, mỗi dòng có mã, tên, loại, sức chứa, trạng thái (màu tương ứng) |
| AC2 | Muốn tìm phòng theo tên/mã | Nhập từ khóa vào ô tìm kiếm | Danh sách lọc theo từ khóa (không phân biệt hoa/thường) |
| AC3 | Muốn xem phòng đang Ngừng sử dụng | Lọc theo trạng thái = Ngừng sử dụng | Chỉ hiển thị phòng có trạng thái Ngừng sử dụng |
| AC4 | Không có phòng nào khớp bộ lọc | Áp dụng bộ lọc | Hiển thị trạng thái rỗng, không lỗi |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Ô tìm kiếm | text input | — | Có | Không | Tìm theo mã/tên phòng |
| 2 | Bộ lọc loại phòng | dropdown | — | Có | Không | Thường / Lab / Hội trường |
| 3 | Bộ lọc trạng thái | dropdown | — | Có | Không | Đang sử dụng / Ngừng sử dụng |
| 4 | Bảng danh sách phòng | table | — | Không | — | Mã, tên, loại, sức chứa, trạng thái (màu), nút Sửa/Vô hiệu hóa |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Trạng thái phòng = Đang sử dụng / Ngừng sử dụng | Hiển thị màu tương ứng xanh lá / đỏ | |

---

#### 2.1.2. US 1.1.2 — Thêm mới phòng

*Là Admin trường (BGH trường), tôi muốn thêm mới phòng vào hệ thống, để có thể cập nhật khi có phòng mới.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Nhập đầy đủ thông tin hợp lệ (mã, tên, loại, sức chứa) | Bấm Lưu | Phòng mới được tạo với trạng thái mặc định "Đang sử dụng", xuất hiện trong danh sách |
| AC2 | Nhập mã phòng đã tồn tại | Bấm Lưu | Hệ thống báo lỗi "Mã phòng đã tồn tại", không tạo bản ghi mới |
| AC3 | Bỏ trống trường bắt buộc (mã/tên/loại) | Bấm Lưu | Hệ thống báo lỗi validation tại từng trường, không cho submit |
| AC4 | Chọn loại phòng = Lab hoặc Hội trường | Lưu phòng | Phòng được lưu với loại tương ứng, chỉ dùng để phân loại/hiển thị — không áp dụng luồng xác nhận riêng nào khi đặt lịch (Epic 1.2 xử lý mọi loại phòng như nhau) |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Mã phòng | text | unique, không trống | Có | Có | Không sửa được sau khi tạo |
| 2 | Tên phòng | text | không trống, ≤ 100 ký tự | Có | Có | |
| 3 | Loại phòng | dropdown | — | Có | Có | Thường / Lab / Hội trường |
| 4 | Sức chứa | number | > 0 | Có | Có | Số người tối đa |
| 5 | Tòa nhà | dropdown | từ danh mục dùng chung | Có | Không | Xem câu hỏi mở #3 ở Project Brief |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Mã phòng đã tồn tại trong hệ thống | Từ chối tạo mới, báo lỗi | Mã phòng duy nhất toàn hệ thống |
| BR2 | Loại phòng = Lab hoặc Hội trường | Lưu là loại phòng "Lab"/"Hội trường" | Chỉ để phân loại/hiển thị, không còn ảnh hưởng luồng xác nhận đặt phòng ở Epic 1.2 |

**e. State Transitions**

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) |
|---|---|---|---|
| *(mới tạo)* | Lưu phòng mới | Đang sử dụng | Mã phòng hợp lệ, không trùng |

---

#### 2.1.3. US 1.1.3 — Cập nhật thông tin phòng

*Là Admin trường (BGH trường), tôi muốn chỉnh sửa thông tin phòng, để có thể dữ liệu luôn phản ánh đúng thực tế.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Phòng đang ở trạng thái Đang sử dụng | Sửa tên/sức chứa và Lưu | Thông tin được cập nhật, log ghi lại người sửa + thời điểm |
| AC2 | Phòng còn lịch đặt chưa hủy | Thử đổi trạng thái sang "Ngừng sử dụng" | Hệ thống từ chối, báo còn lịch đặt chưa xử lý |
| AC3 | Thử sửa mã phòng | Nhập mã mới | Trường mã phòng bị khóa (read-only), không cho sửa |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Mã phòng | text | — | Không | — | Read-only |
| 2 | Tên phòng, sức chứa, loại phòng | text/number/dropdown | như US 1.1.2 | Có | Có | |
| 3 | Trạng thái | dropdown | xem BR1 | Có | Có | Đang sử dụng / Ngừng sử dụng |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Phòng còn lịch đặt chưa hủy | Không cho đổi trạng thái sang "Ngừng sử dụng" | |
| BR2 | Bất kỳ thay đổi trạng thái nào | Ghi log đầy đủ (ai, khi nào, từ trạng thái nào sang trạng thái nào) | Ràng buộc nền, Project Brief mục 5.2 |

**e. State Transitions**

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) |
|---|---|---|---|
| Đang sử dụng | Ngừng sử dụng | Ngừng sử dụng | Không còn lịch đặt chưa hủy |
| Ngừng sử dụng | Mở lại phòng | Đang sử dụng | — |

---

#### 2.1.4. US 1.1.4 — Xóa / Vô hiệu hóa phòng

*Là Admin trường (BGH trường), tôi muốn vô hiệu hóa phòng không còn dùng, để có thể danh sách không bị rác dữ liệu.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Phòng chưa từng có lịch sử sử dụng | Bấm "Vô hiệu hóa" | Phòng chuyển trạng thái "Ngừng sử dụng" (soft delete), không xóa vật lý |
| AC2 | Phòng đã có lịch sử sử dụng | Bấm "Vô hiệu hóa" | Hệ thống chuyển trạng thái "Ngừng sử dụng", vẫn giữ toàn bộ lịch sử để tra cứu |
| AC3 | Phòng đã "Ngừng sử dụng" | Xem danh sách phòng | Phòng vẫn hiển thị (có thể lọc ẩn) nhưng không thể đặt lịch mới |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Phòng đã có lịch sử sử dụng | Không xóa vật lý — chỉ soft delete (đổi trạng thái "Ngừng sử dụng") | Ràng buộc nền |

**e. State Transitions**

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) |
|---|---|---|---|
| Đang sử dụng | Vô hiệu hóa | Ngừng sử dụng | Không còn lịch đặt chưa hủy (xem US 1.1.3 BR1) |

---

### 2.2. Epic 1.2: Đặt phòng / Lịch sử dụng

> Đồng bộ theo code thực tế `room-booking.tsx` (v1.0): không còn bước xác nhận/từ chối thủ công. Trạng thái lịch — **Sắp sử dụng / Đang sử dụng / Đã trả phòng** — được hệ thống tự suy ra theo thời gian thực (`now`) so với `ngày + giờ bắt đầu/kết thúc` đã đặt; **Đã hủy** là trạng thái duy nhất do Admin trường chủ động kích hoạt. Không còn phân biệt phòng thường/phòng đặc biệt (Lab, Hội trường) trong luồng đặt phòng — mọi phòng xử lý như nhau.

#### 2.2.1. US 1.2.1 — Xem lịch sử dụng phòng

*Là Admin trường (BGH trường), tôi muốn xem lịch sử dụng phòng, để có thể biết phòng nào đang trống và nhập hộ nhanh khi Giáo viên yêu cầu đặt phòng.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Có nhiều lịch đặt ở các trạng thái khác nhau | Mở màn hình "Đặt phòng & Lịch sử dụng" | Hiển thị bảng danh sách lịch, mỗi dòng có mã đặt phòng, phòng, người mượn, mục đích, ngày & giờ, trạng thái, thao tác |
| AC2 | Muốn xem lịch theo phòng/người mượn cụ thể | Nhập từ khóa vào ô tìm kiếm | Danh sách lọc theo mã đặt phòng/tên phòng/tên người mượn (không phân biệt hoa/thường) |
| AC3 | Muốn xem lịch theo trạng thái | Lọc theo trạng thái (Sắp sử dụng/Đang sử dụng/Đã trả phòng/Đã hủy) | Danh sách chỉ hiển thị lịch đúng trạng thái đã chọn |
| AC4 | Lịch đã "Đã xác nhận"/"Sắp sử dụng" nhưng thời điểm hiện tại đã qua giờ kết thúc | Mở lại màn hình (không cần thao tác gì) | Trạng thái tự động hiển thị "Đã trả phòng" — hệ thống tính lại mỗi lần tải trang, không cần job nền |
| AC5 | Không có lịch nào khớp bộ lọc | Áp dụng bộ lọc | Hiển thị trạng thái rỗng "Không tìm thấy lịch đặt phòng nào", không lỗi |
| AC6 | Muốn xem lịch trong một khoảng thời gian cụ thể | Chọn "Từ ngày" và/hoặc "Đến ngày" (dựa trên Ngày đặt) | Danh sách chỉ hiển thị lịch có Ngày đặt nằm trong khoảng đã chọn; để trống 1 trong 2 thì không giới hạn phía đó; kết hợp được với ô tìm kiếm và bộ lọc trạng thái |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Ô tìm kiếm | text input | — | Có | Không | Tìm theo mã đặt phòng/phòng/người mượn |
| 2 | Bộ lọc trạng thái | dropdown multi-select | — | Có | Không | Sắp sử dụng / Đang sử dụng / Đã trả phòng / Đã hủy |
| 3 | 4 thẻ KPI | display card | — | Không | — | Tổng lượt đặt, Sắp sử dụng, Đang sử dụng, Đã hủy |
| 4 | Bộ lọc khoảng thời gian | 2 date input (Từ ngày / Đến ngày) | "Từ ngày" ≤ "Đến ngày" nếu cả 2 đều nhập | Có | Không | Lọc theo Ngày đặt (`date`); áp dụng cho cả bảng và xuất Excel |
| 5 | Bảng danh sách lịch | table | — | Không | — | Mã đặt phòng, phòng, người mượn (+SĐT), mục đích, ngày & giờ, trạng thái (badge không icon), nút thao tác theo trạng thái (xem US 1.2.2–1.2.4) |
| 6 | Nút "Xuất Excel" | button | — | — | — | Xuất danh sách đang lọc/hiển thị ra file Excel |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Trạng thái = Sắp sử dụng / Đang sử dụng / Đã trả phòng / Đã hủy | Hiển thị badge màu tương ứng cam / xanh lá / xanh dương / xám, không kèm icon | |

---

#### 2.2.2. US 1.2.2 — Tạo yêu cầu đặt phòng

*Là Admin trường (BGH trường), tôi muốn nhập hộ yêu cầu đặt phòng cho buổi học/họp của Giáo viên (nhận qua kênh ngoài hệ thống), để có thể đảm bảo có chỗ và không trùng lịch.*

**a. BPMN / Process Flow**

*Mô tả bằng bảng bước (chưa có file sơ đồ đính kèm):*

| ID# | Bước | Mô tả | Người thực hiện | Ghi chú |
|---|---|---|---|---|
| 1 | Tiếp nhận yêu cầu | Giáo viên báo nhu cầu đặt phòng qua điện thoại/gặp trực tiếp | *(ngoài hệ thống)* | Không ghi log hệ thống ở bước này |
| 2 | Nhập Ngày, Giờ bắt đầu, Giờ kết thúc | Nhập trước 3 trường thời gian | Admin trường (BGH trường) | Cả 3 đều bắt buộc |
| 3 | Chọn Phòng | Dropdown Phòng tự lọc, chỉ hiện phòng còn trống trong khung giờ vừa nhập | Admin trường (BGH trường) | Phòng đang có lịch (Sắp sử dụng/Đang sử dụng) chồng giờ bị ẩn khỏi danh sách chọn |
| 4 | Nhập Người mượn, SĐT, Mục đích | Người mượn bắt buộc; SĐT và Mục đích không bắt buộc | Admin trường (BGH trường) | Mục đích ≤ 500 ký tự |
| 5 | Lưu | Bấm "Đặt phòng" | Admin trường (BGH trường) | Lịch tạo ngay với trạng thái "Sắp sử dụng" — không có bước chờ xác nhận nào, kể cả phòng Lab/Hội trường |
| 6 | Báo lại kết quả | Thông báo đã đặt phòng thành công cho Giáo viên | Admin trường (BGH trường) | Ngoài hệ thống |

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Nhập đầy đủ Ngày, Giờ bắt đầu, Giờ kết thúc, Người mượn hợp lệ | Bấm "Đặt phòng" | Lịch được tạo ngay với trạng thái "Sắp sử dụng", không phân biệt loại phòng |
| AC2 | Đã nhập Ngày + Giờ bắt đầu + Giờ kết thúc | Mở dropdown Phòng | Chỉ hiển thị phòng còn trống trong khung giờ đó; phòng đã có lịch Sắp sử dụng/Đang sử dụng chồng giờ bị ẩn |
| AC3 | Chưa nhập đủ Ngày/Giờ bắt đầu/Giờ kết thúc | Mở dropdown Phòng | Hiển thị toàn bộ danh mục phòng (chưa lọc được vì thiếu điều kiện thời gian) |
| AC4 | Giờ kết thúc ≤ giờ bắt đầu | Bấm "Đặt phòng" | Hệ thống báo lỗi "Giờ kết thúc phải sau giờ bắt đầu", không tạo lịch |
| AC5 | Bỏ trống Người mượn, hoặc thiếu Ngày/Giờ bắt đầu/Giờ kết thúc | Bấm "Đặt phòng" | Hệ thống báo lỗi "Vui lòng nhập đầy đủ thông tin đặt phòng", không cho submit |
| AC6 | Bỏ trống SĐT hoặc Mục đích | Bấm "Đặt phòng" | Hệ thống vẫn cho lưu bình thường — 2 trường này không bắt buộc |
| AC7 | Nhập Mục đích vượt quá 500 ký tự | Gõ tiếp trong ô Mục đích | Ô nhập chặn không cho gõ thêm quá 500 ký tự (đếm ký tự hiển thị dưới ô) |
| AC8 | Sửa lịch đang "Sắp sử dụng", đổi Ngày/Giờ sang khung đã có phòng khác đang bận | Bấm "Lưu thay đổi" | Hệ thống báo lỗi trùng lịch, không lưu; bản thân lịch đang sửa không bị tính là "trùng với chính nó" |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Ngày | date picker | không trống | Có | Có | |
| 2 | Giờ bắt đầu | time picker | không trống | Có | Có | |
| 3 | Giờ kết thúc | time picker | không trống, > giờ bắt đầu | Có | Có | |
| 4 | Phòng | dropdown | lọc động theo phòng trống trong khung Ngày/Giờ đã nhập | Có | Có | Ẩn phòng đang bận (Sắp sử dụng/Đang sử dụng) chồng giờ; hiển thị thông báo phụ khi có phòng bị ẩn |
| 5 | Người mượn | text | không trống | Có | Có | |
| 6 | Số điện thoại | text | — | Có | Không | |
| 7 | Mục đích | textarea | ≤ 500 ký tự | Có | Không | Đếm ký tự hiển thị dưới ô (x/500) |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Đã nhập đủ Ngày + Giờ bắt đầu + Giờ kết thúc | Dropdown Phòng lọc động, loại bỏ phòng có lịch Sắp sử dụng/Đang sử dụng chồng giờ trong cùng ngày | Khi sửa lịch, loại trừ chính bản ghi đang sửa khỏi tập kiểm tra trùng |
| BR2 | Lưu yêu cầu đặt phòng hợp lệ (không phân biệt loại phòng) | Tạo lịch với trạng thái "Sắp sử dụng" ngay lập tức | Không còn bước chờ xác nhận nào cho bất kỳ loại phòng nào |
| BR3 | Admin trường sửa/hủy/xóa lịch trực tiếp | Luôn được phép (trong giới hạn trạng thái, xem US 1.2.3/1.2.4) | Là người duy nhất thao tác trên hệ thống |

**e. State Transitions**

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) |
|---|---|---|---|
| *(mới tạo)* | Tạo yêu cầu đặt phòng hợp lệ | Sắp sử dụng | Không trùng lịch phòng; đủ Ngày/Giờ bắt đầu/Giờ kết thúc/Người mượn |
| Sắp sử dụng | Thời gian thực đạt tới Giờ bắt đầu | Đang sử dụng | Tự động, không cần thao tác |
| Đang sử dụng | Thời gian thực vượt qua Giờ kết thúc | Đã trả phòng | Tự động, không cần thao tác |

---

#### 2.2.3. US 1.2.3 — Trả phòng

*Là Admin trường (BGH trường), tôi muốn đánh dấu một lịch đang sử dụng là đã trả phòng (tự động khi hết giờ, hoặc chủ động khi Giáo viên trả sớm), để phòng được giải phóng kịp thời cho người khác sử dụng.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Lịch "Đang sử dụng", thời gian thực đã vượt qua Giờ kết thúc | Mở lại màn hình danh sách (không cần thao tác) | Trạng thái tự động hiển thị "Đã trả phòng" |
| AC2 | Lịch đang "Đang sử dụng", Giáo viên trả phòng sớm hơn giờ đăng ký | Bấm icon "Trả phòng" | Hệ thống hiện dialog xác nhận đơn giản (không cần nhập lý do) |
| AC3 | Đang ở dialog xác nhận Trả phòng | Bấm "Trả phòng" (xác nhận) | Lịch chuyển ngay sang "Đã trả phòng" |
| AC4 | Đang ở dialog xác nhận Trả phòng | Bấm "Đóng" | Dialog đóng lại, trạng thái lịch không đổi |
| AC5 | Lịch đã "Đã trả phòng" (dù tự động hay trả sớm) | Xem cột Thao tác | Không còn nút Sửa/Hủy lịch/Trả phòng — chỉ còn nút Xóa (xem US 1.2.4 phần Xóa) |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Lịch "Đang sử dụng" và thời gian thực ≥ Giờ kết thúc | Tự động chuyển "Đã trả phòng" | Tính lại tại thời điểm render, không cần thao tác hay job nền |
| BR2 | Lịch "Đang sử dụng", Admin trường chủ động bấm "Trả phòng" | Chuyển ngay "Đã trả phòng" sau khi xác nhận dialog | Không yêu cầu nhập lý do, khác với Hủy lịch (US 1.2.4) |
| BR3 | Lịch đã "Đã trả phòng" | Không thể quay lại "Đang sử dụng"/"Sắp sử dụng" | Trạng thái cuối (terminal state) |

**e. State Transitions**

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) |
|---|---|---|---|
| Đang sử dụng | Thời gian thực vượt qua Giờ kết thúc | Đã trả phòng | Tự động |
| Đang sử dụng | Bấm "Trả phòng" (trả sớm), xác nhận dialog | Đã trả phòng | Chủ động, không cần lý do |

---

#### 2.2.4. US 1.2.4 — Hủy lịch đặt phòng

*Là Admin trường (BGH trường), tôi muốn hủy lịch đặt phòng (theo yêu cầu của Giáo viên hoặc chủ động), để có thể trả lại slot cho người khác sử dụng.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Lịch đang "Sắp sử dụng" | Bấm "Hủy lịch" | Hệ thống hiện dialog yêu cầu nhập lý do hủy |
| AC2 | Lịch đang "Đang sử dụng" (đã tới giờ, chưa hết giờ) | Bấm "Hủy lịch" | Hệ thống vẫn cho hủy — không giới hạn theo khoảng cách tới giờ sử dụng như trước đây |
| AC3 | Đang ở dialog Hủy lịch, không nhập lý do | Bấm "Hủy lịch" (xác nhận) | Hệ thống báo lỗi "Vui lòng nhập lý do hủy lịch", không cho lưu |
| AC4 | Đang ở dialog Hủy lịch, đã nhập lý do hợp lệ | Bấm "Hủy lịch" (xác nhận) | Lịch chuyển "Đã hủy", lý do lưu vào thông báo xác nhận |
| AC5 | Lịch đã "Đã trả phòng" hoặc "Đã hủy" | Xem cột Thao tác | Không còn nút "Hủy lịch" — đã ở trạng thái cuối |
| AC6 | Bất kỳ lịch nào, ở bất kỳ trạng thái nào | Bấm icon "Xóa" | Hệ thống hiện dialog xác nhận xóa (cảnh báo không thể hoàn tác); xác nhận → xóa hẳn bản ghi khỏi danh sách |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Hủy lịch (Sắp sử dụng hoặc Đang sử dụng) | Bắt buộc ghi nhận lý do | Không còn phân biệt "hủy theo yêu cầu Giáo viên" và "hủy chủ động" — mọi hủy đều cùng 1 luồng, cùng bắt buộc lý do |
| BR2 | Lịch đã "Đã trả phòng"/"Đã hủy" | Không cho hủy lại | Trạng thái cuối |
| BR3 | Xóa lịch (Trash2) | Cho phép ở mọi trạng thái, không yêu cầu lý do | Khác với Hủy lịch — Xóa loại bỏ hẳn bản ghi, không giữ lại làm lịch sử |

**e. State Transitions**

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) |
|---|---|---|---|
| Sắp sử dụng | Hủy lịch, xác nhận có lý do | Đã hủy | Có lý do |
| Đang sử dụng | Hủy lịch, xác nhận có lý do | Đã hủy | Có lý do |
| *(bất kỳ trạng thái nào)* | Xóa, xác nhận | *(xóa khỏi hệ thống)* | Không yêu cầu lý do |

---

## 3. Theme II: Quản lý Tài sản / Trang thiết bị

### 3.0. Epic 2.0: Quản lý khai báo — Loại tài sản

> Menu con "Quản lý khai báo" trong CSVC. Danh mục này chỉ quản lý *loại* tài sản (mã, tên, mô tả, trạng thái) — không phải bản thân tài sản (xem Epic 2.1).

#### 3.0.1. US 2.0.1 — Xem danh sách loại tài sản

*Là Admin trường (BGH trường), tôi muốn xem danh sách các loại tài sản đã khai báo, để có thể nắm được đang có những loại nào và loại nào đang được dùng.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Có N loại tài sản đã khai báo | Mở màn hình "Loại tài sản" | Hiển thị bảng: mã, tên loại, mô tả, số tài sản đang dùng loại này (đếm từ Epic 2.1), trạng thái (Đang dùng/Ngừng dùng) |
| AC2 | Muốn tìm nhanh theo mã/tên | Nhập từ khóa vào ô tìm kiếm | Danh sách lọc theo từ khóa (không phân biệt hoa/thường) |
| AC3 | Chưa khai báo loại tài sản nào | Mở màn hình | Hiển thị trạng thái rỗng, có nút "Thêm loại tài sản", không lỗi |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Ô tìm kiếm | text input | — | Có | Không | Tìm theo mã/tên loại tài sản |
| 2 | Bộ lọc trạng thái | dropdown | — | Có | Không | Đang dùng / Ngừng dùng / Tất cả |
| 3 | Bảng danh sách loại tài sản | table | — | Không | — | Mã, tên, mô tả, số tài sản đang dùng, trạng thái (badge), nút Sửa/Ngừng dùng |

---

#### 3.0.2. US 2.0.2 — Thêm mới loại tài sản

*Là Admin trường (BGH trường), tôi muốn khai báo loại tài sản mới, để có thể phân loại tài sản mới phát sinh mà danh sách hiện có chưa đáp ứng.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Nhập mã + tên hợp lệ, mã chưa tồn tại | Bấm Lưu | Tạo loại tài sản mới, trạng thái mặc định "Đang dùng", xuất hiện ngay trong danh sách và trong dropdown "Loại tài sản" ở US 2.1.2 |
| AC2 | Nhập mã loại đã tồn tại | Bấm Lưu | Hệ thống báo lỗi "Mã loại tài sản đã tồn tại", không tạo bản ghi mới |
| AC3 | Bỏ trống trường bắt buộc (mã/tên) | Bấm Lưu | Hệ thống báo lỗi validation tại từng trường, không cho submit |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Mã loại tài sản | text | unique, không trống | Có (khi tạo) | Có | Không sửa được sau khi tạo (xem US 2.0.3) |
| 2 | Tên loại tài sản | text | không trống, ≤ 100 ký tự | Có | Có | |
| 3 | Mô tả | textarea | ≤ 200 ký tự | Có | Không | |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Mã loại tài sản đã tồn tại trong hệ thống | Từ chối tạo mới, báo lỗi | Mã loại tài sản duy nhất toàn hệ thống |

**e. State Transitions**

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) |
|---|---|---|---|
| *(mới tạo)* | Lưu loại tài sản mới | Đang dùng | Mã hợp lệ, không trùng |

---

#### 3.0.3. US 2.0.3 — Cập nhật loại tài sản

*Là Admin trường (BGH trường), tôi muốn chỉnh sửa tên/mô tả của loại tài sản, để có thể đảm bảo dữ liệu phân loại luôn rõ ràng, dễ hiểu.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Loại tài sản đang "Đang dùng" hoặc "Ngừng dùng" | Sửa tên/mô tả và Lưu | Thông tin cập nhật ngay; các tài sản (Epic 2.1) đang gắn loại này hiển thị tên mới |
| AC2 | Thử sửa mã loại tài sản | Mở form chỉnh sửa | Trường mã bị khóa (read-only), không cho sửa |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Mã loại tài sản | text | — | Không | — | Read-only |
| 2 | Tên loại tài sản, mô tả | text/textarea | như US 2.0.2 | Có | Có (tên) / Không (mô tả) | |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Mã loại tài sản đã tạo | Không cho sửa | Tránh phá vỡ liên kết với tài sản đang tham chiếu theo mã |

---

#### 3.0.4. US 2.0.4 — Ngừng sử dụng loại tài sản

*Là Admin trường (BGH trường), tôi muốn ngừng sử dụng một loại tài sản không còn phù hợp, để có thể danh sách dropdown không bị rác các loại đã lỗi thời, mà vẫn giữ đúng dữ liệu lịch sử của tài sản cũ.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Loại tài sản chưa gắn với tài sản nào | Bấm "Ngừng dùng" | Chuyển trạng thái "Ngừng dùng"; biến mất khỏi dropdown khi *thêm mới* tài sản (US 2.1.2) |
| AC2 | Loại tài sản đang được ≥ 1 tài sản sử dụng | Bấm "Ngừng dùng" | Hệ thống vẫn cho phép ngừng dùng (chỉ ẩn khỏi dropdown thêm mới), không xóa vật lý, tài sản cũ vẫn hiển thị đúng loại khi xem/sửa (US 2.1.3) |
| AC3 | Loại tài sản đang "Ngừng dùng" | Bấm "Dùng lại" | Chuyển về "Đang dùng", xuất hiện lại trong dropdown thêm mới |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Bất kỳ trạng thái nào (kể cả đang được tài sản sử dụng) | Không xóa vật lý — chỉ soft delete (đổi trạng thái "Ngừng dùng") | Ràng buộc nền, nhất quán với phòng/tài sản |
| BR2 | Loại tài sản = "Ngừng dùng" | Ẩn khỏi dropdown "Loại tài sản" khi *thêm mới* tài sản (US 2.1.2); vẫn hiển thị khi *sửa* tài sản cũ đã dùng loại đó (US 2.1.3) | Không phá vỡ dữ liệu hiện có |

**e. State Transitions**

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) |
|---|---|---|---|
| Đang dùng | Ngừng dùng | Ngừng dùng | — |
| Ngừng dùng | Dùng lại | Đang dùng | — |

---

### 3.1. Epic 2.1: Danh mục Tài sản

> Mô hình dữ liệu: mỗi **Tài sản** (mã lô/loại, VD "Bộ bàn ghế học sinh") gồm N **Đơn vị** (`AssetUnit`) — mỗi đơn vị có mã đơn vị riêng, 1 mã QR riêng (giá trị `/kiem-ke/quet/{mã tài sản}/{mã đơn vị}`), giá trị còn lại theo dõi độc lập, và 2 chiều trạng thái độc lập:
> - **Tình trạng tài sản** (`AssetStatus`: Mới / Hỏng / Mất / Thanh lý) — Admin trường tự cập nhật tay (US 2.1.3/2.1.4); mỗi lần đổi ghi 1 dòng vào `statusHistory` (`AssetStatusHistoryEntry`: từ trạng thái, đến trạng thái, ngày, ghi chú, họ tên - tài khoản người thao tác).
> - **Trạng thái sử dụng** (`AssetUsageStatus`: Sẵn sàng sử dụng / Đang sử dụng) — suy ra tự động từ `usageHistory` (mượn/trả, Epic 3.1) hoặc `assignmentHistory` (cấp phát/thu hồi, Epic 2.3): đơn vị "Đang sử dụng" nếu có ít nhất 1 bản ghi mượn còn mở (`returnDate = null`) HOẶC 1 bản ghi cấp phát còn mở (`revokedDate = null`), ngược lại "Sẵn sàng sử dụng". Không nhập tay được — 2 luồng loại trừ lẫn nhau trên cùng 1 đơn vị.
> - **Vị trí hiệu lực** (hàm `getUnitEffectiveLocation`) — Vị trí hiển thị của đơn vị cũng suy ra tại thời điểm xem, không phải field tĩnh: nếu đơn vị đang có bản ghi `assignmentHistory` còn mở, hiển thị `department` (Vị trí) của phiếu cấp phát đó; ngược lại hiển thị `unit.location` (vị trí gốc lúc nhập tài sản). Xem chi tiết ở US 2.1.1/2.1.4 và Epic 2.3.
>
> Tình trạng/giá trị còn lại hiển thị ở cấp Tài sản trong bảng danh sách là tổng hợp từ các đơn vị con.

#### 3.1.1. US 2.1.1 — Xem danh sách tài sản

*Là Admin trường (BGH trường), tôi muốn xem danh sách tài sản, để có thể nắm tổng quan số lượng và tình trạng thiết bị.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Có tài sản trong hệ thống | Mở danh sách tài sản | Hiển thị: mã tài sản, tên, loại, đơn vị tính, số lượng (đếm số đơn vị), vị trí, ngày mua, đơn giá, tình trạng tài sản (badge không icon nếu toàn bộ đơn vị cùng tình trạng, hoặc liệt kê số lượng theo từng tình trạng nếu khác nhau) |
| AC1b | Tài sản có đơn vị đang được cấp phát cho 1 vị trí khác vị trí gốc (Epic 2.3, US 2.3.1) | Bấm "Xuất Excel" hoặc mở "Xem chi tiết" đơn vị đó (US 2.1.4) | Cột/trường "Vị trí" hiển thị theo **Vị trí hiệu lực** của đơn vị (nơi đang cấp phát tới), không phải vị trí gốc lúc nhập tài sản |
| AC2 | Muốn tìm/lọc theo loại/tình trạng | Nhập từ khóa (mã tài sản/tên/mã đơn vị/số seri) hoặc chọn bộ lọc Loại tài sản / Tình trạng tài sản | Danh sách cập nhật theo từ khóa và bộ lọc (khớp nếu bất kỳ đơn vị nào của tài sản thỏa điều kiện) |
| AC3 | Đã áp dụng bộ lọc | Bấm "Xuất Excel" | File Excel xuất ra theo bộ lọc hiện tại, mỗi dòng là 1 đơn vị (không phải 1 dòng/tài sản) |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Ô tìm kiếm | text | — | Có | Không | Tìm theo mã tài sản, tên, mã đơn vị, số seri |
| 2 | Bộ lọc Loại tài sản | dropdown multiselect | nguồn từ danh mục Loại tài sản (Epic 2.0) — bao gồm cả loại "Ngừng dùng" để không mất kết quả lọc tài sản cũ | Có | Không | |
| 3 | Bộ lọc Trạng thái | dropdown multiselect | 4 tình trạng: Mới, Hỏng, Mất, Thanh lý | Có | Không | |
| 4 | Bảng danh sách tài sản | table | — | Không | — | Mã tài sản, Tên, Loại, Đơn vị tính, Số lượng, Vị trí, Ngày mua, Đơn giá, Trạng thái, Thao tác |
| 5 | Nút "Xuất Excel" | button | — | — | — | Xuất theo bộ lọc hiện tại, theo từng đơn vị; cột "Vị trí" lấy theo **Vị trí hiệu lực** của từng đơn vị (xem BR5 ở US 2.1.4), không phải vị trí gốc tĩnh |
| 6 | 4 thẻ KPI | display card | — | Không | — | Tổng đơn vị, Mới (sẵn sàng sử dụng), Hỏng/Mất, Tổng giá trị còn lại |

---

#### 3.1.2. US 2.1.2 — Thêm mới tài sản

*Là Admin trường (BGH trường), tôi muốn nhập tài sản mới vào hệ thống theo hình thức quản lý (số lượng hoặc số seri), để có thể theo dõi từ lúc mua về đến từng đơn vị vật lý.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Nhập đầy đủ thông tin hợp lệ, hình thức "Theo số lượng", số lượng = N | Bấm Lưu | Tạo tài sản mới + tự sinh N đơn vị (mã đơn vị dạng `{mã tài sản}-01`, `-02`...), mỗi đơn vị có 1 mã QR riêng, tình trạng tài sản "Mới", trạng thái sử dụng "Sẵn sàng sử dụng", giá trị còn lại = Đơn giá |
| AC2 | Nhập đầy đủ thông tin hợp lệ, hình thức "Theo số seri", danh sách seri hợp lệ (không trống, không trùng trong danh sách, không trùng seri đã có trong hệ thống) | Bấm Lưu | Tạo tài sản mới + sinh 1 đơn vị/seri (mã đơn vị = seri), mỗi đơn vị có 1 mã QR riêng |
| AC3 | Nhập mã tài sản đã tồn tại | Bấm Lưu | Hệ thống báo lỗi "Mã tài sản đã tồn tại", không tạo bản ghi |
| AC4 | Hình thức "Theo số seri", nhập seri bị trùng trong danh sách vừa nhập hoặc trùng seri đã tồn tại hệ thống | Bấm Lưu | Hệ thống báo lỗi cụ thể seri bị trùng, không tạo bản ghi |
| AC5 | Hình thức "Theo số lượng", số lượng < 1 (hoặc để trống) | Bấm Lưu | Hệ thống báo lỗi "Số lượng phải lớn hơn 0" |
| AC6 | Tạo tài sản thành công | — | Hệ thống tự mở panel "Đơn vị & mã QR" của tài sản vừa tạo, nhắc in mã QR để dán trước khi đưa vào sử dụng |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Mã tài sản | text | unique | Có (khi tạo) | Có | Không sửa được sau khi tạo (xem US 2.1.3) |
| 2 | Đơn vị tính | text (có gợi ý) | không trống | Có | Có | Gợi ý: Cái, Bộ, Chiếc, Hộp, Thùng, Quyển, Đôi |
| 3 | Tên tài sản | text | không trống | Có | Có | |
| 4 | Loại tài sản | dropdown | nguồn từ danh mục Loại tài sản đang "Đang dùng" (Epic 2.0, US 2.0.1) | Có | Có | Trước đây là 6 giá trị cố định — nay lấy từ danh mục do Admin trường khai báo |
| 5 | Hình thức quản lý | toggle 2 lựa chọn | "Theo số lượng" / "Theo số seri" | Có (khi tạo, khóa sau khi tạo) | Có | Quyết định cách sinh đơn vị + mã QR |
| 6 | Số lượng | number | ≥ 1 | Có (nếu "Theo số lượng") | Có (nếu "Theo số lượng") | Sinh tương ứng N đơn vị + N mã QR |
| 7 | Danh sách số seri | textarea (mỗi dòng 1 seri) | không trống, không trùng | Có (nếu "Theo số seri") | Có (nếu "Theo số seri") | Sinh 1 đơn vị/seri |
| 8 | Vị trí | dropdown | từ US 1.1.1 (danh mục phòng) | Có | Không | |
| 9 | Ngày mua | date | — | Có | Không | Mặc định ngày hiện tại |
| 10 | Đơn giá | number | ≥ 0 | Có | Không | Giá trị còn lại ban đầu của mỗi đơn vị = Đơn giá |
| 11 | Mô tả chi tiết | textarea | — | Có | Không | Thông số kỹ thuật, ghi chú |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Mã tài sản đã tồn tại | Từ chối tạo mới | Mã tài sản duy nhất toàn hệ thống |
| BR2 | Tài sản mới tạo | Mỗi đơn vị có giá trị còn lại ban đầu = Đơn giá | Hệ thống hiện tại **không** tự động tính khấu hao theo thời gian — giá trị còn lại chỉ thay đổi khi Admin trường tự cập nhật thủ công (US 2.1.4). Công thức khấu hao tự động theo thời gian vẫn là câu hỏi mở #2 ở Project Brief |
| BR3 | Hình thức "Theo số seri" | Mỗi seri phải duy nhất trong danh sách nhập và duy nhất toàn hệ thống | |

**e. State Transitions**

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) |
|---|---|---|---|
| *(mới tạo, hoặc tự động từ US 5.2.1)* | Lưu tài sản mới | Mỗi đơn vị sinh ra với tình trạng tài sản "Mới" và trạng thái sử dụng "Sẵn sàng sử dụng" | Mã tài sản hợp lệ, không trùng; seri (nếu có) hợp lệ, không trùng |

---

#### 3.1.3. US 2.1.3 — Cập nhật thông tin tài sản

*Là Admin trường (BGH trường), tôi muốn cập nhật thông tin tài sản và số lượng đơn vị, để có thể đảm bảo dữ liệu chính xác theo thực tế.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Đơn vị "Mới" bị phát hiện hỏng | Bấm "Báo hỏng" trên đơn vị đó (US 2.1.4), nhập lý do | Tình trạng tài sản đổi sang "Hỏng"; ghi 1 dòng lịch sử tình trạng kèm lý do và người thao tác |
| AC2 | Đơn vị "Hỏng" đã sửa xong (Admin trường tự xác nhận, không có trạng thái trung gian "Đang sửa") | Bấm "Khôi phục" trên đơn vị đó, nhập lý do | Tình trạng tài sản đổi về "Mới"; ghi 1 dòng lịch sử tình trạng |
| AC3 | Thử sửa mã tài sản hoặc hình thức quản lý đã tạo | Mở form chỉnh sửa | Hai trường này bị khóa (disabled), không cho sửa |
| AC4 | Tài sản "Theo số lượng", sửa Số lượng tăng lên | Bấm Lưu thay đổi | Hệ thống tự sinh thêm đơn vị mới (kèm mã QR mới, tình trạng "Mới", trạng thái sử dụng "Sẵn sàng sử dụng"), thông báo số đơn vị đã sinh thêm |
| AC5 | Tài sản "Theo số lượng", sửa Số lượng giảm xuống, đủ số đơn vị tình trạng "Mới" + trạng thái sử dụng "Sẵn sàng sử dụng" (chưa có lịch sử) để bớt | Bấm Lưu thay đổi | Hệ thống bớt các đơn vị đó (ưu tiên đơn vị đánh số cuối), thông báo số đơn vị đã bớt |
| AC6 | Tài sản "Theo số lượng", sửa Số lượng giảm xuống nhưng không đủ đơn vị "Mới" + "Sẵn sàng sử dụng" để bớt (phần còn lại đã Hỏng/Mất/Thanh lý, hoặc đang "Đang sử dụng" trong phiếu mượn mở) | Bấm Lưu thay đổi | Hệ thống từ chối, báo rõ số đơn vị có thể bớt và số đơn vị không thể bớt vì đã có lịch sử/đang mượn |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Mã tài sản | text | — | Không | — | Read-only |
| 2 | Hình thức quản lý | toggle | — | Không | — | Read-only, có ghi chú giải thích lý do khóa |
| 3 | Tên, loại, đơn vị tính, vị trí, ngày mua, đơn giá, mô tả | text/dropdown | như US 2.1.2 | Có | Có (theo từng trường) | |
| 4 | Số lượng (nếu "Theo số lượng") | number | ≥ 1 | Có | Có | Tăng/giảm theo BR ở AC4–AC6 |
| 5 | Danh sách seri (nếu "Theo số seri") | textarea | — | Không | — | Khóa sau khi tạo — không thêm/bớt seri qua form sửa |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Mã tài sản, hình thức quản lý đã tạo | Không cho sửa | Đổi hình thức sẽ phá vỡ mã QR/lịch sử đã gắn với từng đơn vị |
| BR2 | Giảm số lượng tài sản "Theo số lượng" | Chỉ được bớt đơn vị tình trạng "Mới" và trạng thái sử dụng "Sẵn sàng sử dụng" (chưa có lịch sử Hỏng/Mất/Thanh lý, không đang trong phiếu mượn mở) | Ưu tiên bớt đơn vị đánh số cuối cùng trở lên |
| BR3 | Mọi lần đổi tình trạng tài sản (Báo hỏng/Báo mất/Thanh lý/Khôi phục) | Bắt buộc nhập lý do; ghi 1 dòng vào lịch sử tình trạng gồm từ trạng thái, đến trạng thái, ngày, lý do, họ tên - tài khoản người thao tác | Xem US 2.1.4 |

**e. State Transitions**

| Từ trạng thái (đơn vị — Tình trạng tài sản) | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) |
|---|---|---|---|
| Mới | Báo hỏng (thủ công) | Hỏng | Nhập lý do |
| Mới | Báo mất (thủ công, hoặc tự động từ US 3.1.2 khi ghi nhận trả có báo mất) | Mất | Nhập lý do |
| Mới / Hỏng | Thanh lý (thao tác trực tiếp trên đơn vị, độc lập với đề xuất thanh lý US 6.1.1) | Thanh lý | Nhập lý do |
| Hỏng / Mất / Thanh lý | Khôi phục | Mới | Nhập lý do |

> Trạng thái sử dụng (Sẵn sàng sử dụng ↔ Đang sử dụng) không nằm trong bảng trên — chuyển đổi hoàn toàn tự động theo US 3.1.1/3.1.2, không qua thao tác ở US 2.1.3/2.1.4.

---

#### 3.1.4. US 2.1.4 — Quản lý đơn vị & mã QR của tài sản

*Là Admin trường (BGH trường), tôi muốn xem, lọc, cập nhật tình trạng/giá trị còn lại và in mã QR cho từng đơn vị (hoặc nhiều đơn vị cùng lúc) của một tài sản, để có thể dán mã QR phục vụ kiểm kê và quản lý theo từng đơn vị vật lý thực tế.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Tài sản có N đơn vị | Bấm "Xem chi tiết" (icon mắt) trên dòng tài sản | Mở panel liệt kê thông tin tài sản + danh sách N đơn vị, mỗi đơn vị hiển thị mã QR, mã đơn vị, số seri (nếu có), vị trí, Trạng thái sử dụng, Tình trạng tài sản, giá trị còn lại |
| AC2 | Đang xem panel đơn vị | Chọn bộ lọc Trạng thái sử dụng và/hoặc Tình trạng tài sản (multiselect) | Danh sách đơn vị lọc theo điều kiện đã chọn; số lượng "Chọn tất cả" và ô chọn hàng loạt chỉ tính trên các đơn vị đang hiển thị sau lọc |
| AC3 | Đang xem panel đơn vị | Bấm nút hành động (Báo hỏng / Báo mất / Thanh lý / Khôi phục — tùy tình trạng hiện tại) trên 1 đơn vị, nhập lý do | Tình trạng tài sản của đơn vị đó cập nhật ngay, ghi 1 dòng lịch sử tình trạng |
| AC4 | Đang xem panel đơn vị | Chọn nhiều đơn vị (checkbox, trong phạm vi đã lọc), chọn hành động hàng loạt, nhập lý do, bấm "Áp dụng" | Toàn bộ đơn vị đã chọn chuyển sang tình trạng đích, mỗi đơn vị ghi 1 dòng lịch sử tình trạng riêng |
| AC5 | Đang xem panel đơn vị hoặc bảng danh sách tài sản | Bấm "In mã QR" (1 đơn vị / các đơn vị đã chọn / toàn bộ) | Mở giao diện in gồm mã QR + tên tài sản + mã đơn vị cho từng đơn vị tương ứng |
| AC6 | Đang xem chi tiết 1 đơn vị | Mở tab "Lịch sử tình trạng" | Liệt kê toàn bộ lần đổi tình trạng tài sản (mới nhất trước), mỗi dòng: badge tình trạng đích (không icon), mô tả "Chuyển từ X sang Y" hoặc "Ghi nhận tình trạng ban đầu", lý do, họ tên - tài khoản người thao tác, ngày |
| AC7 | Đang xem chi tiết 1 đơn vị | Mở tab "Lịch sử sử dụng" | Liệt kê **gộp chung** theo thời gian (mới nhất trước) toàn bộ lượt Mượn/Trả (Epic 3.1) và Cấp phát/Thu hồi (Epic 2.3) của đơn vị đó — mỗi dòng có badge phân biệt loại sự kiện (Mượn/Trả, Cấp phát, Thu hồi); dòng Mượn/Trả hiển thị người mượn, mục đích, ngày mượn, hạn trả, ngày trả; dòng Cấp phát/Thu hồi hiển thị người nhận, Vị trí, SĐT, ngày cấp phát/ngày thu hồi |
| AC8 | Đơn vị đang có phiếu cấp phát còn mở (Epic 2.3, chưa thu hồi) | Xem trường "Vị trí" ở panel thông tin tài sản (Mockup#1) hoặc cột "Vị trí" trong danh sách đơn vị (Mockup#4) | Hiển thị Vị trí hiệu lực = Vị trí của phiếu cấp phát đang mở, không phải vị trí gốc lúc nhập tài sản; sau khi phiếu đó được thu hồi (US 2.3.2), Vị trí tự động quay lại vị trí gốc mà không cần thao tác gì thêm |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Panel thông tin tài sản | display | — | Không | — | Loại, đơn vị tính, **vị trí (hiệu lực — xem BR5)**, ngày mua, đơn giá, hình thức quản lý, mô tả |
| 2 | Bộ lọc Trạng thái sử dụng | dropdown multiselect | 2 giá trị: Sẵn sàng sử dụng, Đang sử dụng | Có | Không | Đặt cùng hàng với tiêu đề "Danh sách đơn vị & mã QR" |
| 3 | Bộ lọc Tình trạng tài sản | dropdown multiselect | 4 giá trị: Mới, Hỏng, Mất, Thanh lý | Có | Không | Đặt cùng hàng với tiêu đề "Danh sách đơn vị & mã QR", cách bộ lọc Trạng thái sử dụng |
| 4 | Danh sách đơn vị | table/list | — | Có (tình trạng qua nút hành động, giá trị còn lại) | — | Mỗi dòng: checkbox chọn, mã QR, mã đơn vị, seri, **vị trí (hiệu lực — xem BR5)**, badge Trạng thái sử dụng, badge Tình trạng tài sản (không icon), giá trị còn lại (number), các nút hành động, nút xem chi tiết, nút in |
| 5 | Thanh thao tác hàng loạt | toolbar | chỉ hiện khi có đơn vị được chọn | — | — | In mã QR đã chọn, chuyển tình trạng tài sản hàng loạt, xóa đã chọn, bỏ chọn |
| 6 | Tab "Lịch sử tình trạng" | table/list | — | Không | — | Badge tình trạng đích (không icon), mô tả chuyển đổi, lý do, họ tên - tài khoản người thao tác, ngày |
| 7 | Tab "Lịch sử sử dụng" | table/list (gộp 2 nguồn) | — | Không | — | Timeline chung sắp theo ngày giảm dần; mỗi dòng gắn badge loại sự kiện — "Đang mượn"/"Đã trả" (Epic 3.1) hoặc "Cấp phát"/"Thu hồi" (Epic 2.3) |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR5 | Đơn vị đang có bản ghi `assignmentHistory` còn mở (`revokedDate = null`) | Vị trí hiển thị (panel thông tin, danh sách đơn vị, xuất Excel US 2.1.1) = Vị trí (`department`) của phiếu cấp phát đó | Suy ra tại thời điểm xem, không lưu field vị trí riêng — nhất quán với cách Trạng thái sử dụng đã suy ra từ lịch sử thay vì lưu tay |
| BR6 | Đơn vị không có bản ghi cấp phát nào còn mở (chưa từng cấp phát, hoặc phiếu đã được thu hồi — US 2.3.2) | Vị trí hiển thị = `unit.location` (vị trí gốc lúc nhập tài sản, US 2.1.2) | Quay lại vị trí gốc tự động ngay khi thu hồi, không cần Admin trường cập nhật tay |

---

### 3.2. Epic 2.2: Kiểm kê Tài sản

> Quy trình đầy đủ: Tạo đợt (US 2.2.1) → Bắt đầu kiểm kê & nhập kết quả (US 2.2.2) → Hoàn tất & xem chênh lệch (US 2.2.3) → Xác nhận/Từ chối (US 2.2.4) → nếu Từ chối: Kiểm kê lại (US 2.2.5, quay lại US 2.2.2).

#### 3.2.1. US 2.2.1 — Tạo đợt kiểm kê

*Là Admin trường (BGH trường), tôi muốn tạo đợt kiểm kê với phạm vi, thời gian và hội đồng kiểm kê, để có thể bắt đầu quy trình đếm và đối chiếu tài sản thực tế.*

**a. BPMN / Process Flow**

| ID# | Bước | Mô tả | Người thực hiện | Ghi chú |
|---|---|---|---|---|
| 1 | Tạo đợt kiểm kê | Nhập mã, tên, chọn phạm vi (Toàn trường hoặc theo phòng, chọn nhiều), thời gian, hội đồng kiểm kê (chọn thành viên + 1 Trưởng ban) | Admin trường (BGH trường) | Đợt ở trạng thái "Đang chuẩn bị", còn sửa tự do |
| 2 | Bắt đầu kiểm kê | Chuyển đợt sang "Đang kiểm kê"; khóa tài sản trong phạm vi khỏi đề xuất thanh lý | Admin trường (BGH trường) | Ref US 2.2.2 |
| 3 | Nhập kết quả | Nhập số lượng thực tế (Sử dụng được / Hỏng / Mất / Thừa / Thanh lý) cho từng tài sản trong phạm vi, kèm Ghi chú và Tệp đính kèm nếu cần; có thể "Lưu tạm" nhiều lần | Admin trường (BGH trường) / hội đồng kiểm kê | Ref US 2.2.2 |
| 4 | Hoàn tất, gửi duyệt | Đính kèm Biên bản kiểm kê (bắt buộc); hệ thống tự tính Đã khớp và Chênh lệch, chuyển đợt sang "Chờ xác nhận", khóa kết quả | Admin trường (BGH trường) | Ref US 2.2.3 |
| 5 | Xác nhận / Từ chối | Xác nhận → "Đã xác nhận" (chính thức); Từ chối → "Từ chối" (bắt buộc nhập lý do) | Admin trường (BGH trường) | Ref US 2.2.4 |
| 6 | Kiểm kê lại (nếu bị từ chối) | Đợt quay về "Đang kiểm kê", giữ nguyên kết quả đã nhập để chỉnh sửa tiếp | Admin trường (BGH trường) | Ref US 2.2.5 |
| 7 | Xuất báo cáo | Xuất Excel danh sách đợt hoặc phiếu kiểm kê chi tiết theo đợt | Admin trường (BGH trường) | Có thể xuất ở bất kỳ trạng thái nào |

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Nhập mã, tên, phạm vi, thời gian, hội đồng hợp lệ | Bấm "Tạo đợt kiểm kê" | Đợt kiểm kê mới ở trạng thái "Đang chuẩn bị" |
| AC2 | Nhập mã đợt đã tồn tại | Bấm Lưu | Hệ thống báo lỗi "Mã đợt kiểm kê đã tồn tại", không tạo bản ghi |
| AC3 | Chưa chọn phạm vi, hoặc chưa chọn hội đồng, hoặc hội đồng chưa có ai là Trưởng ban | Bấm Lưu | Hệ thống báo lỗi tương ứng, không tạo/lưu bản ghi |
| AC4 | Đợt đang "Đang chuẩn bị" | Bấm "Chỉnh sửa" | Cho sửa toàn bộ thông tin đợt (trừ mã đợt) |
| AC5 | Đợt đang "Đang kiểm kê" / "Chờ xác nhận" / "Đã xác nhận" / "Từ chối" | Thử chỉnh sửa thông tin đợt | Không cho sửa (nút "Chỉnh sửa" ẩn) |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Mã đợt | text | unique | Có (khi tạo) | Có | Khóa sau khi tạo |
| 2 | Tên đợt kiểm kê | text | không trống | Có | Có | |
| 3 | Phạm vi | dropdown multiselect | ít nhất 1 | Có | Có | "Toàn trường" hoặc chọn nhiều phòng cụ thể (từ US 1.1.1) |
| 4 | Hội đồng kiểm kê | dropdown multiselect + chọn Trưởng ban | ít nhất 1 thành viên, đúng 1 Trưởng ban | Có | Có | Danh sách nhân sự nội bộ (chưa dùng chung với danh mục nhân sự toàn hệ thống — xem câu hỏi mở #3 Project Brief) |
| 5 | Ngày bắt đầu / Ngày kết thúc | date | — | Có | Có | |
| 6 | Tổng số tài sản | number | ≥ 0 | Có | Không | Nhập tay, không tự tính từ phạm vi |
| 7 | 4 thẻ KPI | display card | — | Không | — | Tổng đợt kiểm kê, Đang kiểm kê, Chờ xác nhận, Chênh lệch phát hiện |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Mã đợt kiểm kê đã tồn tại | Từ chối tạo mới | Mã đợt duy nhất toàn hệ thống |
| BR2 | Hội đồng kiểm kê | Phải có ít nhất 1 thành viên và đúng 1 người là Trưởng ban | Chọn thành viên đầu tiên sẽ tự động thành Trưởng ban nếu chưa có ai |
| BR3 | Đang xem danh sách đợt kiểm kê | Chọn "Từ ngày" và/hoặc "Đến ngày" (dựa trên Ngày bắt đầu) | Danh sách chỉ hiển thị đợt có Ngày bắt đầu nằm trong khoảng đã chọn; để trống 1 trong 2 thì không giới hạn phía đó; kết hợp được với ô tìm kiếm và bộ lọc trạng thái |

**e. State Transitions**

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) |
|---|---|---|---|
| *(mới tạo)* | Tạo đợt kiểm kê | Đang chuẩn bị | Phạm vi + thời gian + hội đồng hợp lệ |

---

#### 3.2.2. US 2.2.2 — Bắt đầu kiểm kê & nhập kết quả thực tế

*Là Admin trường (BGH trường), tôi muốn bắt đầu đợt kiểm kê và nhập số lượng thực tế (sử dụng được / hỏng / mất / thừa / thanh lý) cho từng tài sản trong phạm vi, để có thể ghi nhận đúng hiện trạng đếm được.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Đợt đang "Đang chuẩn bị" | Bấm "Bắt đầu kiểm kê" (có xác nhận) | Đợt chuyển "Đang kiểm kê"; tài sản trong phạm vi bị khóa không cho đề xuất thanh lý (US 6.1.1) |
| AC2 | Đợt đang "Đang kiểm kê" | Mở trang chi tiết đợt | Hiển thị bảng tài sản thuộc phạm vi, cột "Trước kiểm kê" (Sử dụng được / Hỏng / Mất / Thanh lý) tự tính từ trạng thái hiện tại của các đơn vị, không cho sửa |
| AC3 | Đang ở bảng nhập kết quả | Nhập số vào 5 ô Sau kiểm kê (Sử dụng được / Hỏng / Mất / Thừa / Thanh lý) cho từng tài sản | Giá trị được giữ ở bản nháp (draft), cột Chênh lệch cập nhật theo thời gian thực (màu đỏ nếu âm, xanh nếu dương) |
| AC4 | Đang nhập kết quả | Bấm "Lưu tạm" | Lưu bản nháp vào đợt kiểm kê, đợt vẫn ở trạng thái "Đang kiểm kê", có thể quay lại nhập tiếp |
| AC5 | Nhập số âm vào ô kết quả | — | Hệ thống tự chặn về 0 (không cho số âm) |
| AC6 | Đang nhập kết quả cho 1 tài sản | Nhập Ghi chú (≤200 ký tự) | Ghi chú được giữ ở bản nháp cùng kết quả, hiển thị bộ đếm ký tự |
| AC7 | Đang nhập kết quả cho 1 tài sản | Bấm "Đính kèm file", chọn ≤5 file, mỗi file ≤10MB, đúng định dạng cho phép | File được thêm vào danh sách đính kèm của dòng đó; vượt quá 5 file hoặc quá 10MB thì báo lỗi và không thêm file đó |
| AC8 | Đợt đã "Chờ xác nhận"/"Đã xác nhận" | Mở lại trang chi tiết | Ghi chú và Tệp đính kèm của từng dòng hiển thị read-only, không xóa/thêm được nữa |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Bảng tài sản kiểm kê | table (2 dòng header) | — | — | — | Cột trái: STT, Tên thiết bị, Mã thiết bị, Đơn vị, Quản lý theo SL/serial, Tổng, Tổng đang mượn, Tổng còn lại |
| 2 | Nhóm cột "Trước kiểm kê" | table group | tự tính, read-only | Không | — | Sử dụng được / Hỏng / Mất / Thanh lý — suy ra từ trạng thái đơn vị hiện tại, Mất luôn = 0 (chưa có unit nào mang trạng thái Mất); riêng Thanh lý lấy từ đơn vị đã thanh lý trước đó trong cùng phạm vi (để đối chiếu), không tính vào Tổng |
| 3 | Nhóm cột "Sau kiểm kê" | table group (inline edit) | số ≥ 0 | Có (khi đang "Đang kiểm kê") | Có | Sử dụng được / Hỏng / Mất / Thừa / Thanh lý — nhập tay |
| 4 | Nhóm cột "Chênh lệch" | table group | tự tính | Không | — | Sử dụng được, Hỏng = (Sau) − (Trước); Thanh lý = số Thanh lý nhập ở Sau kiểm kê, tô màu theo dấu/giá trị |
| 5 | Ghi chú | textarea (trong ô của bảng) | ≤ 200 ký tự | Có (khi đang "Đang kiểm kê") | Không | Ghi chú riêng cho từng dòng tài sản, hiển thị bộ đếm ký tự |
| 6 | Tệp đính kèm | multi-file input (trong ô của bảng) | tối đa 5 file/dòng, ≤10MB/file, định dạng .pdf/.doc/.docx/.jpg/.jpeg/.png | Có (khi đang "Đang kiểm kê") | Không | Danh sách file kèm tên, dung lượng, xem/tải, xóa từng file |
| 7 | Nút "Lưu tạm" | button | chỉ hiện khi "Đang kiểm kê" | — | — | |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Tài sản thuộc phạm vi kiểm kê, đợt đang "Đang kiểm kê" | Không cho đề xuất thanh lý tài sản đó | Ref US 6.1.1 |
| BR2 | Cột "Trước kiểm kê" | Luôn suy ra tự động từ trạng thái hiện tại của các đơn vị (Đang dùng → Sử dụng được; Hỏng/Đang sửa → Hỏng), không lưu số liệu riêng | Tránh lệch dữ liệu thật so với danh mục tài sản |
| BR3 | Đơn vị đã "Thanh lý" | Không tính vào Tổng/Tổng còn lại của phạm vi kiểm kê | Không còn là tài sản đang quản lý, nhưng vẫn hiển thị ở cột Thanh lý (Trước kiểm kê) để đối chiếu |
| BR4 | File đính kèm (theo dòng hoặc Biên bản kiểm kê) | Chỉ nhận .pdf, .doc, .docx, .jpg, .jpeg, .png; tối đa 10MB/file | Vượt giới hạn thì báo lỗi, không thêm file |

**e. State Transitions**

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) |
|---|---|---|---|
| Đang chuẩn bị | Bấm "Bắt đầu kiểm kê" | Đang kiểm kê | |

---

#### 3.2.3. US 2.2.3 — Hoàn tất kiểm kê & xem báo cáo chênh lệch

*Là Admin trường (BGH trường), tôi muốn hoàn tất nhập kết quả, đính kèm biên bản kiểm kê và gửi duyệt, để hệ thống tự tính chênh lệch giữa số liệu trước/sau kiểm kê.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Đợt đang "Đang kiểm kê", đã nhập kết quả | Bấm "Hoàn tất, gửi duyệt" | Hiển thị dialog yêu cầu đính kèm "Biên bản kiểm kê" (1 file) trước khi gửi duyệt |
| AC2 | Đang ở dialog "Hoàn tất, gửi duyệt", chưa đính kèm biên bản | Bấm "Gửi duyệt" | Hệ thống báo lỗi "Vui lòng đính kèm Biên bản kiểm kê trước khi gửi duyệt", không đổi trạng thái đợt |
| AC3 | Đang ở dialog "Hoàn tất, gửi duyệt", đã đính kèm biên bản hợp lệ | Bấm "Gửi duyệt" | Hệ thống tính "Đã khớp" = tổng số "Sử dụng được" đã nhập; "Chênh lệch" = tổng (thiếu hụt "Sử dụng được" so với trước kiểm kê) + (số Thừa) + (số Thanh lý), theo từng tài sản; đợt chuyển "Chờ xác nhận", lưu lại Biên bản kiểm kê |
| AC4 | Đợt đã chuyển "Chờ xác nhận" | Mở lại trang chi tiết | Bảng kết quả (kể cả Ghi chú, Tệp đính kèm từng dòng) hiển thị read-only (không sửa được nữa); Biên bản kiểm kê hiển thị ở khối "Thông tin đợt kiểm kê" |
| AC5 | Đang xem trang chi tiết đợt | Bấm "Xuất Excel" (phiếu kiểm kê) | Xuất file Excel chi tiết theo từng tài sản: trước/sau kiểm kê (SD được/Hỏng/Mất/Thừa/Thanh lý), chênh lệch, Ghi chú, danh sách tên file đính kèm |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Nút "Hoàn tất, gửi duyệt" | button | chỉ hiện khi "Đang kiểm kê" | — | — | Mở dialog đính kèm Biên bản kiểm kê + xác nhận gửi duyệt |
| 2 | Biên bản kiểm kê | file input (trong dialog) | bắt buộc, 1 file, ≤10MB, định dạng .pdf/.doc/.docx/.jpg/.jpeg/.png | Có | Có | Đính kèm ở cấp đợt kiểm kê (khác Tệp đính kèm từng dòng ở US 2.2.2) |
| 3 | Nút "Xuất Excel" (phiếu kiểm kê) | button | — | — | — | File `phieu-kiem-ke-{mã đợt}` |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Đã khớp | = tổng số lượng "Sử dụng được" đã nhập trên toàn bộ tài sản trong phạm vi | |
| BR2 | Chênh lệch | = Σ [max(Sử dụng được trước kiểm kê − Sử dụng được sau kiểm kê, 0) + Thừa + Thanh lý], theo từng tài sản | Không tính chênh lệch theo cột Hỏng/Mất vào tổng Chênh lệch hiển thị ở danh sách đợt (chỉ hiển thị chi tiết ở bảng/Excel) |
| BR3 | Chưa đính kèm Biên bản kiểm kê | Không cho gửi duyệt (chặn ở nút "Gửi duyệt" trong dialog) | Biên bản kiểm kê là điều kiện bắt buộc để chuyển trạng thái "Chờ xác nhận" |

**e. State Transitions**

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) |
|---|---|---|---|
| Đang kiểm kê | Bấm "Hoàn tất, gửi duyệt" | Chờ xác nhận | |

---

#### 3.2.4. US 2.2.4 — Xác nhận hoặc từ chối kết quả kiểm kê

*Là Admin trường (BGH trường), tôi muốn xác nhận hoặc từ chối kết quả kiểm kê đã gửi duyệt, để có thể đảm bảo số liệu chính thức trước khi đóng đợt.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Đợt đang "Chờ xác nhận" | Bấm "Xác nhận" (có dialog xác nhận) | Đợt chuyển "Đã xác nhận", có hiệu lực chính thức, không qua bước duyệt cấp trên riêng |
| AC2 | Đợt đang "Chờ xác nhận" | Bấm "Từ chối", nhập lý do, xác nhận | Đợt chuyển "Từ chối", lý do được lưu và hiển thị trên trang chi tiết |
| AC3 | Bấm "Từ chối" nhưng để trống lý do | Bấm nút xác nhận trong dialog | Hệ thống báo lỗi "Vui lòng nhập lý do từ chối", không đổi trạng thái |
| AC4 | Đợt "Đã xác nhận" | Thử sửa lại kết quả đã nhập | Không có thao tác nào cho phép sửa — chỉ xem lại |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Nút "Xác nhận" | button | chỉ hiện khi "Chờ xác nhận" | — | — | |
| 2 | Nút "Từ chối" + dialog nhập lý do | button + textarea | lý do không trống | Có | Có | |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Đợt kiểm kê được Admin trường xác nhận | Có hiệu lực chính thức | Không qua bước duyệt cấp trên riêng |
| BR2 | Đợt bị từ chối | Bắt buộc có lý do từ chối, lưu lại để xem khi kiểm kê lại (US 2.2.5) | |

**e. State Transitions**

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) |
|---|---|---|---|
| Chờ xác nhận | Xác nhận | Đã xác nhận | |
| Chờ xác nhận | Từ chối | Từ chối | Phải nhập lý do |

---

#### 3.2.5. US 2.2.5 — Kiểm kê lại sau khi bị từ chối

*Là Admin trường (BGH trường), tôi muốn đưa đợt kiểm kê bị từ chối quay lại trạng thái đang kiểm kê, để hội đồng có thể bổ sung/chỉnh sửa và nộp lại kết quả.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Đợt đang "Từ chối" | Bấm "Kiểm kê lại" (có xác nhận) | Đợt chuyển về "Đang kiểm kê", xóa lý do từ chối đang hiển thị |
| AC2 | Đợt vừa chuyển về "Đang kiểm kê" từ "Từ chối" | Mở trang chi tiết | Kết quả đã nhập trước đó (nếu có) vẫn còn để chỉnh sửa tiếp — không phải nhập lại từ đầu |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Nút "Kiểm kê lại" | button | chỉ hiện khi "Từ chối" | — | — | Có dialog xác nhận |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Kiểm kê lại từ trạng thái "Từ chối" | Xóa lý do từ chối, giữ nguyên kết quả đã nhập | Cho phép hội đồng sửa tiếp trên nền kết quả cũ thay vì nhập lại |

**e. State Transitions**

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) |
|---|---|---|---|
| Từ chối | Bấm "Kiểm kê lại" | Đang kiểm kê | |

---

### 3.3. Epic 2.3: Cấp phát / Thu hồi Tài sản

> Mô hình dữ liệu: 1 **Phiếu cấp phát** (`AssetAssignment`) gồm N dòng tài sản (`AssetAssignmentItem`: mã tài sản, tên, **số lượng còn lại đang cấp phát**, `unitIds`) — mỗi dòng khi tạo phiếu được hệ thống gán sẵn danh sách `unitIds` (đúng N `AssetUnit.id` cụ thể, chọn tự động trong số đơn vị đang tình trạng "Mới" + trạng thái sử dụng "Sẵn sàng sử dụng" — cùng nguồn và cùng điều kiện với US 3.1.1, nên 1 đơn vị chỉ có thể đang mượn HOẶC đang cấp phát, không thể cả hai). Khác với `EquipmentLoan` (Epic 3.1) vốn có `dueDate`/`returnDate` và chỉ 1 lượt trả duy nhất, `AssetAssignment` **không có hạn trả** và hỗ trợ thu hồi rải rác nhiều lượt: mỗi lượt thu hồi ghi 1 bản ghi vào mảng `revocations` (`AssetAssignmentRevocation`: ngày, lý do, danh sách tài sản + số lượng bị thu hồi lượt đó), đồng thời trừ dần `quantity` và bớt `unitIds` tương ứng ở `items` — dòng tài sản về 0 bị loại khỏi `items`. Trạng thái phiếu (`AssetAssignmentStatus`: Đang cấp phát / Thu hồi một phần / Đã thu hồi) suy ra từ `items.length` sau mỗi lượt thu hồi, không lưu tay.

#### 3.3.1. US 2.3.1 — Tạo phiếu cấp phát

*Là Admin trường (BGH trường), tôi muốn tạo phiếu cấp phát tài sản cho 1 người nhận cụ thể tại 1 Vị trí, để có thể giao tài sản dài hạn và biết rõ ai đang chịu trách nhiệm quản lý.*

**a. BPMN / Process Flow**

| ID# | Bước | Mô tả | Người thực hiện | Ghi chú |
|---|---|---|---|---|
| 1 | Chọn người nhận & vị trí | Nhập Người nhận, Số điện thoại (đều bắt buộc), chọn Vị trí từ danh mục Phòng | Admin trường (BGH trường) | |
| 2 | Chọn tài sản & số lượng | Chọn 1 hoặc nhiều loại tài sản từ dropdown (chỉ hiện loại còn đơn vị "Mới" + "Sẵn sàng sử dụng"), nhập số lượng mỗi loại | Admin trường (BGH trường) | Cùng nguồn dữ liệu với US 3.1.1 — đơn vị đang mượn sẽ không xuất hiện ở đây |
| 3 | Tạo phiếu cấp phát | Nhập Ngày cấp phát, Ghi chú (không bắt buộc), bấm Lưu | Admin trường (BGH trường) | Phiếu tạo xong vào thẳng "Đang cấp phát" — không qua bước duyệt/xác nhận cấp riêng; hệ thống tự chọn đúng N đơn vị cụ thể cho mỗi loại và chuyển các đơn vị đó sang Trạng thái sử dụng "Đang sử dụng" |

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Có ≥ 1 loại tài sản còn đơn vị "Mới" + "Sẵn sàng sử dụng", nhập đủ Người nhận + SĐT hợp lệ + Vị trí + chọn ≥ 1 tài sản + số lượng hợp lệ + Ngày cấp phát | Bấm Lưu | Tạo phiếu mới, trạng thái "Đang cấp phát" ngay; hệ thống chọn đúng N đơn vị đủ điều kiện cho mỗi loại đã chọn, chuyển các đơn vị đó sang Trạng thái sử dụng "Đang sử dụng" — các đơn vị đó không còn xuất hiện trong dropdown chọn tài sản của cả phiếu cấp phát khác lẫn phiếu mượn (US 3.1.1) |
| AC2 | Bỏ trống Người nhận hoặc Số điện thoại | Bấm Lưu | Hệ thống báo lỗi tương ứng ("Vui lòng nhập tên người nhận" / "Vui lòng nhập số điện thoại hợp lệ"), không tạo phiếu |
| AC3 | Chưa chọn Vị trí | Bấm Lưu | Hệ thống báo lỗi "Vui lòng chọn vị trí", không tạo phiếu |
| AC4 | Chưa chọn tài sản nào | Bấm Lưu | Hệ thống báo lỗi "Vui lòng chọn ít nhất một tài sản để cấp phát", không tạo phiếu |
| AC5 | Chọn 1 loại tài sản, nhập số lượng lớn hơn số đơn vị đủ điều kiện ("Mới" + "Sẵn sàng sử dụng") hiện còn | Bấm Lưu | Hệ thống báo lỗi số lượng phải từ 1 đến số lượng còn sẵn, không tạo phiếu |
| AC6 | Người nhận đã có phiếu cấp phát khác đang "Đang cấp phát"/"Thu hồi một phần" | Tạo thêm phiếu cấp phát mới cho cùng người đó | Hệ thống cho phép tạo bình thường — không giới hạn số phiếu đang mở/người nhận (khác BR1 của US 3.1.1) |
| AC7 | Đang xem danh sách phiếu cấp phát | Chọn "Từ ngày" và/hoặc "Đến ngày" (dựa trên Ngày cấp phát) | Danh sách chỉ hiển thị phiếu có Ngày cấp phát nằm trong khoảng đã chọn; để trống 1 trong 2 thì không giới hạn phía đó; kết hợp được với ô tìm kiếm và bộ lọc trạng thái |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Người nhận | text | không trống | Có | Có | |
| 2 | Số điện thoại | text | đúng định dạng SĐT VN (0 + 9–10 số) | Có | Có | Bắt buộc — khác US 3.1.1 (không bắt buộc) |
| 3 | Vị trí | dropdown | nguồn từ danh mục Phòng (US 1.1.1) | Có | Có | |
| 4 | Ngày cấp phát | date | — | Có | Có | Mặc định ngày hiện tại; không có trường hạn trả |
| 5 | Tài sản cấp phát | dropdown multiselect | chỉ liệt kê loại tài sản còn ≥ 1 đơn vị "Mới" + "Sẵn sàng sử dụng"; mỗi loại hiển thị số lượng còn sẵn | Có | Có (≥ 1 loại) | Chọn nhiều loại/phiếu, mỗi loại kèm ô nhập số lượng riêng (1 ≤ số lượng ≤ số còn sẵn) |
| 6 | Ghi chú | textarea | — | Có | Không | |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Tạo phiếu cấp phát | Người nhận và Số điện thoại đều bắt buộc | Khác US 3.1.1 — SĐT người mượn không bắt buộc |
| BR2 | Tạo phiếu thành công | Hệ thống tự chọn N đơn vị đủ điều kiện đầu tiên cho mỗi loại tài sản đã chọn | Không cho Admin trường tự chọn đích danh 1 đơn vị cụ thể — chỉ chọn theo loại + số lượng, giống US 3.1.1 |
| BR3 | Đơn vị đang "Đang sử dụng" (dù đang mượn hay đang cấp phát) | Không xuất hiện trong danh sách chọn của cả 2 luồng (US 2.3.1 và US 3.1.1) | Mượn/Trả và Cấp phát/Thu hồi loại trừ lẫn nhau trên cùng 1 đơn vị |
| BR4 | Tạo phiếu cấp phát mới | Không giới hạn số phiếu đang mở/người nhận | Khác BR1 của US 3.1.1 (tối đa 3 phiếu mượn đang mở/người) — cấp phát là quan hệ dài hạn, không cần giới hạn số lượng phiếu song song |

**e. State Transitions**

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) |
|---|---|---|---|
| *(mới tạo)* | Tạo phiếu cấp phát (Lưu) | Đang cấp phát | Đủ đơn vị "Mới" + "Sẵn sàng sử dụng" theo số lượng yêu cầu |

---

#### 3.3.2. US 2.3.2 — Sửa, xóa và thu hồi tài sản cấp phát

*Là Admin trường (BGH trường), tôi muốn sửa ghi chú/SĐT khi cần, xóa phiếu tạo nhầm, và thu hồi một phần hoặc toàn bộ tài sản trong phiếu khi có điều chuyển, để dữ liệu cấp phát luôn phản ánh đúng thực tế.*

**a. BPMN / Process Flow**

| ID# | Bước | Mô tả | Người thực hiện | Ghi chú |
|---|---|---|---|---|
| 1 | Chọn tài sản & số lượng thu hồi | Mở form "Thu hồi tài sản", form liệt kê từng loại tài sản đang cấp phát trong phiếu kèm số lượng hiện có; mỗi dòng có ô nhập số lượng muốn thu hồi, mặc định = số lượng đang cấp phát | Admin trường (BGH trường) | Admin trường sửa nhỏ lại số lượng nếu chỉ muốn thu hồi một phần |
| 2 | Nhập lý do & xác nhận | Nhập Lý do thu hồi (bắt buộc), bấm "Xác nhận thu hồi" | Admin trường (BGH trường) | |
| 3 | Cập nhật hệ thống | Hệ thống tự chọn đúng N đơn vị cụ thể (trong số đơn vị đang gắn với dòng tài sản đó) để thu hồi, chuyển các đơn vị đó về "Sẵn sàng sử dụng"; trừ số lượng còn lại ở dòng tài sản, dòng về 0 bị ẩn khỏi phiếu; ghi 1 dòng lịch sử thu hồi mới | *(hệ thống)* | Phiếu chuyển "Thu hồi một phần" nếu còn tài sản chưa thu hồi hết, hoặc "Đã thu hồi" nếu hết toàn bộ |
| 4 | Lặp lại nếu cần | Có thể mở lại form thu hồi nhiều lần cho tới khi phiếu về "Đã thu hồi" | Admin trường (BGH trường) | Mỗi lượt lưu 1 dòng lịch sử riêng, xem tại màn xem chi tiết phiếu |

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Phiếu "Đang cấp phát" hoặc "Thu hồi một phần" | Bấm "Thu hồi" | Mở form liệt kê từng dòng tài sản đang cấp phát, mỗi dòng có ô số lượng thu hồi mặc định = số lượng hiện có của dòng đó |
| AC2 | Đang ở form Thu hồi, giữ nguyên số lượng mặc định (= toàn bộ) ở tất cả các dòng, nhập Lý do | Bấm "Xác nhận thu hồi" | Toàn bộ tài sản trong phiếu được thu hồi, các đơn vị liên quan về "Sẵn sàng sử dụng", phiếu chuyển "Đã thu hồi" |
| AC3 | Đang ở form Thu hồi, sửa số lượng thu hồi nhỏ hơn số lượng hiện có ở ít nhất 1 dòng (các dòng khác giữ 0 hoặc cũng thu hồi một phần), nhập Lý do | Bấm "Xác nhận thu hồi" | Chỉ đúng số lượng đã nhập của từng dòng được thu hồi (đơn vị tương ứng về "Sẵn sàng sử dụng"); dòng tài sản giảm đúng số lượng còn lại (không về 0 thì vẫn hiển thị ở phiếu); phiếu chuyển "Thu hồi một phần" |
| AC4 | Đang ở form Thu hồi, để trống Lý do | Bấm "Xác nhận thu hồi" | Hệ thống báo lỗi "Vui lòng nhập lý do thu hồi", không thực hiện thu hồi |
| AC5 | Đang ở form Thu hồi, để số lượng thu hồi = 0 ở toàn bộ các dòng | Bấm "Xác nhận thu hồi" | Hệ thống báo lỗi "Vui lòng nhập số lượng muốn thu hồi cho ít nhất một tài sản", không thực hiện thu hồi |
| AC6 | Phiếu đang "Thu hồi một phần" (đã có ≥ 1 lượt thu hồi trước đó) | Bấm "Thu hồi" tiếp | Form chỉ liệt kê các dòng tài sản còn lại (chưa thu hồi hết), tiếp tục cho thu hồi một phần hoặc toàn bộ phần còn lại |
| AC7 | Phiếu "Đang cấp phát" hoặc "Thu hồi một phần" | Bấm "Sửa ghi chú/SĐT" | Mở lại đúng form tạo phiếu, nhưng chỉ 2 trường Số điện thoại và Ghi chú còn sửa được — Người nhận, Vị trí, Ngày cấp phát và danh sách tài sản bị khóa (disabled), hiển thị dòng ghi chú giải thích |
| AC8 | Đang ở form Sửa, sửa Số điện thoại thành giá trị không hợp lệ | Bấm "Lưu thay đổi" | Hệ thống báo lỗi định dạng SĐT, không lưu |
| AC9 | Phiếu "Đang cấp phát" (chưa có lượt thu hồi nào) | Bấm "Xóa phiếu", xác nhận trong hộp thoại | Phiếu bị xóa hẳn khỏi danh sách; toàn bộ đơn vị đã gắn với phiếu được giải phóng về "Sẵn sàng sử dụng" |
| AC10 | Phiếu "Thu hồi một phần" hoặc "Đã thu hồi" | Mở danh sách thao tác | Nút "Xóa phiếu" không hiển thị — phiếu đã có giao dịch thu hồi thật, không xóa được nữa |
| AC11 | Phiếu "Đã thu hồi" | Mở danh sách thao tác | Chỉ còn nút "Xem chi tiết" — không còn Sửa/Thu hồi/Xóa |
| AC12 | Phiếu có ≥ 1 lượt thu hồi | Mở "Xem chi tiết" | Hiển thị section "Lịch sử thu hồi" liệt kê từng lượt (mới nhất trước): ngày thu hồi, tổng số đơn vị thu hồi lượt đó, lý do, danh sách tài sản + số lượng thu hồi trong lượt đó |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Form "Thu hồi tài sản" — danh sách dòng tài sản | list | mỗi dòng hiển thị tên, mã, số lượng hiện có | — | — | Chỉ liệt kê dòng còn `quantity > 0` |
| 2 | Ô số lượng thu hồi (mỗi dòng) | number | 0 ≤ số lượng ≤ số lượng hiện có của dòng | Có | Không (mặc định = số lượng hiện có) | Sửa nhỏ lại nếu chỉ muốn thu hồi một phần |
| 3 | Lý do thu hồi | textarea | không trống | Có | Có | |
| 4 | Nút "Xác nhận thu hồi" | button | | — | — | Tô màu cam (khác nút Lưu chính màu xanh dương của hệ thống) |
| 5 | Form "Sửa phiếu cấp phát" | drawer | dùng chung giao diện với form Tạo (US 2.3.1) | — | — | Người nhận/Vị trí/Ngày cấp phát/danh sách tài sản disabled; chỉ SĐT + Ghi chú enable |
| 6 | Section "Lịch sử thu hồi" (trong Xem chi tiết) | list | — | Không | — | Mỗi mục: ngày, tổng số đơn vị, lý do, danh sách tài sản + số lượng của lượt đó — sắp xếp mới nhất trước |
| 7 | Cột "Ngày thu hồi" (bảng danh sách phiếu) | display | — | Không | — | Hiển thị ngày của lượt thu hồi gần nhất (`revocations.at(-1)`), "—" nếu chưa thu hồi lần nào |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Thu hồi một hoặc nhiều dòng tài sản trong 1 lượt | Hệ thống tự chọn N đơn vị đủ điều kiện trong số `unitIds` đang gắn với dòng đó (không cho chọn đích danh mã đơn vị) | Cùng triết lý với BR2 của US 2.3.1 — chỉ chọn theo loại + số lượng |
| BR2 | Dòng tài sản bị thu hồi hết (`quantity` về 0) | Loại khỏi mảng `items` của phiếu, không còn hiển thị ở bảng "Tài sản đang cấp phát" | Vẫn còn trong lịch sử thu hồi (`revocations`) để tra cứu |
| BR3 | Mọi dòng tài sản của phiếu đều đã về 0 sau 1 lượt thu hồi | Trạng thái phiếu chuyển "Đã thu hồi" | |
| BR4 | Còn ≥ 1 dòng tài sản chưa thu hồi hết sau 1 lượt thu hồi | Trạng thái phiếu chuyển "Thu hồi một phần" | |
| BR5 | Phiếu đã có ≥ 1 lượt thu hồi (trạng thái "Thu hồi một phần" hoặc "Đã thu hồi") | Không cho Xóa phiếu nữa | Nhất quán nguyên tắc không xóa dữ liệu đã có hiệu lực/giao dịch thật (Project Brief mục 5.2) |
| BR6 | Phiếu "Đang cấp phát" hoặc "Thu hồi một phần" | Vẫn cho Sửa Số điện thoại/Ghi chú | Phần tài sản còn lại vẫn đang cấp phát thật, thông tin liên hệ có thể cần cập nhật |
| BR7 | Phiếu "Đã thu hồi" | Không cho Sửa/Xóa/Thu hồi thêm | Đã đóng hoàn toàn |

**e. State Transitions**

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) |
|---|---|---|---|
| Đang cấp phát | Thu hồi toàn bộ số lượng của mọi dòng trong 1 lượt | Đã thu hồi | Nhập Lý do; ≥ 1 dòng có số lượng thu hồi > 0 |
| Đang cấp phát | Thu hồi một phần số lượng (còn ≥ 1 dòng chưa hết) | Thu hồi một phần | Nhập Lý do; ≥ 1 dòng có số lượng thu hồi > 0 |
| Thu hồi một phần | Thu hồi hết phần còn lại | Đã thu hồi | Nhập Lý do |
| Thu hồi một phần | Thu hồi thêm nhưng vẫn còn dòng chưa hết | Thu hồi một phần | Nhập Lý do |
| Đang cấp phát | Xóa phiếu | *(xóa khỏi hệ thống)* | Chưa có lượt thu hồi nào |

---

## 4. Theme III: Quản lý Mượn / Trả Thiết bị

### 4.1. Epic 3.1: Phiếu Mượn / Trả

> Mô hình dữ liệu: 1 **Phiếu mượn** (`EquipmentLoan`) gồm N dòng thiết bị (`EquipmentLoanItem`: mã tài sản, tên, số lượng) — mỗi dòng khi tạo phiếu được hệ thống gán sẵn danh sách `unitIds` (đúng N `AssetUnit.id` cụ thể, chọn tự động trong số đơn vị đang tình trạng "Mới" + trạng thái sử dụng "Sẵn sàng sử dụng"). Tạo phiếu và ghi nhận trả/báo mất thao tác trực tiếp lên `usageHistory` của đúng các đơn vị đó (US 2.1.1 note ở đầu Epic 2.1) — không qua bước duyệt/xác nhận cấp riêng.

#### 4.1.1. US 3.1.1 — Tạo phiếu mượn thiết bị

*Là Admin trường (BGH trường), tôi muốn tạo phiếu mượn thiết bị (máy chiếu, dụng cụ thí nghiệm...) theo yêu cầu của Giáo viên/Học sinh, để có thể phục vụ hoạt động giảng dạy.*

**a. BPMN / Process Flow**

| ID# | Bước | Mô tả | Người thực hiện | Ghi chú |
|---|---|---|---|---|
| 1 | Tiếp nhận yêu cầu mượn | Giáo viên/Học sinh báo nhu cầu mượn thiết bị | *(ngoài hệ thống)* | |
| 2 | Chọn thiết bị & số lượng | Chọn 1 hoặc nhiều loại tài sản từ dropdown (chỉ hiện loại còn đơn vị "Mới" + "Sẵn sàng sử dụng"), nhập số lượng mỗi loại | Admin trường (BGH trường) | |
| 3 | Tạo phiếu mượn | Nhập người mượn, SĐT (nếu có), mục đích, ngày mượn/hẹn trả, bấm Lưu | Admin trường (BGH trường) | Phiếu tạo xong vào thẳng "Đang mượn" — không có bước xác nhận cấp riêng; hệ thống tự chọn đúng N đơn vị cụ thể cho mỗi loại và chuyển các đơn vị đó sang Trạng thái sử dụng "Đang sử dụng" |

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Có ≥ 1 loại tài sản còn đơn vị "Mới" + "Sẵn sàng sử dụng", nhập đủ Người mượn + chọn ≥ 1 thiết bị + số lượng hợp lệ + ngày mượn/hẹn trả hợp lệ | Bấm Lưu | Tạo phiếu mới, trạng thái "Đang mượn" ngay; hệ thống chọn đúng N đơn vị đủ điều kiện cho mỗi loại đã chọn, chuyển các đơn vị đó sang Trạng thái sử dụng "Đang sử dụng" — các đơn vị đó không còn xuất hiện trong dropdown chọn thiết bị của phiếu mượn khác |
| AC2 | Người yêu cầu (Giáo viên/Học sinh, theo tên) đã có 3 phiếu mượn đang mở ("Đang mượn"/"Quá hạn") | Tạo thêm phiếu mượn mới cho cùng người đó | Hệ thống từ chối tạo phiếu, báo lỗi vượt giới hạn 3 phiếu đang mở/người (BR1) |
| AC3 | Phiếu mượn đang mở quá 3 ngày chưa trả | Không có hành động nào | Phiếu tự chuyển hiển thị trạng thái "Quá hạn"; hiển thị mức ưu tiên cao/nổi bật trên widget Cảnh báo & Nhắc nhở (US 0.1.4) |
| AC4 | Chọn 1 loại tài sản, nhập số lượng lớn hơn số đơn vị đủ điều kiện ("Mới" + "Sẵn sàng sử dụng") hiện còn | Bấm Lưu | Hệ thống báo lỗi số lượng phải từ 1 đến số lượng còn sẵn, không tạo phiếu |
| AC5 | Người yêu cầu là Học sinh | Tạo phiếu mượn | Hệ thống cho phép tạo giống Giáo viên; giới hạn cụ thể theo quy định nội bộ do Admin trường tự áp dụng khi tiếp nhận yêu cầu (không có ràng buộc hệ thống riêng cho Học sinh) |
| AC6 | Đang xem danh sách phiếu mượn | Chọn "Từ ngày" và/hoặc "Đến ngày" (dựa trên Ngày mượn) | Danh sách chỉ hiển thị phiếu có Ngày mượn nằm trong khoảng đã chọn; để trống 1 trong 2 thì không giới hạn phía đó; kết hợp được với ô tìm kiếm và bộ lọc trạng thái |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Người mượn (Giáo viên/Học sinh) | text | không trống | Có | Có | Ghi tên để tra cứu và giới hạn BR1 |
| 2 | Số điện thoại | text | đúng định dạng SĐT VN (0 + 9–10 số) nếu có nhập | Có | Không | |
| 3 | Tài sản mượn | dropdown multiselect | chỉ liệt kê loại tài sản còn ≥ 1 đơn vị "Mới" + "Sẵn sàng sử dụng"; mỗi loại hiển thị số lượng còn sẵn | Có | Có (≥ 1 loại) | Chọn nhiều loại/phiếu, mỗi loại kèm ô nhập số lượng riêng (1 ≤ số lượng ≤ số còn sẵn) |
| 4 | Mục đích mượn | textarea | — | Có | Không | |
| 5 | Ngày mượn, hạn trả | date | hạn trả ≥ ngày mượn | Có | Có | |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Người mượn đã có 3 phiếu đang mở ("Đang mượn"/"Quá hạn") | Từ chối tạo thêm phiếu mới | Tối đa 3 phiếu mượn đang mở/người; chỉ áp dụng khi tạo mới, không áp dụng khi sửa phiếu đã có |
| BR2 | Phiếu mượn quá hạn > 3 ngày | Tự động nâng mức cảnh báo nổi bật trên Dashboard | Không escalate cho vai trò khác — chỉ 1 vai trò |
| BR3 | Tạo phiếu thành công | Hệ thống tự chọn N đơn vị đủ điều kiện đầu tiên cho mỗi loại tài sản đã chọn | Không cho Admin trường tự chọn đích danh 1 đơn vị cụ thể (mã đơn vị/seri) — chỉ chọn theo loại + số lượng |

**e. State Transitions**

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) |
|---|---|---|---|
| *(mới tạo)* | Tạo phiếu mượn (Lưu) | Đang mượn | Đủ đơn vị "Mới" + "Sẵn sàng sử dụng" theo số lượng yêu cầu; chưa vượt giới hạn 3 phiếu mở/người |
| Đang mượn | Quá 3 ngày chưa trả (tự động) | Quá hạn | |
| Đang mượn / Quá hạn | Ghi nhận trả (US 3.1.2) | Đã trả | |
| Đang mượn / Quá hạn | Báo mất (US 3.1.2) | Mất | |

---

#### 4.1.2. US 3.1.2 — Ghi nhận trả thiết bị

*Là Admin trường (BGH trường), tôi muốn ghi nhận khi thiết bị được trả lại, để có thể cập nhật trạng thái sử dụng của đơn vị và đóng phiếu mượn.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Phiếu "Đang mượn"/"Quá hạn" | Bấm "Ghi nhận trả", xác nhận trong hộp thoại | Phiếu chuyển "Đã trả", ngày trả = hôm nay; toàn bộ đơn vị (`unitIds`) trong phiếu tự chuyển lại Trạng thái sử dụng "Sẵn sàng sử dụng" |
| AC2 | Phiếu "Đang mượn"/"Quá hạn", thiết bị trả về bị hỏng | Bấm "Ghi nhận trả" | Phiếu chuyển "Đã trả" và đơn vị về "Sẵn sàng sử dụng" như AC1; hệ thống **không** tự động đổi Tình trạng tài sản hay tạo yêu cầu sửa chữa — Admin trường tự vào US 2.1.3 đổi tình trạng đơn vị sang "Hỏng" rồi tự tạo yêu cầu sửa chữa (US 4.1.1) nếu cần |
| AC3 | Phiếu "Đang mượn"/"Quá hạn", thiết bị không được trả | Bấm "Báo mất", nhập ghi chú xử lý bồi thường | Phiếu chuyển "Mất"; toàn bộ đơn vị trong phiếu cũng tự chuyển lại "Sẵn sàng sử dụng" (giải phóng khỏi phiếu mượn) để Admin trường tiếp tục tự đổi Tình trạng tài sản sang "Mất" (US 2.1.3) và ghi log xử lý bồi thường ngoài hệ thống |
| AC4 | Phiếu đã ở trạng thái "Đã trả"/"Mất" | Thử ghi nhận trả hoặc báo mất lần nữa | Hệ thống không hiển thị lại nút thao tác cho phiếu đã đóng |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Hộp thoại "Ghi nhận trả" | confirmation dialog | — | — | — | Xác nhận đã nhận lại thiết bị từ người mượn; không có lựa chọn tình trạng khi trả |
| 2 | Hộp thoại "Báo mất" | confirmation dialog + textarea | ghi chú không bắt buộc | Có | Không | Ghi chú xử lý bồi thường |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Ghi nhận trả (bình thường hoặc báo mất) | Đóng bản ghi `usageHistory` đang mở (gán `returnDate` = hôm nay) của từng đơn vị trong phiếu → Trạng thái sử dụng đơn vị về "Sẵn sàng sử dụng" | Áp dụng như nhau cho cả "Đã trả" và "Mất" — khác biệt duy nhất là trạng thái phiếu |
| BR2 | Trả về bị hỏng / Báo mất | Không tự động đổi Tình trạng tài sản, không tự tạo yêu cầu sửa chữa | Admin trường tự thao tác thủ công qua US 2.1.3 (đổi tình trạng) và US 4.1.1 (tạo yêu cầu sửa chữa) nếu cần |

**e. State Transitions**

*(xem bảng đầy đủ tại US 3.1.1)*

---

## 5. Theme IV: Sửa chữa / Bảo trì

### 5.1. Epic 4.1: Sửa chữa / Bảo trì

#### 5.1.1. US 4.1.1 — Tạo và xử lý yêu cầu sửa chữa/bảo trì

*Là Admin trường (BGH trường), tôi muốn tạo yêu cầu Sửa chữa (khi nhận báo hỏng tài sản/thiết bị) hoặc Bảo trì (chủ động, cho tài sản bất kỳ không cần đang hỏng), ghi nhận người xử lý ngay khi tạo, tiếp nhận để chuyển sang xử lý và theo dõi tới khi hoàn thành, để có thể xử lý kịp thời và chủ động phòng ngừa hỏng hóc trước khi ảnh hưởng đến dạy học.*

**a. BPMN / Process Flow**

| ID# | Bước | Mô tả | Người thực hiện | Ghi chú |
|---|---|---|---|---|
| 1 | Phát sinh nhu cầu | Sửa chữa: Giáo viên/Học sinh báo hỏng qua điện thoại/gặp trực tiếp, hoặc Admin trường tự phát hiện. Bảo trì: Admin trường chủ động lên kế hoạch bảo trì phòng ngừa | Admin trường (BGH trường) | |
| 2 | Chọn Loại yêu cầu | Chọn "Sửa chữa" hoặc "Bảo trì" — quyết định điều kiện lọc tài sản và nhãn mô tả ở bước 3 | Admin trường (BGH trường) | Trường đầu tiên trong form |
| 3 | Tạo yêu cầu | Chọn tài sản (Sửa chữa: chỉ tài sản đang Hỏng; Bảo trì: tài sản bất kỳ), số lượng, mức ưu tiên, mô tả sự cố/lý do bảo trì, người xử lý (+ SĐT tùy chọn), đính kèm ảnh (nếu có) | Admin trường (BGH trường) | Không áp dụng cho Phòng — chỉ Tài sản/Thiết bị |
| 4 | Tiếp nhận | Xác nhận tiếp nhận xử lý, dùng luôn người xử lý đã ghi nhận lúc tạo | Admin trường (BGH trường) | Không có bước "Phân công" tách riêng, không có tài khoản riêng cho người xử lý |
| 5 | Xác nhận hoàn thành | Đánh dấu hoàn thành, ghi nhận chi phí | Admin trường (BGH trường) | |
| 6 | Xóa | Xóa hẳn yêu cầu khỏi danh sách (áp dụng mọi trạng thái) | Admin trường (BGH trường) | Có dialog xác nhận trước khi xóa |

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Đang tạo yêu cầu, chưa chọn Loại yêu cầu | Mở form tạo mới | Loại yêu cầu mặc định "Sửa chữa"; đổi sang "Bảo trì" sẽ reset lại tài sản/số lượng đã chọn (nếu có) vì điều kiện lọc khác nhau |
| AC2 | Loại yêu cầu = "Sửa chữa" | Mở dropdown chọn tài sản | Chỉ hiển thị tài sản đang có ít nhất 1 đơn vị Tình trạng "Hỏng" (US 2.1.3), kèm số lượng đang hỏng của từng tài sản |
| AC3 | Loại yêu cầu = "Bảo trì" | Mở dropdown chọn tài sản | Hiển thị toàn bộ tài sản trong danh mục (không cần đang Hỏng), kèm tổng số lượng của từng tài sản |
| AC4 | Đã chọn 1 tài sản (ở 1 trong 2 loại) | Hệ thống điền Số lượng | Tự động điền bằng số lượng đang Hỏng (Sửa chữa) hoặc tổng số lượng tài sản (Bảo trì); Admin trường có thể sửa giảm nhưng không được nhập vượt quá giới hạn tương ứng |
| AC5 | Bỏ trống Người xử lý | Bấm "Tạo yêu cầu" | Chặn submit, báo lỗi yêu cầu nhập Người xử lý |
| AC6 | Bỏ trống Số điện thoại người xử lý | Bấm "Tạo yêu cầu" | Cho phép submit bình thường (không bắt buộc); nếu có nhập thì phải đúng định dạng số điện thoại |
| AC7 | Yêu cầu đang ở trạng thái "Mới" | Bấm "Tiếp nhận" | Sau xác nhận, trạng thái chuyển "Đang xử lý" ngay, không cần nhập lại thông tin người xử lý |
| AC8 | Yêu cầu đã "Hoàn thành" | Ghi nhận chi phí | Chi phí được lưu, dùng cho báo cáo US 7.1.2 |
| AC9 | Yêu cầu ở bất kỳ trạng thái nào | Bấm "Xem chi tiết" | Mở modal hiển thị đầy đủ: loại yêu cầu, tài sản, số lượng, mức ưu tiên, mô tả sự cố/lý do bảo trì, người xử lý, SĐT, chi phí, trạng thái, ngày tạo, danh sách ảnh đính kèm (xem/mở từng ảnh) |
| AC10 | Yêu cầu ở bất kỳ trạng thái nào | Bấm "Xóa" và xác nhận | Yêu cầu bị xóa hẳn khỏi danh sách |
| AC11 | Đang xem danh sách yêu cầu | Chọn bộ lọc "Loại" (Sửa chữa/Bảo trì) | Danh sách chỉ hiển thị các yêu cầu đúng loại đã chọn, kết hợp được với bộ lọc Trạng thái và Mức ưu tiên |
| AC12 | Đang xem danh sách yêu cầu | Chọn "Từ ngày" và/hoặc "Đến ngày" (dựa trên Ngày tạo) | Danh sách chỉ hiển thị yêu cầu có Ngày tạo nằm trong khoảng đã chọn; để trống 1 trong 2 thì không giới hạn phía đó; kết hợp được với các bộ lọc còn lại |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Loại yêu cầu | radio | Sửa chữa / Bảo trì | Có | Có | Chọn đầu tiên trong form, quyết định field #2, #3, #6 bên dưới |
| 2 | Tài sản cần sửa chữa/bảo trì | dropdown | Sửa chữa: chỉ liệt kê tài sản đang có đơn vị Tình trạng "Hỏng" (nguồn US 2.1.1). Bảo trì: liệt kê toàn bộ tài sản | Có | Có | Sửa chữa hiển thị kèm số lượng đang hỏng; Bảo trì hiển thị kèm tổng số lượng |
| 3 | Số lượng | number | Sửa chữa: 1 ≤ x ≤ số lượng đang Hỏng của tài sản đã chọn. Bảo trì: 1 ≤ x ≤ tổng số lượng của tài sản đã chọn | Có | Có | Tự động điền bằng giới hạn tối đa khi chọn tài sản |
| 4 | Mức ưu tiên | dropdown | Bình thường / Khẩn cấp | Có | Có | Dùng chung cho cả 2 loại — chỉ để phân loại/lọc, không kích hoạt SLA hay cảnh báo tự động |
| 5 | Mô tả sự cố / Lý do bảo trì | textarea | Không rỗng | Có | Có | Nhãn đổi động theo Loại yêu cầu: "Mô tả sự cố" (Sửa chữa) / "Lý do bảo trì" (Bảo trì) |
| 6 | Người xử lý | text | Không rỗng | Có | Có | Ghi nhận ngay lúc tạo, không tách bước "Phân công" riêng |
| 7 | Số điện thoại người xử lý | text | Đúng định dạng số điện thoại nếu có nhập | Có | Không | |
| 8 | Đính kèm ảnh | file upload | ≤ 5 ảnh, ≤ 5MB/ảnh, chỉ nhận định dạng ảnh | Có | Không | Dùng chung cho cả 2 loại |
| 9 | Chi phí | number | ≥ 0 | Có | Không | Nhập khi hoàn thành, dùng chung cho cả 2 loại |
| 10 | Mã yêu cầu | text (tự sinh) | Định dạng `SC-{năm-tháng}-seq` | Không | — | Dùng chung 1 prefix cho cả Sửa chữa và Bảo trì, không phân biệt |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Loại yêu cầu = "Sửa chữa" và tài sản không còn đơn vị nào Tình trạng "Hỏng" | Không xuất hiện trong dropdown chọn tài sản | Áp dụng cả khi tạo mới và sửa yêu cầu; không áp dụng cho Bảo trì |
| BR2 | Số lượng nhập lớn hơn giới hạn tối đa (số lượng đang Hỏng nếu Sửa chữa, tổng số lượng tài sản nếu Bảo trì) | Chặn submit, báo lỗi | Giới hạn tính tại thời điểm chọn tài sản trong form, theo đúng Loại yêu cầu đang chọn |
| BR3 | Đổi Loại yêu cầu khi đang có tài sản/số lượng đã chọn | Reset lại Tài sản và Số lượng về rỗng | Vì 2 loại có tập tài sản hợp lệ khác nhau, tránh giữ lựa chọn không còn hợp lệ |

**e. State Transitions**

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) |
|---|---|---|---|
| *(mới tạo)* | Tạo yêu cầu | Mới | Đã chọn Loại yêu cầu + tài sản hợp lệ theo loại đó, nhập Người xử lý |
| Mới | Tiếp nhận | Đang xử lý | |
| Đang xử lý | Xác nhận hoàn thành | Hoàn thành | Đã ghi nhận chi phí |
| Bất kỳ | Xóa | *(xóa khỏi danh sách)* | Đã xác nhận qua dialog |

> **Đã bỏ khỏi phạm vi (so với bản trước):** Epic 4.2 (Bảo trì Định kỳ) và US 4.2.1 — gộp hẳn vào US 4.1.1 làm 1 trong 2 giá trị của "Loại yêu cầu"; cơ chế lập lịch định kỳ tự động (Tần suất Tháng/Quý/6 tháng/Năm, Ngày đến hạn, tự tính trạng thái Sắp đến hạn/Đến hạn/Quá hạn, nhắc trước 7 ngày trên widget Cảnh báo — US 0.1.4) — Bảo trì giờ tạo thủ công từng đợt như Sửa chữa, không còn tự sinh theo lịch; đối tượng "Phòng" cho Bảo trì định kỳ — module chỉ còn áp dụng cho Tài sản/Thiết bị; SLA "Khẩn cấp phải xử lý trong 2 tiếng" và cảnh báo tự động sau 3 ngày không xử lý — chưa triển khai trong code hiện tại; trạng thái trung gian "Đã phân công" — gộp vào bước Tiếp nhận; đánh giá sao sau hoàn thành (US 4.1.2 cũ) — đã xóa hẳn khỏi tài liệu.

---

## 6. Theme V: Mua sắm / Nhập kho

### 6.1. Epic 5.1: Kế hoạch Mua sắm

#### 6.1.1. US 5.1.1 — Lập kế hoạch mua sắm đầu năm học

*Là Admin trường (BGH trường), tôi muốn tổng hợp nhu cầu mua sắm từ các bộ phận theo từng loại/tài sản cụ thể, để có thể lập kế hoạch nhiều hạng mục và tự phê duyệt.*

**a. BPMN / Process Flow**

| ID# | Bước | Mô tả | Người thực hiện | Ghi chú |
|---|---|---|---|---|
| 1 | Tiếp nhận đề xuất | Các bộ phận gửi nhu cầu mua sắm (loại tài sản, tài sản cụ thể, số lượng) | Các bộ phận đề xuất → Admin trường (BGH trường) | Có thể ngoài hệ thống hoặc form nội bộ |
| 2 | Tạo kế hoạch | Nhập Bộ phận đề xuất, Ngày đề xuất; chọn Loại tài sản rồi chọn Tài sản thuộc các loại đó, nhập Số lượng và Dự toán cho từng tài sản | Admin trường (BGH trường) | Form dạng drawer 1/2 màn hình; mã kế hoạch tự sinh; 1 kế hoạch có thể gồm nhiều dòng tài sản |
| 3 | Tự phê duyệt | Duyệt toàn bộ / một phần (sửa lại Số lượng và Dự toán duyệt từng dòng) / từ chối kèm lý do | Admin trường (BGH trường) | Không qua BGH riêng |
| 4 | Xem chi tiết | Xem đầy đủ thông tin kế hoạch và bảng tài sản (số lượng, dự toán, tổng cộng) | Admin trường (BGH trường) | Áp dụng mọi trạng thái |
| 5 | Xuất Excel | Xuất danh sách kế hoạch (theo bộ lọc hiện tại) | Admin trường (BGH trường) | Mỗi dòng tài sản trong kế hoạch xuất thành 1 hàng Excel |

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Đang tạo kế hoạch, chưa chọn Loại tài sản nào | Mở dropdown "Tài sản cần mua" | Dropdown tài sản chưa hiển thị — phải chọn ít nhất 1 Loại tài sản trước |
| AC2 | Đã chọn ≥ 1 Loại tài sản | Mở dropdown "Tài sản cần mua" | Chỉ hiển thị tài sản thuộc các loại đã chọn (lọc gộp theo mọi loại đã tick) |
| AC3 | Bỏ tick 1 Loại tài sản đã chọn (loại đó đang có tài sản trong danh sách dòng) | Xác nhận bỏ chọn | Các dòng tài sản thuộc loại đó bị loại khỏi danh sách dòng đang nhập |
| AC4 | Bỏ trống Bộ phận đề xuất, Ngày đề xuất, hoặc chưa chọn tài sản nào | Bấm "Thêm kế hoạch" | Chặn submit, báo lỗi tương ứng |
| AC5 | Đã nhập đủ Bộ phận đề xuất, Ngày đề xuất, ≥ 1 dòng tài sản với Số lượng > 0 | Bấm "Thêm kế hoạch" | Kế hoạch được tạo ở trạng thái "Chờ duyệt", mã kế hoạch tự sinh dạng `MS-{năm}-seq` |
| AC6 | Kế hoạch "Chờ duyệt" | Duyệt toàn bộ | Kế hoạch chuyển "Đã duyệt toàn bộ", giữ nguyên Số lượng/Dự toán đề xuất, sẵn sàng làm đầu vào cho US 5.2.1 |
| AC7 | Kế hoạch "Chờ duyệt" | Duyệt một phần | Mở drawer liệt kê lại từng dòng tài sản trong kế hoạch kèm Số lượng/Dự toán đề xuất ban đầu để đối chiếu |
| AC8 | Đang ở drawer Duyệt một phần | Sửa Số lượng duyệt của 1 dòng vượt quá Số lượng đề xuất ban đầu của dòng đó | Chặn xác nhận, báo lỗi giới hạn theo dòng đó |
| AC9 | Đang ở drawer Duyệt một phần, đã sửa Số lượng/Dự toán duyệt hợp lệ cho các dòng | Bấm "Duyệt một phần" | Kế hoạch chuyển "Đã duyệt một phần", các dòng tài sản của kế hoạch được cập nhật theo đúng Số lượng/Dự toán vừa duyệt (không giữ số liệu đề xuất cũ) |
| AC10 | Kế hoạch "Chờ duyệt" | Từ chối, không nhập lý do | Hệ thống bắt buộc nhập lý do trước khi lưu |
| AC11 | Kế hoạch "Chờ duyệt" | Từ chối kèm lý do | Kế hoạch chuyển "Từ chối" |
| AC12 | Kế hoạch ở bất kỳ trạng thái nào | Bấm "Xem chi tiết" | Mở drawer hiển thị đầy đủ Bộ phận đề xuất, Ngày đề xuất, bảng tài sản (tên, mã, loại, số lượng, dự toán, tổng cộng), Ghi chú |
| AC13 | Đang xem danh sách kế hoạch | Chọn "Từ ngày" và/hoặc "Đến ngày" (dựa trên Ngày đề xuất) | Danh sách chỉ hiển thị kế hoạch có Ngày đề xuất nằm trong khoảng đã chọn; để trống 1 trong 2 thì không giới hạn phía đó; kết hợp được với ô tìm kiếm và bộ lọc trạng thái |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Mã kế hoạch | *(ẩn khỏi form)* | — | Không | — | Tự sinh dạng `MS-{năm}-seq`, hệ thống ngầm hiểu, không hiển thị cho người dùng nhập |
| 2 | Bộ phận đề xuất | text | Không rỗng | Có | Có | |
| 3 | Ngày đề xuất | date | — | Có | Có | |
| 4 | Loại tài sản | dropdown (multi-select, checkbox) | Nguồn từ danh mục Loại tài sản đang "Đang dùng" (US 2.0.x) | Có | Có (ít nhất 1) | Chọn xong mới hiện bước chọn Tài sản |
| 5 | Tài sản cần mua | dropdown (multi-select, checkbox) | Chỉ liệt kê tài sản thuộc các Loại tài sản đã chọn ở #4 | Có | Có (ít nhất 1) | Lọc gộp theo mọi loại đã tick |
| 6 | Danh sách dòng tài sản đã chọn | table (multi-row) | Số lượng ≥ 1 | Có | Có | Mỗi dòng: tên/mã/loại tài sản, Số lượng, Dự toán (VND); hiển thị Tổng SL và Tổng dự toán |
| 7 | Ghi chú | textarea | — | Có | Không | |
| 8 | Drawer "Duyệt một phần" — Số lượng duyệt | number/dòng | 0 ≤ x ≤ Số lượng đề xuất của dòng đó | Có | Có | Mặc định = Số lượng đề xuất |
| 9 | Drawer "Duyệt một phần" — Dự toán duyệt | number/dòng | ≥ 0 | Có | Có | Mặc định = Dự toán đề xuất |
| 10 | Drawer "Duyệt một phần" — Ghi chú lý do điều chỉnh | textarea | — | Có | Không | |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Admin trường duyệt kế hoạch | Có thể duyệt toàn bộ / một phần (sửa số lượng + dự toán từng dòng) / từ chối kèm lý do | Không qua bước duyệt cấp trên riêng |
| BR2 | Duyệt một phần | Số lượng duyệt của mỗi dòng không được vượt quá Số lượng đề xuất ban đầu của dòng đó | Kiểm tra độc lập theo từng dòng tài sản, không theo tổng kế hoạch |
| BR3 | Kế hoạch "Đã duyệt một phần" | Danh sách tài sản của kế hoạch (dùng làm đầu vào nhập kho US 5.2.1) lấy theo đúng Số lượng/Dự toán đã duyệt, không phải số liệu đề xuất ban đầu | |

**e. State Transitions**

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) |
|---|---|---|---|
| *(mới tạo)* | Tổng hợp đề xuất | Chờ duyệt | Đã nhập Bộ phận đề xuất, Ngày đề xuất, ≥ 1 dòng tài sản hợp lệ |
| Chờ duyệt | Duyệt toàn bộ | Đã duyệt toàn bộ | |
| Chờ duyệt | Duyệt một phần | Đã duyệt một phần | Số lượng duyệt mỗi dòng ≤ số lượng đề xuất dòng đó |
| Chờ duyệt | Từ chối | Từ chối | Có lý do |

> **Đã bỏ khỏi phạm vi (so với bản trước):** trường "Năm học" riêng (thay bằng mã kế hoạch tự sinh theo năm); nhập tay Mã kế hoạch; mô hình 1 kế hoạch = 1 hạng mục duy nhất (nay là nhiều dòng tài sản/kế hoạch); "Duyệt một phần" theo kiểu chọn/bỏ chọn từng hạng mục nguyên vẹn — nay là sửa số lượng/dự toán duyệt theo từng dòng; xuất PDF (đổi thành xuất Excel, khớp với các màn khác trong module); badge trạng thái có icon (nay chỉ còn nền màu + chữ).

---

### 6.2. Epic 5.2: Nhập kho

#### 6.2.1. US 5.2.1 — Tạo phiếu nhập kho

*Là Admin trường (BGH trường), tôi muốn tạo phiếu nhập kho liên kết đúng phần còn thiếu của kế hoạch mua sắm đã duyệt, để có thể cập nhật tài sản vào hệ thống kịp thời kể cả khi nhà cung cấp giao hàng nhiều đợt.*

**a. BPMN / Process Flow**

| ID# | Bước | Mô tả | Người thực hiện | Ghi chú |
|---|---|---|---|---|
| 1 | Chọn kế hoạch | Chọn 1 kế hoạch đang "Đã duyệt toàn bộ"/"Đã duyệt một phần" và còn tài sản chưa nhập đủ | Admin trường (BGH trường) | Dropdown chỉ liệt kê kế hoạch còn số lượng còn lại > 0 ở ít nhất 1 tài sản |
| 2 | Nhập thông tin phiếu | Hệ thống tự sinh danh sách tài sản còn lại (số lượng mặc định = số lượng còn lại); nhập Nhà cung cấp, Ngày nhập, Đơn giá từng tài sản, Số hóa đơn | Admin trường (BGH trường) | Form dạng drawer 1/2 màn hình; mã phiếu tự sinh; Thành tiền và Tổng tiền tự tính |
| 3 | Đính kèm chứng từ | Tải lên hóa đơn, hình ảnh bàn giao... (cho phép nhiều file) | Admin trường (BGH trường) | Không bắt buộc |
| 4 | Ghi nhận | Bấm "Ghi nhận phiếu" | Admin trường (BGH trường) | Tạo phiếu là ghi nhận ngay — không qua bước nháp; tự động tạo tài sản mới (US 2.1.2) |
| 5 | Hủy phiếu | Hủy 1 phiếu đã ghi nhận khi phát hiện sai sót | Admin trường (BGH trường) | Số lượng của phiếu được trả lại cho kế hoạch để nhập bù ở phiếu khác |
| 6 | Xem chi tiết | Xem đầy đủ thông tin phiếu, bảng tài sản, file đính kèm | Admin trường (BGH trường) | Áp dụng mọi trạng thái |

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Chưa có kế hoạch nào "Đã duyệt toàn bộ"/"Đã duyệt một phần" còn tài sản chưa nhập đủ | Mở dropdown "Mã kế hoạch mua sắm" | Hiển thị thông báo không có kế hoạch nào còn tài sản chưa nhập kho; không thể chọn |
| AC2 | Có kế hoạch đã duyệt, còn tài sản chưa nhập đủ | Mở dropdown "Mã kế hoạch mua sắm" | Chỉ hiển thị các kế hoạch đó; kế hoạch đã nhập đủ 100% mọi tài sản không xuất hiện |
| AC3 | Đã chọn 1 kế hoạch | Hệ thống nạp danh sách dòng | Chỉ hiển thị tài sản còn số lượng chưa nhập > 0 (tài sản đã nhập đủ bị loại khỏi danh sách); Số lượng mặc định mỗi dòng = số lượng còn lại của tài sản đó |
| AC4 | Đang nhập số lượng 1 dòng tài sản | Nhập số lượng vượt quá số lượng còn lại của tài sản đó trong kế hoạch | Chặn submit, báo lỗi kèm số lượng còn lại tối đa |
| AC5 | Đã nhập đủ Nhà cung cấp và Đơn giá cho mọi dòng | Bấm "Ghi nhận phiếu" | Phiếu được tạo ở trạng thái "Đã ghi nhận" ngay (không qua Nháp), mã phiếu tự sinh dạng `NK-{YYMM}-seq`, tự động tạo tài sản mới tương ứng (US 2.1.2) |
| AC6 | Kế hoạch A có tài sản X đã duyệt 10, đã nhập kho 6 (qua 1 phiếu khác đang "Đã ghi nhận") | Tạo phiếu nhập kho mới cho kế hoạch A | Dòng tài sản X hiển thị số lượng còn lại là 4, không phải 10 |
| AC7 | Phiếu "Đã ghi nhận" | Bấm "Hủy phiếu" và xác nhận | Phiếu chuyển "Đã hủy"; số lượng của phiếu được cộng trả lại vào số lượng còn lại của kế hoạch liên kết |
| AC8 | Phiếu đã "Đã hủy" | Mở dropdown chọn kế hoạch, kế hoạch liên kết phiếu đó vẫn còn tài sản chưa nhập đủ ở tài sản khác | Kế hoạch xuất hiện lại trong dropdown với số lượng còn lại đã cộng lại phần vừa hủy |
| AC9 | Phiếu ở bất kỳ trạng thái nào | Bấm "Xem chi tiết" | Mở drawer hiển thị đầy đủ: mã kế hoạch, ngày nhập, nhà cung cấp, số hóa đơn, bảng tài sản (số lượng, đơn giá, thành tiền, tổng cộng), danh sách file đính kèm (nếu có) |
| AC10 | Đang tạo/sửa phiếu | Tải lên file vượt quá 10MB hoặc quá 5 file | Hệ thống từ chối file vượt giới hạn, báo lỗi, giữ lại các file hợp lệ đã chọn |
| AC11 | Đang xem danh sách phiếu nhập kho | Chọn "Từ ngày" và/hoặc "Đến ngày" (dựa trên Ngày nhập) | Danh sách chỉ hiển thị phiếu có Ngày nhập nằm trong khoảng đã chọn; để trống 1 trong 2 thì không giới hạn phía đó; kết hợp được với ô tìm kiếm và bộ lọc trạng thái |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Mã phiếu | *(ẩn khỏi form)* | — | Không | — | Tự sinh dạng `NK-{YYMM}-seq`, hệ thống ngầm hiểu, không hiển thị cho người dùng nhập |
| 2 | Mã kế hoạch mua sắm | dropdown | Chỉ kế hoạch "Đã duyệt toàn bộ"/"Đã duyệt một phần" còn tài sản chưa nhập đủ; khóa lại khi đang sửa phiếu | Có (khi tạo mới) | Có | Chọn xong tự nạp danh sách tài sản còn lại |
| 3 | Ngày nhập | date | — | Có | Không | Mặc định hôm nay |
| 4 | Nhà cung cấp | text | Không rỗng | Có | Có | |
| 5 | Danh sách tài sản nhập kho | table (multi-row) | Số lượng: 1 ≤ x ≤ số lượng còn lại của dòng; Đơn giá > 0 | Có | Có | Mỗi dòng: tên/mã tài sản, Số lượng (mặc định = còn lại), Đơn giá, Thành tiền (tự tính, readonly); hiển thị Tổng SL và Tổng tiền |
| 6 | Số hóa đơn | text | — | Có | Không | |
| 7 | File đính kèm | file upload (multi) | ≤ 10MB/file, tối đa 5 file, định dạng pdf/doc/docx/jpg/jpeg/png | Có | Không | Hóa đơn, hình ảnh bàn giao...; xem/tải lại từng file, xóa từng file trước khi lưu |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Phiếu nhập kho | Bắt buộc liên kết 1 kế hoạch mua sắm đã được duyệt (toàn bộ/một phần); dropdown và số lượng cho nhập chỉ tính theo phần **còn lại chưa nhập kho** của kế hoạch đó | Số lượng còn lại = Số lượng đã duyệt trong kế hoạch − tổng Số lượng của các phiếu đang "Đã ghi nhận" liên kết cùng kế hoạch (không tính phiếu "Đã hủy") |
| BR2 | Một kế hoạch chưa nhập hết số lượng đã duyệt | Có thể tạo nhiều phiếu nhập kho khác nhau cho cùng 1 kế hoạch, mỗi phiếu nhập một phần | Áp dụng khi nhà cung cấp giao hàng nhiều đợt |
| BR3 | Hủy 1 phiếu đang "Đã ghi nhận" | Số lượng của phiếu đó không còn tính vào tổng đã nhập của kế hoạch — số lượng còn lại tự động tăng trở lại | Không xóa hẳn phiếu khỏi lịch sử, chỉ chuyển trạng thái "Đã hủy" |
| BR4 | Sửa 1 phiếu đang "Đã ghi nhận" | Số lượng của chính phiếu đang sửa không bị tính là "đã dùng bởi phiếu khác" khi tính số lượng còn lại | Tránh giới hạn sai khi sửa lại số lượng của phiếu hiện tại |

**e. State Transitions**

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) |
|---|---|---|---|
| *(mới tạo)* | Ghi nhận phiếu | Đã ghi nhận | Liên kết kế hoạch đã duyệt, mọi dòng tài sản có Số lượng ≤ còn lại và Đơn giá > 0; tự động tạo tài sản mới (US 2.1.2) |
| Đã ghi nhận | Hủy phiếu | Đã hủy | Xác nhận qua dialog; số lượng trả lại cho kế hoạch |

> **Đã bỏ khỏi phạm vi (so với bản trước):** trạng thái trung gian "Nháp" (tạo phiếu là ghi nhận ngay); nhập tay Mã phiếu; mô hình 1 phiếu = 1 hạng mục duy nhất (nay nhiều dòng tài sản/phiếu); hành động "Xóa" phiếu (thay bằng "Hủy phiếu" — giữ lại lịch sử, trạng thái "Đã hủy"); ràng buộc ngầm định "1 kế hoạch chỉ tạo được 1 phiếu nhập kho" — nay cho phép nhiều phiếu cho tới khi hết số lượng đã duyệt; mô tả chung chung "chứng từ hóa đơn phải lưu trữ" (BR2 cũ) — cụ thể hóa thành field File đính kèm (nhiều file, có giới hạn định dạng/dung lượng) và bổ sung AC/Mockup tương ứng; badge trạng thái có icon (nay chỉ còn nền màu + chữ).

---

## 7. Theme VI: Thanh lý Tài sản

### 7.1. Epic 6.1: Quy trình Thanh lý

#### 7.1.1. US 6.1.1 — Đề xuất và xác nhận thanh lý tài sản

*Là Admin trường (BGH trường), tôi muốn đề xuất thanh lý một tài sản đang Hỏng và xác nhận đã thanh lý xong (đính kèm biên bản), để có thể loại bỏ khỏi hệ thống những tài sản hỏng không sửa được hoặc hết khấu hao.*

**a. BPMN / Process Flow**

| ID# | Bước | Mô tả | Người thực hiện | Ghi chú |
|---|---|---|---|---|
| 1 | Đề xuất thanh lý | Chọn tài sản đang có đơn vị Tình trạng "Hỏng", nhập số lượng thanh lý, phương thức, lý do, ngày đề xuất | Admin trường (BGH trường) | Không có bước phê duyệt riêng |
| 2 | Thực hiện thanh lý thực tế | Bán / tiêu hủy / chuyển giao | Admin trường (BGH trường) | Ngoài hệ thống |
| 3 | Xác nhận đã thanh lý | Đính kèm biên bản thanh lý (cho phép nhiều file), xác nhận | Admin trường (BGH trường) | Bắt buộc ít nhất 1 file trước khi xác nhận |
| 4 | Xem chi tiết | Xem đầy đủ thông tin đề xuất và danh sách biên bản đính kèm | Admin trường (BGH trường) | Áp dụng mọi trạng thái |
| 5 | Xóa | Xóa hẳn đề xuất khỏi danh sách | Admin trường (BGH trường) | Áp dụng mọi trạng thái, có dialog xác nhận |

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Đang tạo đề xuất thanh lý | Mở dropdown chọn tài sản | Chỉ hiển thị tài sản đang có ít nhất 1 đơn vị Tình trạng "Hỏng" (US 2.1.3), kèm số lượng đang hỏng của từng tài sản |
| AC2 | Đã chọn 1 tài sản đang Hỏng | Hệ thống điền các field liên quan | Tự động điền Tên tài sản, Giá trị còn lại và Số lượng thanh lý (mặc định = số lượng đang Hỏng); Admin trường có thể sửa giảm Số lượng nhưng không được nhập vượt quá số lượng đang Hỏng |
| AC3 | Bỏ trống Lý do thanh lý | Bấm "Gửi đề xuất" | Chặn submit, báo lỗi yêu cầu nhập Lý do |
| AC4 | Đề xuất tạo thành công | Hệ thống lưu | Đề xuất ở trạng thái "Đề xuất", sinh mã đề xuất tự động (VD TL-2026-00x) |
| AC5 | Đề xuất "Đề xuất", đã thực hiện thanh lý thực tế | Bấm "Xác nhận đã thanh lý" mà không đính kèm biên bản nào | Hệ thống từ chối xác nhận, báo bắt buộc tải lên ít nhất 1 biên bản |
| AC6 | Đề xuất "Đề xuất", đã đính kèm ≥ 1 biên bản | Bấm "Xác nhận đã thanh lý" | Đề xuất chuyển thẳng sang trạng thái "Đã thanh lý"; các file biên bản được lưu lại cho đề xuất đó |
| AC7 | Đề xuất ở bất kỳ trạng thái nào | Bấm "Xem chi tiết" | Mở modal hiển thị đầy đủ: trạng thái, tài sản, số lượng thanh lý, giá trị còn lại, phương thức, ngày đề xuất, lý do, danh sách biên bản đính kèm (xem/mở từng file nếu đã có) |
| AC8 | Đề xuất ở bất kỳ trạng thái nào | Bấm "Xóa" và xác nhận | Đề xuất bị xóa hẳn khỏi danh sách |
| AC9 | Đang xem danh sách đề xuất thanh lý | Chọn "Từ ngày" và/hoặc "Đến ngày" (dựa trên Ngày đề xuất) | Danh sách chỉ hiển thị đề xuất có Ngày đề xuất nằm trong khoảng đã chọn; để trống 1 trong 2 thì không giới hạn phía đó; kết hợp được với ô tìm kiếm, bộ lọc trạng thái và bộ lọc lý do |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Tài sản cần thanh lý | dropdown | Chỉ liệt kê tài sản đang có đơn vị Tình trạng "Hỏng" (nguồn US 2.1.1) | Có | Có | Hiển thị kèm số lượng đang hỏng; chọn xong tự điền Tên tài sản và Giá trị còn lại |
| 2 | Số lượng thanh lý | number | 1 ≤ x ≤ số lượng đang Hỏng của tài sản đã chọn | Có | Có | Tự động điền bằng số lượng đang Hỏng khi chọn tài sản |
| 3 | Giá trị còn lại | number | ≥ 0 | Có | Không | Tự động điền theo tài sản đã chọn, cho phép sửa tay |
| 4 | Phương thức | dropdown | Bán / Tiêu hủy / Chuyển giao | Có | Có | |
| 5 | Lý do thanh lý | textarea | Không rỗng | Có | Có | Nhập tự do, không giới hạn theo danh sách cố định |
| 6 | Ngày đề xuất | date | — | Có | Không | |
| 7 | Đính kèm biên bản thanh lý (khi xác nhận) | file upload | Tối thiểu 1 file, tối đa 5 file, ≤10MB/file, định dạng pdf/doc/docx/hình ảnh | Có | Có | Bắt buộc trước khi chuyển sang "Đã thanh lý"; cho phép chọn nhiều file cùng lúc, xóa từng file trước khi xác nhận |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Tài sản không còn đơn vị nào Tình trạng "Hỏng" | Không xuất hiện trong dropdown chọn tài sản | Áp dụng cả khi tạo mới và sửa đề xuất |
| BR2 | Số lượng thanh lý nhập lớn hơn số lượng đang Hỏng | Chặn submit, báo lỗi | Giới hạn tính tại thời điểm chọn tài sản trong form |
| BR3 | Xác nhận đã thanh lý | Bắt buộc đính kèm ít nhất 1 biên bản thanh lý trước khi chuyển trạng thái | Cho phép nhiều file, không giới hạn 1 file như quy trình cũ |
| BR4 | Tài sản trong phạm vi một đợt kiểm kê đang "Đang kiểm kê" | Không thể đề xuất thanh lý tài sản đó | Ref US 2.2.2 (BR1) |

**e. State Transitions**

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) |
|---|---|---|---|
| *(mới tạo)* | Gửi đề xuất | Đề xuất | Đã chọn tài sản đang Hỏng, nhập Lý do và Số lượng hợp lệ |
| Đề xuất | Xác nhận đã thanh lý | Đã thanh lý | Đã đính kèm ít nhất 1 biên bản thanh lý |
| Bất kỳ | Xóa | *(xóa khỏi danh sách)* | Đã xác nhận qua dialog |

> **Đã bỏ khỏi phạm vi (so với bản trước):** bước "Tự phê duyệt" và các trạng thái trung gian "Chờ duyệt/Đã duyệt/Từ chối" — đề xuất giờ chỉ có 2 trạng thái Đề xuất/Đã thanh lý, Admin trường tự xác nhận sau khi thực hiện thanh lý thực tế; ràng buộc "tài sản đang mượn không thể đề xuất thanh lý" (BR1 cũ) — đã thay bằng ràng buộc chọn tài sản theo Tình trạng "Hỏng" (BR1 mới), nhất quán với cách chọn tài sản ở US 4.1.1; "Lý do thanh lý" từ danh sách cố định (Hết khấu hao / Hỏng không sửa được) — đổi thành textarea tự do.

---

## 8. Theme VII: Báo cáo & Thống kê

### 8.1. Epic 7.1: Báo cáo CSVC

#### 8.1.1. US 7.1.1 — Báo cáo tổng hợp tài sản

*Là Admin trường (BGH trường), tôi muốn xem báo cáo tổng hợp tài sản theo trạng thái, để có thể nắm nhanh tình trạng sử dụng tài sản toàn trường và phục vụ kiểm toán.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Có dữ liệu tài sản trong kỳ được chọn | Chọn kỳ (Tháng/Quý/Năm học) và xem báo cáo | Hiển thị 4 thẻ tổng hợp số lượng theo trạng thái (Sẵn sàng sử dụng, Đang sử dụng, Hỏng/Mất, Thanh lý) và bảng "Theo loại tài sản" liệt kê Tổng số + số lượng từng trạng thái cho mỗi loại |
| AC2 | Đang xem báo cáo | Bấm "Xuất Excel" hoặc "Xuất PDF" | File xuất ra đúng dữ liệu theo kỳ đã chọn, gồm các cột trạng thái như trên màn hình |
| AC3 | Xuất PDF | Bấm "Đóng dấu" (nếu cấu hình) | PDF có đóng dấu/watermark phục vụ kiểm toán |
| AC4 | Kỳ chọn không có dữ liệu | Xem báo cáo | Hiển thị trạng thái rỗng, không lỗi |
| AC5 | Đang ở màn hình Báo cáo & Thống kê | Xem header | Bộ lọc kỳ và 2 nút "Xuất Excel"/"Xuất PDF" hiển thị cùng hàng với tiêu đề/icon màn hình, căn phải |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Bộ lọc kỳ báo cáo | dropdown | — | Có | Có | Tháng/Quý/Năm học; đặt cùng hàng với tiêu đề, cạnh 2 nút xuất |
| 2 | Thẻ tổng hợp theo trạng thái | 4 stat card | — | Không | — | Sẵn sàng sử dụng / Đang sử dụng / Hỏng+Mất / Thanh lý — tổng toàn trường |
| 3 | Bảng "Theo loại tài sản" | table | — | Không | — | Cột: Loại tài sản, Tổng số, Sẵn sàng sử dụng, Đang sử dụng, Hỏng, Mất, Thanh lý |
| 4 | Nút "Xuất Excel/PDF" | button | — | — | — | Cùng hàng với tiêu đề, căn phải |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Xuất PDF phục vụ kiểm toán | Có tùy chọn đóng dấu | |
| BR2 | Trạng thái đơn vị tài sản | Phân loại vào 1 trong 5 nhóm: Sẵn sàng sử dụng, Đang sử dụng, Hỏng, Mất, Thanh lý | Đồng bộ với Tình trạng tài sản (Mới/Hỏng/Mất/Thanh lý) và Trạng thái sử dụng (Sẵn sàng sử dụng/Đang sử dụng) ở US 2.1.1/2.1.3 — "Sẵn sàng sử dụng"/"Đang sử dụng" chỉ áp dụng cho đơn vị đang ở Tình trạng "Mới" |

**g. NFR (feature)**

| Loại NFR | Yêu cầu / Ngưỡng đo được |
|---|---|
| Hiệu năng | Xuất Excel/PDF cho tối đa 5.000 dòng tài sản hoàn tất trong ≤ 5 giây |

---

#### 8.1.2. US 7.1.2 — Báo cáo bảo trì / sửa chữa

*Là Admin trường (BGH trường), tôi muốn xem chi phí và tần suất sửa chữa/bảo trì, để có thể lên kế hoạch ngân sách bảo trì năm tới.*

**b. Acceptance Criteria**

| AC# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
|---|---|---|---|
| AC1 | Có dữ liệu yêu cầu sửa chữa/bảo trì trong kỳ (US 4.1.1) | Xem báo cáo | Hiển thị tổng chi phí, danh sách tài sản hỏng nhiều nhất; có thể lọc riêng theo Loại yêu cầu (Sửa chữa/Bảo trì) |
| AC2 | Một tài sản có số lần hỏng vượt ngưỡng | Xem báo cáo | Tài sản đó xuất hiện trong danh sách "gợi ý thay mới" |
| AC3 | Đang xem báo cáo | Bấm "Xuất Excel" | File xuất đúng dữ liệu theo kỳ |

**c. Mockup / Field Spec**

| ID# | Component | Type | Validation | Editable | Required | Description |
|---|---|---|---|---|---|---|
| 1 | Bộ lọc kỳ | dropdown | — | Có | Có | |
| 2 | Bộ lọc Loại yêu cầu | dropdown | Sửa chữa / Bảo trì / Tất cả | Có | Không | Đồng bộ với field "Loại yêu cầu" ở US 4.1.1 |
| 3 | Bảng "Tài sản hỏng nhiều nhất" | table | — | Không | — | Gợi ý thay mới |

**d. Business Rules**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Tài sản có số lần yêu cầu sửa chữa vượt ngưỡng trong kỳ | Gợi ý thay mới trong báo cáo | Ngưỡng cụ thể cần xác nhận với Admin trường thực tế |

---

*Nguồn tham chiếu: 01_Project_Brief.md v0.3, 02_User_Stories.md v0.3 — Dự án Moet_CSVC.*

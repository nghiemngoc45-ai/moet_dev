# Project Brief

**Module Cơ sở Vật chất (CSVC) — Tài liệu nền dự án**

| | |
|---|---|
| **Mã dự án** | Moet_CSVC |
| **Phiên bản** | v1.6 |
| **Ngày** | 04/07/2026 |
| **BA phụ trách** | Trangtth |
| **Người review** | *(chưa xác định)* |
| **Trạng thái review** | Chưa review |

> Tài liệu này thiết lập bức tranh tổng cho cả dự án: tại sao làm, phạm vi tới đâu, ai liên quan, luồng nghiệp vụ và ngưỡng phi chức năng nền. Các user story và AC lẻ (xem tài liệu *PTKT_Cơ sở vật chất*) ráp vào bức tranh này.

## Lịch sử thay đổi

| Version | Ngày | Người sửa | Nội dung thay đổi |
|---|---|---|---|
| v0.1 | 23/06/2026 | Trang | Khởi tạo Project Brief dựa trên tài liệu PTKT Cơ sở vật chất v1.0 |
| v0.2 | 01/07/2026 | Trang | Đồng bộ lại còn 3 stakeholder chính: gộp Admin CSVC + BGH thành 1 vai trò "Admin trường (BGH trường)" (đơn giản hóa, bỏ bước duyệt cấp cao riêng); bỏ Kế toán, Kỹ thuật viên sửa chữa khỏi bảng Stakeholders |
| v0.3 | 01/07/2026 | Trang | Thu hẹp phạm vi: hệ thống chỉ có 1 vai trò tài khoản là Admin trường. Giáo viên/Học sinh không còn là actor hệ thống — mọi yêu cầu của họ (đặt phòng, mượn/trả thiết bị, báo hỏng) được Admin trường tiếp nhận qua kênh ngoài hệ thống và nhập hộ vào hệ thống |
| v0.4 | 02/07/2026 | Trang | Đồng bộ theo code đã triển khai module Tài sản/Kiểm kê (`asset-catalog.tsx`, `asset-inventory.tsx`): cập nhật bước "Quản lý tài sản" (mô hình Tài sản + Đơn vị vật lý/mã QR) và "Kiểm kê định kỳ" (bổ sung hội đồng kiểm kê, vòng lặp xác nhận/từ chối) ở mục 7.2; bổ sung thuật ngữ mới ở mục 9 |
| v0.5 | 03/07/2026 | Trang | Bổ sung menu con "Quản lý khai báo" trong CSVC với danh mục đầu tiên "Loại tài sản" (Epic 2.0, US 2.0.1–2.0.4 ở 02_User_Stories.md): "Loại tài sản" hiện là danh sách cố định 6 giá trị trong code, chuyển thành danh mục Admin trường tự khai báo/sửa/ngừng dùng. Cập nhật mục 3.1 (In scope) và 9 (Glossary) |
| v0.6 | 03/07/2026 | Trang | Rà soát lại phần Kiểm kê tài sản theo đúng code `asset-inventory.tsx`: bổ sung thuật ngữ "Biên bản kiểm kê" ở mục 9 (Glossary) — file bắt buộc ở cấp đợt kiểm kê khi gửi duyệt (US 2.2.3), phân biệt với Tệp đính kèm ở từng dòng tài sản (US 2.2.2). Chi tiết đầy đủ (5 chỉ tiêu Sau kiểm kê, Ghi chú/Tệp đính kèm từng dòng) xem 02_User_Stories.md v0.9 và 03_Acceptance_Criteria_and_Specs.md v0.6 |
| v0.7 | 03/07/2026 | Trang | Đồng bộ theo code `room-booking.tsx` (Epic 1.2 v1.0 ở 02_User_Stories.md): bỏ hẳn khái niệm "phòng đặc biệt cần phê duyệt" khỏi mục 1 (Bối cảnh & vấn đề), mục 3.1 (In scope), mục 6 (Rủi ro #4) và mục 7.2 bước 2 (Đặt phòng) — đặt phòng không còn bước duyệt/xác nhận thủ công nào, trạng thái lịch tự suy ra theo thời gian thực |
| v0.8 | 03/07/2026 | Trang | Đồng bộ theo code `maintenance-request.tsx` (Epic 4.1 v1.3 ở 02_User_Stories.md): cập nhật mục 3.1 (Nhóm 4 — In scope) và mục 7.2 bước 6 (Báo hỏng & sửa chữa) — bỏ hẳn "phân công kỹ thuật viên" và "đánh giá sao", đổi thành ghi nhận Người xử lý ngay lúc tạo + Tiếp nhận (1 bước xác nhận), thêm "số lượng cần sửa"; giải quyết câu hỏi mở #4 (mục 10) — Người xử lý chỉ ghi nhận thông tin, không có tài khoản/portal riêng; bỏ hẳn khái niệm SLA khỏi mục 2 (KPI #4, đổi thành đo % tiếp nhận trong ngày), mục 6 (Rủi ro #2) và mục 9 (Glossary) — SLA "Khẩn cấp trong 2 tiếng" chưa từng triển khai và không còn trong phạm vi |
| v0.9 | 03/07/2026 | Trang | Đồng bộ theo code `asset-disposal.tsx` (Epic 6.1 v1.0 ở 02_User_Stories.md): viết lại mục 7.2 bước 9 (Thanh lý tài sản) — bỏ hẳn bước "tự phê duyệt" (không còn trạng thái "Chờ duyệt/Đã duyệt/Từ chối"), đề xuất chỉ còn chọn tài sản đang "Hỏng" (kèm số lượng thanh lý) → xác nhận đã thanh lý trực tiếp (upload nhiều biên bản, không giới hạn 1 file); cập nhật mục 3.1 (Nhóm 6 — In scope) và mục 9 (Glossary, mục "Đề xuất thanh lý") bỏ nhắc đến bước phê duyệt riêng |
| v1.3 | 04/07/2026 | Trang | Đồng bộ theo code `procurement-plan.tsx` / `goods-receipt.tsx` (Epic 5.1 v1.5, Epic 5.2 v1.5 ở 02_User_Stories.md): cập nhật mục 3.1 (Nhóm 5 — In scope) — kế hoạch mua sắm giờ gồm nhiều dòng tài sản theo loại (không còn 1 hạng mục/kế hoạch), duyệt một phần cho sửa lại số lượng/dự toán từng dòng, nhập kho hỗ trợ nhiều đợt/phiếu cho cùng 1 kế hoạch (chỉ nhập đúng phần còn lại chưa nhập), có file đính kèm và hủy phiếu; cập nhật mục 5.2 (Ràng buộc) — làm rõ phiếu nhập kho chỉ được nhập đúng số lượng còn lại của kế hoạch, không phải toàn bộ số lượng đã duyệt |
| v1.4 | 04/07/2026 | Trang | Đồng bộ theo code `maintenance-request.tsx` (Epic 4.1 v1.7 ở 02_User_Stories.md, menu đổi tên "Sửa chữa/bảo trì"): **gộp Nhóm 4 thành "Sửa chữa / Bảo trì" duy nhất** — 1 màn hình cho cả 2 loại yêu cầu Sửa chữa (tài sản đang Hỏng) và Bảo trì (tài sản bất kỳ, chủ động phòng ngừa), dùng chung số lượng/mức ưu tiên/mô tả-lý do/ảnh đính kèm/người xử lý/chi phí; **bỏ hẳn cơ chế lập lịch định kỳ tự động** (tần suất, nhắc hạn) — Bảo trì giờ tạo thủ công từng đợt; gộp bước 6-7 (mục 7.2) thành 1 bước "Sửa chữa & bảo trì", đánh lại số thứ tự các bước sau (7→9); thêm thuật ngữ "Loại yêu cầu (Sửa chữa/Bảo trì)" vào mục 9 (Glossary) |
| v1.5 | 04/07/2026 | Trang | Bổ sung nghiệp vụ mới **Cấp phát / Thu hồi Tài sản** vào Nhóm 2 theo code mới triển khai `asset-assignment.tsx` (Epic 2.3, US 2.3.1–2.3.2 ở 02_User_Stories.md v1.6): giao tài sản dài hạn, cố định cho 1 người nhận (SĐT bắt buộc) tại 1 Vị trí — khác Nhóm 3 (Mượn/Trả, mượn tạm có hạn); menu riêng đặt ngay sau "Danh mục tài sản"; thu hồi hỗ trợ một phần, nhiều lượt, có trạng thái trung gian "Thu hồi một phần"; cập nhật mục 3.1 (Nhóm 2 — In scope), mục 7.2 (thêm bước "Cấp phát/thu hồi tài sản", đánh lại số thứ tự các bước sau), mục 9 (Glossary, thêm "Phiếu cấp phát") |
| v1.6 | 04/07/2026 | Trang | Đồng bộ Nhóm 7 (Báo cáo & Thống kê) theo code thực tế `facilities-reports.tsx` (Epic 7.1 v1.8 ở 02_User_Stories.md): **bỏ hẳn báo cáo "Sử dụng phòng"** (US 7.1.2 cũ) khỏi mục 3.1 (In scope) và mục 7.2 (bước 10, đổi Ref từ US 7.1.1–7.1.3 thành US 7.1.1–7.1.2); báo cáo tổng hợp tài sản đổi trọng tâm sang thống kê **số lượng theo trạng thái** (Sẵn sàng sử dụng/Đang sử dụng/Hỏng/Mất/Thanh lý) thay vì giá trị nguyên giá/còn lại; cập nhật mục 1 (Problem statement) — bỏ "sử dụng phòng" khỏi danh sách báo cáo thiếu |

---

## 1. Bối cảnh & vấn đề

Trường học hiện quản lý phòng học, trang thiết bị, việc mượn/trả, sửa chữa bảo trì, mua sắm và thanh lý tài sản một cách thủ công hoặc rời rạc (sổ sách, excel, trao đổi trực tiếp). Điều này dẫn đến các vấn đề:

- Không có cái nhìn tổng quan real-time về tình trạng phòng học, tài sản và công việc cần xử lý (Admin trường phải tự tổng hợp thủ công).
- Việc đặt phòng dễ trùng lịch, không có cách nào tra cứu nhanh phòng nào đang trống ở một khung giờ cụ thể.
- Thiết bị mượn/trả không được theo dõi hạn trả, dễ thất lạc hoặc hư hỏng không rõ trách nhiệm.
- Yêu cầu sửa chữa không được phân công và theo dõi tiến độ tập trung, đặc biệt các yêu cầu khẩn cấp có nguy cơ bị bỏ sót.
- Kiểm kê tài sản định kỳ, mua sắm và thanh lý thiếu quy trình chuẩn hóa, phê duyệt và ghi nhận rõ ràng, gây khó khăn khi đối chiếu sổ sách và phục vụ kiểm toán.
- Thiếu báo cáo thống kê (tài sản, chi phí bảo trì) phục vụ ra quyết định và thanh tra.

Dự án **Moet_CSVC** ra đời nhằm số hóa toàn bộ vòng đời quản lý cơ sở vật chất — từ phòng học, tài sản, mượn/trả, bảo trì, mua sắm đến thanh lý — trên một hệ thống duy nhất, với dashboard tác nghiệp tập trung cho **Admin trường (BGH trường)** — vai trò duy nhất thao tác trên hệ thống. 

## 2. Mục tiêu & chỉ số thành công

| # | Mục tiêu | Chỉ số đo (metric) | Mục tiêu số |
|---|---|---|---|
| 1 | Số hóa toàn bộ quy trình quản lý phòng, tài sản, mượn/trả, bảo trì, mua sắm, thanh lý | % nghiệp vụ CSVC được xử lý qua hệ thống thay vì sổ sách/excel | 100% |
| 2 | Giảm thời gian tổng hợp thông tin, ra quyết định của Admin trường (BGH trường) | Thời gian trung bình để nắm được "việc cần làm hôm nay" từ khi đăng nhập | ≤ 1 phút (qua Dashboard) |
| 3 | Kiểm soát tình trạng mượn/trả thiết bị, giảm thất thoát | Tỷ lệ thiết bị mượn quá hạn > 3 ngày | Giảm về 0% (cảnh báo tự động nâng mức ưu tiên nổi bật trên Dashboard) |
| 4 | Đảm bảo yêu cầu sửa chữa được xử lý kịp thời | % yêu cầu sửa chữa được tiếp nhận (chuyển "Đang xử lý") trong ngày tạo | ≥ 95% |
| 5 | Minh bạch hóa kiểm kê, mua sắm, thanh lý tài sản qua hồ sơ điện tử | % đợt kiểm kê / kế hoạch mua sắm có đầy đủ hồ sơ phê duyệt điện tử; % đề xuất thanh lý đã đóng có đầy đủ biên bản đính kèm | 100% |

## 3. Phạm vi (Scope)

### 3.1. Trong phạm vi (In scope)

- **Nhóm 0 — Dashboard & Tổng quan**: Dashboard duy nhất cho Admin trường (BGH trường) với KPI, widget việc cần làm, lịch phòng hôm nay, cảnh báo & nhắc nhở, tùy chỉnh widget.
- **Nhóm 1 — Quản lý Phòng / Không gian**: Danh mục phòng (CRUD, tìm kiếm, lọc), lịch sử dụng phòng, đặt phòng (Admin trường nhập hộ yêu cầu từ Giáo viên nhận qua kênh ngoài hệ thống, trạng thái tự suy ra theo thời gian — không còn bước duyệt thủ công dù phòng thường hay phòng đặc biệt), trả phòng (tự động/trả sớm), hủy/sửa/xóa lịch.
- **Nhóm 2 — Quản lý Tài sản / Trang thiết bị**: Quản lý khai báo Loại tài sản (CRUD danh mục, ngừng dùng), danh mục tài sản (CRUD, xuất Excel, lịch sử thay đổi), cấp phát/thu hồi tài sản (giao tài sản dài hạn cho 1 người nhận cụ thể tại 1 Vị trí, thu hồi một phần/toàn bộ nhiều lượt), kiểm kê tài sản định kỳ (tạo đợt, phân công, nhập kết quả, báo cáo chênh lệch, phê duyệt).
- **Nhóm 3 — Quản lý Mượn / Trả Thiết bị**: Tạo phiếu mượn (Admin trường nhập hộ yêu cầu từ Giáo viên/Học sinh), xác nhận cấp thiết bị, ghi nhận trả (kèm tình trạng), tự động tạo phiếu sửa chữa khi thiết bị hỏng, lịch sử mượn trả.
- **Nhóm 4 — Sửa chữa / Bảo trì**: 1 màn hình, 1 luồng xử lý duy nhất cho 2 loại yêu cầu — **Sửa chữa** (tạo cho tài sản/thiết bị đang Hỏng, Admin trường ghi nhận theo báo hỏng từ Giáo viên/Học sinh qua kênh ngoài hệ thống hoặc tự phát hiện) và **Bảo trì** (chủ động phòng ngừa, tạo thủ công cho tài sản bất kỳ không cần đang hỏng); cả 2 loại đều có số lượng cần xử lý, mức ưu tiên, mô tả/lý do, đính kèm ảnh, ghi nhận người xử lý ngay khi tạo, tiếp nhận để chuyển sang xử lý, ghi nhận chi phí khi hoàn thành. Không có cơ chế lập lịch định kỳ tự động (tần suất/nhắc hạn).
- **Nhóm 5 — Mua sắm / Nhập kho**: Đề xuất mua sắm từ bộ phận, lập kế hoạch nhiều dòng tài sản theo loại, duyệt (toàn bộ/một phần có sửa lại số lượng/dự toán từng dòng/từ chối), nhập kho nhiều đợt liên kết đúng phần còn lại chưa nhập của kế hoạch đã duyệt (kèm file đính kèm hóa đơn/hình ảnh), hủy phiếu nhập kho khi cần, tự động tạo tài sản mới.
- **Nhóm 6 — Thanh lý Tài sản**: Đề xuất thanh lý từ tài sản đang Hỏng, xác nhận đã thanh lý (đính kèm biên bản) và ghi nhận kết quả (bán/tiêu hủy/chuyển giao), tra cứu lịch sử thanh lý.
- **Nhóm 7 — Báo cáo & Thống kê**: Báo cáo tổng hợp tài sản (số lượng theo trạng thái: Sẵn sàng sử dụng/Đang sử dụng/Hỏng/Mất/Thanh lý), báo cáo bảo trì — xuất Excel/PDF.

### 3.2. Ngoài phạm vi (Out of scope)

- Tích hợp với hệ thống kế toán / ERP để hạch toán khấu hao tài sản chính thức (hệ thống chỉ tính khấu hao ước tính để hiển thị, không thay thế sổ sách kế toán).
- Quản lý mua sắm đấu thầu / quy trình đấu thầu công khai theo quy định nhà nước (chỉ hỗ trợ quy trình nội bộ: đề xuất → duyệt → nhập kho).
- Thanh toán / quản lý công nợ với nhà cung cấp.
- Tài khoản/đăng nhập riêng và ứng dụng di động (mobile app) cho Giáo viên/Học sinh — hai đối tượng này không thao tác trực tiếp trên hệ thống; mọi yêu cầu được Admin trường (BGH trường) tiếp nhận qua kênh ngoài hệ thống và nhập hộ.
- Quản lý phòng ký túc xá, an ninh, camera giám sát (không thuộc phạm vi CSVC theo tài liệu PTKT hiện tại).

## 4. Stakeholders

| Bên / Người | Phòng ban | Vai trò (RACI) | Mối quan tâm chính |
|---|---|---|---|
| Admin trường (BGH trường) | Ban giám hiệu / Phòng Cơ sở vật chất | Responsible & Accountable (vai trò duy nhất vận hành và phê duyệt trên hệ thống) | Quản lý phòng, tài sản, mượn/trả, bảo trì, mua sắm, thanh lý; tiếp nhận và nhập hộ yêu cầu từ Giáo viên/Học sinh; không bỏ sót việc cần xử lý |


## 5. Giả định & ràng buộc

### 5.1. Giả định (Assumptions)

- Hệ thống chỉ có 1 vai trò tài khoản: Admin trường (BGH trường), lấy từ hệ thống quản lý người dùng chung của trường (không thuộc phạm vi CSVC). Giáo viên/Học sinh không có tài khoản đăng nhập trong phạm vi hệ thống này.
- Danh mục dùng chung (Tòa nhà, Nhà cung cấp, danh mục kỹ thuật viên) đã hoặc sẽ được cấu hình sẵn trước khi vận hành các nghiệp vụ liên quan.
- "Ngày học" dùng để tính KPI loại trừ thứ 7, Chủ nhật và ngày nghỉ lễ — cần có danh mục lịch nghỉ lễ của trường.
- Người dùng thao tác trên nền web, có kết nối mạng ổn định trong khuôn viên trường.

### 5.2. Ràng buộc (Constraints)

- Dữ liệu KPI Dashboard phải hiển thị real-time tại thời điểm mở trang, không dùng cache cũ (theo nguyên tắc thiết kế Dashboard trong PTKT).
- Cảnh báo Đỏ (nguy hiểm) không được phép dismiss thủ công — chỉ biến mất khi vấn đề được xử lý thực sự.
- Mọi thay đổi trạng thái tài sản/phòng phải được ghi log đầy đủ (ai, khi nào, thay đổi gì) để phục vụ truy vết và kiểm toán.
- Hệ thống không xóa vật lý (hard delete) phòng hoặc tài sản đã có lịch sử sử dụng — chỉ soft delete (đổi trạng thái).
- Phiếu nhập kho bắt buộc liên kết với kế hoạch mua sắm đã được Admin trường (BGH trường) phê duyệt và chỉ được nhập đúng phần số lượng còn lại chưa nhập của kế hoạch đó (1 kế hoạch có thể tạo nhiều phiếu nhập kho); đề xuất thanh lý bắt buộc có biên bản đính kèm trước khi đóng.

## 6. Rủi ro chính

| # | Rủi ro | Mức (Cao/TB/Thấp) | Biện pháp giảm thiểu |
|---|---|---|---|
| 1 | Admin trường phải nhập hộ toàn bộ yêu cầu của Giáo viên/Học sinh (đặt phòng, mượn thiết bị, báo hỏng) qua kênh ngoài hệ thống (điện thoại, gặp trực tiếp, sổ tay) — có thể chậm trễ, sai sót ghi nhận hoặc quá tải khi khối lượng yêu cầu lớn | Cao | Thiết kế form nhập nhanh (tối thiểu số bước) cho mỗi loại yêu cầu, template cho yêu cầu thường gặp; cân nhắc kênh tiếp nhận nội bộ (VD: form giấy/Google Form) để Admin trường xử lý theo lô thay vì từng yêu cầu rời rạc |
| 2 | Logic tính khấu hao, chênh lệch kiểm kê là nghiệp vụ đặc thù, dễ hiểu sai giữa BA/Dev/QA | TB | Thống nhất công thức tính toán cụ thể trong Glossary (mục 9) và review kỹ với Admin trường (BGH trường) thực tế |
| 3 | Widget "Việc cần làm hôm nay" tổng hợp từ nhiều module (đặt phòng, sửa chữa, bảo trì, mượn/trả) — rủi ro hiệu năng khi dữ liệu lớn | TB | Thiết kế query tổng hợp tối ưu, giới hạn tối đa 10 mục hiển thị (đã có trong AC), cân nhắc caching ngắn hạn có kiểm soát |
| 4 | Admin trường (BGH trường) vừa vận hành vừa tự phê duyệt nhiều nghiệp vụ (kiểm kê, mua sắm) cùng lúc, có thể bị quá tải và xử lý chậm | Thấp | Cơ chế nhắc hạn tự động (>24h chưa xử lý → cảnh báo nổi bật trên Dashboard) đã có trong thiết kế; riêng đặt phòng và thanh lý tài sản không còn bước phê duyệt riêng nào nên không phát sinh rủi ro này |

## 7. Quy trình nghiệp vụ (As-Is / To-Be)

### 7.1. Hiện trạng (As-Is)

Quản lý CSVC hiện thực hiện thủ công/rời rạc: đặt phòng qua trao đổi trực tiếp hoặc sổ ghi tay dễ trùng lịch; tài sản theo dõi bằng Excel không có lịch sử thay đổi; mượn/trả thiết bị không có nhắc hạn tự động; báo hỏng qua lời nói hoặc tin nhắn không có trạng thái theo dõi; kiểm kê, mua sắm, thanh lý xử lý giấy tờ thủ công, thời gian tổng hợp và trình duyệt lâu.

### 7.2. Mong muốn (To-Be)

Toàn bộ nghiệp vụ được số hóa trên hệ thống Moet_CSVC với luồng end-to-end theo từng nhóm:

| ID# | Bước | Mô tả | Người thực hiện | Ghi chú |
|---|---|---|---|---|
| 1 | Đăng nhập & xem Dashboard | Hệ thống hiển thị KPI, việc cần làm, cảnh báo | Admin trường (BGH trường) | Real-time, action-oriented |
| 2 | Đặt phòng | Giáo viên yêu cầu đặt phòng qua kênh ngoài hệ thống (gặp trực tiếp/điện thoại) → Admin trường nhập hộ lịch, hệ thống tạo lịch "Sắp sử dụng" ngay (không phân biệt phòng thường/đặc biệt) → trạng thái tự chuyển "Đang sử dụng"/"Đã trả phòng" theo thời gian thực | Admin trường (BGH trường), nhập hộ theo yêu cầu của Giáo viên | Ref US 1.2.1–1.2.4 |
| 3 | Quản lý tài sản | Admin trường (BGH trường) khai báo Loại tài sản (menu "Quản lý khai báo") → thêm/cập nhật tài sản, theo dõi vị trí, trạng thái, giá trị còn lại | Admin trường (BGH trường) | Ref US 2.0.1–2.0.4, US 2.1.1–2.1.3 |
| 4 | Cấp phát/thu hồi tài sản | Admin trường (BGH trường) tạo phiếu cấp phát tài sản cho 1 người nhận cụ thể tại 1 Vị trí (không hạn trả) → khi cần điều chuyển, thu hồi một phần hoặc toàn bộ (có thể nhiều lượt), nhập lý do | Admin trường (BGH trường) | Ref US 2.3.1–2.3.2 |
| 5 | Kiểm kê định kỳ | Tạo đợt kiểm kê (kèm hội đồng kiểm kê) → bắt đầu, nhập kết quả thực tế → hoàn tất, xem báo cáo chênh lệch → xác nhận hoặc từ chối (kiểm kê lại nếu bị từ chối) | Admin trường (BGH trường) | Ref US 2.2.1–2.2.5 |
| 6 | Mượn/trả thiết bị | Giáo viên/Học sinh yêu cầu mượn qua kênh ngoài hệ thống → Admin trường nhập phiếu mượn, xác nhận cấp → sử dụng → ghi nhận trả | Admin trường (BGH trường), nhập hộ theo yêu cầu của Giáo viên/Học sinh | Ref US 3.1.1–3.1.2 |
| 7 | Sửa chữa & bảo trì | Chọn Loại yêu cầu — Sửa chữa (báo hỏng qua kênh ngoài hệ thống hoặc tự phát hiện, chỉ chọn tài sản đang Hỏng) hoặc Bảo trì (chủ động, chọn tài sản bất kỳ) → Admin trường tạo yêu cầu, ghi nhận người xử lý ngay → tiếp nhận → xác nhận hoàn thành, ghi chi phí | Admin trường (BGH trường) | Ref US 4.1.1 |
| 8 | Mua sắm & nhập kho | Bộ phận đề xuất → Admin trường (BGH trường) tổng hợp kế hoạch và tự phê duyệt → nhập kho → tự tạo tài sản mới | Các bộ phận → Admin trường (BGH trường) | Ref US 5.1.1, 5.2.1 |
| 9 | Thanh lý tài sản | Admin trường (BGH trường) đề xuất thanh lý (chọn tài sản đang Hỏng, nhập số lượng và lý do) → thực hiện thanh lý thực tế → xác nhận đã thanh lý, đính kèm biên bản | Admin trường (BGH trường) | Ref US 6.1.1 |
| 10 | Báo cáo & thống kê | Xem/xuất báo cáo tài sản (theo trạng thái), bảo trì theo kỳ | Admin trường (BGH trường) | Ref US 7.1.1–7.1.2 |

## 8. Yêu cầu phi chức năng nền (NFR)

| Loại | Yêu cầu / Ngưỡng đo được |
|---|---|
| Hiệu năng (Performance) | Dashboard và danh sách (phòng/tài sản) tải và cập nhật KPI trong ≤ 2s khi 100 user đồng thời; timeline lịch phòng render ≤ 1s |
| Khả dụng (Availability) | Uptime ≥ 99.5% / tháng trong giờ hành chính (7:00–18:00 các ngày học) |
| Bảo mật (Security) | Chỉ 1 vai trò tài khoản (Admin trường/BGH trường); audit log cho mọi thao tác thay đổi trạng thái phòng/tài sản, phê duyệt, thanh lý và mọi lượt nhập hộ yêu cầu (ghi rõ người yêu cầu gốc — Giáo viên/Học sinh nào — nếu có) |
| Mở rộng (Scalability) | Hệ thống chịu được tăng trưởng số lượng phòng/tài sản/thiết bị lên đến 3x trong 3 năm học tới mà không suy giảm hiệu năng |
| Trải nghiệm (Usability) | Các tác vụ chính (đặt phòng, báo hỏng, tạo phiếu mượn) hoàn thành trong ≤ 3 bước từ Dashboard (đã thiết kế "Lối tắt nhanh") |
| Tuân thủ (Compliance) | Lưu trữ đầy đủ chứng từ (hóa đơn, biên bản kiểm kê, biên bản thanh lý) phục vụ kiểm toán nội bộ và thanh tra giáo dục |

## 9. Thuật ngữ & từ điển nghiệp vụ (Glossary)

| Thuật ngữ | Định nghĩa |
|---|---|
| CSVC | Cơ sở vật chất — module quản lý phòng, tài sản, thiết bị của trường |
| KPI | Chỉ số hiệu suất tổng quan hiển thị trên Dashboard (số phòng, tài sản, công việc...) |
| Phòng đặc biệt | Phòng loại Lab hoặc Hội trường — yêu cầu duyệt của Admin trường (BGH trường) khi đặt lịch, khác với phòng học thường (tự xác nhận) |
| Đợt kiểm kê | Một chu kỳ kiểm đếm tài sản thực tế đối chiếu với sổ sách, có thể theo phạm vi toàn trường hoặc theo phòng |
| Soft delete | Cơ chế chuyển trạng thái (VD: "Đóng cửa", "Đã thanh lý") thay vì xóa vật lý dữ liệu đã có lịch sử |
| Escalate | Tự động nâng mức ưu tiên/cảnh báo nổi bật trên Dashboard của Admin trường (BGH trường) khi một ngưỡng thời gian xử lý bị vượt quá |
| Giá trị còn lại | Giá trị hiện tại của một đơn vị tài sản, ban đầu = Đơn giá lúc tạo. Hệ thống hiện chưa tự động tính khấu hao theo thời gian — giá trị này do Admin trường tự cập nhật thủ công (US 2.1.4) |
| Đề xuất mua sắm | Yêu cầu mua tài sản/thiết bị mới do một bộ phận gửi lên, được Admin trường (BGH trường) tổng hợp thành kế hoạch và tự phê duyệt |
| Đề xuất thanh lý | Yêu cầu loại bỏ một tài sản đang có đơn vị "Hỏng" (chọn từ danh mục tài sản, nhập số lượng thanh lý và lý do) — không qua bước phê duyệt riêng, Admin trường tự xác nhận đã thanh lý sau khi thực hiện thực tế và đính kèm biên bản |
| Nhập hộ (Proxy entry) | Admin trường (BGH trường) — vai trò duy nhất có tài khoản — thực hiện thao tác trên hệ thống thay cho Giáo viên/Học sinh, dựa trên yêu cầu tiếp nhận qua kênh ngoài hệ thống (gặp trực tiếp, điện thoại, sổ tay...) |
| Đơn vị (tài sản) | Một đơn vị vật lý cụ thể thuộc một Tài sản (mã lô/loại) — VD tài sản "Bộ bàn ghế học sinh" gồm 45 đơn vị. Mỗi đơn vị có mã riêng, 1 mã QR riêng, trạng thái và giá trị còn lại theo dõi độc lập |
| Hình thức quản lý | Cách một Tài sản sinh ra các Đơn vị con: "Theo số lượng" (mã đơn vị tự sinh dạng số thứ tự) hoặc "Theo số seri" (mã đơn vị = số seri thật do Admin trường nhập). Khóa sau khi tạo tài sản |
| Hội đồng kiểm kê | Nhóm nhân sự nội bộ (không cần tài khoản riêng) được phân công thực hiện một đợt kiểm kê, gồm nhiều thành viên và đúng 1 Trưởng ban |
| Biên bản kiểm kê | File đính kèm bắt buộc (1 file, ≤10MB) ở cấp đợt kiểm kê, Admin trường phải tải lên khi bấm "Hoàn tất, gửi duyệt" (US 2.2.3) — hệ thống từ chối chuyển đợt sang "Chờ xác nhận" nếu chưa đính kèm. Khác với Tệp đính kèm ở từng dòng tài sản (US 2.2.2, tối đa 5 file/dòng, dùng minh chứng riêng cho từng tài sản chênh lệch) |
| Loại tài sản | Danh mục phân loại tài sản (VD: Máy chiếu, Máy tính, Bàn ghế...) do Admin trường tự khai báo qua menu con "Quản lý khai báo" trong CSVC — trước đây là danh sách cố định trong code, nay khai báo/sửa/ngừng dùng được qua UI (Epic 2.0) |
| Quản lý khai báo | Menu con trong CSVC gom các danh mục dùng chung do Admin trường tự cấu hình (bắt đầu với Loại tài sản), tách biệt khỏi màn hình nghiệp vụ tiêu thụ danh mục đó (VD: Danh mục Tài sản ở Epic 2.1) |
| Loại yêu cầu (Sửa chữa/Bảo trì) | Trường phân loại một yêu cầu trong màn hình "Sửa chữa/bảo trì" (Epic 4.1, US 4.1.1): "Sửa chữa" chỉ áp dụng cho tài sản đang có đơn vị Tình trạng "Hỏng"; "Bảo trì" áp dụng cho tài sản bất kỳ, tạo thủ công từng đợt (không còn cơ chế lập lịch định kỳ tự động theo tần suất như trước) |
| Phiếu cấp phát | Chứng từ giao tài sản dài hạn, cố định cho 1 người nhận (họ tên + SĐT bắt buộc) tại 1 Vị trí — khác phiếu mượn (Epic 3.1) vốn là mượn tạm có hạn trả, không gắn cố định với 1 người/vị trí. Không có hạn trả; đơn vị đang cấp phát và đơn vị đang mượn loại trừ lẫn nhau (Epic 2.3, US 2.3.1) |
| Thu hồi một phần | Trạng thái trung gian của phiếu cấp phát khi Admin trường đã thu hồi một phần (không phải toàn bộ) số lượng tài sản trong phiếu — phần còn lại vẫn tiếp tục cấp phát bình thường; có thể thu hồi tiếp nhiều lượt cho tới khi phiếu chuyển "Đã thu hồi" (Epic 2.3, US 2.3.2) |

## 10. Câu hỏi mở / cần làm rõ

| # | Câu hỏi | Người trả lời | Trạng thái |
|---|---|---|---|
| 1 | ~~Học sinh "mượn thiết bị có giới hạn" — giới hạn cụ thể là gì?~~ | Admin trường (BGH trường) | Đã giải quyết (v0.3): Học sinh không phải actor hệ thống — mọi yêu cầu mượn thiết bị (Giáo viên lẫn Học sinh) đều do Admin trường nhập hộ theo cùng 1 luồng; giới hạn cụ thể do Admin trường tự áp dụng ngoài hệ thống khi tiếp nhận yêu cầu |
| 2 | Công thức tính khấu hao tài sản (đường thẳng theo năm hay theo tháng?) và cách xử lý khi tài sản được chuyển phòng giữa kỳ khấu hao? | Admin trường (BGH trường) | Mở — hiện tại (v0.4) hệ thống chưa tự động tính khấu hao theo thời gian, "Giá trị còn lại" là trường nhập/sửa thủ công theo từng đơn vị; cần chốt công thức nếu muốn tự động hóa ở giai đoạn sau |
| 3 | Danh mục "Tòa nhà", "Nhà cung cấp", "Kỹ thuật viên xử lý" được quản lý ở module nào — có sẵn trong hệ thống chung hay cần xây mới trong CSVC? | Admin trường (BGH trường) / Đội kỹ thuật hệ thống | Mở |
| 4 | ~~Việc ghi nhận "Người xử lý" trong US 4.1.1 chỉ ghi nhận thông tin hay có tài khoản/portal riêng cho kỹ thuật viên để tự cập nhật tiến độ?~~ | Admin trường (BGH trường) | Đã giải quyết: chỉ ghi nhận thông tin (tên + SĐT không bắt buộc) ngay lúc tạo yêu cầu, không có tài khoản/portal riêng cho kỹ thuật viên — Admin trường tự cập nhật tiến độ (Tiếp nhận, Hoàn thành) |
| 5 | Ngưỡng NFR (hiệu năng, uptime) ở mục 8 là ước tính dựa trên quy mô trường học điển hình — cần xác nhận số liệu thực tế (số user đồng thời, số phòng/tài sản dự kiến) | BA / Khách hàng | Mở |

---

*Nguồn tham chiếu: Tài liệu Phân tích Thiết kế "PTKT_Cơ sở vật chất" — Dự án Moet_CSVC, phiên bản 1.0, ngày 23/06/2026.*

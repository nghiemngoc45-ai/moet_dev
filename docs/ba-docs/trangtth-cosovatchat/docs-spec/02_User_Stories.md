# User Stories

**Moet_CSVC — Module Cơ sở Vật chất (CSVC)**

| | |
|---|---|
| **Mã dự án** | Moet_CSVC |
| **Phiên bản** | v1.11 |
| **Ngày** | 04/07/2026 |
| **BA phụ trách** | Trangtth |
| **Người review** | *(chưa xác định)* |
| **Trạng thái review** | Chưa review |

> Định dạng user story: "Là [vai trò], tôi muốn [mục tiêu] để có thể [lợi ích]." — mỗi story phải đạt cả 6 tiêu chí INVEST (xem checklist cuối tài liệu). Nội dung dưới đây được ráp từ tài liệu *PTKT_Cơ sở vật chất v1.0* và *01_Project_Brief*.

## Lịch sử thay đổi

| Version | Ngày | Người sửa | Nội dung thay đổi |
|---|---|---|---|
| v0.1 | 23/06/2026 | Trang | Khởi tạo User Stories từ tài liệu PTKT Cơ sở vật chất v1.0 |
| v0.2 | 01/07/2026 | Trang | Đồng bộ theo 01_Project_Brief v0.2: gộp Admin CSVC + BGH thành 1 vai trò "Admin trường (BGH trường)"; gộp Epic 0.2 (Dashboard BGH) vào Epic 0.1; bỏ bước duyệt cấp cao riêng trong các US liên quan đặt phòng đặc biệt, kiểm kê, mua sắm, thanh lý; bỏ Kế toán khỏi Stakeholder của US báo cáo |
| v0.3 | 01/07/2026 | Trang | Đồng bộ theo 01_Project_Brief v0.3: hệ thống chỉ còn 1 vai trò tài khoản — Admin trường (BGH trường). Bỏ Epic 0.3 (Dashboard Giáo viên). Viết lại các US đặt phòng, mượn/trả thiết bị, báo hỏng theo mô hình Admin trường nhập hộ (proxy) yêu cầu của Giáo viên/Học sinh nhận qua kênh ngoài hệ thống |
| v0.4 | 01/07/2026 | Trang | Dọn dẹp trùng lặp: xóa hẳn Epic 0.2 (Dashboard BGH) và Epic 0.3 (Dashboard Giáo viên) — 2 stub đã đánh dấu deprecated/out-of-scope, không còn nội dung riêng để giữ. Gộp US 0.1.5 (kéo-thả widget) vào US 0.4.1 (đổi tên Epic 0.4 thành "1.2" cho liền mạch số thứ tự, giữ nguyên ID Epic 0.4/US 0.4.1 để không phá vỡ tham chiếu với 03_Acceptance_Criteria_and_Specs.md) |
| v0.5 | 01/07/2026 | Trang | Dọn dẹp trùng lặp tiếp: rút gọn mô tả cấp Epic ở 7 epic (0.4, 1.2, 2.2, 4.1, 4.2, 5.1, 5.2, 6.1) vì đang lặp lại gần như nguyên văn nội dung của US con duy nhất/đầu tiên bên dưới — nội dung chi tiết (Priority, Estimate, Dependency, BR...) vẫn giữ nguyên ở cấp US, không đổi ID nào |
| v0.6 | 01/07/2026 | Trang | Bỏ hẳn Epic 0.4 (Cấu hình Dashboard) và US 0.4.1 theo yêu cầu — tính năng tùy chỉnh/kéo-thả widget không còn trong phạm vi tài liệu này. Đã đồng bộ xóa mục tương ứng ở 03_Acceptance_Criteria_and_Specs.md v0.3 |
| v0.7 | 02/07/2026 | Trang | Đồng bộ Epic 2.1 (Danh mục Tài sản) và Epic 2.2 (Kiểm kê Tài sản) theo code đã triển khai (`asset-catalog.tsx`, `asset-inventory.tsx`): mô hình tài sản đổi thành Tài sản (mã lô) gồm N Đơn vị vật lý (mỗi đơn vị có mã QR, trạng thái, giá trị còn lại riêng); thêm US 2.1.4 (Quản lý đơn vị & mã QR); Epic 2.2 mở rộng quy trình đầy đủ với Hội đồng kiểm kê, trạng thái Từ chối/kiểm kê lại — tách thành US 2.2.1 đến US 2.2.5 |
| v0.8 | 03/07/2026 | Trang | Thêm Epic 2.0: Quản lý khai báo — Loại tài sản (US 2.0.1–2.0.4): "Loại tài sản" hiện đang là danh sách cố định 6 giá trị trong code (`AssetCategory`), nay chuyển thành danh mục do Admin trường tự khai báo qua menu con "Quản lý khai báo" trong CSVC. US 2.1.2/2.1.3 (Thêm/Sửa tài sản) cập nhật để lấy dropdown Loại tài sản từ danh mục mới thay vì danh sách cố định |
| v0.9 | 03/07/2026 | Trang | Rà soát lại US 2.2.2 và US 2.2.3 (Kiểm kê Tài sản) theo đúng code `asset-inventory.tsx`: "Sau kiểm kê" thực ra có 5 chỉ tiêu (thêm "Thanh lý", không chỉ 4); mỗi dòng tài sản còn có Ghi chú (≤200 ký tự) và Tệp đính kèm (tối đa 5 file/dòng); US 2.2.3 bổ sung yêu cầu bắt buộc đính kèm "Biên bản kiểm kê" trước khi gửi duyệt — trước đây tài liệu bỏ sót các chi tiết này |
| v1.0 | 03/07/2026 | Trang | Viết lại toàn bộ Epic 1.2 (Đặt phòng / Lịch sử dụng) theo code thực tế `room-booking.tsx`: bỏ hẳn bước "Chờ xác nhận/Đã xác nhận/Từ chối" — không còn phân biệt phòng thường/phòng đặc biệt cần duyệt riêng; trạng thái lịch (Sắp sử dụng/Đang sử dụng/Đã trả phòng) suy ra tự động theo thời gian thực so với khung giờ đặt; US 1.2.3 đổi từ "Xác nhận/Từ chối yêu cầu đặt phòng đặc biệt" thành "Trả phòng" (tự động khi hết giờ, hoặc chủ động trả sớm khi đang sử dụng); US 1.2.4 (Hủy lịch) bỏ ràng buộc "≥ 2 tiếng trước giờ sử dụng", cho hủy cả khi "Sắp sử dụng" lẫn "Đang sử dụng"; cập nhật các tham chiếu chéo liên quan ở US 0.1.2 và US 1.1.2 |
| v1.1 | 03/07/2026 | Trang | Đồng bộ toàn bộ Epic 2.1 (Danh mục Tài sản) và Epic 3.1 (Phiếu Mượn / Trả) theo code thực tế `asset-catalog.tsx` và `equipment-loan.tsx`: (1) đổi bộ trạng thái đơn vị (tình trạng tài sản) từ "Đang dùng/Hỏng/Đang sửa/Thanh lý" thành **Mới/Hỏng/Mất/Thanh lý** — bỏ hẳn trạng thái trung gian "Đang sửa" (đơn vị hỏng đi sửa vẫn giữ nguyên "Hỏng" cho đến khi Admin trường tự chuyển về "Mới" sau khi sửa xong); (2) thêm chiều trạng thái độc lập mới **Trạng thái sử dụng** (Sẵn sàng sử dụng / Đang sử dụng), suy ra tự động theo việc đơn vị có đang nằm trong phiếu mượn mở hay không — không phải nhập tay; (3) US 2.1.4 bổ sung: lịch sử tình trạng của từng đơn vị hiển thị người thao tác (họ tên - tài khoản), panel đơn vị có thêm bộ lọc theo Trạng thái sử dụng và Tình trạng tài sản; (4) viết lại Epic 3.1: bỏ bước trung gian "Chờ cấp → Xác nhận cấp" — tạo phiếu là vào thẳng "Đang mượn" và đơn vị được mượn tự chuyển "Đang sử dụng" ngay; 1 phiếu mượn cho phép chọn nhiều loại tài sản kèm số lượng mỗi loại (không giới hạn 1 thiết bị/phiếu); danh sách thiết bị để chọn chỉ gồm đơn vị đang "Mới" và "Sẵn sàng sử dụng"; ghi nhận trả không còn bước chọn "Tình trạng khi trả" hay tự động tạo yêu cầu sửa chữa — trả xong đơn vị tự chuyển lại "Sẵn sàng sử dụng", Admin trường tự đổi Tình trạng tài sản sang "Hỏng"/"Mất" và tạo yêu cầu sửa chữa thủ công (US 4.1.1) nếu cần |
| v1.2 | 03/07/2026 | Trang | Đồng bộ Epic 1.1 (Danh mục Phòng) theo code thực tế `room-catalog.tsx` / `facilities.types.ts`: rút gọn bộ trạng thái phòng từ 3 giá trị (Hoạt động / Bảo trì / Đóng cửa) xuống còn 2 giá trị **Đang sử dụng / Ngừng sử dụng** — bỏ hẳn trạng thái trung gian "Bảo trì", không còn phân biệt "tạm dừng để bảo trì" và "đóng cửa hẳn"; cập nhật BR màu trạng thái ở US 1.1.1 (chỉ còn xanh lá / đỏ) và ghi chú soft-delete ở US 1.1.3/1.1.4 (đổi trạng thái sang "Ngừng sử dụng" thay vì "Đóng cửa") |
| v1.3 | 03/07/2026 | Trang | Viết lại Epic 4.1 (Yêu cầu Sửa chữa) theo code thực tế `maintenance-request.tsx` / `facilities.types.ts`: bỏ hẳn đối tượng "Phòng" — chỉ còn áp dụng cho Tài sản/Thiết bị, và chỉ được chọn tài sản đang có đơn vị Tình trạng "Hỏng"; thêm trường Số lượng cần sửa (≤ số lượng đang hỏng), Số điện thoại người xử lý; Người xử lý chuyển từ tùy chọn sang **bắt buộc** ngay khi tạo, đổi hẳn khái niệm "Phân công kỹ thuật viên" (nhập tên rời sau khi tạo) thành **Tiếp nhận** (xác nhận 1 bước, dùng luôn Người xử lý đã nhập); bỏ hẳn AC/BR/Mockup liên quan SLA khẩn cấp 2 tiếng và cảnh báo tự động sau 3 ngày (chưa triển khai, không còn trong phạm vi gần); bỏ hẳn US 4.1.2 (đánh giá sao) — chưa triển khai và không còn trong phạm vi; gộp US 4.1.1 thành 1 story duy nhất bao gồm cả Xem chi tiết và Xóa; xóa tham chiếu "% SLA xử lý đúng hạn" ở US 7.1.3 |
| v1.4 | 03/07/2026 | Trang | Viết lại Epic 6.1 (Thanh lý Tài sản) theo code thực tế `asset-disposal.tsx` / `facilities.types.ts`: bỏ hẳn bước "tự phê duyệt" — không còn trạng thái "Chờ duyệt/Đã duyệt/Từ chối", chỉ còn **Đề xuất** và **Đã thanh lý**; đề xuất chỉ được chọn tài sản đang có đơn vị Tình trạng "Hỏng" (dropdown lọc sẵn, tự điền tên/giá trị còn lại), thêm trường Số lượng thanh lý (≤ số lượng đang hỏng); "Lý do" đổi từ dropdown 2 giá trị cố định sang nhập tự do (textarea); "Xác nhận đã thanh lý" chuyển thẳng Đề xuất → Đã thanh lý, bắt buộc tải lên **nhiều** biên bản đính kèm (PDF/Word/ảnh, tối đa 5 file, ≤10MB/file — không giới hạn 1 file như trước); bổ sung Xóa đề xuất (mọi trạng thái) và Xem chi tiết (modal đầy đủ thông tin + danh sách biên bản) |
| v1.5 | 04/07/2026 | Trang | Viết lại Epic 5.1 (Kế hoạch Mua sắm) và Epic 5.2 (Nhập kho) theo code thực tế `procurement-plan.tsx` / `goods-receipt.tsx` / `facilities.types.ts`: **US 5.1.1** — form chuyển sang drawer 1/2 màn hình, bỏ trường "Năm học", mã kế hoạch tự sinh (không nhập tay); 1 kế hoạch giờ gồm **nhiều dòng tài sản** thay vì 1 hạng mục duy nhất — chọn nhiều Loại tài sản trước, sau đó chọn Tài sản thuộc các loại đã chọn (lọc gộp), mỗi tài sản có Số lượng và Dự toán riêng; thêm trường "Ngày đề xuất" (bắt buộc); "Duyệt một phần" không còn là 1 ô nhập ghi chú đơn giản mà mở lại drawer liệt kê từng dòng tài sản để Admin trường sửa Số lượng duyệt (≤ số lượng đề xuất) và Dự toán duyệt riêng từng dòng; badge trạng thái bỏ icon. **US 5.2.1** — form chuyển sang drawer 1/2 màn hình, bỏ trường "Mã phiếu" (tự sinh); "Mã kế hoạch mua sắm" đổi từ ô nhập tay thành **dropdown chọn từ kế hoạch đã duyệt toàn bộ/một phần**; chọn kế hoạch xong hệ thống tự sinh danh sách tài sản kèm **số lượng còn lại chưa nhập kho** (không phải toàn bộ số lượng đã duyệt) — 1 kế hoạch có thể tạo nhiều phiếu nhập kho cho tới khi hết số lượng; mỗi dòng có ô nhập Đơn giá, tự tính Thành tiền, và Tổng tiền toàn phiếu; bỏ trạng thái "Nháp" — tạo phiếu là **Đã ghi nhận** ngay (tự động tạo tài sản mới); thay hành động "Xóa" bằng **"Hủy phiếu"** (trạng thái "Đã hủy", giữ lại lịch sử) — hủy phiếu sẽ trả lại số lượng cho kế hoạch để nhập bù ở phiếu khác; bổ sung Xem chi tiết (drawer đầy đủ thông tin + bảng tài sản) và **File đính kèm** (hóa đơn, hình ảnh — PDF/Word/JPG/PNG, tối đa 5 file, ≤10MB/file) |
| v1.6 | 04/07/2026 | Trang | Thêm Epic 2.3: Cấp phát / Thu hồi Tài sản (US 2.3.1–2.3.2) theo code mới triển khai `asset-assignment.tsx` / `facilities.types.ts`: nghiệp vụ mới, khác Epic 3.1 (Mượn/Trả) — cấp phát là giao tài sản **dài hạn, cố định** cho 1 người nhận (có SĐT bắt buộc) tại 1 Vị trí (dropdown từ danh mục Phòng, Epic 1.1), không có hạn trả; menu riêng "Cấp phát / Thu hồi" đặt ngay sau "Danh mục tài sản" trong nhóm Tài sản. Đơn vị đang cấp phát loại trừ lẫn nhau với đơn vị đang mượn (cùng đọc/ghi Trạng thái sử dụng — Epic 2.1). US 2.3.2 (Thu hồi) hỗ trợ **thu hồi một phần**: chọn từng loại tài sản + số lượng muốn thu hồi (mặc định = số lượng đang cấp phát, admin sửa nhỏ lại nếu muốn giữ một phần), có thể thu hồi rải rác nhiều lượt — phiếu có 3 trạng thái Đang cấp phát / Thu hồi một phần / Đã thu hồi (khi mọi tài sản đã thu hồi hết); mỗi lượt thu hồi lưu đầy đủ lịch sử (ngày, lý do bắt buộc, tài sản + số lượng thu hồi lượt đó) |
| v1.7 | 04/07/2026 | Trang | **Gộp Epic 4.1 (Yêu cầu Sửa chữa) và Epic 4.2 (Bảo trì Định kỳ) thành 1 Epic duy nhất "Sửa chữa / Bảo trì"** theo code thực tế `maintenance-request.tsx` / `facilities.types.ts` (menu đổi tên "Sửa chữa/bảo trì", `maintenance-schedule.tsx` đã xóa hẳn): US 4.1.1 đổi tên thành "Tạo và xử lý yêu cầu sửa chữa/bảo trì", dùng chung 1 form/1 danh sách/1 luồng trạng thái (Mới → Tiếp nhận → Hoàn thành) cho cả 2 loại; thêm trường **Loại yêu cầu** (Sửa chữa / Bảo trì) chọn đầu tiên trong form — Sửa chữa giữ nguyên điều kiện cũ (chỉ chọn tài sản đang có đơn vị Hỏng, giới hạn số lượng theo số lượng đang hỏng, nhãn "Mô tả sự cố"), Bảo trì chọn được **tài sản bất kỳ** (giới hạn số lượng theo tổng số lượng tài sản, nhãn "Lý do bảo trì"); mã yêu cầu dùng chung 1 định dạng `SC-...`; **bỏ hẳn US 4.2.1 và toàn bộ cơ chế lập lịch định kỳ tự động** (Tần suất, Ngày đến hạn, tự tính Sắp đến hạn/Đến hạn/Quá hạn, nhắc trước 7 ngày) — Bảo trì giờ tạo thủ công từng đợt như Sửa chữa, không còn tự sinh theo lịch; xóa tham chiếu US 4.2.1 khỏi Dependency của US 0.1.2, US 0.1.4 (không còn "bảo trì định kỳ đến hạn/quá hạn" để cảnh báo) và US 7.1.3 (chỉ còn phụ thuộc US 4.1.1) |
| v1.8 | 04/07/2026 | Trang | Đồng bộ Epic 7.1 (Báo cáo & Thống kê) theo code thực tế `facilities-reports.tsx`: **bỏ hẳn US 7.1.2 (Báo cáo sử dụng phòng)** — tab "Sử dụng phòng" đã bị loại khỏi màn hình báo cáo, không còn trong phạm vi gần; đổi số **US 7.1.3 → US 7.1.2** (Báo cáo bảo trì/sửa chữa) để đánh số liền mạch; **US 7.1.1 (Báo cáo tổng hợp tài sản)** viết lại Ghi chú theo đúng UI hiện tại — bỏ hẳn số liệu Nguyên giá/Giá trị còn lại (thẻ tổng hợp và bảng "Theo loại tài sản" không còn hiển thị giá trị tiền), đổi sang thống kê **số lượng theo Tình trạng/Trạng thái sử dụng** cho từng loại tài sản (Sẵn sàng sử dụng / Đang sử dụng / Hỏng / Mất / Thanh lý — đồng bộ với bộ trạng thái ở Epic 2.1); xóa tham chiếu US 7.1.2 (rooms) khỏi mục lục 01_Project_Brief.md |
| v1.9 | 04/07/2026 | Trang | Bổ sung logic **"Vị trí hiệu lực"** của đơn vị tài sản theo code `asset-catalog.tsx` (hàm `getUnitEffectiveLocation`): khi 1 đơn vị đang có phiếu cấp phát còn mở (Epic 2.3, US 2.3.1), trường "Vị trí" hiển thị ở US 2.1.4 (chi tiết đơn vị, panel Đơn vị & mã QR) và xuất Excel US 2.1.1 phải hiển thị **Vị trí cấp phát hiện tại** (Phòng/Vị trí của phiếu đang mở), không phải vị trí gốc lúc nhập tài sản; sau khi thu hồi (US 2.3.2), Vị trí tự động quay lại vị trí gốc ban đầu. Cập nhật US 2.1.1 (Ghi chú xuất Excel), US 2.1.4 (thêm BR5) và đoạn mô tả đầu Epic 2.1 |
| v1.10 | 04/07/2026 | Trang | Bổ sung bộ lọc **theo khoảng thời gian (Từ ngày – Đến ngày)** cho US 1.2.1 (Xem lịch sử dụng phòng) theo code `room-booking.tsx` — lọc theo Ngày đặt, dùng kết hợp được với bộ lọc Trạng thái và ô tìm kiếm hiện có, áp dụng cho cả bảng danh sách lẫn xuất Excel |
| v1.11 | 04/07/2026 | Trang | Mở rộng bộ lọc **theo khoảng thời gian (Từ ngày – Đến ngày)** sang 7 nghiệp vụ còn lại theo code thực tế tương ứng: US 2.3.1 (Cấp phát/Thu hồi — lọc theo Ngày cấp phát, `asset-assignment.tsx`), US 2.2.1 (Kiểm kê tài sản — lọc theo Ngày bắt đầu, `asset-inventory.tsx`), US 3.1.1 (Mượn/Trả — lọc theo Ngày mượn, `equipment-loan.tsx`), US 4.1.1 (Sửa chữa/Bảo trì — lọc theo Ngày tạo, `maintenance-request.tsx`), US 6.1.1 (Thanh lý tài sản — lọc theo Ngày đề xuất, `asset-disposal.tsx`), US 5.1.1 (Kế hoạch mua sắm — lọc theo Ngày đề xuất, `procurement-plan.tsx`), US 5.2.1 (Nhập kho — lọc theo Ngày nhập, `goods-receipt.tsx`); tất cả dùng kết hợp được với các bộ lọc hiện có và áp dụng cho cả bảng danh sách lẫn xuất Excel (nếu màn hình đã có xuất Excel) |

---

## 1. Theme 0: Dashboard — Trang tổng quan

*Theme = nhóm chức năng lớn. Epic = một năng lực con. Story = một lát cắt giao được trong 1 sprint.*

### 1.1. Epic 0.1: Dashboard Admin trường (BGH trường)

Là Admin trường (BGH trường), tôi muốn thấy toàn bộ tình trạng CSVC, danh sách việc cần làm hôm nay và số liệu vĩ mô để ra quyết định ngay khi vào hệ thống — đây là dashboard duy nhất trong hệ thống vì chỉ có 1 vai trò tài khoản.

#### 1.1.1. User stories

**US 0.1.1 — Xem KPI tổng quan CSVC**
Là Admin trường (BGH trường), tôi muốn xem các chỉ số KPI tổng quan khi vào Dashboard, để có thể nắm nhanh tình trạng cơ sở vật chất toàn trường mà không cần vào từng màn hình.

| | |
|---|---|
| **Priority (MoSCoW)** | Must |
| **Estimate** | 8 SP |
| **Dependency** | Phụ thuộc dữ liệu tổng hợp từ US 1.1.1 (danh sách phòng), US 2.1.1 (danh sách tài sản), US 4.1.1 (yêu cầu SC), US 1.2.2 (lịch đặt phòng), US 3.1.1 (mượn thiết bị) |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | BR1: KPI tính theo ngày học (loại trừ T7/CN/lễ); BR2: thẻ KPI nhóm "Công việc" > 0 phải hiển thị màu cảnh báo; BR3: bao gồm cả số liệu vĩ mô phục vụ ra quyết định (trước đây là US 0.2.1 riêng cho BGH) |

**US 0.1.2 — Widget: Việc cần làm hôm nay**
Là Admin trường (BGH trường), tôi muốn thấy danh sách công việc cần xử lý hôm nay ngay trên Dashboard, để có thể không bỏ sót việc quan trọng.

| | |
|---|---|
| **Priority (MoSCoW)** | Must |
| **Estimate** | 5 SP |
| **Dependency** | Phụ thuộc US 4.1.1 (yêu cầu Sửa chữa/Bảo trì chưa tiếp nhận/khẩn cấp), US 3.1.1 (thiết bị quá hạn mượn), US 6.1.1 (đề xuất thanh lý chưa xác nhận), US 5.1.1 (kế hoạch mua sắm), US 2.2.4 (kết quả kiểm kê chờ xác nhận) |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | BR1: tối đa 10 mục hiển thị, có "Xem thêm"; BR2: mục tự biến mất khi xử lý xong (real-time); BR3: gộp các mục "chờ phê duyệt" (kiểm kê, mua sắm) và "chờ xác nhận đã thanh lý" (thanh lý — không còn bước phê duyệt riêng) vào cùng danh sách này vì không còn bước chuyển giao cho vai trò khác — đặt phòng không còn mục nào ở đây vì không còn trạng thái "chờ xác nhận" (xem Epic 1.2 v1.0); BR4: bao gồm cả các yêu cầu chưa nhập hộ (mượn thiết bị/báo hỏng tiếp nhận qua kênh ngoài hệ thống nhưng chưa nhập vào hệ thống) nếu được ghi nhận nháp |

**US 0.1.3 — Widget: Lịch sử dụng phòng hôm nay**
Là Admin trường (BGH trường), tôi muốn thấy lịch sử dụng phòng trong ngày ngay trên Dashboard, để có thể biết phòng nào đang bận, phòng nào đang trống mà không cần vào màn hình lịch.

| | |
|---|---|
| **Priority (MoSCoW)** | Should |
| **Estimate** | 5 SP |
| **Dependency** | Phụ thuộc US 1.2.1 (xem lịch sử dụng phòng) |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | Timeline 7:00–18:00, có đường kẻ chỉ giờ hiện tại và link "Xem lịch đầy đủ" |

**US 0.1.4 — Widget: Cảnh báo & Nhắc nhở**
Là Admin trường (BGH trường), tôi muốn nhận cảnh báo sớm về các vấn đề tiềm ẩn, để có thể xử lý trước khi ảnh hưởng đến hoạt động dạy học.

| | |
|---|---|
| **Priority (MoSCoW)** | Should |
| **Estimate** | 8 SP |
| **Dependency** | Phụ thuộc US 3.1.1 (mượn quá hạn), US 2.2.4 (kiểm kê quá hạn chờ xác nhận), US 2.1.2 (khấu hao tài sản) |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | BR1: cảnh báo Đỏ không thể dismiss; BR2: badge số lượng cảnh báo trên menu CSVC |

---

## 2. Theme I: Quản lý Phòng / Không gian

### 2.1. Epic 1.1: Danh mục Phòng

Là Admin trường (BGH trường), tôi muốn quản lý thông tin các phòng trong trường để theo dõi và điều phối sử dụng hiệu quả.

#### 2.1.1. User stories

**US 1.1.1 — Xem danh sách phòng**
Là Admin trường (BGH trường), tôi muốn xem danh sách tất cả các phòng, để có thể nắm tổng quan tình trạng phòng trong trường.

| | |
|---|---|
| **Priority (MoSCoW)** | Must |
| **Estimate** | 3 SP |
| **Dependency** | Không (nền tảng của Epic 1.1) |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | BR1: màu trạng thái Đang sử dụng = xanh lá, Ngừng sử dụng = đỏ |

**US 1.1.2 — Thêm mới phòng**
Là Admin trường (BGH trường), tôi muốn thêm mới phòng vào hệ thống, để có thể cập nhật khi có phòng mới.

| | |
|---|---|
| **Priority (MoSCoW)** | Must |
| **Estimate** | 5 SP |
| **Dependency** | US 1.1.1 |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | BR1: mã phòng duy nhất toàn hệ thống; BR2: loại phòng (Lab, Hội trường) chỉ dùng để phân loại/hiển thị — không còn ảnh hưởng luồng xác nhận đặt phòng, mọi loại phòng đều xử lý như nhau ở Epic 1.2 |

**US 1.1.3 — Cập nhật thông tin phòng**
Là Admin trường (BGH trường), tôi muốn chỉnh sửa thông tin phòng, để có thể dữ liệu luôn phản ánh đúng thực tế.

| | |
|---|---|
| **Priority (MoSCoW)** | Must |
| **Estimate** | 3 SP |
| **Dependency** | US 1.1.1, US 1.1.2 |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | BR1: không đổi trạng thái "Ngừng sử dụng" nếu còn lịch đặt chưa hủy; BR2: mọi thay đổi trạng thái phải ghi log |

**US 1.1.4 — Xóa / Vô hiệu hóa phòng**
Là Admin trường (BGH trường), tôi muốn vô hiệu hóa phòng không còn dùng, để có thể danh sách không bị rác dữ liệu.

| | |
|---|---|
| **Priority (MoSCoW)** | Should |
| **Estimate** | 3 SP |
| **Dependency** | US 1.1.1 |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | BR1: không xóa vật lý phòng đã có lịch sử — chỉ soft delete (đổi trạng thái "Ngừng sử dụng") |

### 2.2. Epic 1.2: Đặt phòng / Lịch sử dụng

Là Admin trường (BGH trường), tôi muốn quản lý toàn bộ vòng đời đặt phòng — xem lịch, nhập hộ yêu cầu, hủy lịch và trả phòng — theo yêu cầu của Giáo viên (nhận qua kênh ngoài hệ thống: gặp trực tiếp, điện thoại...), để tổ chức hoạt động mà không bị trùng lịch. Không còn bước xác nhận/từ chối thủ công: trạng thái lịch (Sắp sử dụng/Đang sử dụng/Đã trả phòng) được hệ thống tự suy ra theo thời gian thực so với khung giờ đã đặt, không phân biệt phòng thường/phòng đặc biệt.

#### 2.2.1. User stories

**US 1.2.1 — Xem lịch sử dụng phòng**
Là Admin trường (BGH trường), tôi muốn xem lịch sử dụng phòng, để có thể biết phòng nào đang trống và nhập hộ nhanh khi Giáo viên yêu cầu đặt phòng.

| | |
|---|---|
| **Priority (MoSCoW)** | Must |
| **Estimate** | 5 SP |
| **Dependency** | US 1.1.1 (danh mục phòng) |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | Dạng bảng danh sách, lọc theo trạng thái (Sắp sử dụng/Đang sử dụng/Đã trả phòng/Đã hủy) và theo khoảng thời gian (Từ ngày – Đến ngày, dựa trên Ngày đặt); trạng thái suy ra tự động theo thời gian, không cần thao tác thủ công |

**US 1.2.2 — Tạo yêu cầu đặt phòng**
Là Admin trường (BGH trường), tôi muốn nhập hộ yêu cầu đặt phòng cho buổi học/họp của Giáo viên (nhận qua kênh ngoài hệ thống), để có thể đảm bảo có chỗ và không trùng lịch.

| | |
|---|---|
| **Priority (MoSCoW)** | Must |
| **Estimate** | 8 SP |
| **Dependency** | US 1.2.1 |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | BR1: dropdown Phòng chỉ hiển thị phòng còn trống trong khung Ngày + Giờ đã nhập, lọc động ngay khi nhập đủ 3 trường; BR2: lịch mới tạo luôn ở trạng thái "Sắp sử dụng", không còn bước chờ xác nhận nào dù là phòng thường hay phòng Lab/Hội trường; BR3: Admin trường (BGH trường) là người duy nhất thao tác nên có thể sửa/hủy/xóa bất kỳ lịch nào trực tiếp |

**US 1.2.3 — Trả phòng**
Là Admin trường (BGH trường), tôi muốn đánh dấu một lịch đang sử dụng là đã trả phòng (tự động khi hết giờ, hoặc chủ động khi Giáo viên trả sớm), để phòng được giải phóng kịp thời cho người khác sử dụng.

| | |
|---|---|
| **Priority (MoSCoW)** | Must |
| **Estimate** | 3 SP |
| **Dependency** | US 1.2.2 |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | BR1: hệ thống tự chuyển "Đang sử dụng" → "Đã trả phòng" ngay khi qua giờ kết thúc, không cần thao tác; BR2: khi lịch đang "Đang sử dụng", Admin trường có thể chủ động bấm "Trả phòng" để đánh dấu trả sớm, có dialog xác nhận đơn giản (không cần nhập lý do) |

**US 1.2.4 — Hủy lịch đặt phòng**
Là Admin trường (BGH trường), tôi muốn hủy lịch đặt phòng (theo yêu cầu của Giáo viên hoặc chủ động), để có thể trả lại slot cho người khác sử dụng.

| | |
|---|---|
| **Priority (MoSCoW)** | Should |
| **Estimate** | 3 SP |
| **Dependency** | US 1.2.2 |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | BR1: áp dụng cho lịch đang ở trạng thái "Sắp sử dụng" hoặc "Đang sử dụng" — không giới hạn khoảng cách tới giờ sử dụng; BR2: bắt buộc nhập lý do hủy; BR3: lịch đã "Đã trả phòng" hoặc "Đã hủy" không thể hủy lại (đã ở trạng thái cuối) |

---

## 3. Theme II: Quản lý Tài sản / Trang thiết bị

### 3.0. Epic 2.0: Quản lý khai báo — Loại tài sản

Là Admin trường (BGH trường), tôi muốn tự khai báo, chỉnh sửa và ngừng sử dụng các loại tài sản, để có thể phân loại tài sản linh hoạt theo nhu cầu thực tế của trường mà không phụ thuộc vào việc sửa code. Danh mục này nằm trong menu con **"Quản lý khai báo"** của CSVC, tách biệt khỏi Epic 2.1 (Danh mục Tài sản) — Epic 2.1 chỉ *tiêu thụ* danh mục này khi thêm/sửa tài sản.

#### 3.0.1. User stories

**US 2.0.1 — Xem danh sách loại tài sản**
Là Admin trường (BGH trường), tôi muốn xem danh sách các loại tài sản đã khai báo, để có thể nắm được đang có những loại nào và loại nào đang được dùng.

| | |
|---|---|
| **Priority (MoSCoW)** | Should |
| **Estimate** | 3 SP |
| **Dependency** | Không (nền tảng của Epic 2.0) |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | Hỗ trợ tìm theo mã/tên loại; hiển thị số tài sản đang dùng mỗi loại (đếm từ Epic 2.1) |

**US 2.0.2 — Thêm mới loại tài sản**
Là Admin trường (BGH trường), tôi muốn khai báo loại tài sản mới, để có thể phân loại tài sản mới phát sinh mà danh sách hiện có chưa đáp ứng.

| | |
|---|---|
| **Priority (MoSCoW)** | Should |
| **Estimate** | 3 SP |
| **Dependency** | US 2.0.1 |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | BR1: mã loại tài sản duy nhất toàn hệ thống; loại mới tạo ở trạng thái "Đang dùng", xuất hiện ngay trong dropdown "Loại tài sản" ở US 2.1.2 |

**US 2.0.3 — Cập nhật loại tài sản**
Là Admin trường (BGH trường), tôi muốn chỉnh sửa tên/mô tả của loại tài sản, để có thể đảm bảo dữ liệu phân loại luôn rõ ràng, dễ hiểu.

| | |
|---|---|
| **Priority (MoSCoW)** | Should |
| **Estimate** | 2 SP |
| **Dependency** | US 2.0.1, US 2.0.2 |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | BR1: mã loại tài sản không sửa được sau khi tạo; tên mới áp dụng ngay cho các tài sản đang gắn loại này |

**US 2.0.4 — Ngừng sử dụng loại tài sản**
Là Admin trường (BGH trường), tôi muốn ngừng sử dụng một loại tài sản không còn phù hợp, để có thể danh sách dropdown không bị rác các loại đã lỗi thời, mà vẫn giữ đúng dữ liệu lịch sử của tài sản cũ.

| | |
|---|---|
| **Priority (MoSCoW)** | Could |
| **Estimate** | 2 SP |
| **Dependency** | US 2.0.1 |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | BR1: không xóa vật lý — chỉ soft delete (đổi trạng thái "Ngừng dùng"), kể cả khi đang có tài sản dùng loại đó; BR2: loại "Ngừng dùng" bị ẩn khỏi dropdown khi *thêm mới* tài sản (US 2.1.2) nhưng vẫn hiển thị bình thường khi *sửa* tài sản cũ đã dùng loại đó (US 2.1.3) |

---

### 3.1. Epic 2.1: Danh mục Tài sản

Là Admin trường (BGH trường), tôi muốn quản lý toàn bộ tài sản, thiết bị của trường để theo dõi vòng đời và giá trị. Mỗi tài sản khai báo là một **mã lô/loại** (VD: "Bộ bàn ghế học sinh"), gồm N **đơn vị vật lý** cụ thể — mỗi đơn vị có mã đơn vị riêng, 1 mã QR riêng, phục vụ kiểm kê quét từng cái (Epic 2.2). Mỗi đơn vị theo dõi độc lập 2 chiều trạng thái: **Tình trạng tài sản** (Mới/Hỏng/Mất/Thanh lý — Admin trường tự cập nhật) và **Trạng thái sử dụng** (Sẵn sàng sử dụng/Đang sử dụng — hệ thống tự suy ra theo việc đơn vị có đang nằm trong phiếu mượn mở hay không, xem Epic 3.1), cùng giá trị còn lại. **Vị trí** hiển thị của 1 đơn vị cũng không cố định: mặc định là vị trí gốc lúc nhập tài sản, nhưng nếu đơn vị đang có phiếu cấp phát còn mở (Epic 2.3), Vị trí hiển thị đổi thành nơi đang cấp phát tới — quay lại vị trí gốc ngay khi được thu hồi.

#### 3.1.1. User stories

**US 2.1.1 — Xem danh sách tài sản**
Là Admin trường (BGH trường), tôi muốn xem danh sách tài sản, để có thể nắm tổng quan số lượng và tình trạng thiết bị.

| | |
|---|---|
| **Priority (MoSCoW)** | Must |
| **Estimate** | 3 SP |
| **Dependency** | Không (nền tảng của Epic 2.1) |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | Hỗ trợ tìm theo mã tài sản/tên/mã đơn vị/seri, lọc theo loại/tình trạng tài sản và xuất Excel theo bộ lọc hiện tại (xuất theo từng đơn vị, không theo từng dòng tài sản); cột "Vị trí" khi xuất lấy theo Vị trí hiệu lực của từng đơn vị (xem US 2.1.4 BR5) — đơn vị đang cấp phát xuất ra nơi đang cấp phát, không phải vị trí gốc |

**US 2.1.2 — Thêm mới tài sản**
Là Admin trường (BGH trường), tôi muốn nhập tài sản mới vào hệ thống theo hình thức quản lý (số lượng hoặc số seri), để có thể theo dõi từ lúc mua về đến từng đơn vị vật lý.

| | |
|---|---|
| **Priority (MoSCoW)** | Must |
| **Estimate** | 8 SP |
| **Dependency** | US 2.1.1, US 1.1.1 (chọn vị trí đặt = phòng), US 2.0.1 (chọn Loại tài sản từ danh mục khai báo) |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | BR1: mã tài sản duy nhất; BR2: chọn hình thức quản lý — "Theo số lượng" (hệ thống tự sinh mã đơn vị theo số lượng nhập) hoặc "Theo số seri" (nhập danh sách seri, không trùng nhau và không trùng seri đã có trong hệ thống); BR3: mỗi đơn vị sinh ra tự động có 1 mã QR riêng, tình trạng tài sản ban đầu "Mới", trạng thái sử dụng ban đầu "Sẵn sàng sử dụng", giá trị còn lại ban đầu = Đơn giá. Liên quan US 5.2.1 (tự động tạo khi nhập kho) |

**US 2.1.3 — Cập nhật thông tin tài sản**
Là Admin trường (BGH trường), tôi muốn cập nhật thông tin tài sản và số lượng đơn vị, để có thể đảm bảo dữ liệu chính xác theo thực tế.

| | |
|---|---|
| **Priority (MoSCoW)** | Must |
| **Estimate** | 5 SP |
| **Dependency** | US 2.1.1, US 2.1.2 |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | Tình trạng tài sản theo từng đơn vị: Mới ↔ Hỏng, Mới/Hỏng → Mất, Mới/Hỏng → Thanh lý (không có trạng thái trung gian "Đang sửa" — đơn vị hỏng đi sửa vẫn hiển thị "Hỏng" đến khi Admin trường tự chuyển về "Mới" sau khi sửa xong, xem US 4.1.1). Trạng thái sử dụng (Sẵn sàng sử dụng/Đang sử dụng) không sửa tay được — chỉ do Epic 3.1 (mượn/trả) cập nhật tự động. BR1: mã tài sản và hình thức quản lý không sửa được sau khi tạo; BR2: với tài sản "Theo số lượng", tăng số lượng tự sinh thêm đơn vị + mã QR mới, giảm số lượng chỉ được bớt đơn vị tình trạng "Mới" và trạng thái sử dụng "Sẵn sàng sử dụng" (chưa có lịch sử Hỏng/Mất/Thanh lý, không đang trong phiếu mượn mở); BR3: mỗi lần đổi tình trạng tài sản ghi 1 dòng vào lịch sử tình trạng của đơn vị, kèm họ tên - tài khoản người thao tác |

**US 2.1.4 — Quản lý đơn vị & mã QR của tài sản**
Là Admin trường (BGH trường), tôi muốn xem, lọc, cập nhật tình trạng/giá trị còn lại và in mã QR cho từng đơn vị (hoặc nhiều đơn vị cùng lúc) của một tài sản, để có thể dán mã QR phục vụ kiểm kê và quản lý theo từng đơn vị vật lý thực tế.

| | |
|---|---|
| **Priority (MoSCoW)** | Should |
| **Estimate** | 8 SP |
| **Dependency** | US 2.1.2 |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | BR1: chọn nhiều đơn vị để chuyển tình trạng tài sản hàng loạt hoặc in mã QR hàng loạt; BR2: in mã QR cho 1 đơn vị, nhiều đơn vị đã chọn, hoặc toàn bộ đơn vị của tài sản; BR3: lọc danh sách đơn vị theo Trạng thái sử dụng và/hoặc Tình trạng tài sản (multiselect, độc lập với ô tìm kiếm ở US 2.1.1); BR4: mỗi đơn vị có tab "Lịch sử tình trạng" liệt kê toàn bộ lần đổi tình trạng tài sản (từ trạng thái nào sang trạng thái nào, ngày, ghi chú, họ tên - tài khoản người thao tác) và tab "Lịch sử sử dụng" liệt kê các lượt mượn/trả (người mượn, mục đích, ngày mượn, hạn trả, ngày trả); BR5: cột "Vị trí" trong danh sách đơn vị và ở màn "Thông tin về tài sản" hiển thị **Vị trí hiệu lực** — nếu đơn vị đang có phiếu cấp phát còn mở (Epic 2.3, US 2.3.1), hiển thị Vị trí của phiếu cấp phát đó (không phải vị trí gốc); nếu chưa từng cấp phát hoặc đã được thu hồi (US 2.3.2), hiển thị vị trí gốc lúc nhập tài sản — không lưu field vị trí riêng, luôn suy ra từ lịch sử cấp phát tại thời điểm xem |

### 3.2. Epic 2.2: Kiểm kê Tài sản

Đối chiếu định kỳ số liệu sổ sách với thực tế thông qua các đợt kiểm kê, có hội đồng kiểm kê phụ trách và vòng lặp từ chối/kiểm kê lại nếu kết quả chưa đạt (chi tiết ở US 2.2.1 – US 2.2.5 bên dưới).

#### 3.2.1. User stories

**US 2.2.1 — Tạo đợt kiểm kê**
Là Admin trường (BGH trường), tôi muốn tạo đợt kiểm kê với phạm vi, thời gian và hội đồng kiểm kê, để có thể bắt đầu quy trình đếm và đối chiếu tài sản thực tế.

| | |
|---|---|
| **Priority (MoSCoW)** | Should |
| **Estimate** | 8 SP |
| **Dependency** | US 2.1.1 (danh mục tài sản) |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | BR1: mã đợt kiểm kê duy nhất toàn hệ thống; BR2: phạm vi chọn "Toàn trường" hoặc theo phòng cụ thể (chọn nhiều); BR3: hội đồng kiểm kê bắt buộc có ít nhất 1 thành viên và đúng 1 người giữ vai trò "Trưởng ban"; BR4: đợt mới tạo ở trạng thái "Đang chuẩn bị", chỉnh sửa được tự do cho đến khi bấm "Bắt đầu kiểm kê"; danh sách đợt kiểm kê hỗ trợ lọc theo khoảng thời gian (Từ ngày – Đến ngày, dựa trên Ngày bắt đầu) |

**US 2.2.2 — Bắt đầu kiểm kê & nhập kết quả thực tế**
Là Admin trường (BGH trường), tôi muốn bắt đầu đợt kiểm kê và nhập số lượng thực tế (sử dụng được / hỏng / mất / thừa / thanh lý) cho từng tài sản trong phạm vi, kèm ghi chú và tệp đính kèm nếu cần, để có thể ghi nhận đúng hiện trạng đếm được.

| | |
|---|---|
| **Priority (MoSCoW)** | Should |
| **Estimate** | 13 SP |
| **Dependency** | US 2.2.1 |
| **Nguồn / Stakeholder** | Admin trường (BGH trường), hội đồng kiểm kê |
| **Ghi chú** | BR1: bấm "Bắt đầu kiểm kê" chuyển đợt từ "Đang chuẩn bị" sang "Đang kiểm kê", tài sản trong phạm vi bị khóa không cho đề xuất thanh lý (US 6.1.1); BR2: số liệu "Trước kiểm kê" (sử dụng được/hỏng/mất/thanh lý) suy ra tự động từ trạng thái hiện tại của các đơn vị thuộc tài sản, không nhập tay; BR3: "Sau kiểm kê" nhập 5 chỉ tiêu — sử dụng được, hỏng, mất, thừa, thanh lý; BR4: có nút "Lưu tạm" để lưu nháp giữa chừng mà chưa gửi duyệt; BR5: mỗi dòng tài sản có thể nhập Ghi chú (≤200 ký tự) và đính kèm tối đa 5 file (≤10MB/file, pdf/doc/docx/jpg/jpeg/png) |

**US 2.2.3 — Hoàn tất kiểm kê & xem báo cáo chênh lệch**
Là Admin trường (BGH trường), tôi muốn hoàn tất nhập kết quả, đính kèm biên bản kiểm kê và gửi duyệt, để hệ thống tự tính chênh lệch giữa số liệu trước/sau kiểm kê.

| | |
|---|---|
| **Priority (MoSCoW)** | Should |
| **Estimate** | 5 SP |
| **Dependency** | US 2.2.2 |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | BR1: bấm "Hoàn tất, gửi duyệt" bắt buộc đính kèm 1 file "Biên bản kiểm kê" trước khi hệ thống cho gửi, nếu không sẽ báo lỗi và giữ nguyên trạng thái; BR2: sau khi gửi hợp lệ, đợt chuyển sang "Chờ xác nhận", khóa không cho sửa kết quả/ghi chú/tệp đính kèm từng dòng; BR3: chênh lệch = (thiếu hụt "sử dụng được" so với trước kiểm kê) + (số thừa) + (số thanh lý), hiển thị màu theo dấu âm/dương; BR4: xuất Excel phiếu kiểm kê chi tiết theo từng tài sản (trước/sau/chênh lệch, ghi chú, tên tệp đính kèm) |

**US 2.2.4 — Xác nhận hoặc từ chối kết quả kiểm kê**
Là Admin trường (BGH trường), tôi muốn xác nhận hoặc từ chối kết quả kiểm kê đã gửi duyệt, để có thể đảm bảo số liệu chính thức trước khi đóng đợt.

| | |
|---|---|
| **Priority (MoSCoW)** | Should |
| **Estimate** | 5 SP |
| **Dependency** | US 2.2.3 |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | BR1: xác nhận → đợt chuyển "Đã xác nhận", có hiệu lực chính thức, không qua bước duyệt cấp trên riêng; BR2: từ chối bắt buộc nhập lý do, đợt chuyển sang "Từ chối" (xem US 2.2.5 để kiểm kê lại) |

**US 2.2.5 — Kiểm kê lại sau khi bị từ chối**
Là Admin trường (BGH trường), tôi muốn đưa đợt kiểm kê bị từ chối quay lại trạng thái đang kiểm kê, để hội đồng có thể bổ sung/chỉnh sửa và nộp lại kết quả.

| | |
|---|---|
| **Priority (MoSCoW)** | Could |
| **Estimate** | 3 SP |
| **Dependency** | US 2.2.4 |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | BR1: đợt "Từ chối" bấm "Kiểm kê lại" → chuyển về "Đang kiểm kê", xóa lý do từ chối, giữ nguyên kết quả đã nhập trước đó để chỉnh sửa tiếp (không nhập lại từ đầu) |

---

### 3.3. Epic 2.3: Cấp phát / Thu hồi Tài sản

Là Admin trường (BGH trường), tôi muốn cấp phát tài sản cố định cho 1 người phụ trách cụ thể (có SĐT) tại 1 Vị trí (chọn từ danh mục Phòng, Epic 1.1) và thu hồi khi cần điều chuyển, để có thể theo dõi tài sản nào đang được ai quản lý lâu dài — khác hẳn Epic 3.1 (Mượn/Trả) vốn là mượn tạm có hạn trả, không gắn với 1 người/vị trí cố định. Menu "Cấp phát / Thu hồi" đặt ngay sau "Danh mục tài sản" trong nhóm Tài sản của sidebar CSVC. Cấp phát không có hạn trả; đơn vị đang cấp phát và đơn vị đang mượn (Epic 3.1) loại trừ lẫn nhau — cùng chi phối 1 chiều **Trạng thái sử dụng** của đơn vị (Epic 2.1). Thu hồi hỗ trợ **thu hồi một phần**: chọn riêng từng loại tài sản và số lượng muốn thu hồi trong 1 lượt, có thể thu hồi rải rác nhiều lượt cho tới khi hết.

#### 3.3.1. User stories

**US 2.3.1 — Tạo phiếu cấp phát**
Là Admin trường (BGH trường), tôi muốn tạo phiếu cấp phát tài sản cho 1 người nhận cụ thể tại 1 Vị trí, để có thể giao tài sản dài hạn và biết rõ ai đang chịu trách nhiệm quản lý.

| | |
|---|---|
| **Priority (MoSCoW)** | Must |
| **Estimate** | 8 SP |
| **Dependency** | US 2.1.1 (danh mục tài sản/thiết bị sẵn có), US 1.1.1 (chọn Vị trí = phòng) |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | BR1: Người nhận và Số điện thoại đều bắt buộc (khác US 3.1.1 — SĐT không bắt buộc); Vị trí bắt buộc chọn từ danh mục Phòng; không có trường hạn trả; BR2: danh sách tài sản để chọn chỉ gồm loại có ít nhất 1 đơn vị tình trạng "Mới" và trạng thái sử dụng "Sẵn sàng sử dụng" — cùng điều kiện và cùng nguồn dữ liệu với US 3.1.1, nên 1 đơn vị đã được mượn/cấp phát sẽ không còn xuất hiện ở luồng còn lại; BR3: 1 phiếu chọn được nhiều loại tài sản, mỗi loại 1 số lượng riêng; hệ thống tự chọn đúng N đơn vị cụ thể đưa vào phiếu và chuyển các đơn vị đó sang Trạng thái sử dụng "Đang sử dụng" ngay khi tạo phiếu (không giới hạn số phiếu đang mở/người nhận — khác BR1 của US 3.1.1); danh sách hỗ trợ lọc theo khoảng thời gian (Từ ngày – Đến ngày, dựa trên Ngày cấp phát) |

**US 2.3.2 — Sửa, xóa và thu hồi tài sản cấp phát**
Là Admin trường (BGH trường), tôi muốn sửa ghi chú/SĐT khi cần, xóa phiếu tạo nhầm, và thu hồi một phần hoặc toàn bộ tài sản trong phiếu khi có điều chuyển, để dữ liệu cấp phát luôn phản ánh đúng thực tế.

| | |
|---|---|
| **Priority (MoSCoW)** | Must |
| **Estimate** | 13 SP |
| **Dependency** | US 2.3.1 |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | **Sửa**: chỉ cho sửa Số điện thoại và Ghi chú — Người nhận, Vị trí, Ngày cấp phát và danh sách tài sản đã chốt khi tạo phiếu không đổi được; áp dụng cho phiếu "Đang cấp phát" và "Thu hồi một phần" (không áp dụng khi đã "Đã thu hồi"). **Xóa**: chỉ áp dụng cho phiếu "Đang cấp phát" (chưa có lượt thu hồi nào) — xóa hẳn phiếu, giải phóng lại đơn vị về "Sẵn sàng sử dụng"; phiếu đã có ít nhất 1 lượt thu hồi thì không xóa được nữa. **Thu hồi**: mở form liệt kê từng loại tài sản đang cấp phát kèm số lượng hiện có (mặc định số lượng muốn thu hồi = số lượng đang cấp phát, Admin trường sửa nhỏ lại nếu chỉ muốn thu hồi một phần), nhập Lý do thu hồi (bắt buộc); hệ thống tự chọn đúng N đơn vị cụ thể trong số đơn vị đang gắn với phiếu để thu hồi, chuyển các đơn vị đó về "Sẵn sàng sử dụng"; phiếu chuyển "Thu hồi một phần" nếu còn tài sản chưa thu hồi hết, hoặc "Đã thu hồi" nếu mọi tài sản trong phiếu đã về 0; có thể lặp lại thu hồi nhiều lượt, mỗi lượt lưu lại lịch sử riêng (ngày, lý do, tài sản + số lượng thu hồi lượt đó) hiển thị ở màn xem chi tiết phiếu |

---

## 4. Theme III: Quản lý Mượn / Trả Thiết bị

### 4.1. Epic 3.1: Phiếu Mượn / Trả

Là Admin trường (BGH trường), tôi muốn ghi nhận việc mượn thiết bị theo yêu cầu của Giáo viên/Học sinh (nhận qua kênh ngoài hệ thống) để phục vụ dạy học và đảm bảo trả lại đúng hạn. 1 phiếu mượn có thể gồm nhiều loại tài sản, mỗi loại kèm số lượng cần mượn; tạo phiếu là ghi nhận đã giao thiết bị luôn (không qua bước "Chờ cấp" riêng) và các đơn vị vật lý cụ thể được chọn sẽ tự chuyển Trạng thái sử dụng sang "Đang sử dụng" (Epic 2.1); ghi nhận trả sẽ chuyển các đơn vị đó trở lại "Sẵn sàng sử dụng".

#### 4.1.1. User stories

**US 3.1.1 — Tạo phiếu mượn thiết bị**
Là Admin trường (BGH trường), tôi muốn tạo phiếu mượn thiết bị (máy chiếu, dụng cụ thí nghiệm...) theo yêu cầu của Giáo viên/Học sinh, để có thể phục vụ hoạt động giảng dạy.

| | |
|---|---|
| **Priority (MoSCoW)** | Must |
| **Estimate** | 8 SP |
| **Dependency** | US 2.1.1 (danh mục tài sản/thiết bị sẵn có) |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | BR1: tối đa 3 phiếu mượn đang mở/người yêu cầu (ghi nhận theo tên Giáo viên/Học sinh); BR2: quá hạn > 3 ngày tự động nâng mức cảnh báo nổi bật trên Dashboard Admin trường (BGH trường); BR3: danh sách tài sản để chọn chỉ gồm loại có ít nhất 1 đơn vị tình trạng "Mới" và trạng thái sử dụng "Sẵn sàng sử dụng"; số lượng mượn mỗi loại không vượt quá số đơn vị đủ điều kiện còn lại; BR4: 1 phiếu chọn được nhiều loại tài sản, mỗi loại 1 số lượng riêng; hệ thống tự chọn đúng N đơn vị cụ thể đưa vào phiếu và chuyển các đơn vị đó sang "Đang sử dụng" ngay khi tạo phiếu (phiếu vào thẳng trạng thái "Đang mượn", không qua bước "Chờ cấp"); Học sinh mượn thiết bị áp dụng cùng luồng, giới hạn cụ thể do Admin trường tự áp dụng ngoài hệ thống khi tiếp nhận yêu cầu (xem câu hỏi mở #1 đã giải quyết ở Project Brief); danh sách hỗ trợ lọc theo khoảng thời gian (Từ ngày – Đến ngày, dựa trên Ngày mượn) |

**US 3.1.2 — Ghi nhận trả thiết bị**
Là Admin trường (BGH trường), tôi muốn ghi nhận khi thiết bị được trả lại, để có thể cập nhật trạng thái sử dụng của đơn vị và đóng phiếu mượn.

| | |
|---|---|
| **Priority (MoSCoW)** | Must |
| **Estimate** | 5 SP |
| **Dependency** | US 3.1.1; US 2.1.3 (Admin trường tự đổi tình trạng tài sản sang Hỏng/Mất nếu cần) |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | Ghi nhận trả: phiếu chuyển "Đã trả", các đơn vị trong phiếu tự chuyển lại Trạng thái sử dụng "Sẵn sàng sử dụng" — không có bước chọn "Tình trạng khi trả" và không tự động tạo yêu cầu sửa chữa; nếu thiết bị trả về bị hỏng, Admin trường tự vào US 2.1.3 đổi Tình trạng tài sản sang "Hỏng" rồi tự tạo yêu cầu sửa chữa (US 4.1.1) nếu cần. Báo mất → phiếu chuyển "Mất", đơn vị cũng tự chuyển lại "Sẵn sàng sử dụng" (giải phóng khỏi phiếu mượn) để Admin trường tiếp tục tự đổi Tình trạng tài sản sang "Mất" và ghi log xử lý bồi thường |

---

## 5. Theme IV: Sửa chữa / Bảo trì

### 5.1. Epic 4.1: Sửa chữa / Bảo trì

Là Admin trường (BGH trường), tôi muốn tạo và xử lý 2 loại yêu cầu trên cùng 1 màn hình — **Sửa chữa** (khi có báo hỏng, từ Giáo viên/Học sinh qua kênh ngoài hệ thống hoặc tự phát hiện) và **Bảo trì** (chủ động phòng ngừa hỏng hóc, không cần tài sản đang hỏng) — để đảm bảo dạy học không bị gián đoạn kéo dài. Cả 2 loại chỉ áp dụng cho **Tài sản/Thiết bị** (không áp dụng cho Phòng), dùng chung 1 form, 1 danh sách, 1 luồng xử lý (Mới → Tiếp nhận → Hoàn thành), khác nhau ở điều kiện chọn tài sản và nội dung mô tả. Không còn cơ chế lập lịch định kỳ tự động (tần suất/nhắc hạn) — mỗi đợt bảo trì được tạo thủ công như một yêu cầu Sửa chữa thông thường.

#### 5.1.1. User stories

**US 4.1.1 — Tạo và xử lý yêu cầu sửa chữa/bảo trì**
Là Admin trường (BGH trường), tôi muốn tạo yêu cầu Sửa chữa (khi nhận báo hỏng tài sản/thiết bị) hoặc Bảo trì (chủ động, cho tài sản bất kỳ không cần đang hỏng), ghi nhận người xử lý ngay khi tạo, tiếp nhận để chuyển sang xử lý và theo dõi tới khi hoàn thành, để có thể xử lý kịp thời và chủ động phòng ngừa hỏng hóc trước khi ảnh hưởng đến dạy học.

| | |
|---|---|
| **Priority (MoSCoW)** | Must |
| **Estimate** | 8 SP |
| **Dependency** | US 2.1.1 (danh mục tài sản — nguồn chọn tài sản cho cả 2 loại) |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | Trường "Loại yêu cầu" (Sửa chữa / Bảo trì) chọn đầu tiên trong form, quyết định điều kiện lọc tài sản và nhãn mô tả bên dưới: Sửa chữa chỉ chọn được tài sản đang có ít nhất 1 đơn vị Tình trạng "Hỏng" (số lượng giới hạn theo số lượng đang hỏng), nhãn "Mô tả sự cố"; Bảo trì chọn được tài sản bất kỳ (số lượng giới hạn theo tổng số lượng của tài sản), nhãn "Lý do bảo trì". Người xử lý + SĐT ghi nhận ngay lúc tạo (không tách bước "Phân công" riêng); mã yêu cầu dùng chung 1 định dạng `SC-...` cho cả 2 loại; bao gồm cả thao tác Tiếp nhận (chuyển "Đang xử lý"), Hoàn thành (ghi chi phí), Xem chi tiết, Xóa, lọc danh sách theo Loại yêu cầu và theo khoảng thời gian (Từ ngày – Đến ngày, dựa trên Ngày tạo) |

---

## 6. Theme V: Mua sắm / Nhập kho

### 6.1. Epic 5.1: Kế hoạch Mua sắm

Đảm bảo ngân sách và đúng nhu cầu thực tế khi mua sắm đầu năm học (chi tiết ở US 5.1.1 bên dưới).

#### 6.1.1. User stories

**US 5.1.1 — Lập kế hoạch mua sắm đầu năm học**
Là Admin trường (BGH trường), tôi muốn tổng hợp nhu cầu mua sắm từ các bộ phận theo từng loại/tài sản cụ thể, để có thể lập kế hoạch nhiều hạng mục và tự phê duyệt.

| | |
|---|---|
| **Priority (MoSCoW)** | Should |
| **Estimate** | 13 SP |
| **Dependency** | Không trực tiếp; đầu vào cho US 5.2.1 |
| **Nguồn / Stakeholder** | Admin trường (BGH trường), các bộ phận đề xuất |
| **Ghi chú** | Form nhập liệu dạng drawer (1/2 màn hình); mã kế hoạch tự sinh, không cho nhập tay; 1 kế hoạch gồm nhiều dòng tài sản (chọn loại tài sản trước, sau đó chọn tài sản thuộc các loại đó), mỗi dòng có số lượng và dự toán riêng; Admin trường (BGH trường) có thể duyệt toàn bộ / một phần (sửa lại số lượng và dự toán duyệt từng dòng) / từ chối kèm lý do; danh sách hỗ trợ lọc theo khoảng thời gian (Từ ngày – Đến ngày, dựa trên Ngày đề xuất); xuất Excel danh sách kế hoạch |

### 6.2. Epic 5.2: Nhập kho

Cập nhật tài sản vào hệ thống kịp thời và chính xác mỗi khi nhận hàng (chi tiết ở US 5.2.1 bên dưới).

#### 6.2.1. User stories

**US 5.2.1 — Tạo phiếu nhập kho**
Là Admin trường (BGH trường), tôi muốn tạo phiếu nhập kho liên kết đúng phần còn thiếu của kế hoạch mua sắm đã duyệt, để có thể cập nhật tài sản vào hệ thống kịp thời kể cả khi nhà cung cấp giao hàng nhiều đợt.

| | |
|---|---|
| **Priority (MoSCoW)** | Should |
| **Estimate** | 8 SP |
| **Dependency** | US 5.1.1 (kế hoạch mua sắm đã duyệt toàn bộ/một phần); liên kết US 2.1.2 (tự động tạo tài sản mới) |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | Form nhập liệu dạng drawer (1/2 màn hình); mã phiếu tự sinh, không cho nhập tay; tạo phiếu là ghi nhận ngay (không qua bước nháp); BR1: phiếu nhập kho bắt buộc liên kết kế hoạch đã duyệt và chỉ hiển thị/cho nhập đúng số lượng còn lại chưa nhập của từng tài sản trong kế hoạch đó — 1 kế hoạch có thể được nhập kho qua nhiều phiếu cho tới khi hết số lượng đã duyệt; BR2: hủy phiếu trả lại số lượng cho kế hoạch để nhập bù ở phiếu khác; BR3: cho phép đính kèm nhiều file (hóa đơn, hình ảnh bàn giao...) phục vụ kiểm toán; danh sách hỗ trợ lọc theo khoảng thời gian (Từ ngày – Đến ngày, dựa trên Ngày nhập) |

---

## 7. Theme VI: Thanh lý Tài sản

### 7.1. Epic 6.1: Quy trình Thanh lý

Loại bỏ đúng quy định những tài sản đang có đơn vị hỏng không sửa được hoặc hết khấu hao (chi tiết ở US 6.1.1 bên dưới).

#### 7.1.1. User stories

**US 6.1.1 — Đề xuất và xác nhận thanh lý tài sản**
Là Admin trường (BGH trường), tôi muốn đề xuất thanh lý một tài sản đang Hỏng và xác nhận đã thanh lý xong (đính kèm biên bản), để có thể loại bỏ khỏi hệ thống những tài sản hỏng không sửa được hoặc hết khấu hao.

| | |
|---|---|
| **Priority (MoSCoW)** | Should |
| **Estimate** | 5 SP |
| **Dependency** | US 2.1.1, US 2.1.3, US 2.1.4 (Tình trạng tài sản/giá trị còn lại theo từng đơn vị) |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | BR1: chỉ được chọn tài sản đang có ít nhất 1 đơn vị Tình trạng "Hỏng"; số lượng thanh lý ≤ số lượng đơn vị đang "Hỏng" của tài sản đó; BR2: chuyển từ "Đề xuất" sang "Đã thanh lý" bắt buộc đính kèm ít nhất 1 biên bản thanh lý (cho phép nhiều file); không còn bước phê duyệt/từ chối riêng — Admin trường tự xác nhận sau khi thực hiện thanh lý thực tế; xóa được đề xuất ở mọi trạng thái; danh sách hỗ trợ lọc theo khoảng thời gian (Từ ngày – Đến ngày, dựa trên Ngày đề xuất) |

---

## 8. Theme VII: Báo cáo & Thống kê

### 8.1. Epic 7.1: Báo cáo CSVC

Là Admin trường (BGH trường), tôi muốn xem các báo cáo để ra quyết định quản lý và chuẩn bị thanh tra.

#### 8.1.1. User stories

**US 7.1.1 — Báo cáo tổng hợp tài sản**
Là Admin trường (BGH trường), tôi muốn xem báo cáo tổng hợp tài sản theo trạng thái, để có thể nắm nhanh tình trạng sử dụng tài sản toàn trường và phục vụ kiểm toán.

| | |
|---|---|
| **Priority (MoSCoW)** | Should |
| **Estimate** | 5 SP |
| **Dependency** | US 2.1.1, US 2.1.3 |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | Thẻ tổng hợp số lượng theo Trạng thái sử dụng/Tình trạng tài sản (Sẵn sàng sử dụng/Đang sử dụng/Hỏng/Mất/Thanh lý); bảng "Theo loại tài sản" liệt kê Tổng số và số lượng từng trạng thái cho mỗi loại — không còn hiển thị Nguyên giá/Giá trị còn lại; xuất Excel & PDF (có thể đóng dấu); lọc theo Tháng/Quý/Năm học |

**US 7.1.2 — Báo cáo bảo trì / sửa chữa**
Là Admin trường (BGH trường), tôi muốn xem chi phí và tần suất sửa chữa/bảo trì, để có thể lên kế hoạch ngân sách bảo trì năm tới.

| | |
|---|---|
| **Priority (MoSCoW)** | Should |
| **Estimate** | 5 SP |
| **Dependency** | US 4.1.1 |
| **Nguồn / Stakeholder** | Admin trường (BGH trường) |
| **Ghi chú** | Danh sách tài sản hỏng nhiều nhất → gợi ý thay mới; có thể lọc theo Loại yêu cầu (Sửa chữa/Bảo trì); xuất Excel |

---

## Phụ lục A — Checklist tự kiểm INVEST

*BA tự kiểm trước khi đưa story vào review. Mỗi story nên tích đủ 6 ô.*

| Tiêu chí | Câu hỏi tự kiểm | Đạt? |
|---|---|---|
| Independent | Story có làm được độc lập, không bị khóa cứng vào story khác? | ☐ |
| Negotiable | Còn không gian trao đổi về cách làm, chưa chốt cứng giải pháp? | ☐ |
| Valuable | Giá trị cho người dùng/nghiệp vụ có rõ ràng? | ☐ |
| Estimable | Team có đủ thông tin để ước lượng? | ☐ |
| Small | Đủ nhỏ để xong trong 1 sprint? | ☐ |
| Testable | Có thể viết acceptance criteria kiểm chứng được? | ☐ |

> **Lưu ý riêng cho bộ story này:** US 4.1.1, US 5.1.1 có estimate lớn (8–13 SP) vì gộp nhiều bước quy trình (tạo → tiếp nhận → xử lý → phê duyệt) trong 1 story — khi refine nên cân nhắc tách nhỏ thêm theo tiêu chí **Small** trước khi đưa vào sprint. US 6.1.1 đã giảm còn 5 SP sau khi bỏ bước phê duyệt riêng (đề xuất → xác nhận đã thanh lý, không qua duyệt/từ chối). Riêng Epic 2.2 (Kiểm kê Tài sản) đã được tách thành 5 story nhỏ hơn (US 2.2.1–2.2.5) theo đúng tiêu chí Small.

## Phụ lục B — Definition of Ready

- Story đạt INVEST.
- Đã có AC đầy đủ (tài liệu 03 — Acceptance Criteria, tham chiếu PTKT_Cơ sở vật chất).
- Các block điều kiện cần thiết đã có.
- Dependency rõ; câu hỏi mở đã giải đáp (xem mục 10, *01_Project_Brief.md*). Câu hỏi #1 (Học sinh mượn thiết bị có giới hạn) đã giải quyết ở v0.3: Học sinh không phải actor hệ thống, mọi yêu cầu mượn thiết bị đều do Admin trường nhập hộ theo cùng 1 luồng (US 3.1.1).

---

*Nguồn tham chiếu: Tài liệu Phân tích Thiết kế "PTKT_Cơ sở vật chất" — Dự án Moet_CSVC, phiên bản 1.0, ngày 23/06/2026; và 01_Project_Brief.md.*

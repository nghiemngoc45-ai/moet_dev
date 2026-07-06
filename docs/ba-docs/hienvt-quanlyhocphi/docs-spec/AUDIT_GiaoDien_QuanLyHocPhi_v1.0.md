# Rà soát tính năng giao diện — Quản lý học phí

| Mã dự án | AUDIT-HOCPHI |
| --- | --- |
| Phiên bản | v1.0 |
| Ngày | 04/07/2026 |
| Phạm vi | Module "Quản lý học phí" (route `/admin/tuition`) trong `react/apps/app-school-portal` |
| Nguồn đối chiếu | `menuItems` thực tế trong `tuition-management-module.tsx` (đã chạy thật, không phải kế hoạch) |
| Tài liệu liên quan | `US_Quan_ly_hoc_phi_v0.2.md`, `AC_QuanLyHocPhi_v1.0.md` |

Tài liệu này ghi lại **hiện trạng thật** của giao diện tại thời điểm rà soát — dùng để đối chiếu nhanh module/chức năng/tính năng con đã có, và các luồng nghiệp vụ nối chúng lại với nhau. Không phải tài liệu đặc tả yêu cầu (xem US/AC ở trên cho phần đó).

## Thống kê nhanh

- 1 module → **7 chức năng** (nhóm sidebar) → **20 tính năng con** (màn hình)
- **8 sẵn có từ đầu** (Tuyển sinh + phần lõi Thu học phí) · **12 mới xây** theo `US_Quan_ly_hoc_phi_v0.3.md`

## Bảng tổng hợp: Module → Chức năng → Tính năng con

### Tổng quan

| Tính năng con | Mô tả | Vai trò | Trạng thái |
| --- | --- | --- | --- |
| Tổng quan (Dashboard chính) | KPI học sinh/đã thu/công nợ/tỷ lệ thu, biểu đồ xu hướng thu theo tháng, donut tình trạng học phí, chi tiết phiếu thu tháng này | BGH, Kế toán | Sẵn có |

### Tuyển sinh

| Tính năng con | Mô tả | Vai trò | Trạng thái |
| --- | --- | --- | --- |
| Học sinh & Phụ huynh | Hồ sơ CRM: tạo/sửa nhiều bước, xếp hạng, hạn mức, import/export Excel, lịch sử hoạt động | Kế toán, BGH | Sẵn có |
| Thông báo học phí | Danh sách thông báo nhiều trạng thái, phê duyệt, gửi email/in | Kế toán | Sẵn có |
| Phiếu đăng ký | Quản lý phiếu đăng ký nhập học | Kế toán | Sẵn có |
| Xác nhận nhập học | Xác nhận hoàn tất quy trình nhập học | Kế toán | Sẵn có |

### Thu học phí

| Tính năng con | Mô tả | Vai trò | Trạng thái |
| --- | --- | --- | --- |
| Phiếu thu học phí | Danh sách hóa đơn, phát hành/gửi/ghi nhận TT/hủy, import/export Excel, in hàng loạt | Kế toán | Sẵn có |
| Thu tiền học phí | Thu tiền mặt tại quầy, gộp nhiều khoản, tính thừa/thiếu tự động | Kế toán | Sẵn có |
| Thanh toán trực tuyến | Theo dõi GD VietQR/Webhook realtime, đối soát tự động, hàng chờ đối soát thủ công | Kế toán | Mới xây |
| Hoàn học phí | Danh sách yêu cầu hoàn trả FIFO, duyệt/từ chối/hủy | Kế toán | Sẵn có |
| Đối chiếu hoàn trả (so sánh) | Layout chia đôi: biên lai gốc vs đề nghị hoàn trả + minh chứng; Duyệt chi/Từ chối | Kế toán trưởng | Mới xây |
| Báo cáo thu học phí | 8 loại báo cáo: nhật ký, chuyển đổi, phân tích HS, danh mục, sổ HĐ, phân tích hoàn trả, doanh thu, tổng hợp | BGH, Kế toán | Sẵn có |

### Tổng quan & Cảnh báo

| Tính năng con | Mô tả | Vai trò | Trạng thái |
| --- | --- | --- | --- |
| Dashboard Kế toán | Bảng nợ quá hạn ưu tiên + Liên hệ PH, progress bar tiến độ thu hôm nay | Kế toán | Mới xây |
| Cảnh báo & Nhắc nhở | 3 tab: Sắp đến hạn, Nợ quá hạn nghiêm trọng, Miễn giảm sắp hết hạn | Kế toán | Mới xây |

### Tra cứu

| Tính năng con | Mô tả | Vai trò | Trạng thái |
| --- | --- | --- | --- |
| Tra cứu nâng cao | Autocomplete <0.3s, 5 bộ lọc kết hợp, lưu & áp lại bộ lọc (tối đa 20) | BGH, Kế toán | Mới xây |
| Hồ sơ học phí 360° | 5 tab: Thông tin chung, Lịch sử học phí, Miễn giảm & Học bổng, Công nợ, Timeline | Kế toán, BGH | Mới xây |

### Cấu hình

| Tính năng con | Mô tả | Vai trò | Trạng thái |
| --- | --- | --- | --- |
| Cấu hình học phí | 3 tab: Bảng học phí (Khối × Loại khoản thu + deadline), Ánh xạ trạng thái GD, Hóa đơn điện tử | Quản trị viên tài chính | Mới xây |
| Chính sách miễn giảm | Danh mục chính sách (khóa xóa khi đang áp dụng), gán cho HS + upload minh chứng bắt buộc | Quản trị viên tài chính | Mới xây |
| Báo cáo dự toán cấp bù | Lọc năm học/kỳ/diện, xem trước bảng số liệu + xuất Excel/PDF | Kế toán | Mới xây |

### Bảo mật & Tuân thủ

| Tính năng con | Mô tả | Vai trò | Trạng thái |
| --- | --- | --- | --- |
| Nhật ký kiểm toán | Log read-only tuyệt đối + demo Data Masking (xác thực mật khẩu để xem CCCD/số TK đầy đủ, tự ghi log) | Admin·CNTT, BGH | Mới xây |

### Vòng đời & Lớp học

| Tính năng con | Mô tả | Vai trò | Trạng thái |
| --- | --- | --- | --- |
| Tiến độ học phí theo lớp | Progress bar "Đã đóng X/Y kỳ" theo từng HS, % tổng quan cả lớp | Kế toán | Mới xây |
| Biến động học sinh | Tab HS bảo lưu/tạm nghỉ (tạo phiếu hoàn trả) + Tab phiếu quyết toán chuyển trường (highlight quá hạn 24h) | BGH, Kế toán | Mới xây |

## Luồng nghiệp vụ

### 1. Thu tiền tại quầy (Kế toán)

Tra cứu nâng cao → Hồ sơ 360° (xem công nợ) → Thu tiền học phí (chọn khoản, nhận tiền mặt) → Phiếu thu học phí (phát hành) → Dashboard Kế toán (cập nhật tiến độ)

### 2. Thanh toán trực tuyến (Phụ huynh + hệ thống)

PH quét VietQR → Webhook ngân hàng → Thanh toán trực tuyến (đối soát tự động) → *[không khớp]* → hàng chờ đối soát thủ công → Hồ sơ 360° cập nhật công nợ

### 3. Xử lý công nợ & nhắc nhở (Kế toán → BGH)

Dashboard Kế toán (danh sách nợ ưu tiên) → Cảnh báo & Nhắc nhở (Sắp đến hạn) → Gửi nhắc nhở hàng loạt → *[>30 ngày chưa cam kết]* → Nợ quá hạn nghiêm trọng → Tạo hồ sơ báo cáo BGH

### 4. Miễn giảm học phí (Quản trị viên tài chính → Kế toán)

Chính sách miễn giảm (tạo danh mục) → Gán cho HS + upload minh chứng → Hệ thống tự tính lại học phí → Hồ sơ 360° hiển thị → Cảnh báo sắp hết hạn (≤15 ngày) → Báo cáo dự toán cấp bù

### 5. Hoàn trả học phí (Kế toán → Kế toán trưởng)

Hoàn học phí (danh sách FIFO) → Đối chiếu hoàn trả (so sánh song song) → Duyệt chi (Kế toán trưởng) **hoặc** Từ chối (lý do bắt buộc)

### 6. Biến động học sinh (BGH, Kế toán)

Tiến độ học phí theo lớp (phát hiện bất thường) → Biến động học sinh → *[đóng dư]* Tạo phiếu hoàn trả **hoặc** *[chuyển trường]* Phiếu quyết toán tự động (xử lý ≤24h)

### 7. Tra cứu & kiểm toán dữ liệu nhạy cảm (mọi vai trò → Admin·CNTT)

Tra cứu nâng cao/Hồ sơ 360° → thấy CCCD/số TK bị che mờ → nhập lại mật khẩu để xem đầy đủ → Nhật ký kiểm toán tự động ghi dòng mới

## Ghi chú phạm vi

- Tài liệu này chỉ bao phủ vai trò **Nhà trường** (BGH, Kế toán, Kế toán trưởng, Quản trị viên tài chính, Admin·CNTT) — vai trò Học sinh và Giáo viên vẫn ở giai đoạn đề xuất (xem Theme 8 trong `US_Quan_ly_hoc_phi_v0.2.md`), chưa có màn hình thật.
- Mọi thay đổi giao diện chỉ giới hạn trong module "Quản lý học phí" — không ảnh hưởng đến các mini-app khác trong Module Hub.

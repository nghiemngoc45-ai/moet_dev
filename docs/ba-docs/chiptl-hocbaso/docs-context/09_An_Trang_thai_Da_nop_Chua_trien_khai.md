# Phân tích & sửa UI — Ẩn trạng thái "Đã nộp" (chưa triển khai nộp CSDL ngành/Sở/Bộ)

| | |
|---|---|
| **Mã dự án** | HBS |
| **Ngày** | 02/07/2026 |
| **Người thực hiện** | Claude (hỗ trợ code) |
| **Phạm vi** | Màn Tổng quan (`hocbaso-module.tsx`), chỉ role Nhà trường |
| **Yêu cầu gốc** | BA: giai đoạn hiện tại chưa làm chức năng nộp học bạ lên CSDL ngành/Sở/Bộ — dashboard chỉ nên theo dõi tới bước "đã phát hành tại trường" |

---

## 1. Phân tích nghiệp vụ

Theo vòng đời học bạ đã tái dựng ở `docs-context/02` (Epic 1.6), bước "nộp Sở/Bộ/CSDL ngành" luôn diễn ra **sau** bước "đã phát hành tại trường" — một học bạ ở trạng thái "Đã nộp" bắt buộc phải đi qua "Đã phát hành" trước đó. Vì vậy khi ẩn khái niệm "nộp" khỏi UI (do chưa triển khai), lựa chọn đúng về mặt nghiệp vụ là **gộp** các học bạ đang ở trạng thái "Đã nộp" vào nhóm "Đã phát hành" khi hiển thị — không phải xóa/bỏ qua chúng. Nếu chỉ đơn giản bỏ "submitted" khỏi vòng lặp hiển thị mà không gộp, các lớp khối 12 (dữ liệu mẫu có tới 32/38 học sinh ở trạng thái "Đã nộp") sẽ "biến mất" một phần lớn khỏi thanh trạng thái và KPI — sai số liệu nghiêm trọng hơn cả vấn đề ban đầu.

Hệ quả suy ra: công thức "Tỷ lệ hoàn thành = học bạ đã phát hành / tổng học bạ trong phạm vi lọc" mà BA yêu cầu **tự động đúng** với cách gộp này, vì "đã phát hành" sau khi gộp đã bao gồm cả những học bạ đã đi xa hơn (đã nộp).

## 2. Đã sửa

File: `react/apps/app-school-portal/src/vschool/app/components/hocbaso-module.tsx`

- Thêm `VISIBLE_STATUS_ORDER` = `STATUS_ORDER` bỏ `'submitted'` — dùng cho thanh trạng thái + lưới chip (8 trạng thái đúng danh sách BA yêu cầu). **Không xóa** `'submitted'` khỏi kiểu `HbsStatusKey`, khỏi `STATUS_CONFIG`, khỏi dữ liệu mock hay `classToRows` — chỉ ẩn khỏi vòng lặp hiển thị, để dễ bật lại khi tính năng nộp CSDL ngành được triển khai và không ảnh hưởng phần khác của hệ thống (đúng yêu cầu #10).
- `statusCounts.published` nay cộng gộp cả `breakdown.submitted` của các lớp trong phạm vi lọc.
- `completedCount` = `statusCounts.published` (đã gộp) — khớp công thức mới. `completionRate` không đổi cách tính (vẫn `completedCount / totalStudents`).
- `openDrawerForStatus('published')` lấy cả các dòng học sinh có `status === 'submitted'` để số dòng trong drawer luôn khớp số đếm trên chip.
- Thêm hàm `visibleStatusKey()` để badge trạng thái trong bảng drill-down hiển thị "Đã phát hành" thay vì "Đã nộp" cho các dòng đã gộp (tránh lộ chữ "nộp" khi mở danh sách chi tiết).
- KPI "TỶ LỆ HOÀN THÀNH": dòng mô tả phụ đổi từ `"Đã ký & phát hành/nộp"` → `"{x}/{tổng} học bạ đã phát hành"`.
- Rà toàn file: không còn chữ "nộp" nào xuất hiện trong JSX render ra màn hình (chỉ còn trong comment và trong định nghĩa `STATUS_CONFIG.submitted` — không render).

## 3. Đã kiểm chứng trên trình duyệt (Playwright headless)

- Mặc định (toàn trường): đúng 8 chip trạng thái, không có "Đã nộp"/"nộp" ở bất kỳ đâu trên trang.
- Lọc Khối 12 (dữ liệu mẫu có nhiều "submitted" nhất): chip "Đã phát hành" = 101 = tổng `published + submitted` của 3 lớp 12A1/12A2/12B1 (34+37+30) — khớp tay tính. Thanh trạng thái vẫn lấp đầy 100% chiều rộng (không "mất" học sinh nào khỏi biểu đồ). KPI "Tỷ lệ hoàn thành" = 91% = 101/111, dòng phụ "101/111 học bạ đã phát hành".
- Bấm chip "Đã phát hành" khi đang lọc Khối 12 → drawer mở đúng 101 dòng, toàn bộ badge trạng thái trong bảng đều ghi "Đã phát hành" (không lộ "Đã nộp"); bộ lọc Khối 12 phía sau drawer vẫn giữ nguyên trạng thái được chọn.
- Không có lỗi console.

## 4. Không đổi / không xóa

- Kiểu dữ liệu, mock data, `STATUS_CONFIG.submitted`, `classToRows` — giữ nguyên để khi triển khai chức năng nộp CSDL ngành chỉ cần đưa `'submitted'` trở lại `VISIBLE_STATUS_ORDER` và bỏ bước gộp, không cần dựng lại từ đầu.
- Không sửa các màn/module khác ngoài Tổng quan Học bạ số.

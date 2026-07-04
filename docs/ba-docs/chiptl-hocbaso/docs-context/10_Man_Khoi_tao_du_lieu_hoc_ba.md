# Phân tích & triển khai UI — Khởi tạo dữ liệu học bạ (Epic 1.2, vai trò Nhà trường)

| | |
|---|---|
| **Mã dự án** | HBS |
| **Ngày** | 02/07/2026 |
| **Người thực hiện** | Claude (hỗ trợ code) |
| **Phạm vi** | Menu "Khởi tạo dữ liệu học bạ" (`init-data`), chỉ role Nhà trường (QTV/HT-BGH) |
| **Nguồn bám sát** | User Stories US 1.2.1.1 → 1.2.1.6 + AC tương ứng (`docs-spec/`), đối chiếu `docs-context/02_Phan_tich_Theme_Nha_truong.md` |

---

## 1. Phân tích nhanh (trước khi code)

1. **Màn/tab cần có**: 1 màn trung tâm (hub pattern) gồm Header (filter + 2 CTA) + KPI + Stepper 5 bước + 3 tab con: *Dữ liệu nền*, *Danh sách học sinh*, *Kết quả khởi tạo* + modal xác nhận — đúng theo đề bài, không tách thành nhiều trang riêng.
2. **Dữ liệu hiển thị**: danh sách lớp (GVCN, số môn đã phân công GVBM), danh sách học sinh (trạng thái học tập + trạng thái học bạ), kết quả khởi tạo (thành công/thất bại/bỏ qua + danh sách lỗi).
3. **Action chính của QTV/HT**: (a) chọn phạm vi (năm học/học kỳ/cấp/khối/lớp), (b) kiểm tra dữ liệu nền, (c) khởi tạo học bạ hàng loạt, (d) xử lý bản ghi lỗi (xuất file / khởi tạo lại).
4. **Trạng thái dữ liệu cần quản lý**: trạng thái dữ liệu nền theo lớp (Hợp lệ/Thiếu GVCN/Thiếu GVBM/Có HS thiếu thông tin/Chưa sẵn sàng), trạng thái học tập học sinh (5 loại), trạng thái học bạ học sinh (4 loại), trạng thái từng bước của stepper (4 loại).
5. **Rule cần thể hiện trên UI**: BR1/BR8 (không tạo trùng), BR2 (chặn HS thiếu thông tin bắt buộc), BR3/BR4 (cảnh báo thiếu GVCN/GVBM), BR5 (HS chuyển đến được khởi tạo bổ sung), BR6 (HS chuyển đi/thôi học ngoài phạm vi), BR7 (lưu ban không ghi đè học bạ năm cũ — mock data coi lưu ban như 1 học sinh bình thường ở lớp/năm học hiện tại, không đụng tới học bạ năm trước vì ngoài phạm vi màn này).
6. **AC cần cover**: AC1-AC4 của US 1.2.1.1 (thiết lập năm học/học kỳ — mô phỏng qua filter, không làm màn CRUC riêng vì đã có ở "Thông tin nhà trường"/nơi khác), AC1-AC4 của US 1.2.1.3 (kiểm tra dữ liệu nền + chặn kiểm tra rỗng khi chưa chọn năm học), AC1-AC4 của US 1.2.1.4 và 1.2.1.5 (khởi tạo hàng loạt, không trùng, chặn HS lỗi, hiển thị kết quả).

## 2. Quyết định nghiệp vụ cần ghi lại

**Vấn đề**: Business rule do user liệt kê ghi "Cảnh báo nếu lớp thiếu GVCN" / "Cảnh báo nếu môn/lớp thiếu GVBM" — dùng chữ "Cảnh báo", không phải "Chặn". Nhưng UI spec lại liệt kê "Chưa sẵn sàng khởi tạo" như một trạng thái dữ liệu độc lập, dễ hiểu nhầm là thiếu GVCN/GVBM sẽ chặn khởi tạo hoàn toàn.

**Quyết định**: Đọc đúng nghĩa đen — thiếu GVCN/GVBM là **cảnh báo hiển thị**, không chặn khởi tạo bản ghi học bạ của học sinh trong lớp đó (GVCN/GVBM chỉ thật sự cần ở bước ký duyệt — Epic 1.6 — không phải ở bước tạo bản ghi học bạ rỗng ban đầu). Chỉ 2 điều kiện chặn thật sự ở cấp học sinh: (a) đã có học bạ năm học này (trùng), (b) thiếu thông tin bắt buộc. Trạng thái "Chưa sẵn sàng khởi tạo" được hiện thực hóa như **banner cảnh báo cấp màn hình**, chỉ xuất hiện khi số học sinh đủ điều kiện trong phạm vi đã lọc = 0 (nghĩa là mọi học sinh trong phạm vi đều bị chặn vì lý do khác) — không phải vì lớp thiếu GVCN/GVBM.

**Why**: Diễn giải này bám sát câu chữ business rule gốc ("Cảnh báo" ≠ "Chặn") và khớp với AC 1.2.1.4/1.2.1.5 — điều kiện chặn duy nhất được liệt kê trong AC là "học sinh thiếu thông tin bắt buộc" và "đã có học bạ cùng năm học", không có điều kiện "lớp thiếu GVCN/GVBM" trong danh sách chặn.

**How to apply**: Nếu sau này có yêu cầu đổi thành "chặn cứng" khi lớp thiếu GVCN/GVBM, chỉ cần sửa hàm `eligibleStudents` trong `InitDataContent` (thêm điều kiện loại trừ theo `classBaseStatus`), không cần đổi cấu trúc UI.

## 3. Đã triển khai

File: `react/apps/app-school-portal/src/vschool/app/components/hocbaso-module.tsx` (thêm mock data + component `InitStepper`, `InitConfirmModal`, `InitDataContent`; không tạo file mới, không đụng `school-info-view.tsx` hay các case khác).

- Header: tiêu đề, mô tả, filter Năm học/Học kỳ/Cấp học/Khối/Lớp, nút chính "Khởi tạo học bạ", nút phụ "Kiểm tra dữ liệu nền".
- 6 KPI card: Tổng số lớp, Tổng số học sinh, Lớp đã có GVCN, Môn/lớp đã có GVBM, Học bạ đã khởi tạo, Dữ liệu nền có lỗi — tất cả tính lại theo filter hiện tại.
- Stepper 5 bước, 4 trạng thái (todo/in-progress/done/error), cập nhật theo hành động thật của user (không phải trang trí tĩnh).
- Tab "Dữ liệu nền": bảng lớp đủ 8 cột theo đề bài, click "Xem học sinh" nhảy sang tab học sinh kèm giữ nguyên filter lớp đó (đúng nguyên tắc không mất ngữ cảnh).
- Tab "Danh sách học sinh": đủ 7 cột, đủ 5 trạng thái học tập + 4 trạng thái học bạ theo đúng danh sách yêu cầu.
- Tab "Kết quả khởi tạo": KPI kết quả, banner thành công toàn bộ/một phần, bảng lỗi, nút "Xuất danh sách lỗi" + "Khởi tạo lại bản ghi lỗi" (chỉ hiện khi có lỗi).
- Modal xác nhận: đúng 5 nội dung yêu cầu (phạm vi, đủ điều kiện, không đủ điều kiện kèm lý do, cảnh báo không tạo trùng, 2 nút).
- Empty/error state: đủ 6 trường hợp yêu cầu (chưa chọn năm học, chưa có dữ liệu lớp, không có học sinh trong phạm vi, dữ liệu nền lỗi nên chưa thể khởi tạo, thành công toàn bộ, thành công một phần).
- Khởi tạo mô phỏng vài bản ghi lỗi hệ thống tạm thời (mã lỗi 409, lấy đúng từ bảng mã lỗi trong AC 1.2.1.2) để tab "Kết quả khởi tạo" và nút "Khởi tạo lại bản ghi lỗi" có dữ liệu thật để thao tác thay vì luôn 100% thành công.
- Sidebar: bật `implemented: true` cho menu "Khởi tạo dữ liệu học bạ" (không thêm route mới — dùng chung state `selectedCategory` trong route `/admin/hocbaso` sẵn có).
- Không làm nộp CSDL ngành, không tạo menu "Đồng bộ KQHT" (đồng bộ KQHT được mô phỏng ẩn trong dữ liệu — học sinh sau khởi tạo ở trạng thái "Đã khởi tạo/Chờ dữ liệu KQHT" tương ứng bên module Tổng quan).

## 4. Đã kiểm chứng

- `npx tsc --noEmit`: không phát sinh lỗi mới trong `hocbaso-module.tsx` (dự án có sẵn 2 lỗi cú pháp không liên quan trong `src/vschool/types/library.types.ts`, đã xác nhận qua `git diff` là lỗi có sẵn, không đụng tới).
- `npx eslint src/vschool/app/components/hocbaso-module.tsx`: sạch (đã sửa 1 lỗi `react/no-unescaped-entities`).
- Playwright headless: vào đúng màn qua sidebar; KPI đúng số (10 lớp/374 HS/9 lớp có GVCN/74-80 môn GVBM); bảng "Dữ liệu nền" hiển thị đúng badge cho từng lớp lỗi; tab học sinh có đủ 5 trạng thái học tập; modal xác nhận tính đúng 175 đủ điều kiện / 198 không đủ điều kiện (khớp tay tính: 175 trùng + 3 thiếu thông tin + 20 ngoài phạm vi); sau khi xác nhận, KPI "Học bạ đã khởi tạo" cập nhật realtime (175 → 348), tab "Kết quả khởi tạo" hiển thị đúng trạng thái "thành công một phần" kèm 2 bản ghi lỗi; trạng thái rỗng "Chưa chọn năm học" hoạt động đúng. Không có lỗi console.

# Triển khai UI — Màn Tổng quan (Epic 1.1, vai trò Nhà trường)

| | |
|---|---|
| **Mã dự án** | HBS |
| **Ngày** | 02/07/2026 |
| **Người thực hiện** | Claude (hỗ trợ code) |
| **Phạm vi** | Chỉ role Nhà trường (QTV/HT-BGH) — chưa làm Giáo viên, chưa làm Học sinh/Phụ huynh |
| **Nguồn bám sát** | `docs-spec/User Stories_ Học bạ số_updated.docx` + `docs-spec/AC_Học Bạ Số updated.docx`, Epic 1.1 (US 1.1.1.1 → 1.1.1.4); đối chiếu thêm với `docs-context/02_Phan_tich_Theme_Nha_truong.md` |

---

## 1. Các file đã sửa/tạo

| File | Thay đổi |
|---|---|
| `react/apps/app-school-portal/src/vschool/app/components/hocbaso-module.tsx` | **Mới** — toàn bộ module Học bạ số: sidebar riêng, header, module launcher, màn Tổng quan đầy đủ chức năng, 6 mục menu còn lại để "Sắp có" |
| `react/apps/app-school-portal/src/vschool/VSchoolApp.tsx` | Thêm `"hocbaso"` vào `AppView`, `MODULE_MAP`, import và render `<HocBaSoModule />` |
| `react/apps/app-school-portal/src/imports/ModuleHubEduAdmin/index.tsx` | Thẻ "Học bạ số" (id `hv8`) trên màn Module Hub giờ điều hướng đúng sang `/admin/hocbaso` thay vì rơi về module mặc định (Thu học phí) như trước |

Component tự chứa (self-contained, dữ liệu mock inline), theo đúng pattern đang dùng ở `classes-module.tsx`/`students-module.tsx` — chưa gọi API thật vì backend Học bạ số chưa tồn tại trong repo (đã xác nhận khi khảo sát `go/apps`).

## 2. Menu đã sửa/thêm

- **Module Hub (màn chọn ứng dụng)**: thẻ "Học bạ số" (nhóm "Học vụ và đào tạo") nay bấm vào sẽ vào đúng module thay vì mở nhầm module khác.
- **Sidebar nội bộ module Học bạ số** (theo đúng 7 Epic đã phân tích ở `docs-context/02`, chỉ phần Nhà trường):
  - Tổng quan *(đã làm — mục này)*
  - Khởi tạo dữ liệu học bạ *(Sắp có — Epic 1.2)*
  - Thông tin nhà trường *(Sắp có — Epic 1.3)*
  - Cấu hình & Quy trình ký số *(Sắp có — Epic 1.4)*
  - Cán bộ, Lớp & Học sinh *(Sắp có — Epic 1.5)*
  - Đồng bộ KQHT, Ký duyệt & Phát hành *(Sắp có — Epic 1.6)*
  - Thu hồi, Báo cáo & Bảo mật *(Sắp có — Epic 1.7)*

## 3. Đối chiếu chức năng đã xây với AC gốc

| User Story | Yêu cầu AC chính | Đã triển khai trong UI |
|---|---|---|
| US 1.1.1.1 | Dashboard: tổng lớp, tổng học sinh, học bạ đã khởi tạo, học bạ theo từng trạng thái; lọc theo năm học/học kỳ/khối/lớp; rỗng thì hiện 0 + thông báo, không lỗi | 4 KPI ở banner đầu trang + khối "Trạng thái học bạ toàn trường" (9 trạng thái theo đúng vòng đời đã tái dựng ở `docs-context/05`); filter bar Khối/Lớp hoạt động thật, Năm học/Học kỳ cố định 1 lựa chọn (trường chỉ có 1 năm học/1 khối cấp trong dữ liệu mẫu); `EmptyState` khi bộ lọc không khớp lớp nào |
| US 1.1.1.2 | Bấm vào chỉ số/lớp/khối → mở danh sách học bạ (mã HS, họ tên, lớp, trạng thái, người phụ trách); rỗng → thông báo, không lỗi | Drawer trượt từ phải (đúng nguyên tắc hub pattern — không chuyển trang) mở khi bấm vào: 1 ô trạng thái, 1 dòng lớp trong "Tiến độ hoàn thành theo lớp", hoặc 1 cảnh báo chậm tiến độ; bảng đúng 5 cột theo AC |
| US 1.1.1.3 | Cảnh báo lớp/khối chậm deadline kèm bước đang tắc, người phụ trách, hạn xử lý; bấm vào → điều hướng tới danh sách/người phụ trách | Khối "Cảnh báo chậm tiến độ" — mỗi cảnh báo có lớp, bước tắc, người phụ trách, hạn; bấm mở drawer lọc đúng lớp+bước đó; có nút phụ "Nhắc việc" (toast xác nhận đã gửi) |
| US 1.1.1.4 | Xuất danh sách lớp/học bạ lỗi/chậm; không có dữ liệu → không xuất file rỗng; tên file thể hiện loại dữ liệu/năm học/kỳ/thời điểm | CTA chính duy nhất trên banner "Xuất danh sách chậm tiến độ (N)" — nếu N=0 thì báo không có dữ liệu thay vì xuất rỗng; tên file mô phỏng theo đúng quy ước gợi ý trong AC4 |

## 4. Áp dụng nguyên tắc workspace-centric / hub pattern

Theo đúng yêu cầu đã thống nhất ([[feedback-ux-workspace-centric-design]] trong bộ nhớ):
- **1 màn trung tâm**: toàn bộ Epic 1.1 nằm trên một trang, không có bước "Tiếp theo/Trang sau".
- **Drill-down bằng drawer, không chuyển trang**: mọi thao tác "xem danh sách học bạ theo trạng thái/lớp/cảnh báo" đều mở panel nổi bên phải, đóng lại quay về đúng ngữ cảnh đang xem.
- **1 CTA chính rõ ràng**: chỉ một nút nhấn mạnh (nền trắng nổi trên banner tím) — "Xuất danh sách chậm tiến độ" — vì đây là hành động quan trọng nhất của HT/QTV trên màn giám sát.
- **Trạng thái luôn hiển thị**: thanh trạng thái dạng segmented-bar + chip đếm số hiển thị toàn bộ 9 trạng thái học bạ ngay trên màn, không cần bấm vào đâu mới thấy.
- **Progressive disclosure**: banner + KPI hiện trước (tổng quan), chi tiết từng học sinh chỉ hiện khi bấm vào (drawer).

## 5. Giới hạn đã biết (chưa xử lý ở bước này)

- **Không có RBAC/phân quyền thật** — AC4 của US 1.1.1.1/1.1.1.2 và AC3 của US 1.1.1.4 (chặn truy cập/xuất dữ liệu ngoài phạm vi) chưa thể kiểm chứng vì toàn bộ app hiện chưa có tầng xác thực/phân quyền thật (không riêng module này — các module khác trong repo cũng vậy).
- **Chưa có backend** — dữ liệu là mock tĩnh trong file (10 lớp, ~374 học sinh, suy ra từ đúng danh sách lớp đã có ở module "Lớp học" để nhất quán giữa các module). Khi có API thật cần thay các hằng số `MOCK_*`/`ALL_ROWS_HBS` bằng dữ liệu gọi qua `requestGatewayOrThrow` theo `docs/dev-manual/agent-instructions/rules/11_react_rules/`.
- **AC4 của US 1.1.1.3** (không gửi trùng cảnh báo cho cùng sự kiện) cần trạng thái lưu phía server — chưa mô phỏng ở FE.
- Bộ lọc "Năm học"/"Học kỳ" hiện chỉ có 1 lựa chọn cố định (dữ liệu mẫu chỉ có 1 năm học) — sẽ cần nối dữ liệu thật khi có nhiều năm học/học kỳ.

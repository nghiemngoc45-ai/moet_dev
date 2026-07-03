# Triển khai UI — Cấu hình & Quy trình ký số (Epic 1.4, vai trò Nhà trường)

| | |
|---|---|
| **Mã dự án** | HBS |
| **Ngày** | 03/07/2026 |
| **Người thực hiện** | Claude (hỗ trợ code) |
| **Phạm vi** | Chỉ role Nhà trường (QTV/HT-BGH) — chưa làm Giáo viên, chưa làm Học sinh/Phụ huynh |
| **Nguồn bám sát** | `docs-spec/AC_Hoc_Ba_So_Hoan_Chinh_v1_1.docx`, Epic 1.4 (US 1.4.1.1 → 1.4.1.8); đối chiếu thêm với `docs-context/02_Phan_tich_Theme_Nha_truong.md`, mục 4 |

---

## 1. Các file đã sửa/tạo

| File | Thay đổi |
|---|---|
| `react/apps/app-school-portal/src/vschool/app/components/hocbaso/config-workflow-view.tsx` | **Mới** — toàn bộ màn "Cấu hình & Quy trình ký số": 6 tab (Mẫu học bạ, Trường dữ liệu, Ngày ký & địa danh, Phân công người ký, Quy trình ký số, Deadline từng bước) |
| `react/apps/app-school-portal/src/vschool/app/components/hocbaso-module.tsx` | Import `ConfigWorkflowView`, đổi mục menu `config-workflow` từ `implemented: false` sang `true`, nối route trong `renderContent()` |
| `react/apps/app-school-portal/src/vschool/app/components/ui/input.tsx` | **Sửa lỗi nền tảng** — bọc `React.forwardRef` (xem mục 4) |
| `react/apps/app-school-portal/src/vschool/app/components/ui/textarea.tsx` | **Sửa lỗi nền tảng** — bọc `React.forwardRef` (xem mục 4) |

Component tự chứa (self-contained, dữ liệu mock inline), theo đúng pattern `school-info-view.tsx` (react-hook-form + zod + shadcn UI kit) — chưa gọi API thật vì backend Học bạ số chưa tồn tại trong repo.

## 2. Menu đã sửa

- Sidebar nội bộ module Học bạ số: **Cấu hình & Quy trình ký số** chuyển từ "Sắp có" sang triển khai đầy đủ.

## 3. Đối chiếu chức năng đã xây với AC gốc

| User Story | Yêu cầu chính | Tab triển khai |
|---|---|---|
| US 1.4.1.1 | Cấu hình mẫu học bạ theo cấp học/năm học; chặn xóa nếu đã dùng cho học bạ đã ký/phát hành | **Mẫu học bạ** — danh sách + dialog thêm/sửa, chặn trùng phạm vi (AC2), khóa khi đã phát hành (AC3) |
| US 1.4.1.2 + 1.4.1.8 | Phân loại field Bắt buộc theo quy định (không thể ẩn/xóa) vs Tùy chọn của trường (bật/tắt, đổi thứ tự, xóa) | **Trường dữ liệu** — toggle bị chặn cứng (không có cách ghi đè) cho field quy định; field tùy chọn có nút xóa + thêm field mới |
| US 1.4.1.3 | Ngày ký trang TT học sinh, ngày ký xác nhận HT, ngày ký rèn luyện lại (nếu có), địa danh ký, cấp quản lý trang bìa | **Ngày ký & địa danh** — dialog với toggle "có rèn luyện lại hè" bộc lộ field ngày tương ứng |
| US 1.4.1.4 | Phân công người ký trang bìa/GVCN/HT-BGH và dấu điện tử theo phạm vi | **Phân công người ký** — bảng theo vai trò ký, cảnh báo banner khi chứng thư số hết hạn/sắp hết hạn (BR2) |
| US 1.4.1.5 | Phân công ký thay có thời hạn, phạm vi, lý do bắt buộc | **Phân công người ký** (khối dưới) — dialog bắt buộc đủ ngày bắt đầu/kết thúc + lý do; trạng thái Sắp hiệu lực/Đang hiệu lực/Hết hiệu lực tính theo mốc ngày cố định |
| US 1.4.1.6 | Workflow mặc định GVBM xác nhận/ký → GVCN ký số → HT ký số/đóng dấu; thứ tự GVCN→HT cố định (BR3) | **Quy trình ký số** — stepper trực quan, khóa icon trên bước GVCN/HT, toggle+radio cho bước GVBM |
| US 1.4.1.7 | Deadline từng bước (đồng bộ KQHT, GVBM, GVCN, HT, phát hành, nộp) + kênh nhắc | **Deadline từng bước** — bảng inline-edit theo ngày, chip kênh nhắc (App/Email/SMS), trạng thái Quá hạn/Sắp tới tính theo mốc ngày cố định |

Business rule dùng chung cho mọi tab cấu hình (đúng AC3/AC4 lặp lại trong AC gốc): cấu hình đã dùng cho học bạ đã ký/phát hành → khóa sửa/xóa, chỉ mở lại bằng toggle "Quyền đặc biệt" ở thanh trên cùng (không có trong AC gốc một cơ chế cụ thể hơn nên dùng chung 1 toggle cho toàn màn thay vì mỗi cấu hình một quyền riêng).

## 4. Lỗi nền tảng phát hiện và sửa khi kiểm thử trên trình duyệt thật

Khi chạy thử end-to-end bằng Playwright (điền form → bấm Lưu), **mọi dialog dùng `react-hook-form` với `<Input>`/`<Textarea>` đều lưu thất bại** — Zod báo `"Invalid input: expected string, received undefined"` dù ô nhập rõ ràng có chữ. Nguyên nhân: `ui/input.tsx` và `ui/textarea.tsx` là function component thường, **không bọc `React.forwardRef`**, nên `ref` từ `form.register()` không bao giờ gắn được vào DOM input thật — React 18 âm thầm bỏ qua `ref` (chỉ cảnh báo console, không throw), và react-hook-form đọc giá trị field uncontrolled qua `ref.current.value` nên luôn nhận `undefined`.

Lỗi này **không phải lỗi riêng của Epic 1.4** — đã tái hiện y hệt ở `SignerFormDialog` (Epic 1.3, `school-info-view.tsx`, đã triển khai từ trước) khi kiểm thử lại: ô "Họ và tên" bị báo "Vui lòng nhập họ và tên" dù đã điền. Toàn bộ codebase chỉ có 2 file dùng `form.register()` (cả hai đều thuộc module Học bạ số), nên phạm vi ảnh hưởng thực tế nhỏ, nhưng lỗi nằm ở component dùng chung `ui/input.tsx`/`ui/textarea.tsx` nên đã sửa tại nguồn thay vì vá riêng từng dialog. Đã kiểm thử lại cả 2 dialog sau khi sửa — lưu thành công, không còn cảnh báo ref.

**Bài học quy trình**: review tĩnh + eslint + `tsc` không phát hiện được lỗi này (register/ref hợp lệ về mặt kiểu dữ liệu). Chỉ lộ ra khi chạy thật trên trình duyệt và bấm Lưu — đúng như nguyên tắc "phải chạy thử, không chỉ đọc code".

## 5. Áp dụng nguyên tắc workspace-centric / hub pattern

- **1 màn trung tâm với 6 tab** thay vì 6 trang riêng — nhất quán với `school-info-view.tsx` (Epic 1.3) đã dùng tab tương tự.
- **Progressive disclosure**: danh sách cấu hình hiện trước, dialog thêm/sửa chỉ mở khi cần.
- **Trạng thái luôn hiển thị**: badge Nháp/Đang áp dụng/Đã khóa, badge chứng thư số, badge deadline Quá hạn/Sắp tới — không cần bấm vào mới thấy.
- **Ghi chú nghiệp vụ minh bạch**: tab Quy trình ký số có banner trích dẫn thẳng khoảng trống đã nêu ở `docs-context/02` (mục 4.2 — chưa rõ ai được quyền mở rộng workflow ngoài phạm vi mặc định).

## 6. Giới hạn đã biết (chưa xử lý ở bước này)

- Chưa có RBAC/phân quyền thật — toggle "Quyền đặc biệt" chỉ mô phỏng, chưa gắn với tài khoản/vai trò thật.
- Chưa có backend — dữ liệu mock tĩnh trong file, cần thay bằng `requestGatewayOrThrow` khi có API thật.
- Mốc "hôm nay" trong tab Ký thay/Deadline dùng hằng số cố định (`TODAY_ISO`) để demo trạng thái nhất quán, chưa dùng ngày hệ thống thật.
- Chưa có story nào của Epic 1.4 mô tả rõ ai được quyền mở rộng workflow mặc định theo địa phương/cấp học (đã ghi chú ngay trong UI, xem mục 3).

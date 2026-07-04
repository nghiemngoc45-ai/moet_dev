# Triển khai UI — Ký duyệt & Phát hành (Epic 1.6, vai trò Nhà trường)

| | |
|---|---|
| **Mã dự án** | HBS |
| **Ngày** | 03/07/2026 |
| **Người thực hiện** | Claude (hỗ trợ BA + code) |
| **Phạm vi** | Chỉ role Nhà trường (QTV/HT-BGH), module `app-school-portal` — chưa làm Giáo viên, chưa làm Học sinh/Phụ huynh |
| **Nguồn bám sát** | `docs-spec/AC_Hoc_Ba_So_Hoan_Chinh_v1_1.docx` + `AC_Học Bạ Số updated.docx`, Epic 1.6 (US 1.6.1.1 → 1.6.1.7); đối chiếu `docs-context/02_Phan_tich_Theme_Nha_truong.md` mục 6, và `docs-context/09_An_Trang_thai_Da_nop_Chua_trien_khai.md` |

---

## 1. Phân tích phạm vi trước khi xây dựng

Epic 1.6 gốc gộp chung 3 nhóm việc dưới một tiêu đề: "Đồng bộ KQHT, ký duyệt, phát hành và nộp dữ liệu" (US 1.6.1.1 → 1.6.1.9). Menu hiện có trong `hocbaso-module.tsx` chỉ có một mục "Ký duyệt & Phát hành" (không có mục riêng cho "Đồng bộ KQHT"), nên quyết định phạm vi như sau:

- **Đưa vào màn này**: US 1.6.1.1–1.6.1.4 (đồng bộ KQHT do QTV thực hiện) + US 1.6.1.5–1.6.1.7 (HT/BGH kiểm tra/ký/trả về, phát hành ngay hoặc đặt lịch). Lý do: không có mục menu nào khác phù hợp hơn cho việc đồng bộ KQHT, và tài liệu gốc đặt chung một Epic.
- **KHÔNG đưa vào màn này**: US 1.6.1.8–1.6.1.9 (đóng gói/nộp lên Sở/Bộ/CSDL ngành, theo dõi trạng thái nộp/nộp lại). Quyết định này bám theo `docs-context/09` — nơi BA đã chốt: giai đoạn hiện tại **chưa triển khai** chức năng nộp CSDL ngành, dashboard/luồng nghiệp vụ chỉ theo dõi tới bước "Đã phát hành tại trường".
- **KHÔNG đưa vào màn này**: bước ký của GVBM/GVCN — thuộc vai trò Giáo viên (theme khác, chưa xây dựng theo yêu cầu ban đầu).
- **BR4 (chặn phát hành khi đang thu hồi)** được mô phỏng bằng 1 bản ghi mẫu ở trạng thái "Đang chờ thu hồi", nhưng quy trình thu hồi đầy đủ (Epic 1.7) chưa xây dựng — vẫn nằm ở mục "Thu hồi & Phát hành lại (Sắp có)".

## 2. Các file đã sửa/tạo

| File | Thay đổi |
|---|---|
| `react/apps/app-school-portal/src/vschool/app/components/hocbaso/sign-publish-view.tsx` | **Mới** — toàn bộ màn "Ký duyệt & Phát hành": 3 tab (Đồng bộ KQHT, Ký duyệt (HT/BGH), Phát hành) |
| `react/apps/app-school-portal/src/vschool/app/components/hocbaso-module.tsx` | Import `SignPublishView`, đổi mục menu `sign-publish` từ `implemented: false` sang `true`, nối route trong `renderContent()` |

Component tự chứa (dữ liệu mock inline), theo đúng pattern `config-workflow-view.tsx`/`school-info-view.tsx` (react-hook-form + zod cho các form bắt buộc validate, shadcn UI kit) — chưa gọi API thật vì backend Học bạ số chưa tồn tại trong repo.

## 3. Đối chiếu chức năng đã xây với AC gốc

| User Story | Yêu cầu chính | Tab / khu vực triển khai |
|---|---|---|
| US 1.6.1.1 + 1.6.1.3 | QTV chọn phạm vi (năm học/học kỳ/khối/lớp/môn), đồng bộ điểm đã chốt từ KQHT, chỉ áp dữ liệu hợp lệ | **Đồng bộ KQHT** — bộ lọc phạm vi + nút Đồng bộ, toast xác nhận số hợp lệ/lỗi |
| US 1.6.1.2 | Validate dữ liệu, xem danh sách lỗi kèm nguyên nhân, xuất lỗi | Dialog "Danh sách lỗi đồng bộ" mở từ Lịch sử đồng bộ, có nút "Xuất danh sách lỗi" |
| US 1.6.1.4 | Đồng bộ lại theo phạm vi hẹp hơn, so sánh trước/sau, reset xác nhận/ký môn liên quan nếu điểm đổi | Bảng "Lịch sử đồng bộ" phân biệt "Đồng bộ lần đầu"/"Đồng bộ lại", dialog "So sánh trước/sau" hiển thị điểm cũ/mới + banner ghi chú reset trạng thái ký |
| US 1.6.1.5 | HT xem danh sách học bạ đã GVCN ký, kiểm tra chi tiết, trả về kèm lý do bắt buộc | **Ký duyệt (HT/BGH)** — bảng "Chờ HT ký", dialog chi tiết, dialog "Trả về GVCN" (react-hook-form + zod, tối thiểu 10 ký tự), sub-view "Đã trả về GVCN" |
| US 1.6.1.6 | Ký số từng học bạ hoặc ký hàng loạt, chặn ký nếu chưa đủ điều kiện, kết quả hàng loạt trả về theo từng bản ghi (không rollback toàn bộ) | Checkbox chọn hàng loạt (chỉ chọn được bản ghi đủ điều kiện), nút "Ký hàng loạt", dialog kết quả (thành công/bỏ qua kèm lý do) |
| US 1.6.1.7 | Phát hành ngay hoặc đặt lịch, chặn nếu chưa đủ chữ ký/dấu hoặc đang thu hồi, phát hành hàng loạt chỉ lấy bản ghi hợp lệ | **Phát hành** — 3 sub-view (Chờ phát hành/Đã phát hành/Đã đặt lịch), nút phát hành từng dòng + hàng loạt, dialog "Đặt lịch phát hành" (datetime-local), quản lý lịch (hủy lịch/phát hành ngay cho cả batch) |

Business rule xuyên suốt:
- **BR1** (không sửa điểm trực tiếp): banner ghi chú ở đầu tab Đồng bộ KQHT.
- **BR3** (thứ tự ký GVCN → HT cố định): banner ghi chú ở đầu tab Ký duyệt, học bạ thiếu chữ ký GVCN bị khóa nút ký kèm badge lý do.
- **BR4** (chặn phát hành khi thiếu chữ ký/dấu hoặc đang thu hồi): banner ghi chú ở đầu tab Phát hành, badge + khóa nút gửi cho các bản ghi không hợp lệ (`cert-invalid`, `locked-recall`).

## 4. Áp dụng nguyên tắc workspace-centric / hub pattern

- **1 màn trung tâm với 3 tab** thay vì 3 trang riêng — nhất quán với `config-workflow-view.tsx` (Epic 1.4).
- **Trạng thái luôn hiển thị**: chip đếm "Chờ HT ký / Không đủ điều kiện / Đã trả về" ở tab Ký duyệt; sub-view đếm số lượng ngay trên nút chuyển view ở tab Phát hành.
- **Không rollback toàn bộ khi ký/phát hành hàng loạt**: bản ghi hợp lệ vẫn được xử lý dù có bản ghi lỗi trong cùng lô — đúng AC4 của US 1.6.1.6 và NFR "Khả dụng" đã ghi trong AC gốc.
- **Progressive disclosure**: dialog chi tiết/so sánh/kết quả chỉ mở khi cần, danh sách chính luôn gọn.

## 5. Kiểm thử trên trình duyệt thật (Playwright headless)

Đã chạy Vite dev server thật, đăng nhập vai trò Hiệu trưởng/BGH, thao tác trực tiếp trên UI (không chỉ đọc code) — đúng bài học đã ghi ở `docs-context/11` mục 4:

- Tab Đồng bộ KQHT: bấm Đồng bộ → dòng lịch sử mới xuất hiện, toast đúng số hợp lệ/lỗi; mở dialog "Xem lỗi" và "So sánh trước/sau" — cả hai hiển thị đúng dữ liệu, dialog so sánh có banner reset trạng thái ký.
- Tab Ký duyệt: chọn 1 dòng đủ điều kiện + "Ký hàng loạt" → dialog kết quả đúng (1 thành công), dòng biến mất khỏi "Chờ HT ký" (giảm từ 7 còn 6); checkbox của dòng thiếu chữ ký GVCN bị khóa (không tick được, nút Ký bị disable); dialog chi tiết hiển thị đầy đủ + đúng nút Ký/Trả về; luồng Trả về validate đúng (báo lỗi khi bỏ trống, thành công khi nhập đủ lý do, toast xác nhận đã gửi thông báo cho GVCN, dòng chuyển sang sub-view "Đã trả về GVCN").
- Tab Phát hành: phát hành 1 dòng hợp lệ → toast đúng, dòng chuyển sang "Đã phát hành" (đếm cập nhật); dòng "Đang chờ thu hồi"/"Chứng thư không hợp lệ" bị khóa nút gửi; chọn 1 dòng hợp lệ + "Đặt lịch phát hành" → dialog datetime hoạt động, toast đúng thời điểm đã chọn, batch xuất hiện ở sub-view "Đã đặt lịch" với đúng phạm vi/số lượng/người đặt lịch.
- Không phát sinh lỗi console mới. Có 1 cảnh báo React `Function components cannot be given refs` liên quan `DialogOverlay` — đã xác minh đây là lỗi **có sẵn từ trước** trong `ui/dialog.tsx` dùng chung toàn hệ thống (tái hiện y hệt khi mở dialog "Thêm cấu hình" ở `config-workflow-view.tsx` đã triển khai trước đó), không phải lỗi do màn này gây ra — không sửa vì ngoài phạm vi yêu cầu.
- `tsc --noEmit` sạch cho các file đã sửa (2 lỗi còn lại thuộc `library.types.ts`, không liên quan, đã tồn tại từ trước).

## 6. Giới hạn đã biết (chưa xử lý ở bước này)

- Chưa có backend thật — toàn bộ dữ liệu là mock tĩnh trong file, cần thay bằng `requestGatewayOrThrow` khi có API thật (đặc biệt API `POST/GET /api/hoc-ba/kqht-sync` đã đặc tả trong AC gốc, US 1.6.1.1).
- Chưa có RBAC thật — màn giả định người dùng hiện tại luôn là HT/BGH có đủ quyền ký/phát hành.
- Cảnh báo `React.forwardRef` trong `ui/dialog.tsx` (mục 5) chưa sửa — thuộc lỗi nền tảng dùng chung, nên sửa tại nguồn giống cách đã sửa `ui/input.tsx`/`ui/textarea.tsx` ở `docs-context/11`, nhưng ngoài phạm vi yêu cầu lần này.
- Nộp Sở/Bộ/CSDL ngành (US 1.6.1.8/1.6.1.9) vẫn nằm ở mục "Sắp có" khác — xem mục 1.

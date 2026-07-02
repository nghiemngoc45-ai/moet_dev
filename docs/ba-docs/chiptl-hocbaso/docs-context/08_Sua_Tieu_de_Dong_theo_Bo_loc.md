# Sửa UI — Tiêu đề động theo bộ lọc (màn Tổng quan, vai trò Nhà trường)

| | |
|---|---|
| **Mã dự án** | HBS |
| **Ngày** | 02/07/2026 |
| **Người thực hiện** | Claude (hỗ trợ code) |
| **Phạm vi** | Chỉ màn Tổng quan (`hocbaso-module.tsx`), chỉ role Nhà trường — không đổi các màn khác |
| **Yêu cầu gốc** | BA phát hiện: tiêu đề "Trạng thái học bạ toàn trường" gây hiểu nhầm khi người dùng đã lọc theo khối/lớp cụ thể |

---

## 1. Vấn đề

Khối "Trạng thái học bạ ..." trên màn Tổng quan luôn ghi cứng **"toàn trường"**, kể cả khi người dùng đã chọn Khối 10 hoặc Lớp 10A1 ở filter bar phía trên. Dữ liệu (thanh trạng thái, các ô đếm) đã tính đúng theo phạm vi lọc, nhưng tiêu đề không phản ánh điều đó → dễ khiến HT/QTV hiểu nhầm số liệu là của toàn trường.

## 2. Đã sửa

File: `react/apps/app-school-portal/src/vschool/app/components/hocbaso-module.tsx`

- Thêm biến suy ra từ `gradeFilter`/`classFilter` hiện có (không thêm state mới, không đổi logic tính KPI/trạng thái):
  - `scopeLabel` — dùng cho tiêu đề: `"lớp 10A1"` / `"khối 10"` / `"toàn trường"` / fallback `"trong phạm vi đã lọc"`.
  - `scopeDescLabel` — dùng cho dòng mô tả: `"Lớp 10A1"` / `"Khối 10"` / `"Toàn trường"`.
- Tiêu đề `"Trạng thái học bạ toàn trường"` → `"Trạng thái học bạ {scopeLabel}"`.
- Thêm dòng mô tả nhỏ (icon `Info`, text-xs, màu xám) ngay dưới filter bar, trên toàn bộ nội dung Tổng quan (áp dụng chung cho cả KPI lẫn khối trạng thái/cảnh báo/tiến độ lớp bên dưới):
  `"Dữ liệu đang hiển thị theo phạm vi lọc: {scopeDescLabel}, Học kỳ I, Năm học 2025 - 2026"`
- Tiện sửa luôn 1 lỗi label liên quan cùng nguyên nhân: KPI "TỔNG LỚP" có dòng phụ ghi cứng `"3 khối học"` bất kể đang lọc gì — nay tính động bằng số khối thực sự xuất hiện trong tập lớp đã lọc (`distinctGrades`), ví dụ lọc còn 1 lớp thì hiện đúng `"1 khối học"`.

## 3. Đã kiểm chứng trên trình duyệt (Playwright headless)

| Trạng thái filter | Tiêu đề | Dòng mô tả |
|---|---|---|
| Tất cả khối / Tất cả lớp | `Trạng thái học bạ toàn trường` | `Dữ liệu đang hiển thị theo phạm vi lọc: Toàn trường, Học kỳ I, Năm học 2025 - 2026` |
| Khối 10 | `Trạng thái học bạ khối 10` | `Dữ liệu đang hiển thị theo phạm vi lọc: Khối 10, Học kỳ I, Năm học 2025 - 2026` |
| Lớp 10A1 | `Trạng thái học bạ lớp 10A1` | `Dữ liệu đang hiển thị theo phạm vi lọc: Lớp 10A1, Học kỳ I, Năm học 2025 - 2026` |

Không có lỗi console. KPI "TỔNG LỚP" khi lọc Lớp 10A1 hiện đúng `1` và dòng phụ `1 khối học` (trước đó luôn ghi cứng `3 khối học`).

## 4. Không đổi

- Logic tính `filteredClasses`, `statusCounts`, `totalStudents`, `completionRate`, cảnh báo chậm tiến độ — giữ nguyên như cũ (đã đúng, chỉ sửa phần hiển thị).
- Không đụng tới các màn/module khác.

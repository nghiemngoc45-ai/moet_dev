# Acceptance Criteria & Specifications

**[Moetadmin] — [Sổ đầu bài]**

| Trường | Giá trị |
|---|---|
| Mã dự án | [MÃDA] |
| Phiên bản | v0.1 |
| Ngày | [2/7/2026] |
| BA phụ trách | Hoangnv |
| Người review | |
| Trạng thái review | [Chưa review] |

## 1. Theme 1: Nghiệp vụ Sổ đầu bài và Giảng dạy

Nhóm các chức năng cốt lõi dành cho giáo viên để ghi nhận việc dạy và học hằng ngày.

### 1.1. Epic 1.1: Nghiệp vụ Ký và Chốt sổ đầu bài (Gồm: Ký sổ đầu bài, Ký chốt sổ đầu bài)

Là **Giáo viên / Giáo viên chủ nhiệm**, tôi muốn **thực hiện các nghiệp vụ ghi nhận nội dung tiết học, ký và chốt sổ đầu bài điện tử** để có thể **hoàn thành quy định hồ sơ giảng dạy và lưu trữ minh chứng công việc hợp lệ**.

#### US 1.1.1

Là Giáo viên, tôi muốn xem danh sách các tiết học tại tab "Ký chính" để có thể thực hiện ký sổ đầu bài cho các lớp mà tôi trực tiếp giảng dạy.

**Tiêu chí nghiệm thu (Acceptance Criteria)**

**AC1: Hiển thị giao diện danh sách tiết học mặc định (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Giáo viên bộ môn đã đăng nhập thành công vào hệ thống và truy cập vào menu "Ký sổ đầu bài". |
| When (Hành động) | Hệ thống tải xong trang giao diện. |
| Then (Kết quả mong đợi) | • Hệ thống hiển thị mặc định tại tab "Ký chính".<br>• Ô chọn tuần mặc định chọn "Tuần hiện tại" (Hiển thị rõ: Tuần X (Từ ngày dd/mm/yyyy đến ngày dd/mm/yyyy)).<br>• Hiển thị bảng Thời khóa biểu/Sổ đầu bài dạng lưới (Grid) gồm các cột: Buổi (Sáng/Chiều), Tiết (Tiết 1 -> Tiết 5), Thứ hai -> Thứ bảy.<br>• Các ô tiết học có lịch giảng dạy của giáo viên đó phải hiển thị các thông tin tĩnh bao gồm: Môn học, Lớp, Giáo viên (Tên của GV đang đăng nhập).<br>• Các ô tiết học chưa được nhận xét/ký sẽ hiển thị icon "Ba chấm" ở góc dưới bên phải card tiết học. |

**AC2: Kiểm tra các trạng thái hiển thị của ô tiết học (State Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Giáo viên đang ở màn hình danh sách "Ký chính" của tuần được chọn. |
| When (Hành động) | Hệ thống thực hiện quét trạng thái dữ liệu của từng tiết học được hiển thị. |
| Then (Kết quả mong đợi) | • Trường hợp tiết học chưa nhận xét: Card tiết học chỉ có thông tin cơ bản (Môn, Lớp, GV) + Icon ba chấm.<br>• Trường hợp tiết học đã lưu nhận xét nhưng chưa ký số: Xuất hiện thêm các trường thông tin: Bài (Tên bài học), Phòng chức năng (nếu có), Sĩ số, Vắng, Nhận xét, Hình thức dạy. Icon ba chấm vẫn hiển thị để cho phép chỉnh sửa/ký.<br>• Trường hợp tiết học đã ký số thành công: Card hiển thị nhãn (Badge) màu cam "Đã nhận xét" (hoặc Đã ký) ở góc trên bên phải. Khóa không cho sửa, ẩn hoặc vô hiệu hóa nút "Nhận xét" trong menu ba chấm. |

**AC3: Thao tác menu tương tác tại ô tiết học (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Giáo viên tìm thấy tiết học cần xử lý và click vào icon "Ba chấm" của tiết đó. |
| When (Hành động) | Menu ngữ cảnh (Context Menu) thả xuống tại ô tiết học. |
| Then (Kết quả mong đợi) | • Hệ thống hiển thị 2 tùy chọn: "Xem chi tiết" và "Nhận xét".<br>• Khi click "Xem chi tiết": Hệ thống hiển thị popup/màn hình xem toàn bộ thông tin tiết học dưới dạng chỉ đọc (Read-only).<br>• Khi click "Nhận xét": Hệ thống mở ra form nhập liệu nhận xét tiết học (gồm các trường: Bài học, Sĩ số, Vắng, Nhận xét, Xếp loại tiết học, Hình thức dạy, Thiết bị sử dụng...) để chuẩn bị cho bước ký số. |

**Field Spec — Form Nhận xét tiết học**

| Trường | Quy tắc |
|---|---|
| Phòng học | Hiển thị danh sách phòng học giáo viên dạy đang mượn trong ngày của tiết nhận xét (ngày nhà trường giao <= ngày của tiết đánh giá <= ngày trả phòng) |
| Thiết bị | Hiển thị danh sách thiết bị giáo viên dạy đang mượn trong ngày của tiết nhận xét (ngày nhà trường giao <= ngày của tiết đánh giá <= ngày trả thiết bị) |
| Sĩ số | Bắt buộc nhập, nhập tối đa 255 ký tự |
| Danh sách học sinh vắng | Click Thêm để chọn học sinh vắng từ danh sách học sinh của lớp |
| Tên bài | Bắt buộc nhập, nhập tối đa 255 ký tự |
| Hình thức dạy | Bắt buộc, có 2 giá trị: Học offline và học online |
| Xếp loại | Hiển thị danh sách xếp loại ở trạng thái hoạt động từ menu Xếp loại, bắt buộc nhập, cho phép nhập số, cho phép nhập 2 chữ số thập phân sau dấu phẩy, giá trị hợp lệ từ 0 đến 100 |
| Vi phạm | Không bắt buộc nhập, không giới hạn số ký tự, cho phép nhập nhiều dòng |
| Nhận xét | Bắt buộc nhập, không giới hạn số ký tự, cho phép nhập nhiều dòng |

**AC4: Xử lý trường hợp tuần không có dữ liệu lịch dạy (Edge Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Giáo viên chuyển sang một tuần học mà họ không được phân công bất kỳ lịch dạy nào. |
| When (Hành động) | Hệ thống thực hiện tải dữ liệu cho tuần đó. |
| Then (Kết quả mong đợi) | Khung lưới thời khóa biểu hiển thị trống các ô hoặc hiển thị hình ảnh minh họa kèm thông báo "Không có dữ liệu" ở giữa màn hình. |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Giáo viên đăng nhập có vai trò là giáo viên bộ môn của trường. | Hệ thống CHỈ hiển thị các tiết học được phân công đúng cho giáo viên đó trên thời khóa biểu gốc tại tab "Ký chính". Giáo viên không thể nhìn thấy tiết học của đồng nghiệp khác tại tab này. | Đảm bảo tính bảo mật và phân quyền dữ liệu. |
| BR2 | Thời gian hiện tại vượt quá cấu hình "Thời gian ký" cho phép của Giáo viên bộ môn (Cấu hình ở Epic 2.1). | Hệ thống sẽ ẨN hoặc VÔ HIỆU HÓA tùy chọn "Nhận xét/Ký" khi click vào icon ba chấm của tiết học thuộc ngày quá khứ đó. Giáo viên chỉ còn quyền "Xem chi tiết". | Ràng buộc kỷ luật thời gian ký sổ đầu bài của nhà trường. |
| BR3 | Tiết học trùng vào ngày nghỉ lễ được cấu hình trên hệ thống toàn trường. | Hệ thống tự động hiển thị trạng thái tiết học là "Nghỉ lễ" và không yêu cầu giáo viên phải vào nhận xét hay ký số. | Tự động hóa theo lịch nhà trường. |
| BR4 | Tiết học đã được ký chốt bởi Giáo viên chủ nhiệm hoặc Ban giám hiệu (Trạng thái tuần đã khóa). | Tất cả các tiết học trong tuần đó của Giáo viên bộ môn sẽ bị KHÓA TOÀN BỘ. Không cho phép chỉnh sửa nhận xét, xóa nhận xét hay ký số lại, trừ khi Admin/GVCN thực hiện "Mở chốt sổ". | Đảm bảo tính toàn vẹn dữ liệu sau khi hồ sơ đã chốt. |

---

#### US 1.1.2

Là Giáo viên, tôi muốn xem danh sách các tiết học tại tab "Ký thay" để có thể thực hiện ký sổ giúp đồng nghiệp trong những trường hợp tôi được phân công/ủy quyền.

**AC1: Hiển thị giao diện danh sách tiết học ký thay (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Giáo viên bộ môn click chuyển từ tab "Ký chính" sang tab "Ký thay". |
| When (Hành động) | Hệ thống thực hiện tải trang dữ liệu. |
| Then (Kết quả mong đợi) | • Hệ thống hiển thị lưới thời khóa biểu tương tự cấu trúc tab ký chính.<br>• Hệ thống CHỈ hiển thị lịch học tại các ô tiết học mà giáo viên này được phân công ký thay (Dữ liệu cấu hình từ module "Phân công ký thay" ở Epic 2.2).<br>• Thông tin tĩnh trên card gồm: Môn học, Lớp, Giáo viên dạy gốc (Tên đồng nghiệp nhờ ký). |

**AC2: Thực hiện nhận xét và ký thay cho đồng nghiệp (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Giáo viên click chọn icon "Ba chấm" chọn "Nhận xét" tại tiết dạy ký thay. |
| When (Hành động) | Giáo viên nhập liệu thông tin tiết dạy và bấm nút [Ký số]. |
| Then (Kết quả mong đợi) | Hệ thống sử dụng chứng thư số của chính giáo viên ký thay để ký và đóng dấu pháp lý lên tiết học đó. Trạng thái tiết học chuyển thành "Đã nhận xét" (Ghi rõ thông tin: Người ký thay: [Tên giáo viên ký thay]). |

**AC3: Xử lý trường hợp không có lịch phân công ký thay (Edge Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Giáo viên click vào tab "Ký thay" trong tuần mà họ không được ai ủy quyền ký hộ. |
| When (Hành động) | Hệ thống truy xuất dữ liệu phân công ký thay của tuần đó. |
| Then (Kết quả mong đợi) | Màn hình lưới trống không có thông tin lịch học, hoặc hiển thị thông báo trung tâm "Không có dữ liệu ký thay trong tuần này". |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Bản ghi phân công ký thay (từ Epic 2.2) chưa được Admin phê duyệt hoặc đã bị "Thu hồi", hoặc đã "Hết hạn áp dụng". | Giáo viên sẽ KHÔNG nhìn thấy tiết học đó xuất hiện tại lưới thời khóa biểu của tab "Ký thay". | Ngăn chặn việc ký thay trái quy định pháp lý. |

---

#### US 1.1.3

Là Giáo viên, tôi muốn sử dụng tiêu chí lọc "Chọn tuần" để có thể dễ dàng tìm kiếm các tiết học cần ký hoặc xem lại lịch sử ký sổ của một tuần cụ thể.

**AC1: Hiển thị bộ lọc tuần mặc định (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Giáo viên truy cập vào giao diện Ký sổ đầu bài. |
| When (Hành động) | Hệ thống khởi tạo bộ lọc tuần phía trên thanh công cụ. |
| Then (Kết quả mong đợi) | • Dropdown bộ lọc hiển thị rõ ràng thông tin tuần học hiện tại theo cấu hình thời gian thực của nhà trường.<br>• Định dạng hiển thị bắt buộc: Tuần [Số tuần] (Từ ngày dd/mm/yyyy đến ngày dd/mm/yyyy) (Ví dụ: Tuần 15 (Từ ngày 17/11/2025 đến ngày 23/11/2025)). |

**AC2: Thay đổi tuần học để tra cứu dữ liệu (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Giáo viên click vào dropdown bộ lọc "Chọn tuần". |
| When (Hành động) | Giáo viên chọn một tuần học bất kỳ trong quá khứ hoặc tương lai từ danh sách thả xuống. |
| Then (Kết quả mong đợi) | • Hệ thống ngay lập tức tải lại dữ liệu (tự động reload bảng mà không cần tải lại toàn bộ trang web).<br>• Hiển thị chính xác lưới thời khóa biểu lịch dạy và trạng thái ký sổ của tuần vừa chọn.<br>• Các tiêu đề cột thứ ngày tự động cập nhật lại đúng dải ngày tháng của tuần được chọn (Ví dụ: Thứ hai (17/11/2025)). |

**AC3: Reset bộ lọc tuần (Edge Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Giáo viên muốn quay nhanh về dữ liệu tuần gốc hoặc bấm vào icon xóa bộ lọc tuần (Dấu x nhỏ ở ô chọn tuần). |
| When (Hành động) | Giáo viên thực hiện click vào nút xóa/reset tuần. |
| Then (Kết quả mong đợi) | Bộ lọc tự động reset và lựa chọn quay về giá trị "Tuần hiện tại" của thời gian thực, đồng thời cập nhật lại bảng dữ liệu tương ứng. |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Tuần học được chọn vượt quá giới hạn thời gian cho phép ký lùi ngày trong quá khứ (Cấu hình dựa vào module "Thời gian ký" ở Epic 2.1). | Hệ thống vẫn cho giáo viên xem dữ liệu lịch học cũ, nhưng toàn bộ icon ba chấm hoặc nút "Nhận xét" của tuần đó sẽ bị khóa/ẩn đi để giáo viên không thể thực hiện ký bổ sung muộn. | Thực thi quy chế thời hạn của nhà trường. |

---

#### US 1.1.4

Là Giáo viên chủ nhiệm (hoặc Quản lý), tôi muốn xem bảng danh sách thống kê tình trạng ký sổ của các lớp (tổng số tiết, số lượng giáo viên đã ký, xếp loại...) để có thể nắm bắt tổng quan tiến độ hoàn thành sổ đầu bài trước khi chốt.

**AC1: Hiển thị lưới dữ liệu thống kê mặc định (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | GVCN hoặc Quản lý đã đăng nhập thành công và truy cập vào menu "Ký chốt sổ đầu bài". |
| When (Hành động) | Hệ thống tải xong trang giao diện lần đầu. |
| Then (Kết quả mong đợi) | • Hệ thống hiển thị bảng danh sách các lớp học thuộc phạm vi quản lý dưới dạng lưới (Grid).<br>• Cấu trúc bảng gồm các cột cố định: STT, Lớp, Thứ hai -> Thứ bảy, Tổng kết tuần, Hành động.<br>• Mỗi ô ngày trong tuần (Thứ hai -> Thứ bảy) của từng lớp phải hiển thị đủ 3 thông tin tóm tắt: Tổng tiết (Số tiết học có trong ngày); SL GVBM đã ký (Số lượng giáo viên bộ môn đã ký số thành công / Tổng số tiết cần ký); Tổng xếp loại (Điểm số hoặc xếp loại tổng hợp của ngày đó).<br>• Cột Tổng kết tuần hiển thị tổng số tiết cả tuần, tổng số tiết đã ký toàn tuần và tổng điểm thi đua xếp loại tuần.<br>• Cột Hành động hiển thị nút xem chi tiết (Biểu tượng hình con mắt). |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Người dùng đăng nhập có role là Giáo viên chủ nhiệm (GVCN). | Hệ thống CHỈ hiển thị duy nhất bản ghi (dòng dữ liệu) của lớp mà giáo viên đó làm chủ nhiệm. | Đảm bảo tính bảo mật và phân quyền dữ liệu. |
| BR2 | Người dùng đăng nhập có role là Quản lý / Ban giám hiệu / Admin. | Hệ thống hiển thị toàn bộ danh sách các lớp học trong toàn trường để phục vụ công tác kiểm tra, chốt sổ thay cho các lớp. | Phân quyền cấp cao. |

---

#### US 1.1.5

Là Giáo viên chủ nhiệm (hoặc Quản lý), tôi muốn sử dụng bộ lọc chọn "Tuần" để có thể xem dữ liệu thống kê và thực hiện chốt sổ cho đúng tuần học đó.

**AC1: Khởi tạo bộ lọc tuần mặc định (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng truy cập vào màn hình Ký chốt sổ đầu bài. |
| When (Hành động) | Trang giao diện hoàn tất quá trình render. |
| Then (Kết quả mong đợi) | • Ô chọn Tuần nằm ở vị trí đầu tiên bên trái thanh công cụ lọc.<br>• Giá trị hiển thị mặc định là "Tuần hiện tại" dựa theo thời gian thực.<br>• Định dạng text hiển thị chuẩn: Tuần X (Từ ngày dd/mm/yyyy đến ngày dd/mm/yyyy). |

**AC2: Thay đổi tuần học để kiểm tra số liệu (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng click vào bộ lọc chọn Tuần. |
| When (Hành động) | Người dùng chọn một tuần học khác trong danh sách thả xuống. |
| Then (Kết quả mong đợi) | Hệ thống tự động gọi API để tải lại dữ liệu bảng thống kê (chỉ reload phần lưới dữ liệu, không reload toàn trang) tương ứng với tuần học mới được chọn. |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Tuần học được chọn vượt quá giới hạn thời gian cho phép ký chốt lùi ngày trong quá khứ (Cấu hình dựa vào module "Thời gian ký" cho GVCN ở Epic 2.1). | Hệ thống vẫn cho phép người dùng xem dữ liệu thống kê tuần cũ, nhưng khi bấm xem chi tiết đi vào màn hình chốt sổ, nút hành động [Ký chốt sổ] sẽ bị khóa/vô hiệu hóa. | Thực thi kỷ luật nộp báo cáo của nhà trường. |

---

#### US 1.1.6

Là Giáo viên chủ nhiệm (hoặc Quản lý), tôi muốn sử dụng bộ lọc "Chọn khối" để có thể thu hẹp phạm vi hiển thị, giúp nhanh chóng tìm thấy các lớp thuộc khối học mà tôi quản lý.

**AC1: Thao tác lọc theo Khối học (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng là Quản lý trường học (có quyền xem nhiều lớp) đang ở màn hình chốt sổ. |
| When (Hành động) | Người dùng click chọn một khối học cụ thể (Ví dụ: Khối 10) từ dropdown "Chọn khối". |
| Then (Kết quả mong đợi) | Lưới dữ liệu ngay lập tức được lọc và CHỈ hiển thị danh sách các lớp thuộc khối 10 (Ví dụ: Lớp 10A1, 10A2...). |

**AC2: Hủy lọc khối (Reset Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng đang áp dụng bộ lọc Khối. |
| When (Hành động) | Người dùng bấm vào nút xóa (dấu x) tại ô chọn khối hoặc chọn lại giá trị mặc định "-- Chọn khối --". |
| Then (Kết quả mong đợi) | Hệ thống reset bộ lọc, bảng dữ liệu quay trở về hiển thị toàn bộ các khối lớp như ban đầu. |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Người dùng đăng nhập có role GVCN (chỉ quản lý 1 lớp duy nhất). | Bộ lọc "Chọn khối" và "Tên lớp" sẽ bị mờ (vô hiệu hóa) hoặc hệ thống tự động gán cứng giá trị Khối/Lớp của chính giáo viên đó mà không cho phép thay đổi. | Tránh việc GVCN tìm kiếm sang lớp khác không thuộc thẩm quyền. |

---

#### US 1.1.7

Là Giáo viên chủ nhiệm (hoặc Quản lý), tôi muốn nhập từ khóa vào ô tìm kiếm "Tên lớp" để có thể tra cứu nhanh chóng và chính xác dữ liệu của một lớp học cụ thể.

**AC1: Tìm kiếm lớp học theo từ khóa (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng đặt con trỏ chuột vào ô text box "Tên lớp". |
| When (Hành động) | Người dùng nhập tên lớp cần tìm (Ví dụ: "1A1") và nhấn phím Enter hoặc click icon kính lúp. |
| Then (Kết quả mong đợi) | Hệ thống thực hiện tìm kiếm và chỉ hiển thị dòng dữ liệu của lớp "Lớp 1A1" lên trên bảng. |

**AC2: Xử lý khi từ khóa tìm kiếm không có kết quả (Edge Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng nhập một từ khóa tên lớp không tồn tại trong hệ thống (Ví dụ: "99Z"). |
| When (Hành động) | Người dùng thực hiện kích hoạt lệnh tìm kiếm. |
| Then (Kết quả mong đợi) | Lưới dữ liệu ẩn toàn bộ các hàng và hiển thị dòng chữ thông báo hoặc hình ảnh empty state: "Không có dữ liệu phù hợp". |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Người dùng nhập từ khóa tìm kiếm. | Hệ thống phải xử lý tìm kiếm theo dạng tương đối và không phân biệt chữ hoa, chữ thường (Ví dụ: Nhập "1a1" vẫn phải tìm ra lớp "1A1"). | Tối ưu trải nghiệm người dùng (UX). |

---

#### US 1.1.8

Là Giáo viên chủ nhiệm (hoặc Quản lý), tôi muốn sử dụng nút "Tải lại" để có thể cập nhật số liệu ký sổ mới nhất từ giáo viên bộ môn mà không cần phải F5 (tải lại) toàn bộ trang web.

**AC1: Thao tác làm mới số liệu (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng đang đứng tại màn hình danh sách Ký chốt sổ đầu bài. |
| When (Hành động) | Người dùng click vào nút "Tải lại" (ở góc phải phía trên bảng). |
| Then (Kết quả mong đợi) | • Hệ thống hiển thị icon loading xoay tròn tạm thời.<br>• Hệ thống thực hiện gọi lại các API để lấy số liệu thực tế mới nhất (đề phòng trường hợp trong lúc đang xem, có GVBM vừa vào ký thêm tiết học).<br>• Cập nhật lại các con số trên lưới dữ liệu mà không làm mất trạng thái các bộ lọc (Tuần, Khối, Lớp) đang chọn. |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Nút "Tải lại" được click liên tục trong thời gian ngắn (Spam click). | Hệ thống cần thiết lập cơ chế chống spam (Debounce/Throttle), tạm thời block không cho gửi request liên tục để tránh làm quá tải hệ thống Server. | Đảm bảo hiệu năng hệ thống. |

---

#### US 1.1.9

Là Giáo viên chủ nhiệm (hoặc Quản lý), tôi muốn nhấn vào biểu tượng "Xem chi tiết" (Hành động) trên từng dòng để có thể kiểm tra kỹ nội dung từng tiết học của lớp đó trước khi quyết định ký chốt sổ cuối tuần.

**AC1: Điều hướng vào màn hình chi tiết tuần của lớp (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng xác định được lớp học cần kiểm tra trên lưới dữ liệu. |
| When (Hành động) | Người dùng click vào biểu tượng "Xem chi tiết" (Hình con mắt) ở cột Hành động. |
| Then (Kết quả mong đợi) | Hệ thống điều hướng người dùng chuyển vào trang chi tiết Sổ đầu bài tuần của riêng lớp học đó. Trang chi tiết này phải hiển thị đầy đủ thông tin dòng thời gian từ Thứ 2 đến Thứ 7 của tất cả các tiết học (Môn, bài học, nhận xét của GVBM, điểm số...). |

**AC2: Thực hiện Ký chốt sổ đầu bài tuần (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng đang ở trang chi tiết của lớp sau khi đã kiểm tra toàn bộ thông tin tiết học đảm bảo chính xác. |
| When (Hành động) | Người dùng click vào nút hành động [Ký chốt sổ] ở phía cuối trang. |
| Then (Kết quả mong đợi) | • Hệ thống hiển thị popup xác nhận ký số/nhập mã PIN chữ ký số.<br>• Người dùng thực hiện ký số thành công, hệ thống cập nhật trạng thái tuần học của lớp đó thành "Đã chốt sổ" (hoặc Khóa dữ liệu tuần).<br>• Toàn bộ dữ liệu tiết học của tuần đó chính thức được khóa lại pháp lý. |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Trong tuần học vẫn còn tiết học mà Giáo viên bộ môn (GVBM) chưa thực hiện ký sổ. | Khi người dùng nhấn [Ký chốt sổ], hệ thống phải ngăn chặn (Validation chặn) và hiển thị cảnh báo lỗi: "Không thể chốt sổ do tuần học vẫn còn tiết học chưa được Giáo viên bộ môn ký số!". | Đảm bảo quy trình bắt buộc: GVBM ký trước -> GVCN chốt sau. |
| BR2 | Tuần học hiện tại đã được ký chốt thành công trước đó. | Nút hành động [Ký chốt sổ] sẽ tự động chuyển thành nút [Hủy chốt sổ] (Chức năng này chỉ hiển thị với vai trò được cấp quyền như Ban giám hiệu/Admin hoặc chính GVCN đó nếu còn trong thời hạn cho phép sửa đổi) để mở khóa cho giáo viên sửa bài khi có sai sót. | Linh hoạt xử lý nghiệp vụ thực tế. |

---

### 1.2. Epic 1.2: Quản lý Lịch dạy bù (Gồm: Lịch dạy bù)

Là **Giáo viên/admin**, tôi muốn **theo dõi và cập nhật thông tin trên lịch dạy bù** để có thể **chủ động lên kế hoạch giảng dạy, ký sổ bổ sung và đảm bảo tiến độ chương trình học**.

#### US 1.2.1

Là Giáo viên hoặc Quản trị viên, tôi muốn xem danh sách dữ liệu tại tab "Tiết dạy bù" để có thể theo dõi thông tin chi tiết về các tiết học bù (lớp, thời gian chính, thời gian bù, giáo viên, trạng thái).

**AC1: Hiển thị lưới dữ liệu danh sách mặc định (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng đã đăng nhập hệ thống và chọn menu "Lịch dạy bù". |
| When (Hành động) | Hệ thống tải xong trang dữ liệu. |
| Then (Kết quả mong đợi) | • Hệ thống mặc định mở tab "Tiết dạy bù".<br>• Hiển thị bảng dữ liệu dạng lưới với các cột: STT, Lớp, Buổi dạy chính, Tiết, Thời gian dạy chính, Môn học, Giáo viên, Buổi dạy bù, Thời gian dạy bù, Trạng thái, Hành động.<br>• Trạng thái của tiết dạy bù phải hiển thị bằng các nhãn màu rõ ràng: Chờ duyệt (Màu cam/vàng), Đã duyệt (Màu xanh lá), Từ chối (Màu đỏ). |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Người dùng có vai trò là Giáo viên bộ môn. | Hệ thống CHỈ hiển thị các dòng lịch dạy bù mà giáo viên đó đứng tên (Giáo viên dạy gốc hoặc Giáo viên được phân công dạy bù). | Bảo mật dữ liệu cá nhân. |
| BR2 | Người dùng có vai trò là Admin / Giáo vụ / Ban giám hiệu. | Hệ thống hiển thị toàn bộ danh sách lịch dạy bù của tất cả giáo viên trong trường. | Quyền quản lý cấp cao. |

---

#### US 1.2.2

Là Giáo viên hoặc Quản trị viên, tôi muốn chuyển sang tab "Ngày dạy bù" để có thể theo dõi thông tin lịch dạy bù được tổ chức theo quy mô trọn ngày.

**AC1: Chuyển tab và hiển thị dữ liệu theo ngày (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng đang ở màn hình Lịch dạy bù. |
| When (Hành động) | Người dùng click vào tab "Ngày dạy bù". |
| Then (Kết quả mong đợi) | Hệ thống ẩn bảng dữ liệu theo tiết và tải danh sách hiển thị các lịch dạy bù được cấu hình thay thế cho trọn vẹn cả ngày học (thay vì bóc tách từng tiết đơn lẻ). |

---

#### US 1.2.3

Là Giáo viên, tôi muốn sử dụng nút "Thêm mới" để có thể tạo yêu cầu đăng ký lịch dạy bù cho các tiết học bị lỡ của mình.

**AC1: Hiển thị Form Thêm mới lịch dạy bù của Giáo viên (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Giáo viên click vào nút [+ Thêm mới]. |
| When (Hành động) | Hệ thống hiển thị popup hoặc form nhập liệu "Thêm mới lịch dạy bù". |
| Then (Kết quả mong đợi) | Form hiển thị các trường thông tin bắt buộc với role Giáo viên:<br>1. Thông tin tiết dạy chính (Tiết bị hoãn/nghỉ): Chọn ngày dạy chính (Date picker); Chọn buổi dạy chính (Dropdown: Sáng/Chiều); Chọn lớp học (Dropdown danh sách lớp giáo viên có lịch dạy ngày đó); Chọn tiết dạy chính (Dropdown tiết từ 1-5); Môn học, Giáo viên dạy (Hệ thống tự động hiển thị read-only sau khi chọn tiết).<br>2. Thông tin tiết dạy bù: Chọn ngày dạy bù (Date picker); Chọn buổi dạy bù (Dropdown: Sáng/Chiều); Chọn tiết dạy bù (Dropdown tiết từ 1-5); Phòng học chức năng (Dropdown - Không bắt buộc). |

**AC2: Giáo viên lưu yêu cầu đăng ký dạy bù (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Giáo viên nhập đầy đủ thông tin hợp lệ trên form và bấm [Lưu]. |
| When (Hành động) | Hệ thống thực hiện xử lý ghi nhận bản ghi. |
| Then (Kết quả mong đợi) | Form đóng lại, hệ thống hiển thị thông báo "Thêm mới lịch dạy bù thành công. Vui lòng chờ Admin phê duyệt!". Bản ghi xuất hiện trên lưới dữ liệu với trạng thái hiển thị là "Chờ duyệt". |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Giáo viên tự thêm mới lịch dạy bù. | Trạng thái mặc định luôn là "Chờ duyệt". Lịch này chưa được áp dụng vào Thời khóa biểu và Sổ đầu bài chính thức của lớp cho đến khi được duyệt. | Đảm bảo luồng kiểm soát của nhà trường. |

---

#### US 1.2.4

Là Quản trị viên, tôi muốn sử dụng nút "Thêm mới" để có thể chủ động sắp xếp và tạo lịch dạy bù cho giáo viên.

**AC1: Thêm mới lịch dạy bù bởi Quản trị viên (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng đăng nhập bằng tài khoản Admin/Giáo vụ và click nút [+ Thêm mới]. |
| When (Hành động) | Form thêm mới hiển thị. |
| Then (Kết quả mong đợi) | Giao diện form hiển thị tương tự US 1.2.3 nhưng mở thêm quyền nhập liệu: Trường Giáo viên dạy chuyển thành Dropdown cho phép chọn bất kỳ giáo viên nào trong trường; Trường Chọn lớp học hiển thị toàn bộ các lớp học hiện có của trường. |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Người thêm mới là Admin / Quản trị viên của trường. | Sau khi bấm Lưu, bản ghi tự động chuyển sang trạng thái "Đã duyệt" mà không cần qua bước phê duyệt trung gian. Dữ liệu thời khóa biểu bù lập tức có hiệu lực. | Quyền tối cao của Admin. |

---

#### US 1.2.5

Là Quản trị viên, tôi muốn phê duyệt hoặc từ chối các lịch dạy bù (ở cột Hành động) để có thể kiểm soát và chính thức hóa lịch học bù do giáo viên đề xuất.

**AC1: Phê duyệt yêu cầu dạy bù (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin thấy danh sách có bản ghi lịch dạy bù ở trạng thái "Chờ duyệt". |
| When (Hành động) | Admin click vào biểu tượng Tùy chọn/Hành động trên dòng và chọn "Phê duyệt". |
| Then (Kết quả mong đợi) | Hệ thống hiển thị thông báo "Phê duyệt lịch dạy bù thành công". Trạng thái bản ghi chuyển sang màu xanh "Đã duyệt". Tiết dạy bù này sẽ tự động hiển thị trong giao diện Ký sổ đầu bài của Giáo viên vào ngày dạy bù được chỉ định. |

**AC2: Từ chối yêu cầu dạy bù (Negative Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin click vào Hành động trên dòng "Chờ duyệt" và chọn "Từ chối". |
| When (Hành động) | Hệ thống hiển thị popup yêu cầu nhập lý do từ chối. Admin nhập lý do và bấm xác nhận. |
| Then (Kết quả mong đợi) | Bản ghi chuyển sang trạng thái màu đỏ "Từ chối". Khi giáo viên rê chuột hoặc bấm xem chi tiết bản ghi sẽ thấy nội dung lý do từ chối mà Admin đã nhập. |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Thời gian, phòng học chức năng, hoặc lịch của lớp học/giáo viên tại tiết dạy bù được chọn bị trùng với một lịch học/lịch dạy sẵn có khác trên hệ thống. | Hệ thống kiểm tra xung đột lịch (Conflict Validation) khi bấm Duyệt/Lưu và ngăn chặn hành động, hiển thị thông báo lỗi chi tiết: "Không thể xếp lịch do Giáo viên [Tên] hoặc Lớp [Tên] đã có lịch học/dạy vào Tiết X - Ngày Y!". | Tránh xung đột thời khóa biểu hệ thống. |

---

#### US 1.2.6 & US 1.2.7 & US 1.2.8

- US 1.2.6 — Là Người dùng, tôi muốn sử dụng bộ lọc "Chọn lớp" để có thể tra cứu nhanh danh sách các tiết dạy bù của riêng một lớp học cụ thể.
- US 1.2.7 — Là Người dùng, tôi muốn sử dụng bộ lọc "Chọn tiết" để có thể thu hẹp danh sách và tìm kiếm các lịch dạy bù được xếp vào một tiết học nhất định.
- US 1.2.8 — Là Quản trị viên, tôi muốn nhập từ khóa vào ô tìm kiếm "Giáo viên dạy" để có thể dễ dàng tìm kiếm và xem toàn bộ lịch dạy bù của một giáo viên cụ thể.

**AC1: Áp dụng các tiêu chí tìm kiếm nâng cao (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng đang đứng tại giao diện tab Tiết dạy bù. |
| When (Hành động) | Người dùng thực hiện một hoặc kết hợp đồng thời các hành động sau: (1) Chọn lớp cụ thể tại dropdown "-- Chọn lớp --"; (2) Chọn một tiết học cụ thể tại dropdown "-- Chọn tiết --"; (3) Nhập tên giáo viên vào ô tìm kiếm "Giáo viên dạy" và ấn Enter/Kính lúp. |
| Then (Kết quả mong đợi) | Bảng lưới dữ liệu lập tức thực hiện truy vấn và lọc, chỉ hiển thị ra các bản ghi đáp ứng chuẩn xác tất cả các điều kiện lọc đang được áp dụng. |

---

#### US 1.2.9

Là Quản trị viên, tôi muốn sử dụng tính năng "Nhập excel" để có thể đưa danh sách lịch dạy bù lên hệ thống hàng loạt một cách nhanh chóng, tiết kiệm thời gian so với nhập thủ công từng dòng.

**AC1: Tải file mẫu và import lịch dạy bù từ Excel (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin click vào nút [Nhập excel]. |
| When (Hành động) | Hệ thống hiển thị tùy chọn: "Tải file mẫu" và "Chọn file từ máy tính". Admin tải file mẫu, điền dữ liệu theo đúng định dạng cấu trúc, upload lên hệ thống và bấm [Tiến hành import]. |
| Then (Kết quả mong đợi) | Hệ thống xử lý đọc file và thông báo: "Nhập dữ liệu thành công! [X] bản ghi đã được thêm mới vào hệ thống". Toàn bộ lịch trong file hợp lệ sẽ hiển thị trực tiếp trên danh sách với trạng thái "Đã duyệt". |

**AC2: Xử lý file excel sai định dạng hoặc lỗi dữ liệu (Negative Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin upload file Excel chứa thông tin sai mã lớp, sai tên môn hoặc bị trùng lịch dạy của giáo viên. |
| When (Hành động) | Admin bấm kích hoạt lệnh Import dữ liệu. |
| Then (Kết quả mong đợi) | Hệ thống từ chối import, giữ nguyên dữ liệu cũ và xuất ra một file Excel thông báo lỗi (Error log file), chỉ rõ chi tiết dòng số mấy trong file đang bị lỗi gì để Admin sửa lại. |

---

#### US 1.2.10

Là Quản trị viên, tôi muốn sử dụng tính năng "Xuất excel" để có thể tải toàn bộ (hoặc danh sách đã lọc) lịch dạy bù về máy tính phục vụ công tác lưu trữ hoặc báo cáo ngoại tuyến.

**AC1: Xuất dữ liệu lịch dạy bù ra file Excel (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin chọn xong các tiêu chí lọc (hoặc để mặc định toàn bộ danh sách) trên giao diện. |
| When (Hành động) | Admin click vào nút [Xuất excel]. |
| Then (Kết quả mong đợi) | Hệ thống xử lý xuất một file định dạng .xlsx tải xuống máy tính người dùng. File Excel phải chứa đầy đủ và chính xác tất cả các dòng dữ liệu, các cột thông tin giống hệt như đang hiển thị trên giao diện lưới của trang web. |

---

## 2. Theme 2: Quản trị Hệ thống và Chữ ký số

Nhóm các chức năng dành cho quản trị viên và thiết lập bảo mật/pháp lý.

### 2.1. Epic 2.1: Quản lý cấu hình hệ thống (Gồm: Quản lý cấu hình -> Thời gian ký, Xếp loại)

Là **Quản trị viên hệ thống / Ban giám hiệu**, tôi muốn **thiết lập và quản lý các tham số cấu hình của sổ đầu bài như thời gian ký, tiêu chí xếp loại** để có thể **áp dụng các quy tắc đánh giá chuẩn xác và đồng bộ cho toàn trường**.

#### US 2.1.1 & US 2.1.2 & US 2.1.3

- US 2.1.1 — Là Quản trị viên, tôi muốn thiết lập tùy chọn thời gian ký cho Giáo viên bộ môn (Ký trước đó [x] ngày, Ký trong ngày, Ký trong buổi) để có thể kiểm soát chặt chẽ thời hạn hợp lệ mà giáo viên được phép cập nhật sổ đầu bài.
- US 2.1.2 — Là Quản trị viên, tôi muốn thiết lập tùy chọn thời gian ký cho GVCN/Nhà trường (Ký trước đó [x] tuần) để có thể giới hạn thời gian chốt sổ đầu bài hàng tuần theo quy định của nhà trường.
- US 2.1.3 — Là Quản trị viên, tôi muốn sử dụng nút "Lưu" để có thể ghi nhận và áp dụng các cấu hình thời gian ký mới lên toàn bộ hệ thống sổ đầu bài.

**AC1: Render giao diện và kích hoạt các ô nhập số (Happy/State Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin truy cập vào màn hình cấu hình "Thời gian ký". |
| When (Hành động) | Hệ thống tải dữ liệu cấu hình hiện tại lên giao diện. |
| Then (Kết quả mong đợi) | • Tại vùng Cấu hình GVBM ký: Nếu chọn radio button "Ký trước đó", ô nhập số ngày sẽ được kích hoạt (enable); Nếu chọn radio button "Ký trong ngày" hoặc "Ký trong buổi", ô nhập số ngày sẽ bị mờ (disable).<br>• Tại vùng Cấu hình GVCN, Nhà trường ký: Nếu checkbox "Ký trước đó" được tick chọn, ô nhập số tuần sẽ được kích hoạt; Nếu bỏ tick checkbox, ô nhập số tuần sẽ bị mờ. |

**AC2: Lưu thông tin cấu hình thời gian ký thành công (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin thay đổi các tùy chọn hoặc số lượng ngày/tuần hợp lệ trên màn hình. |
| When (Hành động) | Admin click vào nút [Lưu] ở góc dưới cùng bên phải. |
| Then (Kết quả mong đợi) | Hệ thống xử lý ghi nhận thông tin cấu hình mới vào cơ sở dữ liệu và hiển thị thông báo (Toast message): "Lưu thành công". |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Giá trị nhập tại ô số ngày hoặc số tuần bị bỏ trống hoặc nhập số âm, ký tự chữ. | Hệ thống chặn hành động bấm Lưu, hiển thị viền đỏ tại ô lỗi và thông báo: "Vui lòng nhập số nguyên dương hợp lệ!". | Đảm bảo tính toàn vẹn dữ liệu. |

---

#### US 2.1.4

Là Quản trị viên, tôi muốn xem danh sách các tiêu chí đánh giá tại màn hình "Xếp loại" (Mã, tên xếp loại, hệ số, trạng thái) để có thể nắm được các thang điểm/tiêu chuẩn đang áp dụng cho sổ đầu bài toàn trường.

**AC1: Hiển thị bảng danh sách xếp loại mặc định (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin truy cập danh mục "Xếp loại". |
| When (Hành động) | Trang danh sách hoàn tất quá trình render. |
| Then (Kết quả mong đợi) | Hệ thống hiển thị bảng dữ liệu dạng lưới gồm các cột: [Checkbox], STT, Mã xếp loại, Tên xếp loại, Hệ số, Trạng thái, Hành động. Trạng thái hiển thị bằng nhãn màu xanh lá: Hoạt động hoặc nhãn màu xám: Ngừng hoạt động. |

---

#### US 2.1.5 & US 2.1.6 & US 2.1.7

- US 2.1.5 — Là Quản trị viên, tôi muốn nhập từ khóa vào ô "Mã, tên xếp loại" để có thể tra cứu nhanh và chính xác một tiêu chí cụ thể trong danh sách.
- US 2.1.6 — Là Quản trị viên, tôi muốn sử dụng tính năng "Sắp xếp theo" để có thể thay đổi thứ tự hiển thị của danh sách xếp loại (ví dụ: theo mã A-Z, hệ số tăng/giảm) giúp dễ dàng theo dõi.
- US 2.1.7 — Là Quản trị viên, tôi muốn sử dụng nút "Tải lại" để có thể cập nhật dữ liệu bảng xếp loại mới nhất mà không cần tải lại toàn bộ trang web.

**AC1: Tìm kiếm và điều khiển sắp xếp danh sách (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin đang đứng ở giao diện danh sách xếp loại. |
| When (Hành động) | Admin nhập từ khóa vào ô "Mã, tên xếp loại" rồi nhấn Enter, hoặc chọn một tiêu chí tại dropdown "Sắp xếp theo", hoặc click nút "Tải lại". |
| Then (Kết quả mong đợi) | Hệ thống tự động làm mới phần lưới dữ liệu dựa theo đúng thao tác của Admin (Tìm kiếm tương đối không phân biệt hoa thường, đổi thứ tự hiển thị, hoặc gọi lại API làm mới dữ liệu). |

---

#### US 2.1.8

Là Quản trị viên, tôi muốn sử dụng nút "Thêm mới" để có thể khởi tạo thêm một tiêu chí xếp loại tiết học mới đưa vào sử dụng.

**AC1: Hiển thị Popup Thêm mới xếp loại (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin click vào nút [+ Thêm mới] ở góc trên bên phải. |
| When (Hành động) | Hệ thống mở popup "Thêm mới xếp loại". |
| Then (Kết quả mong đợi) | Popup hiển thị gồm các trường dữ liệu có dấu sao đỏ biểu thị bắt buộc nhập: (1) Mã xếp loại * (Text box); (2) Tên xếp loại * (Text box); (3) Hệ số * (Number box - cho phép nhập số thập phân); (4) Trạng thái * (Dropdown mặc định chọn "Hoạt động"); (5) Checkbox "Lưu và thêm tiếp" ở góc trái dưới; (6) Cặp nút hành động [Hủy bỏ] và [Lưu] ở góc phải dưới. |

**AC2: Thực hiện lưu bản ghi thêm mới (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin nhập đầy đủ thông tin hợp lệ vào form và bấm [Lưu]. |
| When (Hành động) | Hệ thống xử lý lưu dữ liệu. |
| Then (Kết quả mong đợi) | • Nếu không tick "Lưu và thêm tiếp": Popup đóng lại, bảng danh sách cập nhật dòng dữ liệu mới lên trên đầu, hiển thị toast thông báo thành công.<br>• Nếu có tick "Lưu và thêm tiếp": Popup giữ nguyên, xóa trắng dữ liệu ở các ô Mã, Tên, Hệ số để Admin nhập tiếp bản ghi mới. |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Các trường bắt buộc (*) bị bỏ trống khi bấm Lưu. | Hệ thống không cho lưu, hiển thị text đỏ cảnh báo dưới chân trường thông tin: "Trường này không được để trống!". | Validation form. |
| BR2 | Mã xếp loại nhập vào bị trùng với một Mã xếp loại đã tồn tại sẵn trong hệ thống. | Hệ thống báo lỗi tại ô Mã xếp loại: "Mã xếp loại đã tồn tại trên hệ thống!". | Ràng buộc duy nhất (Unique). |

---

#### US 2.1.9

Là Quản trị viên, tôi muốn nhấn vào biểu tượng "Sửa" (hình cây bút) trên từng dòng để có thể cập nhật, chỉnh sửa thông tin hoặc trạng thái (Hoạt động/Ngừng hoạt động) của tiêu chí xếp loại đó.

**AC1: Chỉnh sửa thông tin xếp loại (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin click biểu tượng Sửa (hình cây bút) ở cột Hành động của một dòng dữ liệu. |
| When (Hành động) | Hệ thống hiển thị popup với tiêu đề "Cập nhật xếp loại". |
| Then (Kết quả mong đợi) | Sử dụng chung cấu trúc form của chức năng thêm mới, nhưng toàn bộ dữ liệu cũ của dòng đó phải được đổ đầy (populate) vào các ô tương ứng. Ô Mã xếp loại bị khóa (Read-only) không cho phép chỉnh sửa. |

---

#### US 2.1.10

Là Quản trị viên, tôi muốn nhấn vào biểu tượng "Xóa" (hình thùng rác) hoặc tick chọn nhiều ô checkbox để xóa hàng loạt để có thể loại bỏ các tiêu chí xếp loại bị nhập sai hoặc không còn được sử dụng.

**AC1: Xác nhận xóa bản ghi (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin nhấn nút Xóa trên một dòng hoặc chọn nhiều dòng qua checkbox và bấm nút Xóa hàng loạt. |
| When (Hành động) | Hệ thống hiển thị popup xác nhận. |
| Then (Kết quả mong đợi) | Hiển thị nội dung: "Bạn có chắc chắn muốn xóa dữ liệu đã chọn?" kèm 2 tùy chọn [Hủy bỏ] và [Xác nhận]. Khi bấm Xác nhận, hệ thống thực hiện xóa bản ghi khỏi lưới và hiển thị thông báo thành công. |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Tiêu chí xếp loại được chọn xóa đã từng được áp dụng để đánh giá/xếp loại trong bất kỳ tiết học nào của Sổ đầu bài. | Hệ thống ngăn chặn hành động xóa và hiển thị thông báo lỗi: "Không thể xóa danh mục do xếp loại này đã có dữ liệu sử dụng trong Sổ đầu bài!". Admin chỉ có thể đổi trạng thái sang Ngừng hoạt động để ẩn đi khi thêm mới tiết học. | Bảo toàn tính toàn vẹn dữ liệu lịch sử. |

---

#### US 2.1.11 & US 2.1.12

- US 2.1.11 — Là Quản trị viên, tôi muốn sử dụng tính năng "Nhập excel" để có thể đẩy hàng loạt danh sách các tiêu chí xếp loại từ file máy tính lên hệ thống một cách nhanh chóng.
- US 2.1.12 — Là Quản trị viên, tôi muốn sử dụng tính năng "Xuất excel" để có thể tải toàn bộ danh mục xếp loại hiện có về máy tính để sao lưu hoặc báo cáo.

**AC1: Đọc và kết xuất dữ liệu file Excel danh mục (Import/Export Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin thực hiện click nút [Nhập excel] hoặc [Xuất excel]. |
| When (Hành động) | File mẫu được tải lên hệ thống hoặc lệnh kết xuất dữ liệu được kích hoạt. |
| Then (Kết quả mong đợi) | • Đối với Xuất excel: Tải xuống máy tính file chứa toàn bộ danh mục xếp loại chuẩn cấu trúc hiển thị.<br>• Đối với Nhập excel: Hệ thống đọc file, kiểm tra tính hợp lệ của các cột (Mã, Tên, Hệ số, Trạng thái) và đưa dữ liệu hàng loạt lên lưới mà không làm lỗi font chữ. |

---

### 2.2. Epic 2.2: Quản lý Chứng thư số và Ủy quyền ký (Gồm: Quản lý chứng thư số, Phân công ký thay)

Là **Người dùng hệ thống**, tôi muốn **quản lý trạng thái chữ ký số cá nhân và thiết lập phân quyền ký thay** để có thể **đảm bảo tính pháp lý của hồ sơ và không làm gián đoạn quy trình phê duyệt khi tôi vắng mặt**.

#### US 2.2.1

Là Quản trị viên hoặc Giáo viên, tôi muốn xem danh sách các chứng thư số trên hệ thống để có thể kiểm tra thông tin, loại chữ ký và ngày hết hiệu lực của chứng thư.

**AC1: Hiển thị bảng danh sách chứng thư số (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng đã đăng nhập và truy cập vào màn hình "Quản lý chứng thư số". |
| When (Hành động) | Hệ thống hoàn tất tải trang. |
| Then (Kết quả mong đợi) | • Hệ thống hiển thị bảng dữ liệu dạng lưới gồm các cột: [Checkbox], STT, Chủ sở hữu, Ngày hết hiệu lực, Loại chữ ký, Serial, Thông tin, Trạng thái, Hành động.<br>• Cột Thông tin hiển thị chuỗi định danh chi tiết (UID, CN, OU, L, C) phân tách rõ ràng.<br>• Trạng thái chứng thư hiển thị bằng nhãn màu sắc trực quan: Hoạt động (Màu xanh lá), Khóa/Ngừng hoạt động (Màu xám).<br>• Cột Hành động hiển thị biểu tượng Xem chi tiết (Hình con mắt). |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Người dùng đăng nhập có tài khoản quyền Giáo viên. | Hệ thống áp dụng bộ lọc ngầm, CHỈ hiển thị chứng thư số thuộc sở hữu của chính giáo viên đó. | Đảm bảo tính riêng tư dữ liệu chữ ký. |
| BR2 | Người dùng đăng nhập có tài khoản quyền Admin/Quản trị viên. | Hệ thống hiển thị danh sách chứng thư số của toàn bộ cán bộ, giáo viên trong trường. | Quyền cấu hình và giám sát. |

---

#### US 2.2.2

Là Người dùng, tôi muốn sử dụng bộ lọc "Chọn loại chữ ký" để có thể tìm kiếm nhanh các chứng thư theo hình thức ký (ví dụ: Remote Signing, USB Token...).

**AC1: Thao tác lọc danh sách theo Loại chữ ký (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng đang đứng tại màn hình danh sách Quản lý chứng thư số. |
| When (Hành động) | Người dùng click vào dropdown bộ lọc và chọn một loại chữ ký nhất định (Ví dụ: "Chữ ký số Remote Signing"). |
| Then (Kết quả mong đợi) | Hệ thống tự động lọc và chỉ hiển thị trên lưới dữ liệu các chứng thư số có hình thức ký tương ứng mà không làm tải lại toàn bộ trang web (No-reload trang). |

**AC2: Hủy bỏ bộ lọc loại chữ ký (Reset Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng đang áp dụng bộ lọc loại chữ ký. |
| When (Hành động) | Người dùng bấm vào dấu x tại ô chọn hoặc chọn lại giá trị mặc định "-- Chọn loại chữ ký --". |
| Then (Kết quả mong đợi) | Hệ thống reset điều kiện lọc, lưới dữ liệu quay trở về trạng thái hiển thị đầy đủ tất cả các loại chữ ký như ban đầu. |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Người dùng thực hiện chọn loại chữ ký để lọc. | Các tùy chọn trong dropdown bắt buộc phải khớp chính xác với danh mục các hình thức ký số đang được hệ thống K12Online hỗ trợ tích hợp. | Đảm bảo tính đồng bộ danh mục. |

---

#### US 2.2.3

Là Người dùng, tôi muốn sử dụng bộ lọc "Chọn trạng thái" để có thể lọc ra các chứng thư đang "Hoạt động", "Hết hạn" hoặc "Đã thu hồi".

**AC1: Thao tác lọc danh sách theo Trạng thái (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng đang ở màn hình danh sách chứng thư số. |
| When (Hành động) | Người dùng click vào dropdown và chọn một trạng thái cụ thể (Ví dụ: "Hoạt động"). |
| Then (Kết quả mong đợi) | Hệ thống thực hiện truy vấn và lập tức ẩn đi các bản ghi chứng thư số đã bị khóa hoặc ngừng hoạt động, chỉ giữ lại các chứng thư đang mở quyền ký. |

**AC2: Hủy bỏ bộ lọc trạng thái (Reset Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng đang áp dụng bộ lọc theo Trạng thái. |
| When (Hành động) | Người dùng bấm xóa điều kiện lọc trạng thái hoặc chọn lại giá trị mặc định "-- Chọn trạng thái --". |
| Then (Kết quả mong đợi) | Lưới dữ liệu làm mới và hiển thị lại toàn bộ các chứng thư số không phân biệt trạng thái. |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Bộ lọc trạng thái được áp dụng. | Trạng thái hiển thị và logic lọc dữ liệu phải cập nhật theo thời gian thực dựa trên trạng thái xác thực chứng thư từ nhà cung cấp CA (Ví dụ: Chữ ký số hết hạn từ ngày hôm nay phải lập tức được chuyển sang nhóm trạng thái hết hạn khi lọc). | Đảm bảo tính chính xác về mặt pháp lý chữ ký số. |

---

#### US 2.2.4

Là Quản trị viên, tôi muốn nhập từ khóa vào ô tìm kiếm "Chủ sở hữu" để có thể tra cứu nhanh chứng thư số của một giáo viên/nhân viên cụ thể.

**AC1: Tìm kiếm chứng thư theo tên chủ sở hữu (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng (có quyền Admin) đặt con trỏ chuột vào ô tìm kiếm "Chủ sở hữu". |
| When (Hành động) | Người dùng nhập tên giáo viên cần tìm kiếm (Ví dụ: "Vũ Vành Khuyên") và ấn nút Enter hoặc biểu tượng kính lúp. |
| Then (Kết quả mong đợi) | Bảng lưới dữ liệu lập tức thực hiện lọc và hiển thị chính xác các dòng chứng thư số thuộc quyền sở hữu của giáo viên Vũ Vành Khuyên. |

**AC2: Từ khóa tìm kiếm chủ sở hữu không có kết quả (Edge Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng nhập một chuỗi ký tự tên giáo viên không tồn tại trong danh sách nhân sự của trường. |
| When (Hành động) | Người dùng kích hoạt lệnh tìm kiếm dữ liệu. |
| Then (Kết quả mong đợi) | Bảng lưới dữ liệu ẩn toàn bộ các dòng hiện có và hiển thị thông báo trung tâm ở giữa màn hình kèm hình ảnh minh họa: "Không có dữ liệu". |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Người dùng nhập từ khóa tìm kiếm vào ô Chủ sở hữu. | Hệ thống phải xử lý tìm kiếm theo dạng tương đối và không phân biệt chữ hoa, chữ thường, dấu tiếng Việt (Ví dụ: Nhập "vu vanh khuyen" vẫn phải tìm ra kết quả "Vũ Vành Khuyên"). | Tối ưu hóa trải nghiệm tìm kiếm cho người dùng. |

---

#### US 2.2.5

Là Quản trị viên, tôi muốn sử dụng nút "Thêm mới" để có thể khai báo và tích hợp thêm chứng thư số mới cho giáo viên vào hệ thống.

**AC1: Hiển thị Popup/Form Thêm mới chứng thư số (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin nhấn chuột vào nút [+ Thêm mới] ở góc trên bên phải. |
| When (Hành động) | Hệ thống hiển thị popup "Khai báo chứng thư số". |
| Then (Kết quả mong đợi) | Form hiển thị các trường thông tin bắt buộc cấu hình bao gồm: (1) Nhân sự */ Chủ sở hữu (Dropdown chọn tài khoản giáo viên trong trường); (2) Loại chữ ký * (Dropdown: Chữ ký số Remote Signing / Chữ ký số USB Token); (3) Nhà cung cấp * (Dropdown chọn đơn vị CA tích hợp: Viettel-CA, VNPT-CA, MySign...); (4) Số định danh tài khoản * (Text box nhập định danh từ nhà cung cấp CA); (5) Cặp nút hành động [Hủy bỏ] và [Lưu]. |

**AC2: Kiểm tra kết nối và Lưu cấu hình chứng thư (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin điền đầy đủ thông tin định danh chữ ký số của giáo viên và bấm nút [Lưu]. |
| When (Hành động) | Hệ thống gọi cổng kết nối (API) sang nhà cung cấp dịch vụ chứng thực chữ ký số (CA). |
| Then (Kết quả mong đợi) | • Nếu thông tin định danh chính xác: Hệ thống lấy về các thông số kỹ thuật (Số Serial, Ngày hết hiệu lực, Chuỗi Thông tin), lưu bản ghi thành công với trạng thái Hoạt động, đóng popup và hiển thị toast thông báo thành công.<br>• Nếu thông tin định danh sai hoặc không tồn tại phía CA: Hệ thống chặn không cho lưu và hiển thị thông báo lỗi: "Không tìm thấy thông tin chứng thư số hợp lệ từ nhà cung cấp. Vui lòng kiểm tra lại!". |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Một tài khoản Giáo viên đã có một chứng thư số cùng loại đang ở trạng thái Hoạt động. | Hệ thống không cho phép lưu thêm chứng thư số trùng lặp và cảnh báo: "Tài khoản nhân sự này đã được cấu hình chứng thư số thuộc loại chữ ký này!". | Tránh xung đột chữ ký khi giáo viên thực hiện thao tác ký số. |

**Tài liệu kết nối API (Integration Contract) — Khởi tạo chứng thư số (Remote Signing)**

| Tiêu chí | Nội dung chi tiết |
|---|---|
| Endpoint | `POST /api/v1/certificates/initialize` |
| Hệ thống đích | CA Digital Certificate Authority Directory Service (Dịch vụ của bên thứ 3 như Viettel-CA, VNPT-CA, MySign, VNPT SmartCA...) |
| Xác thực | `X-API-Key` (Cấp riêng cho từng trường học khi đăng ký dịch vụ) + Bearer Token ứng với tài khoản kết nối của hệ thống. |
| Request (tham số) | `employee_id`: ID của giáo viên/nhân sự trong trường.<br>`ca_provider`: Mã nhà cung cấp (Ví dụ: VIETTEL_CA, VNPT_CA, MY_SIGN).<br>`signature_type`: Loại chữ ký (REMOTE_SIGNING hoặc USB_TOKEN). |
| Response (thành công) | Mã: `200 OK`<br>```json\n{\n  "is_success": true,\n  "data": {\n    "serial_number": "5404FFFEB7033FB33297DF876ACAF599",\n    "subject_dn": "UID=CCCD:017190012201,CN=ĐẶNG THỊ MINH SÁNG,L=PHÚ THỌ,C=VN",\n    "issuer_dn": "CN=Viettel Thuong Hieu CA,O=Viettel,C=VN",\n    "valid_from": "2026-04-29T00:00:00Z",\n    "valid_to": "2029-04-29T23:59:59Z",\n    "ca_status": "ACTIVE"\n  }\n}\n``` |

**Bảng mã lỗi & hành vi xử lý kết nối bên thứ 3**

| Mã lỗi | Ý nghĩa | Hành vi hệ thống / thông báo cho user |
|---|---|---|
| `CA_VAL_404` | Không tìm thấy thông tin chứng thư số nào khớp với mã định danh/tài khoản do Admin nhập ở phía hệ thống đối tác CA. | Hệ thống: Chặn không cho lưu vào DB, giữ nguyên popup Thêm mới để sửa đổi. User: Hiển thị thông báo text đỏ ngay dưới trường thông tin: "Mã định danh hoặc tài khoản ký số không tồn tại tại nhà cung cấp CA đã chọn!" |
| `CA_VAL_409` | Tài khoản định danh hợp lệ nhưng chứng thư số này hiện đang ở trạng thái REVOKED (Đã bị thu hồi) hoặc EXPIRED (Đã hết hạn) bên phía CA. | Hệ thống: Không cho phép khởi tạo chứng thư số trên K12Online. User: Hiển thị thông báo dạng popup alert: "Chứng thư số này đã bị thu hồi hoặc hết hạn sử dụng trên hệ thống CA. Vui lòng liên hệ nhà cung cấp để gia hạn!" |
| `CA_ERR_AUTH` | API Key hoặc thông tin tài khoản kết nối của Nhà trường cấu hình kết nối với bên CA bị sai hoặc hết hạn. | Hệ thống: Ghi log lỗi bảo mật hệ thống. User: Hiển thị thông báo Toast lỗi: "Kết nối trục thông tin với nhà cung cấp [Tên CA] thất bại. Vui lòng kiểm tra lại cấu hình API Key của nhà trường!" |
| `CA_TIMEOUT_504` | Hệ thống của nhà cung cấp dịch vụ CA phản hồi quá chậm (Gateway Timeout) hoặc đang bảo trì. | Hệ thống: Hủy request sau 15 giây, hiển thị icon cảnh báo lỗi. User: Hiển thị thông báo: "Hệ thống xác thực chữ ký số bên thứ 3 không phản hồi. Vui lòng thử lại sau ít phút!" |

**Tài liệu kết nối API (Integration Contract) — US 2.2.5 (Dành riêng cho USB Token)**

| Tiêu chí | Nội dung chi tiết |
|---|---|
| Endpoint | `GET http://localhost:15842/api/v1/token/certificates` (Cổng Localhost mà app EDOC/Token Agent đang bật ở máy giáo viên) |
| Hệ thống đích | K12Online-EDOC Client Application (Phần mềm chạy ngầm ở máy cục bộ của giáo viên) |
| Xác thực | Không (Xác thực nội bộ qua giao thức an toàn Localhost) |
| Request (tham số) | Hệ thống trên trình duyệt gửi lệnh quét cổng local: `provider_type`: Loại Token (Ví dụ: ALL hoặc chỉ định VIETTEL_CA, VNPT_CA). |
| Response (thành công) | Mã: `200 OK`<br>```json\n{\n  "status": "CONNECTED",\n  "device_name": "Viettel-CA Token v2.0",\n  "certificates": [\n    {\n      "serial_number": "5404FFFEB7033FB33297DF876ACAF592",\n      "subject_dn": "UID=CCCD:017190012201,CN=ĐẶNG THỊ MINH SÁNG,L=PHÚ THỌ,C=VN",\n      "issuer_dn": "CN=Viettel Thuong Hieu CA,O=Viettel,C=VN",\n      "valid_from": "2024-04-29T00:00:00Z",\n      "valid_to": "2027-04-29T23:59:59Z"\n    }\n  ]\n}\n``` |

**Bảng mã lỗi & hành vi xử lý phía máy cục bộ (Client-side Errors)**

| Mã lỗi | Ý nghĩa | Hành vi hệ thống / thông báo cho user |
|---|---|---|
| `EDOC_NOT_FOUND` | Trình duyệt không thể kết nối tới cổng localhost (Do user chưa bật phần mềm EDOC/Token Manager). | Hệ thống: Hiện icon cảnh báo lỗi kết nối cục bộ. User: Hiển thị thông báo: "Không tìm thấy ứng dụng hỗ trợ ký số. Vui lòng kiểm tra chắc chắn rằng thầy/cô đã cài đặt và bật phần mềm K12Online-EDOC!" |
| `USB_NOT_PLUGGED` | Ứng dụng EDOC đang bật nhưng không tìm thấy thiết bị phần cứng USB Token nào được cắm vào máy tính. | Hệ thống: Khóa dropdown chọn chứng thư số. User: Hiển thị thông báo: "Hệ thống không tìm thấy thiết bị USB Token. Vui lòng cắm USB Token của nhà trường/giáo viên vào máy tính và thử lại!" |
| `TOKEN_LOCKED` | USB Token bị khóa do giáo viên nhập sai mã PIN quá số lần quy định của nhà cung cấp. | Hệ thống: Trả về mã lỗi từ driver phần cứng. User: Hiển thị thông báo dạng cảnh báo: "Thiết bị USB Token của thầy/cô đã bị khóa do nhập sai mã PIN quá số lần quy định. Vui lòng liên hệ nhà cung cấp chữ ký số để mở khóa!" |
| `MULTIPLE_TOKENS` | Người dùng cắm đồng thời từ 2 USB Token khác nhau vào máy tính tại một thời điểm. | Hệ thống: Đọc cả 2 thiết bị và hiển thị danh sách. User: Tại dropdown "Chọn thông tin chứng thư số", hệ thống hiển thị cả 2 chứng thư để người dùng chủ động chọn đúng chứng thư của mình trước khi bấm Lưu. |

---

#### US 2.2.6

Là Người dùng, tôi muốn nhấn vào biểu tượng "Xem chi tiết" (hình con mắt) để có thể xem đầy đủ các thông số kỹ thuật và thông tin pháp lý của chứng thư số đó.

**AC1: Hiển thị popup xem chi tiết chứng thư (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng bấm vào biểu tượng hình con mắt ở cột Hành động trên một dòng chứng thư số. |
| When (Hành động) | Hệ thống mở popup "Chi tiết chứng thư số". |
| Then (Kết quả mong đợi) | • Toàn bộ thông tin hiển thị ở dạng chỉ xem (Read-only), không cho phép sửa đổi dữ liệu.<br>• Hiển thị chi tiết các trường: Tên nhân sự, Loại chữ ký, Tên nhà cung cấp, Số định danh, Mã Serial, Ngày kích hoạt, Ngày hết hạn, Trạng thái kết nối.<br>• Nút hành động duy nhất trên popup là [Đóng]. |

---

#### US 2.2.7

Là Quản trị viên, tôi muốn sử dụng nút "Xuất excel" để có thể tải danh sách chứng thư số về máy tính phục vụ rà soát, kiểm tra thời hạn đồng loạt.

**AC1: Kết xuất dữ liệu danh sách chứng thư số ra file Excel (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin đang đứng ở giao diện danh sách Quản lý chứng thư số (đã chọn bộ lọc hoặc để mặc định). |
| When (Hành động) | Admin thực hiện click vào nút [Xuất excel]. |
| Then (Kết quả mong đợi) | Hệ thống tự động xử lý và tải xuống máy tính một file định dạng .xlsx. Dữ liệu file xuất ra phải đồng bộ chính xác theo các hàng và các cột đang hiển thị theo bộ lọc trên màn hình giao diện web. |

---

#### US 2.2.8

Là Quản trị viên hoặc Giáo viên, tôi muốn xem danh sách tại màn hình "Phân công ký thay" để có thể theo dõi các lịch ủy quyền ký sổ đầu bài đang có hiệu lực, chờ duyệt hoặc đã thu hồi.

**AC1: Hiển thị bảng danh sách phân công ký thay (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng đã đăng nhập và truy cập menu "Phân công ký thay". |
| When (Hành động) | Hệ thống tải xong trang giao diện lần đầu. |
| Then (Kết quả mong đợi) | • Hệ thống hiển thị bảng dữ liệu dạng lưới gồm các cột: STT, Khối, Lớp, Môn học, Thời gian, Giáo viên dạy, Giáo viên ký thay, Trạng thái, Hành động.<br>• Trạng thái phân công hiển thị bằng nhãn màu sắc trực quan: Chờ duyệt (Màu cam), Đã duyệt (Màu xanh lá), Từ chối (Màu đỏ), Thu hồi (Màu xám). |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Người dùng đăng nhập có vai trò là Giáo viên. | Hệ thống CHỈ hiển thị các lịch phân công liên quan đến cá nhân họ (họ là Giáo viên dạy gốc cần nhờ ký hộ, hoặc họ là Giáo viên được ủy quyền ký thay). | Đảm bảo tính riêng tư dữ liệu cán bộ. |
| BR2 | Người dùng đăng nhập có vai trò là Admin / Quản trị viên. | Hệ thống hiển thị toàn bộ danh sách lịch phân công ký thay của tất cả giáo viên trong trường để phục vụ kiểm tra, phê duyệt. | Quyền quản lý. |

---

#### US 2.2.9

Là Người dùng, tôi muốn sử dụng bộ lọc "Chọn môn" và "Thời gian áp dụng" để có thể khoanh vùng tìm kiếm các phân công ký thay theo môn học hoặc theo một khoảng thời gian nhất định.

**AC1: Thực hiện lọc danh sách theo Môn và Thời gian (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Người dùng đang đứng tại màn hình danh sách Phân công ký thay. |
| When (Hành động) | Người dùng chọn môn học tại dropdown "Chọn môn" và chọn khoảng ngày tại lịch "Thời gian áp dụng". |
| Then (Kết quả mong đợi) | Lưới dữ liệu lập tức cập nhật lại, ẩn đi các lịch không phù hợp và chỉ giữ lại các bản ghi thỏa mãn đồng thời môn học và dải ngày được áp dụng lọc. |

---

#### US 2.2.10

Là Quản trị viên, tôi muốn nhập từ khóa vào ô tìm kiếm "Tên giáo viên" để có thể tra cứu các lịch phân công liên quan đến một giáo viên cụ thể (bao gồm cả giáo viên dạy và giáo viên ký thay).

**AC1: Tìm kiếm lịch phân công ký thay theo từ khóa tên giáo viên (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin đặt con trỏ chuột vào ô tìm kiếm "Tên giáo viên". |
| When (Hành động) | Admin nhập tên giáo viên cần tìm kiếm rồi nhấn Enter hoặc click icon kính lúp. |
| Then (Kết quả mong đợi) | Hệ thống trả về tất cả các bản ghi có chứa tên giáo viên này ở cả 2 cột: "Giáo viên dạy" hoặc "Giáo viên ký thay" để Admin dễ rà soát. |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Thao tác nhập từ khóa tìm kiếm. | Tìm kiếm theo dạng tương đối, không phân biệt chữ hoa chữ thường. Nếu không có kết quả phù hợp, lưới hiển thị thông báo: "Không có dữ liệu". | Tối ưu trải nghiệm tra cứu. |

---

#### US 2.2.11

Là Giáo viên, tôi muốn sử dụng nút "Thêm mới" để có thể tạo yêu cầu phân công đồng nghiệp ký thay sổ đầu bài trong thời gian tôi nghỉ phép/công tác.

**AC1: Hiển thị form Thêm mới yêu cầu cho Giáo viên (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Giáo viên click chọn nút [+ Thêm mới] ở góc trên bên phải. |
| When (Hành động) | Hệ thống mở popup form "Thêm mới phân công ký thay". |
| Then (Kết quả mong đợi) | Form hiển thị các trường thông tin bắt buộc: (1) Giáo viên dạy gốc: Tự động điền và khóa cứng tên của chính GV đang đăng nhập; (2) Chọn lớp: Dropdown hiển thị danh sách lớp mà giáo viên này có lịch giảng dạy; (3) Chọn môn học: Tự động hiển thị theo lớp hoặc chọn môn được phân công dạy; (4) Thời gian áp dụng: Lịch chọn ngày (Từ ngày - Đến ngày); (5) Giáo viên ký thay: Dropdown chọn danh sách giáo viên khác cùng trường; (6) Cặp nút hành động [Hủy bỏ] và [Lưu]. |

**AC2: Giáo viên lưu yêu cầu phân công ký thay (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Giáo viên nhập đầy đủ thông tin hợp lệ trên form và nhấn [Lưu]. |
| When (Hành động) | Hệ thống lưu trữ thông tin bản ghi đăng ký. |
| Then (Kết quả mong đợi) | Popup đóng lại, bản ghi mới được đẩy lên lưới dữ liệu ở trạng thái màu cam "Chờ duyệt". Yêu cầu này chưa có hiệu lực thực tế cho đến khi Admin phê duyệt. |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Giáo viên tự khởi tạo yêu cầu phân công ký thay trên hệ thống. | Trạng thái bản ghi luôn luôn là "Chờ duyệt". Giáo viên được phân công ký hộ sẽ chưa nhìn thấy tiết học đó ở tab "Ký thay" (Epic 1.1). | Tránh tự ý ủy quyền sai quy định. |

---

#### US 2.2.12

Là Quản trị viên, tôi muốn sử dụng nút "Thêm mới" để có thể chủ động thiết lập phân công ký thay cho các giáo viên.

**AC1: Form thiết lập phân công ký thay của Quản trị viên (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin/Quản trị viên click chọn nút [+ Thêm mới]. |
| When (Hành động) | Hệ thống mở popup form nhập liệu. |
| Then (Kết quả mong đợi) | Cấu trúc form giống như US 2.2.11 nhưng trường thông tin Giáo viên dạy gốc mở thành dạng Dropdown, cho phép Admin chủ động chọn bất kỳ giáo viên nào trong trường để phân công ký thay hộ họ. |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Người tạo bản ghi là Quản trị viên (Admin/Giáo vụ) của nhà trường. | Sau khi bấm Lưu, bản ghi tự động chuyển thẳng sang trạng thái "Đã duyệt". Giáo viên được chỉ định ký hộ lập tức có quyền vào ký thay tiết học. | Quyền tối cao của Admin. |

---

#### US 2.2.13

Là Quản trị viên, tôi muốn thao tác "Phê duyệt", "Từ chối" hoặc "Thu hồi" (ở cột Hành động) để có thể quản lý và kiểm soát tính hợp lệ của các yêu cầu phân công ký thay do giáo viên gửi lên.

**AC1: Thao tác Duyệt / Từ chối / Thu hồi lịch phân công (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin xem danh sách bản ghi phân công ký thay trên hệ thống. |
| When (Hành động) | Admin bấm chuột vào các biểu tượng chức năng tương ứng tại cột Hành động. |
| Then (Kết quả mong đợi) | • Bấm Phê duyệt: Trạng thái chuyển sang Đã duyệt. Kích hoạt quyền ký thay cho giáo viên được nhờ.<br>• Bấm Từ chối: Hệ thống hiển thị popup yêu cầu nhập lý do từ chối. Bản ghi chuyển sang Từ chối.<br>• Bấm Thu hồi: Đối với các lịch đang hoạt động (Đã duyệt), Admin bấm nút này để chấm dứt hiệu lực ủy quyền trước thời hạn. Trạng thái chuyển sang Thu hồi. |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Giáo viên được chọn ký thay chưa khai báo chứng thư số (Epic 2.2) hoặc chứng thư số đã bị hết hạn. | Hệ thống chặn không cho bấm Lưu/Duyệt và cảnh báo lỗi: "Giáo viên được phân công ký thay chưa được cấu hình chứng thư số hợp lệ!". | Đảm bảo điều kiện cần để thực hiện ký số. |

---

#### US 2.2.14

Là Quản trị viên, tôi muốn sử dụng tính năng "Nhập excel" để có thể thiết lập hàng loạt các lịch phân công ký thay từ file dữ liệu có sẵn.

**AC1: Tải file mẫu và import danh sách phân công ký thay thành công (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin đang đứng tại giao diện danh sách Phân công ký thay. |
| When (Hành động) | Admin thực hiện các bước: (1) Click vào nút [Nhập excel]; (2) Chọn "Tải file mẫu" (.xlsx) từ hệ thống về máy; (3) Điền đầy đủ thông tin hợp lệ vào file mẫu, upload ngược lên hệ thống và bấm [Tiến hành import]. |
| Then (Kết quả mong đợi) | • Hệ thống xử lý đọc dữ liệu file thành công và hiển thị thông báo: "Nhập dữ liệu thành công! [X] bản ghi đã được thêm mới vào hệ thống".<br>• Toàn bộ lịch phân công hợp lệ trong file sẽ được đẩy thẳng lên lưới dữ liệu danh sách với trạng thái "Đã duyệt". |

**AC2: Hệ thống trả file lỗi khi dữ liệu trong file Excel không hợp lệ (Negative Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin chuẩn bị file Excel import nhưng dữ liệu bên trong chứa một số lỗi (ví dụ: Sai mã/tài khoản giáo viên dạy gốc, sai mã lớp, trùng lịch, khoảng thời gian áp dụng bị bỏ trống...). |
| When (Hành động) | Admin bấm kích hoạt lệnh [Tiến hành import] file lỗi này. |
| Then (Kết quả mong đợi) | • Hệ thống từ chối import, giữ nguyên dữ liệu hiện tại trên trang web.<br>• Hiển thị thông báo: "Nhập dữ liệu thất bại. Vui lòng kiểm tra lại file log lỗi!".<br>• Hệ thống tự động kết xuất và tải xuống máy tính của Admin một file Excel log lỗi (Error log file), trong đó bôi đỏ và ghi chú rõ ràng chi tiết dòng số mấy trong file đang bị lỗi nghiệp vụ gì để Admin sửa đổi. |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Bản ghi import qua Excel có thông tin Giáo viên được phân công ký thay chưa khai báo chứng thư số hoặc chứng thư số đã hết hạn. | Hệ thống kiểm tra điều kiện (Validation) và sẽ loại bỏ bản ghi đó ra khỏi danh sách import thành công, đánh dấu lỗi trực tiếp vào file log lỗi trả về cho Admin. | Đảm bảo tính nhất quán dữ liệu chữ ký số với cấu hình hệ thống. |
| BR2 | Cấu trúc file Excel upload lên bị thay đổi thứ tự các cột, xóa cột bắt buộc hoặc sai định dạng file (không phải .xlsx, .xls). | Hệ thống lập tức chặn hành động xử lý và hiển thị thông báo lỗi hệ thống: "File tải lên không đúng định dạng hoặc sai cấu trúc file mẫu. Vui lòng kiểm tra lại!". | Bảo vệ an toàn dữ liệu đầu vào. |

---

#### US 2.2.15

Là Quản trị viên, tôi muốn sử dụng tính năng "Xuất excel" để có thể kết xuất danh sách phân công ký thay ra file lưu trữ hoặc in ấn làm minh chứng.

**AC1: Kết xuất toàn bộ danh sách phân công ký thay ra file Excel (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin đang ở màn hình danh sách Phân công ký thay và không áp dụng bất kỳ bộ lọc nâng cao nào. |
| When (Hành động) | Admin thực hiện click chuột vào nút [Xuất excel] trên thanh công cụ. |
| Then (Kết quả mong đợi) | Hệ thống xử lý xuất và tải xuống máy tính một file định dạng .xlsx. File Excel phải chứa toàn bộ dữ liệu lịch phân công ký thay của trường học, không bị lỗi font chữ tiếng Việt, cấu trúc cột rõ ràng theo đúng giao diện web. |

**AC2: Xuất excel theo kết quả dữ liệu đã lọc trên giao diện (Filter Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin áp dụng các bộ lọc trên giao diện (ví dụ: Chọn môn "Ngữ văn", trạng thái "Chờ duyệt"). Lưới dữ liệu rút gọn chỉ hiển thị các bản ghi tương ứng. |
| When (Hành động) | Admin click chuột vào nút [Xuất excel]. |
| Then (Kết quả mong đợi) | File Excel tải xuống máy tính CHỈ chứa danh sách các bản ghi phân công ký thay của môn Ngữ văn đang ở trạng thái Chờ duyệt (Khớp chính xác 100% với số lượng và nội dung dòng đang hiển thị trên màn hình). |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Thao tác Xuất excel được kích hoạt khi lưới danh sách đang trống dữ liệu (sau khi lọc không tìm thấy kết quả nào). | Hệ thống chặn không thực hiện kết xuất file và hiển thị thông báo cảnh báo: "Không có dữ liệu phù hợp để xuất file Excel!". | Tránh tải xuống file trống không có giá trị. |

---

## 3. Theme 3: Giám sát và Báo cáo

Nhóm chức năng dành cho cấp quản lý để theo dõi số liệu và đánh giá.

### 3.1. Epic 3.1: Theo dõi Tổng quan và Báo cáo Thống kê (Gồm: Tổng quan, Báo cáo thống kê)

Là **Ban giám hiệu / Quản lý**, tôi muốn **xem màn hình tổng quan và trích xuất các báo cáo thống kê số liệu** để có thể **nắm bắt kịp thời tình hình tuân thủ quy định ký sổ của giáo viên và đánh giá chất lượng dạy học của trường**.

#### US 3.1.1

Là Quản trị viên, tôi muốn xem màn hình "Thống kê tình hình của giáo viên theo tuần" để có thể theo dõi tỷ lệ, tiến độ ký sổ đầu bài và sự chuyên cần của từng giáo viên trong trường.

**AC1: Hiển thị bảng thống kê giáo viên mặc định (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin truy cập vào phân hệ báo cáo và chọn menu "Thống kê tình hình của giáo viên theo tuần". |
| When (Hành động) | Hệ thống tải xong trang giao diện. |
| Then (Kết quả mong đợi) | • Hệ thống hiển thị bảng dữ liệu dạng lưới chứa danh sách tất cả giáo viên thuộc phạm vi quản lý.<br>• Cấu trúc bảng gồm các cột chỉ số: STT, Tên giáo viên, Tài khoản, Tổng số tiết phân công, Số tiết đã ký, Số tiết chưa ký, Tỷ lệ hoàn thành (%).<br>• Dữ liệu hiển thị mặc định theo tuần học hiện hành. |

---

#### US 3.1.2

Là Quản trị viên, tôi muốn sử dụng bộ lọc "Chọn tuần" để có thể xem số liệu thống kê của giáo viên trong một tuần học cụ thể.

**AC1: Thay đổi tuần học để kiểm tra số liệu giáo viên (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin đang đứng ở giao diện báo cáo thống kê giáo viên. |
| When (Hành động) | Admin click vào dropdown bộ lọc "Chọn tuần" và chọn một tuần học khác. |
| Then (Kết quả mong đợi) | Hệ thống tự động làm mới phần lưới dữ liệu (No-reload trang) để hiển thị chính xác các con số thống kê (Tổng tiết, Đã ký, Chưa ký) thuộc đúng tuần vừa chọn. |

---

#### US 3.1.3

Là Quản trị viên, tôi muốn nhập từ khóa vào ô "Tên giáo viên, tài khoản" để có thể tra cứu nhanh số liệu thống kê của một giáo viên nhất định mà không cần dò tìm thủ công.

**AC1: Tra cứu giáo viên theo từ khóa tên hoặc tài khoản (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin đặt con trỏ chuột vào ô text box tìm kiếm "Tên giáo viên, tài khoản". |
| When (Hành động) | Admin nhập tên giáo viên hoặc tên tài khoản cần tra cứu và nhấn Enter hoặc click vào icon kính lúp. |
| Then (Kết quả mong đợi) | Hệ thống thực hiện truy vấn tương đối (không phân biệt hoa thường, có/không dấu) và chỉ hiển thị dòng dữ liệu của các giáo viên thỏa mãn từ khóa. |

**AC2: Từ khóa tra cứu giáo viên không có kết quả khớp (Edge Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin nhập một chuỗi ký tự không khớp với bất kỳ giáo viên nào trong trường. |
| When (Hành động) | Admin thực hiện kích hoạt lệnh tìm kiếm. |
| Then (Kết quả mong đợi) | Bảng lưới dữ liệu ẩn toàn bộ các dòng và hiển thị thông báo trung tâm kèm hình ảnh: "Không có dữ liệu". |

---

#### US 3.1.4

Là Quản trị viên, tôi muốn sử dụng bộ lọc "Sắp xếp theo" để có thể thay đổi thứ tự danh sách giáo viên (ví dụ: Tỷ lệ ký giảm dần, Số tiết chưa ký giảm dần...) giúp dễ dàng phát hiện các trường hợp cần đôn đốc.

**AC1: Thay đổi thứ tự hiển thị của danh sách giáo viên (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin đang xem bảng thống kê tình hình giáo viên. |
| When (Hành động) | Admin click vào dropdown "Sắp xếp theo" và chọn một tiêu chí (Ví dụ: "Số tiết chưa ký giảm dần" hoặc "Tỷ lệ hoàn thành tăng dần"). |
| Then (Kết quả mong đợi) | Hệ thống sắp xếp lại toàn bộ danh sách giáo viên trên bảng theo đúng quy tắc được chọn, giúp đưa các giáo viên có chỉ số chậm trễ lên đầu để Admin dễ nhận biết. |

---

#### US 3.1.5

Là Quản trị viên, tôi muốn sử dụng nút "Tải lại" để có thể cập nhật số liệu thống kê mới nhất của giáo viên mà không cần phải reload toàn bộ trang.

**AC1: Làm mới số liệu thống kê giáo viên theo thời gian thực (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin đang xem trang báo cáo thống kê tình hình giáo viên. |
| When (Hành động) | Admin click vào nút "Tải lại" ở góc phải thanh công cụ. |
| Then (Kết quả mong đợi) | Hệ thống gọi lại API báo cáo để cập nhật các số liệu mới nhất (đề phòng có giáo viên vừa ký số xong trong lúc Admin đang xem trang) mà vẫn giữ nguyên các điều kiện lọc tuần/tên giáo viên hiện tại. |

---

#### US 3.1.6

Là Quản trị viên, tôi muốn xem màn hình "Thống kê tình hình của lớp theo tuần" để có thể nắm bắt tổng quan tình hình học tập, kỷ luật, điểm xếp loại và tiến độ ký chốt sổ của các lớp.

**AC1: Hiển thị bảng thống kê tình hình lớp học mặc định (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin truy cập menu "Thống kê tình hình của lớp theo tuần". |
| When (Hành động) | Hệ thống tải xong trang dữ liệu. |
| Then (Kết quả mong đợi) | • Hệ thống hiển thị bảng lưới chứa danh sách các lớp học toàn trường.<br>• Cấu trúc bảng gồm các cột: STT, Khối, Tên lớp, Giáo viên chủ nhiệm, Tổng số tiết học, Số tiết GVBM đã ký, Tổng điểm xếp loại tuần, Trạng thái chốt sổ (Đã chốt/Chưa chốt).<br>• Mặc định hiển thị dữ liệu của tuần học hiện tại. |

---

#### US 3.1.7

Là Quản trị viên, tôi muốn sử dụng bộ lọc "Chọn khối" để có thể thu hẹp phạm vi hiển thị và chỉ xem số liệu thống kê của các lớp thuộc một khối học cụ thể.

**AC1: Thao tác lọc danh sách lớp theo Khối học (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin đang đứng ở màn hình thống kê tình hình của lớp. |
| When (Hành động) | Admin click chọn một khối (Ví dụ: "Khối 10") từ dropdown "Chọn khối". |
| Then (Kết quả mong đợi) | Hệ thống lọc lưới dữ liệu và chỉ hiển thị danh sách báo cáo của các lớp thuộc khối 10. |

---

#### US 3.1.8

Là Quản trị viên, tôi muốn sử dụng bộ lọc "Chọn lớp" để có thể xem chính xác số liệu thống kê của một lớp học duy nhất.

**AC1: Thao tác lọc danh sách theo Lớp học cụ thể (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin đang xem màn hình báo cáo thống kê lớp học. |
| When (Hành động) | Admin click chọn một tên lớp cụ thể tại dropdown "Chọn lớp" (Ví dụ: "Lớp 10A1"). |
| Then (Kết quả mong đợi) | Hệ thống thu hẹp phạm vi và chỉ hiển thị duy nhất 1 hàng dữ liệu báo cáo chi tiết của lớp 10A1 lên màn hình. |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
|---|---|---|---|
| BR1 | Bộ lọc "Chọn khối" đang được áp dụng một giá trị cụ thể. | Dropdown "Chọn lớp" bắt buộc phải thay đổi nội dung (Cascade filter), chỉ hiển thị danh sách các lớp thuộc khối học đã chọn đó để tránh Admin chọn sai lệch khối-lớp. | Đảm bảo tính logic của bộ lọc dữ liệu. |

---

#### US 3.1.9

Là Quản trị viên, tôi muốn sử dụng bộ lọc "Chọn tuần" để có thể tra cứu số liệu thống kê của lớp học trong một mốc thời gian (tuần) cụ thể.

**AC1: Thay đổi tuần học để kiểm tra số liệu lớp học (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin đang xem trang báo cáo thống kê tình hình của lớp. |
| When (Hành động) | Admin click vào dropdown bộ lọc "Chọn tuần" và chọn một tuần học trong quá khứ. |
| Then (Kết quả mong đợi) | Hệ thống tải lại dữ liệu trên bảng lưới, hiển thị đúng các chỉ số tổng điểm, số tiết ký và trạng thái chốt sổ đầu bài của các lớp tại tuần học quá khứ được chọn. |

---

#### US 3.1.10

Là Quản trị viên, tôi muốn sử dụng nút "Tải lại" để có thể cập nhật dữ liệu báo cáo của lớp mới nhất mà không cần tải lại toàn bộ trang web.

**AC1: Làm mới số liệu thống kê lớp học theo thời gian thực (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết |
|---|---|
| Given (Bối cảnh) | Admin đang đứng ở giao diện báo cáo thống kê tình hình lớp học. |
| When (Hành động) | Admin bấm chuột vào nút "Tải lại" ở góc phải phía trên giao diện. |
| Then (Kết quả mong đợi) | Hệ thống thực hiện nạp lại dữ liệu bảng thống kê từ máy chủ để hiển thị các số liệu mới nhất mà không làm thay đổi các tiêu chí Khối, Lớp, Tuần đang chọn trên thanh công cụ lọc. |

# **TÀI LIỆU ĐẶC TẢ TIÊU CHÍ NGHIỆM THU (ACCEPTANCE CRITERIA)**

| Thuộc tính | Giá trị |
| :---- | :---- |
| **Mã dự án** | QLKQHT |
| **Phiên bản** | v1.0 |
| **Ngày** | 02/07/2026 |
| **BA phụ trách** | DungVT |
| **Người review** | \[Tên Người Review\] |
| **Trạng thái review** | Chưa review |

## **Lịch sử thay đổi**

---

| Version | Ngày | Người sửa | Nội dung thay đổi |
| :---- | :---- | :---- | :---- |
| v1.0 | 02/07/2026 | DungVT | Khởi tạo tài liệu Acceptance Criteria |

## **1\. THEME 1: XEM KẾT QUẢ HỌC TẬP CÁ NHÂN**

*Chủ điểm này phục vụ học sinh tra cứu kết quả học tập sau khi giáo viên hoàn tất nhập liệu chính thức, bao gồm xem điểm, phân tích tiến bộ và nhận thông báo kịp thời.*

### **1.1. Epic 1.1: Role Học sinh — Xem & Phân tích Kết quả học tập**

#### **US 1.1.1.1: Xem bảng điểm học kỳ và cả năm**

Là một Học sinh, tôi muốn xem toàn bộ kết quả học tập cá nhân bao gồm bảng điểm từng môn (TX/GK/CK/TB), xếp loại học lực, hạnh kiểm, nhận xét của giáo viên bộ môn, nhận xét tổng quát của GVCN và danh hiệu thi đua cho từng học kỳ và cả năm học — để tôi nắm chính xác thành tích học tập của mình trong từng giai đoạn.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Hiển thị giao diện bảng điểm mặc định (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | Học sinh đã đăng nhập thành công vào hệ thống và truy cập vào menu "Kết quả học tập". |
| **When (Hành động)** | Hệ thống tải xong trang giao diện kết quả. |
| **Then (Kết quả mong đợi)** | \* Hệ thống hiển thị mặc định bảng điểm của "Học kỳ hiện tại" và năm học hiện hành. \* Hiển thị bộ lưới (Grid) bảng điểm gồm các cột: STT, Tên môn học, Điểm Thường xuyên (TX1, TX2, TX3...), Điểm Giữa kỳ (GK), Điểm Cuối kỳ (CK), Điểm Trung bình môn (TB), Nhận xét của GVBM. \* Phía dưới bảng điểm hiển thị khu vực thông tin tổng hợp gồm: Điểm trung bình học kỳ, Xếp loại học lực, Hạnh kiểm/Xếp loại rèn luyện, Nhận xét tổng quát của GVCN, Danh hiệu thi đua. |

**AC2: Kiểm tra trạng thái hiển thị khi GVCN chưa/đã khóa sổ (State Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | Học sinh đang xem giao diện kết quả học tập. |
| **When (Hành động)** | Hệ thống quét trạng thái khóa sổ từ cấu hình dữ liệu của lớp. |
| **Then (Kết quả mong đợi)** | \* **Trường hợp GVCN chưa khóa sổ:** Hệ thống hiển thị nhãn (Badge) màu vàng "Dự kiến" ở góc bảng điểm, kèm dòng thông báo "Dữ liệu điểm có thể thay đổi trước khi khóa sổ". \* **Trường hợp GVCN đã khóa sổ:** Hệ thống hiển thị nhãn (Badge) màu xanh "Chính thức", toàn bộ dữ liệu chuyển sang trạng thái chỉ đọc (Read-only), ẩn các nút tương tác chỉnh sửa (nếu có). |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú   |
| :---- | :---- | :---- | :---- |
| **BR1** | Dữ liệu điểm đã được GVCN thực hiện thao tác khóa sổ lớp. | Toàn bộ bảng điểm hiển thị ở trạng thái đóng băng dữ liệu (Read-only) đối với cả học sinh và phụ huynh. | Đảm bảo tính minh bạch dữ liệu pháp lý sau tổng kết. |

#### **US 1.1.1.2: Nhận thông báo cập nhật kết quả học tập**

Là một Học sinh, tôi muốn nhận thông báo tức thì qua App/Email mỗi khi giáo viên nộp điểm chính thức hoặc GVCN khóa sổ lớp — để tôi cập nhật kịp thời thành tích của mình.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Tự động gửi thông báo khi có hành động nộp điểm/khóa sổ (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | Học sinh đã cài đặt ứng dụng trên điện thoại hoặc cấu hình đúng email cá nhân trong hồ sơ. |
| **When (Hành động)** | Giáo viên bộ môn thực hiện "Submit chính thức bảng điểm" hoặc GVCN thực hiện "Khóa sổ lớp". |
| **Then (Kết quả mong đợi)** | \* Hệ thống kích hoạt ngầm hạ tầng gửi tin (Notification service). \* Gửi thông báo đẩy (Push Notification) qua App và gửi Email về tài khoản học sinh sau tối đa 30 giây. \* Nội dung thông báo hiển thị đúng định dạng mẫu: "Điểm số môn \[Tên môn\] của bạn đã được cập nhật" hoặc "GVCN đã chính thức khóa sổ kết quả học tập Học kỳ X". |

#### **US 1.1.1.3: Gửi thắc mắc với GVCN**

Là một Học sinh, tôi muốn gửi thắc mắc với GVCN ngay từ màn hình kết quả học tập — để trao đổi kịp thời khi có thắc mắc về điểm số, nhận xét hoặc cần hỗ trợ về tình hình học tập của mình.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Thao tác gửi form thắc mắc kết quả (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | Học sinh đang ở màn hình kết quả học tập cá nhân và bấm vào nút "Gửi thắc mắc". |
| **When (Hành động)** | Hệ thống hiển thị Popup form phản hồi; Học sinh nhập tiêu đề, nội dung thắc mắc và nhấn \[Gửi\]. |
| **Then (Kết quả mong đợi)** | \* Hệ thống thực hiện kiểm tra lỗi dữ liệu đầu vào (Validation). \* Lưu bản ghi thắc mắc vào cơ sở dữ liệu với trạng thái "Chờ phản hồi". \* Đóng popup, hiển thị thông báo Toast: "Gửi thắc mắc đến Giáo viên chủ nhiệm thành công\!". \* Tài khoản của GVCN lớp đó lập tức nhận được thông báo chuông về thắc mắc mới của học sinh. |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú   |
| :---- | :---- | :---- | :---- |
| **BR1** | Các trường "Tiêu đề" hoặc "Nội dung thắc mắc" bị bỏ trống hoặc nhập quá 1000 ký tự. | Hệ thống chặn không cho gửi, hiển thị viền đỏ cảnh báo và thông báo lỗi: "Vui lòng nhập nội dung thắc mắc hợp lệ (không để trống và dưới 1000 ký tự)". | Bảo vệ an toàn dữ liệu đầu vào. |

#### **US 1.1.1.4: Xem biểu đồ xu hướng điểm số**

Là một Học sinh, tôi muốn xem biểu đồ xu hướng điểm số của mình qua nhiều học kỳ (ví dụ: điểm TB chung và điểm TB từng môn tự chọn theo trục thời gian HK1/HK2 các năm) — để nhận ra môn nào đang tiến bộ hay sa sút, từ đó điều chỉnh kế hoạch học tập phù hợp.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Khởi tạo và tương tác trên biểu đồ xu hướng (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | Học sinh chuyển đổi sang tab "Biểu đồ xu hướng" tại giao diện Kết quả học tập. |
| **When (Hành động)** | Hệ thống thực hiện truy vấn và dựng biểu đồ (sử dụng thư viện Chart.js/Highcharts). |
| **Then (Kết quả mong đợi)** | \* Hiển thị biểu đồ đường (Line Chart) mô tả diễn biến Điểm trung bình chung học kỳ theo trục thời gian (Ví dụ: 2024-HK1, 2024-HK2, 2025-HK1...). \* Cung cấp bộ lọc thả xuống (Dropdown) cho phép chọn xem xu hướng điểm của một môn học cụ thể. \* Khi di chuột (Hover) vào các điểm nút trên đường đồ thị, hệ thống hiển thị Tooltip chi tiết chứa thông tin số điểm chính xác và xếp loại tương ứng của học kỳ đó. |

#### **US 1.1.1.5: Tải bảng điểm chính thức dạng PDF**

Là một Học sinh, tôi muốn tải bảng điểm chính thức của mình dưới định dạng PDF (có logo trường, thông tin xác thực, xếp loại đầy đủ) sau khi kết quả đã được GVCN khóa sổ — để có tài liệu in ấn hoặc nộp cho các cơ quan, tổ chức khi cần bằng chứng học lực chính thức.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Kết xuất và tải xuống file PDF bảng điểm (Import/Export Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | Học sinh xem bảng điểm đã ở trạng thái được GVCN khóa sổ và nhấn vào nút \[Tải PDF\]. |
| **When (Hành động)** | Hệ thống xử lý xuất layout tài liệu chuẩn của nhà trường. |
| **Then (Kết quả mong đợi)** | \* Hệ thống sinh và tự động tải xuống thiết bị một file định dạng .pdf. \* Tên file chuẩn cấu trúc: BangDiem\_\[TenHocSinh\]\_\[MaHocSinh\]\_\[NamHoc\].pdf. \* Nội dung PDF chứa đầy đủ: Logo trường, Quốc hiệu tiêu ngữ, Thông tin học sinh, Bảng lưới dữ liệu điểm sắc nét, phần chữ ký xác thực giả lập và căn chỉnh cân đối trên khổ giấy A4 dọc. |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú   |
| :---- | :---- | :---- | :---- |
| **BR1** | Kết quả học tập của học kỳ/năm học được chọn chưa được GVCN thực hiện khóa sổ lớp. | Hệ thống sẽ ẩn hoặc vô hiệu hóa nút \[Tải PDF\] nhằm ngăn chặn việc xuất bảng điểm tự phát, chưa chính thống. | Đảm bảo tính pháp lý của tài liệu xuất ra. |

## **2\. THEME 2: NHẬP & QUẢN LÝ ĐIỂM**

*Chủ điểm này là luồng nghiệp vụ cốt lõi của giáo viên bộ môn: từ nhập điểm online, kiểm soát chất lượng đến nộp kết quả chính thức theo đúng workflow và deadline quy định.*

### **2.1. Epic 2.1: Nhập điểm Online và Nộp chính thức**

#### **US 2.1.1.1: Lọc bảng điểm lớp phụ trách**

Là một Giáo viên bộ môn, tôi muốn lọc bảng điểm theo Khối/Lớp/Môn — để nhanh chóng tiếp cận đúng danh sách lớp học sinh mình đang giảng dạy.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Áp dụng bộ lọc chọn danh sách lớp giảng dạy (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | Giáo viên bộ môn đăng nhập thành công và truy cập màn hình "Nhập điểm môn học". |
| **When (Hành động)** | Giáo viên thực hiện thao tác chọn các giá trị tại 3 dropdown độc lập: Khối, Lớp, Môn học. |
| **Then (Kết quả mong đợi)** | \* Hệ thống ngay lập tức gọi API tải dữ liệu bảng điểm mà không reload lại toàn trang. \* Hiển thị danh sách học sinh chuẩn xác thuộc lớp và bộ môn đã chọn. \* Giao diện bảng lưới mở quyền nhập liệu tại các cột điểm trống theo đợt khai báo đang mở. |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú   |
| :---- | :---- | :---- | :---- |
| **BR1** | Giáo viên thực hiện click chọn dữ liệu tại bộ lọc Khối/Lớp/Môn học. | Danh sách dữ liệu hiển thị tại dropdown chỉ bao gồm đúng những Khối, Lớp, Môn học mà giáo viên đó được Ban giám hiệu phân công giảng dạy thực tế trong năm học. | Phân quyền bảo mật dữ liệu chuyên môn. |

#### **US 2.1.1.2: Nhập điểm trực tiếp inline và Lưu nháp**

Là một Giáo viên bộ môn, tôi muốn nhập điểm trực tiếp inline theo đúng cấu trúc mẫu số điểm của đợt khai báo (TX1, TX2, GK, CK…) và lưu nháp bất kỳ lúc nào — để đảm bảo dữ liệu điểm được lưu an toàn trước khi nộp chính thức.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Thao tác nhập liệu trực tiếp tại ô lưới và bấm lưu nháp (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | Giáo viên đã lọc xong bảng điểm của lớp phụ trách. |
| **When (Hành động)** | Giáo viên click chuột trực tiếp vào ô điểm (Inline input) của học sinh, nhập số điểm và click nút \[Lưu nháp\]. |
| **Then (Kết quả mong đợi)** | \* Ô nhập liệu cho phép tương tác mượt mà, hỗ trợ sử dụng phím mũi tên hoặc Enter để di chuyển nhanh xuống hàng dưới. \* Khi bấm Lưu nháp, hệ thống ghi nhận dữ liệu tạm thời vào DB, giữ nguyên trạng thái biên tập của trang và hiển thị thông báo: "Đã lưu bản nháp dữ liệu điểm thành công". |

**AC2: Kiểm tra kiểm lỗi định dạng điểm số không hợp lệ (Negative Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | Giáo viên đang thực hiện nhập điểm trực tiếp trên lưới điểm. |
| **When (Hành động)** | Giáo viên cố tình nhập điểm nằm ngoài dải (ví dụ: 11, \-1) hoặc nhập sai bước nhảy quy định (ví dụ nhập chữ A, nhập số có chuỗi thập phân không hợp lệ). |
| **Then (Kết quả mong đợi)** | \* Hệ thống lập tức báo đỏ viền ô nhập liệu lỗi đó. \* Chặn không cho thực hiện lưu dữ liệu, hiển thị tooltip thông báo lỗi chi tiết ngay vị trí ô: "Điểm số không hợp lệ. Vui lòng nhập từ 0 đến 10 với bước nhảy phù hợp\!". |

**Quy tắc nghiệp vụ (Business Rules)**

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú   |
| :---- | :---- | :---- | :---- |
| **BR1** | Thao tác nhập dữ liệu số điểm inline được thực hiện. | Hệ thống bắt buộc bắt lỗi dải điểm từ 0.0 đến 10.0. Bước nhảy điểm số (Scale check) được cấu hình chặt chẽ chỉ chấp nhận chia nhỏ 0.1 hoặc 0.25 tùy theo quy định hiện hành của đợt. | Đảm bảo an toàn dữ liệu lõi hệ thống điểm. |

#### **US 2.1.1.3: Chọn nhận xét từ ngân hàng lời phê**

Là một Giáo viên bộ môn, tôi muốn chọn nhanh nhận xét từ ngân hàng nhận xét có sẵn áp dụng cho từng học sinh — để tiết kiệm thời gian viết đánh giá và chuẩn hóa lời phê theo bộ môn.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Tương tác lấy lời phê từ ngân hàng nhận xét (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | Giáo viên đang ở cột "Nhận xét" trên bảng điểm inline và click vào icon danh mục bên cạnh ô nhập text. |
| **When (Hành động)** | Hệ thống thả xuống danh sách lời phê mẫu hoặc mở Popup chọn nhận xét nhanh từ kho dùng chung. Giáo viên click chọn 1 mẫu lời phê. |
| **Then (Kết quả mong đợi)** | \* Đoạn văn bản nhận xét mẫu tự động điền (Populate) vào ô text nhận xét của học sinh đó. \* Giáo viên hoàn toàn có quyền đặt con trỏ chuột vào để gõ thêm hoặc chỉnh sửa bổ sung nội dung câu chữ tự do sau khi chọn mẫu. |

#### **US 2.1.1.4: Submit chính thức bảng điểm môn học**

Là một Giáo viên bộ môn, tôi muốn Submit chính thức bảng điểm lên hệ thống khi đã hoàn tất — để thực hiện đúng quy trình chấm điểm, tuân thủ deadline và bàn giao dữ liệu cho Giáo viên chủ nhiệm tổng hợp.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Thực hiện xác nhận nộp bảng điểm chính thức (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | Giáo viên bộ môn đã hoàn thành nhập đủ điểm và nhận xét cho toàn bộ học sinh lớp học và bấm nút \[Submit chính thức\]. |
| **When (Hành động)** | Hệ thống hiển thị popup cảnh báo xác nhận: "Hành động này sẽ khóa quyền nhập điểm của thầy/cô để chuyển sang bước tổng hợp. Bạn có chắc chắn muốn nộp?". Giáo viên bấm chọn \[Xác nhận\]. |
| **Then (Kết quả mong đợi)** | \* Hệ thống chuyển đổi trạng thái của bảng điểm môn học này từ "Nháp" sang "Chờ duyệt" hoặc "Đã nộp chính thức". \* Khóa toàn bộ các ô nhập dữ liệu điểm trên lưới, không cho phép giáo viên tự sửa đổi tự phát. \* Giao dữ liệu thành công cho luồng tổng kết của GVCN. |

### **2.2. Epic 2.2: Import/Export và Kiểm soát Chất lượng**

#### **US 2.2.1.1: Import điểm hàng loạt từ Excel**

Là một Giáo viên bộ môn, tôi muốn import điểm hàng loạt từ file Excel theo mẫu chuẩn của hệ thống (với đầy đủ thông báo lỗi theo từng dòng cụ thể khi file không hợp lệ) — để tiết kiệm thời gian khi đã có sẵn bảng điểm từ trước.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Tải template mẫu và thực hiện import thành công (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | Giáo viên bấm nút \[Import Excel\], thực hiện tải file mẫu chuẩn của hệ thống và điền đúng dữ liệu điểm. |
| **When (Hành động)** | Giáo viên thực hiện upload file .xlsx lên và bấm lệnh \[Tiến hành import\]. |
| **Then (Kết quả mong đợi)** | \* Hệ thống đọc ghi dữ liệu thành công, tắt popup và đưa toàn bộ danh sách điểm số trong file lên giao diện bảng lưới hiển thị trực quan. \* Hiện thông báo Toast màu xanh: "Import thành công dữ liệu bảng điểm lớp\!". |

**AC2: Kiểm soát và trả file log cảnh báo lỗi chi tiết khi file excel sai quy chuẩn (Negative Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | Giáo viên upload file dữ liệu Excel bị sai mã định danh học sinh, sai định dạng điểm hoặc để trống cột bắt buộc. |
| **When (Hành động)** | Giáo viên bấm lệnh thực thi Import dữ liệu. |
| **Then (Kết quả mong đợi)** | \* Hệ thống từ chối import, giữ nguyên hiện trạng dữ liệu điểm cũ đang có trên trang web. \* Hiển thị popup thông báo lỗi: "Nhập dữ liệu thất bại. Phát hiện dòng lỗi trong file\!". \* Tự động tạo và tải xuống thiết bị của giáo viên một file Excel log lỗi (Error log file), bôi đỏ chính xác dòng số mấy bị lỗi gì (ví dụ: Dòng 15: Điểm giữa kỳ vượt quá 10; Dòng 22: Sai mã học sinh...). |

#### **US 2.2.1.2: Xuất bảng điểm ra file Excel và PDF**

Là một Giáo viên, tôi muốn xuất bảng điểm ra file Excel (.xlsx) để lưu trữ cá nhân và PDF để in nộp Ban giám hiệu — để đáp ứng yêu cầu lưu trữ và nộp hồ sơ giấy theo quy định của BGH Nhà trường.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Kết xuất dữ liệu file Excel và in ấn PDF (Import/Export Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | Giáo viên đứng tại màn hình bảng điểm của lớp phụ trách and click chọn nút \[Xuất Excel\] hoặc \[Xuất PDF\]. |
| **When (Hành động)** | Hệ thống xử lý đóng gói lệnh xuất file. |
| **Then (Kết quả mong đợi)** | \* **Đối với file Excel:** Tải xuống file .xlsx chứa đầy đủ cấu trúc các hàng cột tương tự giao diện web không lỗi hiển thị tiếng Việt. \* **Đối với file PDF:** Tải xuống file .pdf được căn chỉnh bố cục tự động theo khổ giấy A4 chuẩn nằm ngang, các đường kẻ bảng rõ nét, có sẵn khu vực ký tên của GVBM và BGH ở trang cuối phục vụ công tác in ấn hồ sơ giấy. |

#### **US 2.2.1.3: Xem lịch sử thay đổi điểm số**

Là một Giáo viên/Ban Giám hiệu Nhà trường, tôi muốn xem toàn bộ lịch sử thay đổi điểm của lớp mình phụ trách (ai đã sửa, sửa lúc nào, điểm cũ → điểm mới, của học sinh nào) — để kiểm soát chất lượng nhập liệu và có bằng chứng cụ thể giải trình nếu phát sinh tranh chấp về điểm số.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Hiển thị bảng lưới Audit Log lịch sử sửa điểm (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | Người dùng có thẩm quyền (Giáo viên lớp/BGH) bấm chọn vào biểu tượng "Lịch sử thay đổi điểm" (Biểu tượng đồng hồ) trên thanh công cụ. |
| **When (Hành động)** | Hệ thống thực hiện tải trang/popup lịch sử. |
| **Then (Kết quả mong đợi)** | \* Hệ thống hiển thị bảng dữ liệu nhật ký chi tiết gồm các cột: STT, Thời gian thay đổi (Thời gian thực hệ thống), Học sinh bị sửa điểm, Đầu điểm sửa (TX1/GK/CK), Giá trị điểm cũ, Giá trị điểm mới, Người thực hiện sửa (Tên \+ Tài khoản), Lý do sửa đổi. \* Dữ liệu sắp xếp mặc định theo thứ tự thời gian mới nhất xếp lên đầu. |

## **3\. THEME 3: TỔNG KẾT LỚP CHỦ NHIỆM**

*Chủ điểm này tập trung vào luồng làm việc của Giáo viên Chủ nhiệm: tổng hợp kết quả từ các bộ môn, nhập đánh giá rèn luyện và nhận xét, rồi khóa sổ lớp để công bố kết quả chính thức.*

### **3.1. Epic 3.1: Tổng hợp Kết quả và Nhập Đánh giá Cuối kỳ**

#### **US 3.1.1.1: Xem bảng danh sách tổng hợp kết quả lớp chủ nhiệm**

Là một GVCN, tôi muốn xem danh sách toàn bộ học sinh lớp chủ nhiệm với điểm TB tổng hợp từ các bộ môn và trạng thái đánh giá hiện tại — để nắm toàn diện tình hình học tập của cả lớp trước khi tiến hành tổng kết chính thức.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Hiển thị giao diện ma trận điểm tổng hợp (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | GVCN đã đăng nhập thành công và truy cập vào menu "Tổng kết lớp chủ nhiệm". |
| **When (Hành động)** | Hệ thống xử lý render xong trang dữ liệu bảng ma trận. |
| **Then (Kết quả mong đợi)** | \* Hệ thống tự động hiển thị duy nhất dữ liệu của lớp mà giáo viên đó làm chủ nhiệm. \* Hiển thị bảng dạng ma trận gồm các cột cố định: STT, Mã số học sinh, Họ và tên học sinh, Cột điểm TB của từng Môn học (Toán, Văn, Anh...) xếp kề nhau, Điểm TB chung học kỳ/năm, Trạng thái nhập điểm bộ môn (Đã nộp đủ/Còn thiếu). |

#### **US 3.1.1.2: Drill-down xem chi tiết bảng điểm thành phần bộ môn**

Là một GVCN, tôi muốn click chọn từng học sinh để xem chi tiết bảng điểm từng môn và nhận xét của từng giáo viên bộ môn — để hiểu rõ nguyên nhân kết quả học tập của học sinh trước khi đưa ra nhận xét tổng quát.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Mở panel/popup xem bảng điểm chi tiết thành phần của một học sinh (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | GVCN đang ở màn hình bảng danh sách ma trận tổng hợp. |
| **When (Hành động)** | GVCN thực hiện click chuột trực tiếp vào tên của một học sinh cụ thể trên dòng. |
| **Then (Kết quả mong đợi)** | \* Hệ thống lập tức mở ra một Panel trượt từ cạnh phải hoặc một Popup trung tâm màn hình dưới dạng tối ưu trải nghiệm (UX). \* Hiển thị toàn bộ điểm thành phần chi tiết (TX, GK, CK) của tất cả các môn học kèm lời nhận xét cụ thể tương ứng của từng GVBM dành cho riêng học sinh đó dưới dạng chỉ đọc (Read-only). |

#### **US 3.1.1.3: Nhập xếp loại rèn luyện và nhận xét tổng quát**

Là một GVCN, tôi muốn nhập xếp loại rèn luyện (Tốt/Khá/TB/Yếu) và nhận xét cuối kỳ cho từng học sinh trong lớp (bằng cách chọn nhanh từ ngân hàng nhận xét hoặc tự gõ tùy chỉnh) — để hoàn thành đánh giá toàn diện cả học lực lẫn hạnh kiểm trước khi khóa sổ lớp.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Biên tập hạnh kiểm và viết lời phê nhận xét tổng quát của GVCN (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | GVCN đứng tại các cột chức năng đánh giá cuối kỳ trên giao diện tổng kết lớp học. |
| **When (Hành động)** | GVCN chọn xếp loại tại dropdown Hạnh kiểm, nhập câu chữ nhận xét tổng quát cho học sinh và click nút \[Lưu đánh giá\]. |
| **Then (Kết quả mong đợi)** | \* Cột hạnh kiểm bắt buộc chọn qua danh mục dropdown gồm 4 mức quy chế (Tốt/Khá/Trung bình/Yếu) để tránh gõ sai ký tự chữ. \* Ô nhận xét tổng quát cho phép tự do gõ ký tự hoặc chọn từ ngân hàng nhận xét của GVCN. \* Bấm Lưu hệ thống báo: "Cập nhật đánh giá rèn luyện học sinh thành công\!". |

### **3.2. Epic 3.2: Khóa sổ, In ấn và Phân tích Lớp**

#### **US 3.2.1.1: Khóa sổ lớp và kiểm tra điều kiện**

Là một GVCN, tôi muốn thực hiện thao tác khóa sổ lớp — hệ thống tự động kiểm tra và cảnh báo danh sách học sinh còn thiếu nhận xét hoặc xếp loại rèn luyện trước khi cho phép khóa — để kết quả được công bố chính thức cho học sinh, đồng thời trình lên Ban giám hiệu phê duyệt.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Thực hiện khóa sổ lớp tổng kết và xử lý chặn validation điều kiện cần (Action/Edge Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | GVCN đã hoàn tất xem xét số liệu và click vào nút hành động \[Khóa sổ lớp\]. |
| **When (Hành động)** | Hệ thống thực thi quy trình tự động quét kiểm tra toàn bộ điều kiện logic dữ liệu của lớp học. |
| **Then (Kết quả mong đợi)** | \* **Trường hợp còn dữ liệu bị khuyết thiếu:** Hệ thống ngăn chặn hành động khóa sổ, bật lên một Modal cảnh báo lỗi kèm danh sách liệt kê rõ chi tiết học sinh nào đang bị thiếu điểm môn gì, hoặc thiếu xếp loại hạnh kiểm/nhận xét tổng quát. \* **Trường hợp dữ liệu hợp lệ hoàn toàn:** Hệ thống thực hiện khóa dữ liệu lớp thành công, chuyển đổi trạng thái lớp thành "Đã khóa sổ \- Chờ BGH phê duyệt", gửi thông báo lên phân hệ của Ban giám hiệu. |

#### **US 3.2.1.2: Xuất và in học bạ điện tử dạng PDF**

Là một GVCN, tôi muốn in học bạ ra file PDF cho từng học sinh (đơn lẻ hoặc in hàng loạt cả lớp) sau khi đã khóa sổ — để phục vụ lưu trữ học bạ giấy theo quy định và bàn giao cho học sinh khi kết thúc kỳ học.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Xuất file PDF học bạ đơn lẻ hoặc gộp chuỗi liên tục (Import/Export Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | Lớp học đã được khóa sổ thành công. |
| **When (Hành động)** | GVCN tích chọn một học sinh bấm \[In học bạ\] hoặc tích chọn cả lớp bấm nút \[In hàng loạt\]. |
| **Then (Kết quả mong đợi)** | \* Hệ thống sinh ra tệp tài liệu PDF chuẩn định dạng theo cấu trúc phôi học bạ điện tử của Bộ GD&ĐT. \* Đối với in hàng loạt, hệ thống xử lý gộp chung tự động tất cả học bạ của học sinh trong lớp vào trong một file PDF dài liên tục (Multi-page single PDF file) giúp GVCN tải về tiện in ấn một lần. |

#### **US 3.2.1.3: Xem biểu đồ so sánh kết quả lớp theo học kỳ**

Là một GVCN, tôi muốn xem biểu đồ so sánh kết quả học lực và hạnh kiểm của lớp giữa HK1 và HK2 (tỉ lệ % từng xếp loại, điểm TB lớp) — để đánh giá sự tiến bộ tổng thể của lớp và có dữ liệu chính xác báo cáo với Ban giám hiệu.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Render đồ thị so sánh kết quả tổng quan lớp học (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | GVCN truy cập vào tab "Báo cáo phân tích lớp chủ nhiệm". |
| **When (Hành động)** | Hệ thống xử lý dựng biểu đồ phân tích dữ liệu. |
| **Then (Kết quả mong đợi)** | \* Giao diện hiển thị các biểu đồ hình cột nhóm (Grouped Bar Chart) so sánh trực quan kề bên nhau dữ liệu tỷ lệ phần trăm (%) học sinh Giỏi/Khá/TB/Yếu giữa hai mốc thời gian Học kỳ 1 và Học kỳ 2\. \* Hiển thị đường xu hướng biến động điểm trung bình chung của toàn lớp học qua các giai đoạn học kỳ. |

## **4\. THEME 4: GIÁM SÁT, BÁO CÁO & PHÊ DUYỆT**

*Chủ điểm này phục vụ Ban giám hiệu và bộ phận quản lý: từ giám sát tiến độ nhập điểm theo thời gian thực, phân tích kết quả học tập, phê duyệt chính thức đến xuất tài liệu và lưu trữ cuối năm.*

### **4.1. Epic 4.1: Dashboard & Giám sát Tiến độ Nhập điểm**

#### **US 4.1.1.1: Xem dashboard tổng quan KPI toàn trường**

Là một thành viên Ban giám hiệu, tôi muốn xem dashboard tổng quan với các KPI then chốt (% lớp đã nộp điểm, % lớp đã khóa sổ, phân bố học lực Giỏi/Khá/TB/Yếu toàn trường, số HS cần quan tâm) và biểu đồ phân bố học lực theo khối/lớp — để nắm nhanh toàn cảnh tình hình học tập của BGH Nhà trường mà không cần mở nhiều báo cáo riêng lẻ.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Hiển thị màn hình trung tâm điều khiển Dashboard KPI (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | Thành viên Ban Giám hiệu (BGH) đăng nhập vào hệ thống quản lý. |
| **When (Hành động)** | Hệ thống điều hướng vào màn hình trang chủ Tổng quan chính. |
| **Then (Kết quả mong đợi)** | \* Giao diện hiển thị các khối thẻ chỉ số (KPI Card) trực quan bao gồm: Tỷ lệ % lớp hoàn thành nộp điểm bộ môn, Tỷ lệ % lớp đã hoàn tất khóa sổ tổng kết, Biểu đồ tròn thể hiện phân bố học lực toàn trường, Thẻ đếm số học sinh thuộc diện cần quan tâm đặc biệt. \* Dữ liệu cam kết tải nhanh mượt mà (dưới 2 giây thời gian phản hồi API) và tích hợp sẵn nút bật chế độ tự động làm mới số liệu (Auto-refresh). |

#### **US 4.1.1.2: Theo dõi tiến độ nhập điểm theo từng giáo viên**

Là một thành viên Ban giám hiệu, tôi muốn theo dõi tiến độ nhập điểm chi tiết theo từng giáo viên (% hoàn thành, thời gian nộp lần cuối, cảnh báo màu sắc khi sắp/đã quá deadline) — để kiểm soát chặt chẽ tình hình thực hiện kế hoạch của hội đồng sư phạm.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Hiển thị bảng lưới giám sát tiến độ của Hội đồng sư phạm (Happy/State Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | BGH truy cập menu "Giám sát tiến độ nhập điểm giáo viên". |
| **When (Hành động)** | Hệ thống kết xuất dữ liệu bảng tiến độ thời gian thực. |
| **Then (Kết quả mong đợi)** | \* Hiển thị danh sách bảng lưới gồm: Tên giáo viên, Tổ chuyên môn, Các lớp môn học phân công phụ trách, Tỷ lệ % hoàn thành tiến độ nhập điểm, Mốc thời gian nộp lần cuối. \* Áp dụng cấu hình mã nhãn màu sắc trạng thái thời hạn tự động: Hiển thị màu Đỏ đối với trường hợp đã quá hạn đóng đợt nhập điểm, hiển thị màu Vàng đối với trường hợp sắp đến hạn deadline trong vòng 24 giờ, hiển thị màu Xanh lá đối với trường hợp đã submit hoàn thành bảng điểm an toàn. |

#### **US 4.1.1.3: Gửi thông báo nhắc nhở giáo viên muộn điểm**

Là một thành viên Ban giám hiệu, tôi muốn gửi thông báo nhắc nhở trực tiếp từ màn hình theo dõi tiến độ đến những giáo viên chưa hoàn thành — để đôn đốc tiến độ nhập liệu đúng hạn quy định.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Thao tác gửi cảnh báo đốc thúc giáo viên chậm điểm (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | BGH phát hiện giáo viên có nhãn trạng thái cảnh báo màu Đỏ hoặc màu Vàng muộn điểm trên bảng lưới. |
| **When (Hành động)** | BGH bấm chọn vào nút hành động \[Nhắc nhở\] ở cuối dòng dữ liệu giáo viên đó. |
| **Then (Kết quả mong đợi)** | \* Hệ thống hiển thị biểu mẫu popup thông báo chứa văn bản sinh tự động theo mẫu (Template Notification). \* Khi BGH bấm nút gửi xác nhận, hệ thống bắn tin nhắn cảnh báo trực tiếp (Notification chuông hệ thống/App/Email) đến tài khoản giáo viên bộ môn mục tiêu ngay tức thì. |

### **4.2. Epic 4.2: Báo cáo Học lực & Phê duyệt Kết quả**

#### **US 4.2.1.1: Xem báo cáo phân loại học lực chi tiết**

Là một thành viên Ban giám hiệu, tôi muốn xem báo cáo phân loại học lực chi tiết theo từng lớp/khối (kèm biểu đồ so sánh xu hướng qua các học kỳ) — để phục vụ công tác đánh giá chuyên môn và chất lượng đào tạo.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Truy xuất báo cáo học lực và kết xuất dữ liệu nhanh (Happy/Export Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | BGH truy cập menu "Báo cáo phân loại học lực toàn trường". |
| **When (Hành động)** | BGH lựa chọn lọc dữ liệu theo Khối học hoặc Lớp học cụ thể. |
| **Then (Kết quả mong đợi)** | \* Hệ thống trả ra bảng lưới thống kê số lượng và tỷ lệ % học sinh đạt các bậc Giỏi, Khá, Trung bình, Yếu kèm biểu đồ xu hướng đường qua từng kỳ học. \* Cung cấp tính năng nút bấm \[Xuất file Excel\] hỗ trợ kết xuất nhanh toàn bộ cấu trúc bảng số liệu báo cáo phục vụ lưu trữ cá nhân ngoại tuyến. |

#### **US 4.2.1.2: Quản lý danh sách học sinh cần quan tâm đặc biệt**

Là một thành viên Ban giám hiệu, tôi muốn xem danh sách học sinh cần quan tâm đặc biệt (điểm thấp, điểm giảm mạnh so kỳ trước, hạnh kiểm Yếu) — để kịp thời đưa ra quyết định can thiệp và hỗ trợ phù hợp.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Tự động gom nhóm học sinh yếu kém dựa trên cấu hình luật hệ thống (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | BGH truy cập màn hình quản lý "Danh sách học sinh cần quan tâm đặc biệt". |
| **When (Hành động)** | Hệ thống tự động kích hoạt bộ quy tắc lọc tự động (Rule-based filtering) dựa vào điểm số hiện hành. |
| **Then (Kết quả mong đợi)** | \* Lưới dữ liệu tự động quét và gom tụm hiển thị danh sách các học sinh thỏa mãn điều kiện tiêu cực: Học sinh có điểm trung bình chung học kỳ dưới mức điểm sàn cấu hình, học sinh có mức sụt giảm điểm lớn hơn 2.0 điểm so với học kỳ trước, hoặc học sinh bị GVCN xếp loại hạnh kiểm mức Yếu. \* Hiển thị rõ cột lý do hệ thống đưa vào danh mục để BGH tiện nắm bắt thông tin can thiệp. |

#### **US 4.2.1.3: Phê duyệt hoặc trả lại kết quả cuối kỳ lớp**

Là một thành viên Ban giám hiệu, tôi muốn phê duyệt chính thức kết quả cuối kỳ của từng lớp (lên lớp / lưu ban / khen thưởng) sau khi GVCN đã khóa sổ — hoặc trả lại cho GVCN xem lại kèm ghi chú giải thích — để kết quả được xác nhận hợp lệ có thẩm quyền trước khi có hiệu lực chính thức.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Thao tác phê duyệt hoặc từ chối trả hồ sơ lớp tổng kết (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | BGH xem danh sách bản ghi tổng kết lớp học đang ở trạng thái "Chờ BGH phê duyệt" sau khi GVCN khóa sổ. |
| **When (Hành động)** | BGH xem xét hồ sơ và chọn click hành động \[Phê duyệt chính thức\] hoặc \[Trả lại yêu cầu\]. |
| **Then (Kết quả mong đợi)** | \* **Khi chọn Phê duyệt:** Trạng thái lớp chuyển đổi thành "Đã phê duyệt chính thức", hệ thống tự động kích hoạt (Trigger) lệnh công bố điểm mở cổng hiển thị tra cứu cho tài khoản học sinh/phụ huynh. \* **Khi chọn Trả lại:** Hệ thống hiển thị popup bắt buộc điền văn bản ghi chú lý do giải thích giải trình, hồ sơ lớp trả về trạng thái mở lại quyền biên tập sửa đổi cho GVCN lớp đó. |

### **4.3. Epic 4.3: Khóa điểm, Xuất dữ liệu & Lưu trữ Năm học**

#### **US 4.3.1.1: Cấu hình và khóa điểm linh hoạt**

Là một thành viên Ban giám hiệu, tôi muốn cấu hình và khóa điểm theo nhiều chiều linh hoạt (theo Khối, Học kỳ, Môn học cụ thể hoặc Lớp đơn lẻ) — để kiểm soát chặt chẽ giai đoạn được phép nhập liệu và ngăn chặn mọi thay đổi điểm ngoài quy trình đã định.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Thao tác khóa điểm kỹ thuật lập tức trên diện rộng hoặc đơn lẻ (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | BGH truy cập giao diện cấu hình quản trị thiết lập hệ thống "Khóa nhập điểm". |
| **When (Hành động)** | BGH lựa chọn phạm vi áp dụng (chọn checkbox theo Khối học, chọn Học kỳ, chọn một Môn học hoặc chọn mã Lớp đơn lẻ) và nhấn click nút lệnh \[Kích hoạt khóa điểm\]. |
| **Then (Kết quả mong đợi)** | \* Hệ thống ghi đè quyền kỹ thuật ngay lập tức tại mức Database. \* Toàn bộ tài khoản giáo viên bộ môn thuộc phạm vi khóa lập tức bị vô hiệu hóa nút sửa, nút nhập, nút nộp điểm inline trên trang nhập liệu. |

#### **US 4.3.1.2: Xuất báo cáo tổng hợp theo biểu mẫu Bộ GD&ĐT**

Là một thành viên Ban giám hiệu, tôi muốn xuất báo cáo tổng hợp toàn trường ra file Excel và PDF theo biểu mẫu chuẩn của Bộ GD&ĐT — để nộp lên Phòng/Sở GD&ĐT đúng thời hạn pháp lý.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Kết xuất dữ liệu file tổng hợp đồng bộ cấu trúc thông tư Bộ quy định (Import/Export Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | Toàn bộ kết quả năm học của các lớp đã được phê duyệt chính thức hoàn tất. |
| **When (Hành động)** | BGH thực hiện bấm vào nút chức năng lệnh \[Xuất báo cáo tổng hợp Bộ GD&ĐT\]. |
| **Then (Kết quả mong đợi)** | \* Hệ thống xử lý xuất và tự động tải xuống file tệp dữ liệu máy tính định dạng .xlsx hoặc .pdf. \* Thiết kế ma trận cấu trúc dữ liệu các cột điểm, thống kê xếp loại rèn luyện cam kết chính xác đúng 100% theo các biểu mẫu văn bản quy chuẩn hướng dẫn thông tư hiện hành ban hành bởi Bộ Giáo dục và Đào tạo. |

#### **US 4.3.1.3: In học bạ hàng loạt toàn khối/trường ra file ZIP**

Là một thành viên Ban giám hiệu, tôi muốn in và đóng gói học bạ hàng loạt của toàn khối hoặc toàn trường ra một file nén ZIP chứa các file PDF tương ứng — để hoàn thành đầy đủ nghĩa vụ lưu trữ hồ sơ cuối năm và tiết kiệm thời gian xử lý thủ công.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Đóng gói tiến trình xuất tài liệu hàng loạt qua Background Job (Happy/Edge Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | BGH đứng tại màn hình quản lý học bạ số toàn trường và bấm nút \[Đóng gói học bạ hàng loạt\]. |
| **When (Hành động)** | BGH lựa chọn phạm vi (Toàn trường hoặc một Khối học cụ thể) và kích hoạt lệnh \[Xuất file ZIP\]. |
| **Then (Kết quả mong đợi)** | \* Do khối lượng file cực lớn, hệ thống tự động đẩy tác vụ xử lý chạy ngầm (Background Job) tránh làm đơ nghẽn trình duyệt. \* Hệ thống hiển thị thông báo: "Tiến trình đóng gói học bạ đang được xử lý ngầm, hệ thống sẽ gửi tin nhắn chuông thông báo khi hoàn thành". \* Khi hoàn tất, hệ thống gửi thông báo chuông, cho phép click tải xuống trực tiếp một file nén định dạng .zip chứa các file học bạ .pdf phân chia thư mục lớp gọn gàng. |

#### **US 4.3.1.4: Đóng băng (Archive) toàn bộ dữ liệu năm học**

Là một thành viên Ban giám hiệu, tôi muốn chốt và archive toàn bộ kết quả học tập của một năm học (với xác nhận mật khẩu cấp 2\) để dữ liệu chuyển sang chế độ Read-only hoàn toàn, không ai có thể chỉnh sửa — để đảm bảo tính toàn vẹn lịch sử và tuân thủ quy định lưu trữ tối thiểu 5 năm.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Thực hiện đóng băng toàn diện cơ sở dữ liệu năm học (Action/Edge Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | Người dùng đăng nhập có vai trò tối cao Super Admin hệ thống truy cập tính năng "Lưu trữ năm học". |
| **When (Hành động)** | Người dùng chọn năm học cũ cần đóng băng, kích hoạt lệnh \[Archive dữ liệu\] và nhập mã xác thực bảo mật mật khẩu cấp 2\. |
| **Then (Kết quả mong đợi)** | \* Hệ thống mã hóa bảo mật kiểm tra chuỗi băm mật khẩu cấp 2 trùng khớp. \* Đổi toàn bộ trạng thái dữ liệu năm học đó sang phân hệ lưu trữ lịch sử Read-only vĩnh viễn ở mức hệ quản trị cơ sở dữ liệu, khóa tuyệt đối mọi hành động can thiệp ghi đè API từ tất cả mọi role người dùng. |

## **5\. THEME 5: CẤU HÌNH KHAI BÁO ĐIỂM**

*Chủ điểm này thiết lập “bộ khung” hạ tầng cho toàn bộ hoạt động nhập điểm: từ định nghĩa cấu phần điểm, xây dựng mẫu bảng điểm, lập lịch khai báo đến quản lý kho nhận xét dùng chung toàn trường.*

### **5.1. Epic 5.1: Quản lý Danh mục Con điểm**

#### **US 5.1.1.1: Quản lý CRUD danh mục con điểm**

Là một thành viên Ban giám hiệu, tôi muốn quản lý danh mục con điểm (Thêm/Sửa/Xóa đơn lẻ và hàng loạt) — để duy trì kho cấu phần điểm chuẩn, làm nền tảng cho tất cả Mẫu số điểm trong hệ thống.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Giao diện danh sách lưới cấu phần con điểm mặc định (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | BGH truy cập vào menu thiết lập cấu hình "Danh mục con điểm". |
| **When (Hành động)** | Hệ thống tải xong trang giao diện grid. |
| **Then (Kết quả mong đợi)** | \* Hiển thị lưới bảng gồm các cột trường dữ liệu: \[Checkbox chọn hàng\], STT, Mã con điểm (ví dụ: TX1, GK, CK), Tên gọi con điểm, Hình thức đánh giá (Cho điểm / Nhận xét), Trạng thái hoạt động, Cột hành động (Sửa/Xóa). |

#### **US 5.1.1.2: Cảnh báo ràng buộc khi xóa con điểm**

Là một thành viên Ban giám hiệu, tôi muốn hệ thống hiển thị cảnh báo chặn khi cố xóa con điểm đang được sử dụng trong mẫu số điểm đang hoạt động — để ngăn ngừa tình trạng hỏng cấu trúc dữ liệu bảng điểm thực tế của giáo viên.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Ngăn chặn hành động xóa danh mục con điểm có ràng buộc khóa ngoại (Edge/Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | BGH nhấn vào nút hành động xóa (hình thùng rác) tại một bản ghi con điểm trên lưới dữ liệu. |
| **When (Hành động)** | Hệ thống thực thi câu lệnh kiểm tra logic khóa ngoại liên kết (Foreign Key Check) trước khi xóa. |
| **Then (Kết quả mong đợi)** | \* Nếu mã con điểm đó hiện đang nằm trong một cấu trúc Mẫu số điểm của trường học đang ở trạng thái hoạt động, hệ thống lập tức chặn đứng hành động xóa dữ liệu. \* Hiển thị thông điệp cảnh báo lỗi: "Không thể xóa cấu phần con điểm này do dữ liệu đang được áp dụng trong Mẫu số điểm hiện hành\!". |

### **5.2. Epic 5.2: Quản lý Đợt khai báo điểm**

#### **US 5.2.1.1: Quản lý cấu hình đợt khai báo điểm**

Là một thành viên Ban giám hiệu, tôi muốn tạo, chỉnh sửa, khóa/mở và xóa các đợt khai báo điểm (với đầy đủ thông tin: thời gian mở/đóng, Khối/Lớp áp dụng, Môn học, Mẫu số điểm, tùy chọn cho phép nộp muộn và tự động khóa khi hết deadline) — để kiểm soát chính xác thời điểm và phạm vi giáo viên được phép nhập điểm cho từng môn/khối/học kỳ.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Thiết lập form thêm mới đợt mở cổng nhập điểm (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | BGH bấm chọn nút \[+ Thêm mới đợt khai báo điểm\]. |
| **When (Hành động)** | Giao diện hiển thị form popup nhập liệu; BGH cấu hình đầy đủ thông tin thời gian đóng/mở đợt, chọn Khối/Môn học áp dụng, liên kết mẫu điểm và ấn nút \[Lưu\]. |
| **Then (Kết quả mong đợi)** | \* Hệ thống lưu cấu hình ghi nhận thành công bản ghi đợt khai báo mới. \* Bộ tác vụ lập lịch quét tự động chạy ngầm (Cron job / Scheduler service) được cấu hình đăng ký thời gian chính xác để tự động quét đóng/mở quyền nhập điểm của hệ thống đúng giây theo deadline quy định. |

### **5.3. Epic 5.3: Quản lý Mẫu số điểm**

#### **US 5.3.1.1: Thiết lập cấu trúc và hệ số Mẫu số điểm**

Là một thành viên Ban giám hiệu, tôi muốn xây dựng Mẫu số điểm hoàn chỉnh bao gồm việc chọn các con điểm và cấu hình hệ số tính cho từng cột điểm (ví dụ: TXx1, GKx2, CKx3) — để định nghĩa chính xác cách tổ chức bảng điểm áp dụng cho từng môn/khối/học kỳ.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Tạo khung cấu trúc phân bổ hệ số tính điểm (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | BGH biên tập giao diện thiết lập "Mẫu số điểm" học kỳ. |
| **When (Hành động)** | BGH thực hiện kéo thả hoặc tích chọn các con điểm danh mục (TX1, TX2, GK, CK), nhập các giá trị số nguyên hệ số trọng số tương ứng (ví dụ: GK hệ số 2, CK hệ số 3\) và ấn nút \[Lưu mẫu\]. |
| **Then (Kết quả mong đợi)** | \* Hệ thống xử lý lưu cấu trúc bảng điểm, kiểm tra các ô nhập hệ số bắt buộc phải đảm bảo định dạng số nguyên dương lớn hơn 0\. \* Hiển thị thông báo Toast: "Ban hành cấu trúc Mẫu số điểm thành công\!". |

#### **US 5.3.1.2: Xem trước (Preview) công thức và bảng mẫu số điểm**

Là một thành viên Ban giám hiệu, tôi muốn xem preview công thức tính điểm TB cùng giao diện cấu trúc bảng điểm thực tế ngay trên màn hình thiết lập mẫu điểm — để kiểm tra tính chính xác trực quan trước khi ban hành áp dụng chính thức.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Hiển thị lưới bảng tĩnh mô phỏng giả lập dữ liệu (Happy Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | BGH đang đứng biên tập tại màn hình cấu hình Mẫu số điểm. |
| **When (Hành động)** | BGH chọn nhấn click vào tab/nút hành động \[Xem trước giao diện bảng điểm\]. |
| **Then (Kết quả mong đợi)** | \* Hệ thống hiển thị một bảng lưới tĩnh (Mockup Grid preview) mô phỏng cấu trúc cột điểm thực tế kèm hiển thị chuỗi text công thức toán học tính toán giả lập điểm trung bình ở cột cuối (Ví dụ hiển thị định dạng: $TB \= \\frac{(TX1 \+ TX2) \+ GK \\times 2 \+ CK \\times 3}{6}$) để người dùng trực quan thẩm định trước khi ban hành chính thức. |

### **5.4. Epic 5.4: Ngân hàng Nhận xét**

#### **US 5.4.1.1: Quản lý CRUD kho nhận xét**

Là một thành viên Ban giám hiệu, tôi muốn quản lý kho nhận xét dùng chung toàn trường (Thêm/Sửa/Xóa theo Môn học và Khối) — để cung cấp cho giáo viên bộ môn nguồn nhận xét chuẩn, đồng nhất.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Thêm mới bản ghi nhận xét mẫu vào kho lưu trữ (Action Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | BGH truy cập màn hình menu cấu hình "Ngân hàng nhận xét toàn trường". |
| **When (Hành động)** | BGH click \[+ Thêm mới\], thực hiện điền thông tin Mã nhận xét mẫu, nội dung văn bản lời phê, lựa chọn phân loại theo Khối và Môn học và bấm nút \[Lưu\]. |
| **Then (Kết quả mong đợi)** | \* Hệ thống lưu trữ thành công bản ghi mẫu lời phê dùng chung. \* Dữ liệu lời phê mới này lập tức khả dụng và đồng bộ hiển thị chính xác trong kho chọn nhanh nhận xét của giáo viên bộ môn khi nhập điểm. |

#### **US 5.4.1.2: Import hàng loạt kho nhận xét từ Excel**

Là một thành viên Ban giám hiệu, tôi muốn import hàng loạt lời phê từ file Excel với tính năng validate trùng mã nhận xét và môn học không hợp lệ — để tối ưu hóa thời gian thiết lập hệ thống đầu năm học.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Import hàng loạt kho lời phê từ file và gom cụm báo lỗi (Import/Export Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | BGH chuẩn bị file mẫu Excel chứa danh sách hàng trăm câu nhận xét mẫu định sẵn. |
| **When (Hành động)** | BGH kích hoạt nút lệnh \[Nhập excel nhận xét mẫu\] và upload file dữ liệu lên hệ thống. |
| **Then (Kết quả mong đợi)** | \* Hệ thống phân tích cú pháp dữ liệu file; kiểm tra validate trùng mã nhận xét hoặc mã môn học lỗi hệ thống. \* Trường hợp phát hiện lỗi dữ liệu, hệ thống gom cụm thông báo trực tiếp trên màn hình theo cấu trúc dễ đọc: "Dòng số X lỗi trùng mã nhận xét", "Dòng số Y sai định dạng mã môn học" để người dùng tiện chỉnh sửa. |

## **6\. THEME 6: CẤU HÌNH HỆ THỐNG ĐÁNH GIÁ**

*Chủ điểm này thiết lập các quy tắc đánh giá nền tảng của BGH Nhà trường: công thức tính điểm trung bình, thang xếp loại học lực và giới hạn số lần chỉnh sửa điểm sau khi đã nộp — áp dụng thống nhất cho toàn bộ hệ thống.*

### **6.1. Epic 6.1: Cấu hình Quy tắc Đánh giá Toàn hệ thống**

#### **US 6.1.1.1: Cấu hình công thức tính điểm và dải phân bậc học lực**

Là một thành viên Ban giám hiệu, tôi muốn cấu hình quy tắc đánh giá học tập trong giao diện tập trung bao gồm: công thức tính điểm TB học kỳ/năm và các mức phân loại học lực (Giỏi/Khá/TB/Yếu/Kém kèm khoảng điểm và màu sắc nhận diện) — để toàn hệ thống tính toán nhất quán theo đúng quy chế trường.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Biên tập cấu hình dải phân bậc thang điểm học lực tập trung (Action/State Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | BGH truy cập menu quản trị "Cấu hình quy tắc đánh giá toàn hệ thống". |
| **When (Hành động)** | BGH thay đổi các khoảng điểm sàn trần phân bậc (ví dụ: Giỏi từ 8.0 đến 10.0), chọn lựa chọn bảng mã màu hex hiển thị nhận diện cho từng bậc học lực và click nút \[Lưu quy tắc\]. |
| **Then (Kết quả mong đợi)** | \* Hệ thống cập nhật cơ sở dữ liệu quy tắc lõi toàn trường. \* Toàn bộ các cấu phần dải màu sắc và logic tính toán phân bậc học lực này sẽ được tái sử dụng đồng bộ chính xác trên tất cả các màn hình tra cứu bảng điểm của học sinh, giao diện tổng kết lớp của GVCN và các biểu đồ đồ thị Dashboard thống kê của BGH. |

#### **US 6.1.1.2: Cấu hình giới hạn số lần chỉnh sửa điểm**

Là một thành viên Ban giám hiệu, tôi muốn cấu hình giới hạn số lần giáo viên bộ môn được phép mở/chỉnh sửa dữ liệu điểm số sau khi đã Submit — để đảm bảo tính minh bạch, hạn chế chỉnh sửa điểm tùy tiện ngoài quy trình kiểm soát.

**Tiêu chí nghiệm thu (Acceptance Criteria)**  
**AC1: Ràng buộc số lần chỉnh sửa điểm của GVBM sau khi nộp dữ liệu (Action/Edge Case)**

| Ngữ cảnh / Hành động / Kết quả | Nội dung chi tiết   |
| :---- | :---- |
| **Given (Bối cảnh)** | BGH thực hiện thiết lập cấu hình tham số "Giới hạn số lần sửa điểm sau submit" tại màn hình cấu hình chung (Ví dụ nhập số: 3 lần). |
| **When (Hành động)** | Giáo viên bộ môn cố tình thực hiện thao tác mở khóa chỉnh sửa điểm của một lớp học vượt quá con số số lần quy định trên hệ thống. |
| **Then (Kết quả mong đợi)** | \* Hệ thống chặn đứng hành động tương tác, tự động khóa cứng hoàn toàn nút biên tập chỉnh sửa điểm môn học. \* Hiển thị thông báo trên màn hình giáo viên: "Bạn đã vượt quá giới hạn 3 lần chỉnh sửa điểm cho phép. Vui lòng làm đơn giải trình bằng văn bản lên Ban giám hiệu để xin cấp quyền mở khóa thủ công\!". |

***Checklist định nghĩa hoàn thành tài liệu (BA Note):** Toàn bộ các tiêu chí nghiệm thu trên đây đã đạt tiêu chuẩn kiểm thử tự kiểm INVEST và Definition of Ready (DoR), sẵn sàng bàn giao cho đội ngũ phát triển phần mềm thiết kế kịch bản kiểm thử tự động QA/QC.*
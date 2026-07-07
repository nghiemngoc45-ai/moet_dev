**User Stories - Chuẩn INVEST**

*[Quản lý học phí]*

*[24/06/2026]*

| **Mã dự án** | *IS49A* |
| --- | --- |
| **Phiên bản** | *v0.3* |
| **Ngày** | *04/07/2026* |
| **BA phụ trách** | *[Tên]* |
| **Người review** | *[Tên]* |
| **Trạng thái review** | *[Chưa review/Đã review]* |

***Định dạng user story:*** *“Là [vai trò], tôi muốn [mục tiêu] để có thể [lợi ích].” — mỗi story phải đạt cả 6 tiêu chí INVEST (xem checklist cuối tài liệu).*

**Lịch sử thay đổi**

| **Version** | **Ngày** | **Người sửa** | **Nội dung thay đổi** |
| --- | --- | --- | --- |
| v0.1 | 24/06/2026 | *[Tên]* | Khởi tạo tài liệu User Stories - Quản lý học phí |
| v0.2 | 24/06/2026 | *[Tên]* | Điền Priority/Estimate/Dependency/Nguồn/Ghi chú (đề xuất, cần BA rà soát lại) |
| v0.3 | 04/07/2026 | *[Tên]* | Bổ sung Theme 8: Cổng tự phục vụ Học sinh & Giáo viên (đề xuất mở rộng, cần BA rà soát lại) |

**Mục lục**

1. Theme 1: Phân hệ Tổng quan & Thống kê trực quan (Dashboard & Analytics)

1.1. Epic 1.1: Dashboard chiến lược dành cho Ban Giám Hiệu (BGH)

1.2. Epic 1.2: Dashboard tác nghiệp dành cho Kế toán/Thu ngân

1.3. Epic 1.3: Trung tâm Cảnh báo sớm & Nhắc nhở thông minh (Smart Notifications)

2. Theme 2: Phân hệ Tra cứu & Hồ sơ Học phí 360° (Advanced Search & Profile Viewer)

2.1. Epic 2.1: Công cụ tìm kiếm Elastic và Bộ lọc động đa tầng

2.2. Epic 2.2: Giao diện hiển thị Hồ sơ học phí chi tiết 360° (Profile Viewer)

2.3. Epic 2.3: Trực quan hóa Dòng thời gian đóng học phí (Payment Timeline)

2.4. Epic 2.4: Trích xuất hồ sơ chuẩn hóa hành chính (Data Export)

3. Theme 3: Phân hệ Luồng Thu tiền & Xử lý Thanh toán (Payment Collection Workflow)

3.1. Epic 3.1: Khởi tạo và Theo dõi phiếu thu học phí tại quầy (Phía Kế toán)

3.2. Epic 3.2: Thẩm định, Duyệt và Đóng yêu cầu Hoàn trả (Phía Admin/Kế toán)

4. Theme 4: Phân hệ Tích hợp, Cấu hình Học phí & Chính sách Miễn Giảm (Fee Configuration & Policy)

4.1. Epic 4.1: Cấu hình mức học phí và danh mục khoản thu (Fee Orchestration)

4.2. Epic 4.2: Quản lý Miễn giảm & Học bổng (Exemption & Scholarship Management)

5. Theme 5: Quản trị Tài khoản, Phân quyền & Bảo mật thông tin (IAM & Compliance)

5.1. Epic 5.1: Xác thực tập trung và Ma trận phân quyền động (RBAC Matrix)

5.2. Epic 5.2: Nhật ký kiểm toán tài chính và Tuân thủ bảo vệ dữ liệu cá nhân (GDPR/Nghị định 13)

6. Theme 6: Phân hệ Quản lý Vòng đời Học phí & Trạng thái Học sinh (Fee Lifecycle Tracking)

6.1. Epic 6.1: Theo dõi trạng thái nợ và nhắc đóng học phí

6.2. Epic 6.2: Theo dõi biến động học sinh (chuyển trường, bảo lưu, thôi học)

7. Theme 7: Phân hệ Tiện ích mở rộng & Trải nghiệm người dùng (UX/UI & Performance Optimizations)

7.1. Epic 7.1: Tối ưu hiển thị và Khả năng tiếp cận (Responsive & Accessibility)

8. Theme 8: Phân hệ Tự phục vụ dành cho Học sinh & Giáo viên (Student & Teacher Self-Service)

8.1. Epic 8.1: Cổng tự phục vụ học phí cho Học sinh

8.2. Epic 8.2: Cổng thông tin học phí lớp chủ nhiệm cho Giáo viên

Phụ lục A — Checklist tự kiểm INVEST

Phụ lục B — Definition of Ready

*Ghi chú: đây là mục lục dạng liên kết nội bộ (Ctrl+Click để nhảy tới mục); có thể bật thêm Navigation Pane (View > Navigation Pane) trong Word để xem toàn bộ cây Theme/Epic/User stories.*

# 1. Theme 1: Phân hệ Tổng quan & Thống kê trực quan (Dashboard & Analytics)

## 1.1. Epic 1.1: Dashboard chiến lược dành cho Ban Giám Hiệu (BGH)

*Là một thành viên Ban Giám Hiệu, tôi muốn một giao diện tổng quan chứa các công cụ phân tích dữ liệu học phí đa chiều được biểu diễn trực quan, để tôi có thể nắm bắt toàn diện tình hình thu học phí của nhà trường và ra quyết định tài chính nhanh chóng mà không cần đọc báo cáo giấy.*

### 1.1.1. User stories

**US1.1.1a**

Là thành viên Ban Giám Hiệu, tôi muốn xem biểu đồ hình quạt hiển thị trực quan tỷ lệ học sinh đã hoàn thành nghĩa vụ học phí so với tỷ lệ học sinh còn nợ tiền, hỗ trợ lọc động tức thì theo từng khối lớp và chi tiết từng lớp, để đánh giá nhanh chóng tiến độ thu tiền toàn trường và xác định các đơn vị cần ưu tiên đôn đốc thu hồi nợ đọng.

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc dữ liệu công nợ từ US3.1.1a, US4.1.1a |
| **Nguồn / Stakeholder** | Ban Giám Hiệu (BGH) |
| **Ghi chú** | Cần API tổng hợp real-time theo khối/lớp |

**US1.1.1b**

Là thành viên Ban Giám Hiệu, tôi muốn xem biểu đồ cột chồng phân tích tổng doanh thu học phí theo từng tháng và phân loại chi tiết theo từng loại khoản thu bao gồm học phí chính quy, tiền bán trú, bảo hiểm y tế học sinh và tiền hoạt động ngoại khóa, để theo dõi sát sao cơ cấu nguồn thu và phát hiện kịp thời các biến động tài chính bất thường so với kế hoạch ngân sách đề ra ban đầu.

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc dữ liệu giao dịch từ Epic 3.1 |
| **Nguồn / Stakeholder** | Ban Giám Hiệu (BGH) |
| **Ghi chú** | Không |

**US1.1.1c**

Là thành viên Ban Giám Hiệu, tôi muốn xem biểu đồ đường thể hiện xu hướng biến động của tổng nguồn thu học phí qua các năm học liên tiếp, để phân tích tốc độ tăng trưởng nguồn thu dài hạn và xây dựng kế hoạch dự toán ngân sách tài chính chính xác cho các năm học tiếp theo.

| **Priority (MoSCoW)** | Could |
| --- | --- |
| **Estimate** | 3 |
| **Dependency** | Cần dữ liệu lịch sử tối thiểu 2 năm học |
| **Nguồn / Stakeholder** | Ban Giám Hiệu (BGH) |
| **Ghi chú** | Không |

**US1.1.1d**

Là thành viên Ban Giám Hiệu, tôi muốn xem bảng đối chiếu chi tiết giữa tỷ lệ miễn giảm học phí thực tế đang áp dụng so với dự toán quỹ hỗ trợ tài chính của nhà trường phân loại theo từng diện chính sách thương binh, hộ nghèo và học bổng, để kiểm soát chặt chẽ chi phí hỗ trợ xã hội luôn nằm trong hạn mức ngân sách được phép của nhà trường.

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc Epic 4.2 (Quản lý miễn giảm) |
| **Nguồn / Stakeholder** | Ban Giám Hiệu (BGH) |
| **Ghi chú** | Không |

## 1.2. Epic 1.2: Dashboard tác nghiệp dành cho Kế toán/Thu ngân

*Là một Kế toán/Thu ngân, tôi muốn xem các số liệu thống kê thu học phí trong phạm vi lớp/khối được phân công, để quản lý tiến độ thu tiền hằng ngày và phát hiện kịp thời các trường hợp nợ đọng.*

### 1.2.1. User stories

**US1.2.1a**

Là Kế toán viên, tôi muốn hệ thống hiển thị danh sách trực quan các học sinh đang nợ học phí quá hạn thuộc khối lớp được phân công quản lý, có sắp xếp thứ tự ưu tiên theo số ngày nợ muộn từ cao xuống thấp kèm tổng số tiền còn thiếu, để dễ dàng lập danh sách liên hệ nhắc nhở phụ huynh theo đúng thứ tự ưu tiên.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc Epic 6.1 (trạng thái công nợ) |
| **Nguồn / Stakeholder** | Kế toán / Thu ngân |
| **Ghi chú** | Không |

**US1.2.1b**

Là Kế toán viên, tôi muốn xem tổng số tiền học phí thực tế đã thu được ghi nhận trong ngày làm việc hiện tại dưới dạng thanh tiến trình so với chỉ tiêu kế hoạch thu tiền của tuần, để kiểm soát chặt chẽ hiệu suất công việc và mức độ hoàn thành chỉ tiêu thu chi trong ca trực.

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 3 |
| **Dependency** | Phụ thuộc dữ liệu giao dịch Epic 3.1 |
| **Nguồn / Stakeholder** | Kế toán / Thu ngân |
| **Ghi chú** | Không |

## 1.3. Epic 1.3: Trung tâm Cảnh báo sớm & Nhắc nhở thông minh (Smart Notifications)

*Là một Quản trị viên tài chính hoặc BGH, tôi muốn hệ thống tự động quét dữ liệu và đưa ra các cảnh báo bằng màu sắc/thông báo đẩy (Push Notification) trước các sự kiện quan trọng về học phí, để giảm thiểu tình trạng nợ đọng kéo dài.*

### 1.3.1. User stories

**US1.3.1a**

Là Kế toán viên, tôi muốn hệ thống tự động quét dữ liệu hằng ngày và hiển thị danh sách học sinh sắp đến hạn đóng học phí trước thời hạn 7 ngày, để tôi chủ động gửi thông báo nhắc nhở qua tin nhắn SMS, Zalo OA hoặc ứng dụng di động cho phụ huynh.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 8 |
| **Dependency** | Phụ thuộc US4.1.1a (thời hạn nộp) |
| **Nguồn / Stakeholder** | Kế toán / Ban Giám Hiệu |
| **Ghi chú** | Cần tích hợp SMS Brandname, Zalo OA, vnEdu Connect |

**US1.3.1b**

Là Kế toán viên, tôi muốn hệ thống tự động phát ra cảnh báo màu sắc nổi bật đối với các trường hợp học sinh nợ học phí quá hạn trên 30 ngày mà chưa có biên bản cam kết lộ trình xử lý nợ từ phụ huynh, để tôi tiến hành lập hồ sơ báo cáo lên Ban Giám Hiệu xử lý theo đúng quy trình quy định của nhà trường.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc US1.3.1a |
| **Nguồn / Stakeholder** | Kế toán / Ban Giám Hiệu |
| **Ghi chú** | Không |

**US1.3.1c**

Là Kế toán viên, tôi muốn hệ thống tự động gom nhóm và phát tín hiệu cảnh báo những học sinh có quyết định miễn giảm học phí hoặc học bổng sắp hết hiệu lực pháp lý trước 15 ngày, để kịp thời thông báo cho phụ huynh chuẩn bị và nộp hồ sơ gia hạn đúng thời hạn quy định.

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc Epic 4.2 |
| **Nguồn / Stakeholder** | Kế toán / Ban Giám Hiệu |
| **Ghi chú** | Không |

# 2. Theme 2: Phân hệ Tra cứu & Hồ sơ Học phí 360° (Advanced Search & Profile Viewer)

## 2.1. Epic 2.1: Công cụ tìm kiếm Elastic và Bộ lọc động đa tầng

*Là một người dùng quản trị, tôi muốn một công cụ tìm kiếm thông minh có khả năng hiểu từ khóa không dấu/có dấu và bộ lọc kết hợp đa điều kiện, để tra cứu hồ sơ học phí của học sinh mong muốn trong vài click chuột.*

### 2.1.1. User stories

**US2.1.1a**

Là Người dùng hệ thống, tôi muốn gõ một từ khóa bất kỳ (Ví dụ: "Minh", "0912xxx", "lop 10A1") vào ô tìm kiếm chung, để hệ thống tự động tìm kiếm trên tất cả các trường (Họ tên học sinh, Số điện thoại phụ huynh, Mã học sinh, Lớp) và trả về kết quả dạng gợi ý (Autocomplete) sau dưới 0.3 giây.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 8 |
| **Dependency** | Không |
| **Nguồn / Stakeholder** | Người dùng hệ thống (đa vai trò) |
| **Ghi chú** | Yêu cầu SLA hiệu năng < 0.3 giây → cần Elasticsearch |

**US2.1.1b**

Là Ban Giám Hiệu, tôi muốn lọc đồng thời nhiều tiêu chí phức tạp thông qua các dropdown menu phân tầng (Ví dụ: Khối: 10 + Trạng thái: Còn nợ + Loại miễn giảm: Hộ nghèo + Năm học: 2025-2026), để trích xuất chính xác danh sách đối tượng cần xem xét chính sách hỗ trợ.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc US2.1.1a |
| **Nguồn / Stakeholder** | Ban Giám Hiệu |
| **Ghi chú** | Không |

**US2.1.1c**

Là Kế toán (Tài chính), tôi muốn lưu cấu hình bộ lọc vừa thiết lập và đặt tên (Ví dụ: "Danh sách nợ học phí kỳ I 2025"), để tái sử dụng ngay trong các lần đăng nhập sau mà không cần cấu hình lại từ đầu.

| **Priority (MoSCoW)** | Could |
| --- | --- |
| **Estimate** | 3 |
| **Dependency** | Phụ thuộc US2.1.1b |
| **Nguồn / Stakeholder** | Kế toán (Tài chính) |
| **Ghi chú** | Không |

## 2.2. Epic 2.2: Giao diện hiển thị Hồ sơ học phí chi tiết 360° (Profile Viewer)

*Là một người dùng được phân quyền, tôi muốn dữ liệu học phí của một học sinh được hiển thị toàn diện, cấu trúc rõ ràng theo cấu trúc Tab chuyên ngành, để phục vụ việc tra cứu, đối chiếu và xử lý nghiệp vụ tài chính nhanh chóng.*

### 2.2.1. User stories

**US2.2.1a**

Là Kế toán viên, tôi muốn truy cập Tab thông tin chung trong hồ sơ học sinh để xem đầy đủ các thông tin định danh gốc bao gồm ảnh chân dung, mã định danh học sinh, họ tên, ngày sinh, tên lớp, họ tên phụ huynh, số điện thoại liên hệ và địa chỉ thường trú, để xác minh chính xác danh tính học sinh khi thực hiện nghiệp vụ.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 3 |
| **Dependency** | Phụ thuộc US2.1.1a |
| **Nguồn / Stakeholder** | Kế toán viên |
| **Ghi chú** | Không |

**US2.2.1b**

Là Kế toán viên, tôi muốn truy cập Tab lịch sử học phí để theo dõi danh sách toàn bộ các đợt thu tiền đã phát sinh bao gồm kỳ thu, loại khoản thu, số tiền phải đóng, số tiền thực tế đã đóng, trạng thái thanh toán, ngày giờ thực hiện giao dịch và số biên lai/hóa đơn điện tử tương ứng, phục vụ công tác đối soát giao dịch.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc Epic 3.1 |
| **Nguồn / Stakeholder** | Kế toán viên |
| **Ghi chú** | Không |

**US2.2.1c**

Là thành viên Ban Giám Hiệu, tôi muốn truy cập Tab miễn giảm & học bổng để xem chi tiết chính sách ưu đãi đang áp dụng bao gồm diện miễn giảm, tỷ lệ %, số tiền được giảm trừ thực tế, số quyết định pháp lý kèm ngày ký, thời hạn hiệu lực và đơn vị ban hành quyết định, đảm bảo thực thi đúng quyền lợi của học sinh theo Nghị định 81/2021/NĐ-CP.

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc Epic 4.2 |
| **Nguồn / Stakeholder** | Ban Giám Hiệu |
| **Ghi chú** | Căn cứ Nghị định 81/2021/NĐ-CP |

**US2.2.1d**

Là Kế toán viên, tôi muốn truy cập Tab công nợ để xem tổng số nợ tích lũy, chi tiết từng khoản nợ quá hạn theo kỳ, số ngày nợ tính đến hiện tại và tiền phạt chậm đóng (nếu nhà trường có quy định) hiển thị theo dòng thời gian giảm dần, để nắm bắt toàn diện tình trạng công nợ của học sinh.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc Epic 6.1 |
| **Nguồn / Stakeholder** | Kế toán viên |
| **Ghi chú** | Không |

## 2.3. Epic 2.3: Trực quan hóa Dòng thời gian đóng học phí (Payment Timeline)

*Là một nhà quản lý, tôi muốn lịch sử đóng học phí của học sinh được hiển thị trực quan dạng sơ đồ chuỗi (Timeline), để kết nối các giao dịch rời rạc thành một bức tranh tài chính mạch lạc từ khi nhập học.*

### 2.3.1. User stories

**US2.3.1a**

Là Ban Giám Hiệu, tôi muốn xem sơ đồ Timeline hiển thị lịch sử từ khi học sinh nhập học: Ngày nhập học → Các kỳ đã đóng kèm Số phiếu thu và Ngày giao dịch → Các quyết định miễn giảm được áp dụng → Các khoản hoàn trả (nếu có), để đánh giá toàn diện lịch sử tài chính của học sinh.

| **Priority (MoSCoW)** | Could |
| --- | --- |
| **Estimate** | 8 |
| **Dependency** | Phụ thuộc US2.2.1b, US2.2.1c |
| **Nguồn / Stakeholder** | Ban Giám Hiệu |
| **Ghi chú** | Không |

## 2.4. Epic 2.4: Trích xuất hồ sơ chuẩn hóa hành chính (Data Export)

*Là một người dùng hệ thống, tôi muốn xuất dữ liệu học phí ra các định dạng file quy chuẩn để phục vụ việc in ấn lưu hồ sơ hoặc nộp cho cơ quan quản lý cấp trên (Phòng/Sở Giáo dục) khi có đợt thanh tra tài chính.*

### 2.4.1. User stories

**US2.4.1a**

Là Kế toán viên, tôi muốn hệ thống tự động điền toàn bộ thông tin của giao dịch hiện tại vào biểu mẫu biên lai thu tiền điện tử có đầy đủ logo, con dấu số của nhà trường dưới định dạng file PDF chuẩn hóa pháp lý ngay khi bấm nút xuất biên lai, để sẵn sàng in ấn hoặc gửi bản điện tử trực tiếp cho phụ huynh.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 8 |
| **Dependency** | Phụ thuộc US3.1.1c (ký số HSM) |
| **Nguồn / Stakeholder** | Kế toán viên |
| **Ghi chú** | Không |

**US2.4.1b**

Là Kế toán viên, tôi muốn kết xuất dữ liệu danh sách học phí ra file Excel theo đúng định dạng các cột đang hiển thị tùy chỉnh trên màn hình, để nhanh chóng lập các báo cáo thống kê tài chính đột xuất nộp cho đoàn thanh tra hoặc cơ quan quản lý Phòng/Sở Giáo dục.

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 3 |
| **Dependency** | Không |
| **Nguồn / Stakeholder** | Kế toán viên |
| **Ghi chú** | Không |

# 3. Theme 3: Phân hệ Luồng Thu tiền & Xử lý Thanh toán (Payment Collection Workflow)

## 3.1. Epic 3.1: Khởi tạo và Theo dõi phiếu thu học phí tại quầy (Phía Kế toán)

*Là một Kế toán/Thu ngân, tôi muốn một hệ thống hỗ trợ ghi nhận thanh toán đa kênh trực quan tại quầy và trực tuyến, tự động đối soát và phát hành hóa đơn điện tử, để giảm thiểu sai sót thủ công và tăng tốc độ phục vụ.*

### 3.1.1. User stories

**US3.1.1a**

Là Kế toán viên, tôi muốn bấm nút thanh toán trực tiếp trong hồ sơ học sinh để hệ thống mở ra màn hình giao dịch hiển thị danh sách các khoản thu còn nợ đã được tích chọn sẵn, ô nhập số tiền mặt thực nhận từ phụ huynh và công cụ tự động tính toán tiền thừa/thiếu, giúp hoàn tất giao dịch thu tiền mặt tại quầy một cách nhanh chóng và chính xác.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 8 |
| **Dependency** | Phụ thuộc Epic 4.1 (bảng học phí) |
| **Nguồn / Stakeholder** | Kế toán / Thu ngân |
| **Ghi chú** | Không |

**US3.1.1b**

Là Kế toán viên, tôi muốn hệ thống hỗ trợ gom nhiều khoản thu khác nhau bao gồm học phí chính quy, tiền ăn bán trú, bảo hiểm y tế và tiền đồng phục vào chung một giao dịch thanh toán duy nhất, để phụ huynh chỉ cần thực hiện thanh toán một lần và nhận được một biên lai/hóa đơn gộp duy nhất.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc US3.1.1a |
| **Nguồn / Stakeholder** | Kế toán / Thu ngân |
| **Ghi chú** | Không |

**US3.1.1c**

Là Kế toán viên, tôi muốn hệ thống bắt buộc tôi phải xác nhận lại tổng số tiền thanh toán trước khi lưu giao dịch, đồng thời kích hoạt lệnh ký số tự động qua chữ ký số HSM của nhà trường để phát hành và in biên lai/hóa đơn điện tử hợp lệ ngay sau khi giao dịch được ghi nhận thành công.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 13 |
| **Dependency** | Phụ thuộc US3.1.1a |
| **Nguồn / Stakeholder** | Kế toán / Thu ngân |
| **Ghi chú** | Cần tích hợp chữ ký số HSM của nhà trường |

**US3.1.1d**

Là Phụ huynh học sinh, tôi muốn hệ thống tự động gửi thông báo xác nhận thanh toán thành công kèm liên kết tra cứu hóa đơn điện tử thông qua tin nhắn SMS, Zalo OA hoặc ứng dụng di động vnEdu Connect ngay khi hệ thống ghi nhận giao dịch thành công, để lưu trữ làm chứng từ đối chiếu trực tuyến.

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc US3.1.1c |
| **Nguồn / Stakeholder** | Phụ huynh học sinh |
| **Ghi chú** | Không |

**US3.1.1e**

Là Phụ huynh học sinh, tôi muốn hệ thống tự động sinh mã VietQR động chứa đầy đủ thông tin định danh giao dịch bao gồm họ tên học sinh, lớp, kỳ thu, số biên lai và số tiền chính xác khi tôi thực hiện thanh toán trực tuyến trên ứng dụng vnEdu Connect, để tôi quét mã thanh toán chuyển khoản nhanh qua ứng dụng ngân hàng mà không cần nhập tay thông tin chuyển khoản.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 8 |
| **Dependency** | Phụ thuộc Epic 4.1 |
| **Nguồn / Stakeholder** | Phụ huynh học sinh |
| **Ghi chú** | Không |

**US3.1.1f**

Là Kế toán viên, tôi muốn hệ thống tự động gạch nợ công nợ của học sinh trên phần mềm thời gian thực ngay khi nhận được tín hiệu thông báo Webhook chuyển khoản thành công từ ngân hàng hoặc cổng trung gian thanh toán liên kết, đảm bảo tính khớp dữ liệu tuyệt đối giữa sổ sách kế toán và số dư ngân hàng.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 13 |
| **Dependency** | Phụ thuộc US3.1.1e |
| **Nguồn / Stakeholder** | Kế toán / Thu ngân |
| **Ghi chú** | Cần tích hợp cổng trung gian thanh toán/ngân hàng |

## 3.2. Epic 3.2: Thẩm định, Duyệt và Đóng yêu cầu Hoàn trả (Phía Admin/Kế toán)

*Là một Kế toán trưởng, tôi muốn một quy trình kiểm soát chặt chẽ cho các nghiệp vụ điều chỉnh tài chính (hoàn trả, hủy phiếu), để đảm bảo tính toàn vẹn của sổ sách kế toán và tuân thủ quy định tài chính nội bộ.*

### 3.2.1. User stories

**US3.2.1a**

Là Kế toán viên, tôi muốn giao diện quản lý yêu cầu hoàn trả hiển thị danh mục phân loại rõ ràng theo các trạng thái Chờ xử lý, Đã tiếp nhận, Đã hoàn trả và Từ chối kèm công cụ lọc nhanh theo mã học sinh và loại khoản thu, để sắp xếp và xử lý yêu cầu một cách khoa học theo quy tắc vào trước xử lý trước (FIFO).

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc Epic 3.1 |
| **Nguồn / Stakeholder** | Kế toán viên |
| **Ghi chú** | Không |

**US3.2.1b**

Là Kế toán viên, tôi muốn khi click xem chi tiết một yêu cầu hoàn trả học phí, hệ thống phải hiển thị màn hình chia đôi so sánh song song với bên trái là thông tin biên lai gốc và bên phải là giá trị hoàn trả đề nghị kèm khung hiển thị nhanh tài liệu minh chứng đính kèm không cần tải về máy, giúp đẩy nhanh tốc độ thẩm định tính chính xác của yêu cầu hoàn trả.

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 8 |
| **Dependency** | Phụ thuộc US3.2.1a |
| **Nguồn / Stakeholder** | Kế toán viên |
| **Ghi chú** | Không |

**US3.2.1c**

Là Kế toán trưởng, tôi muốn sau khi xác nhận yêu cầu hoàn trả là hoàn toàn hợp lệ, tôi bấm nút duyệt chi trên hệ thống để tự động chuyển trạng thái yêu cầu sang hoàn thành, cập nhật giảm trừ số dư công nợ của học sinh tức thì và tự động gửi thông báo xác nhận hoàn tiền cho phụ huynh.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 8 |
| **Dependency** | Phụ thuộc US3.2.1b |
| **Nguồn / Stakeholder** | Kế toán trưởng |
| **Ghi chú** | Không |

**US3.2.1d**

Là Kế toán viên, tôi muốn hệ thống bắt buộc tôi phải nhập chi tiết lý do từ chối vào trường dữ liệu quy định khi tôi bấm từ chối một yêu cầu hoàn trả học phí, để hệ thống gửi phản hồi chi tiết cho phụ huynh kịp thời điều chỉnh và hoàn thiện lại hồ sơ đề nghị.

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 2 |
| **Dependency** | Phụ thuộc US3.2.1a |
| **Nguồn / Stakeholder** | Kế toán viên |
| **Ghi chú** | Không |

# 4. Theme 4: Phân hệ Tích hợp, Cấu hình Học phí & Chính sách Miễn Giảm (Fee Configuration & Policy)

## 4.1. Epic 4.1: Cấu hình mức học phí và danh mục khoản thu (Fee Orchestration)

*Là một Quản trị viên tài chính, tôi muốn cấu hình bảng học phí và các khoản thu theo từng năm học thông qua giao diện trực quan, để đảm bảo hệ thống luôn áp đúng mức thu mà không cần can thiệp kỹ thuật.*

### 4.1.1. User stories

**US4.1.1a**

Là Quản trị viên tài chính, tôi muốn thiết lập bảng học phí chi tiết theo từng khối lớp và cấp học cho từng năm học cụ thể, đồng thời thiết lập thời hạn nộp tiền tự động qua hệ thống cấu hình tác vụ chạy ngầm định kỳ (ví dụ: hạn đóng học phí Kỳ I là ngày 30/09 và Kỳ II là ngày 28/02 hằng năm), để hệ thống tự động tính toán tổng số tiền phải đóng hiển thị chính xác khi phụ huynh tra cứu.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 8 |
| **Dependency** | Không |
| **Nguồn / Stakeholder** | Quản trị viên tài chính |
| **Ghi chú** | Không |

**US4.1.1b**

Là Quản trị viên tài chính, tôi muốn thiết lập bảng quy tắc ánh xạ trạng thái giao dịch trên giao diện cấu hình hệ thống, cho phép dịch các mã trạng thái kỹ thuật từ hệ thống gốc thành các chuỗi ký tự ngôn ngữ tự nhiên dễ hiểu hiển thị trên giao diện người dùng cuối (ví dụ: dịch mã PAID_PARTIAL thành hiển thị chuỗi "Đã đóng một phần"), đảm bảo tính thân thiện và dễ hiểu của giao diện.

| **Priority (MoSCoW)** | Could |
| --- | --- |
| **Estimate** | 3 |
| **Dependency** | Không |
| **Nguồn / Stakeholder** | Quản trị viên tài chính |
| **Ghi chú** | Không |

**US4.1.1c**

Là Quản trị viên tài chính, tôi muốn hệ thống tích hợp sẵn tính năng tự động gộp hóa đơn dịch vụ và biên lai thu học phí chính quy trên cùng một định dạng điện tử đáp ứng quy định tại Nghị định 70/2025/NĐ-CP, để tối ưu hóa quy trình kê khai thuế và phát hành chứng từ gộp cho phụ huynh học sinh.

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 8 |
| **Dependency** | Phụ thuộc US3.1.1c |
| **Nguồn / Stakeholder** | Quản trị viên tài chính |
| **Ghi chú** | Căn cứ Nghị định 70/2025/NĐ-CP |

## 4.2. Epic 4.2: Quản lý Miễn giảm & Học bổng (Exemption & Scholarship Management)

*Là một Quản trị viên tài chính, tôi muốn có công cụ định nghĩa và phê duyệt các chính sách miễn giảm học phí, để đảm bảo đúng đối tượng thụ hưởng và kiểm soát được tổng quỹ hỗ trợ của nhà trường.*

### 4.2.1. User stories

**US4.2.1a**

Là Quản trị viên tài chính, tôi muốn thiết lập hệ thống danh mục các chính sách miễn giảm học phí bám sát Nghị định 81/2021/NĐ-CP bao gồm diện miễn 100% học phí, diện giảm 70% học phí và diện giảm 50% học phí kèm tỷ lệ phần trăm khấu trừ tương ứng và căn cứ văn bản pháp lý quy định, để hệ thống tự động áp dụng công thức tính giảm trừ khi gán chính sách vào hồ sơ học sinh.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Không |
| **Nguồn / Stakeholder** | Quản trị viên tài chính |
| **Ghi chú** | Căn cứ Nghị định 81/2021/NĐ-CP |

**US4.2.1b**

Là Kế toán viên, tôi muốn hệ thống bắt buộc phải tải lên ít nhất một tệp tin minh chứng pháp lý có định dạng .png, .jpg hoặc .pdf với dung lượng dưới 5MB khi cập nhật thông tin miễn giảm thuộc các nhóm đối tượng chính sách hộ nghèo, con thương binh hoặc học bổng tài năng, để đảm bảo tính pháp lý chặt chẽ của hồ sơ hỗ trợ.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc US4.2.1a |
| **Nguồn / Stakeholder** | Kế toán viên |
| **Ghi chú** | Định dạng .png/.jpg/.pdf, tối đa 5MB |

**US4.2.1c**

Là thành viên Ban Giám Hiệu, tôi muốn sau khi phê duyệt quyết định áp dụng chính sách miễn giảm cho học sinh, hệ thống phải tự động tính toán lại số tiền học phí còn phải nộp của học sinh đó trong các kỳ thu tiếp theo và hiển thị chi tiết số tiền được miễn giảm trên biên lai thu tiền để phụ huynh nắm rõ quyền lợi được thụ hưởng.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 8 |
| **Dependency** | Phụ thuộc US4.2.1a, US4.2.1b |
| **Nguồn / Stakeholder** | Ban Giám Hiệu |
| **Ghi chú** | Không |

**US4.2.1d**

Là Kế toán viên, tôi muốn hệ thống tự động tổng hợp danh sách học sinh được hưởng chính sách miễn giảm học phí và hỗ trợ chi phí học tập để xuất biểu mẫu báo cáo dự toán kinh phí đề nghị cấp bù tiền miễn, giảm học phí theo quy định tại Nghị định 81/2021/NĐ-CP, phục vụ công tác gửi cơ quan quản lý tài chính cấp trên quyết toán kinh phí.

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc US4.2.1c |
| **Nguồn / Stakeholder** | Kế toán viên |
| **Ghi chú** | Căn cứ Nghị định 81/2021/NĐ-CP |

# 5. Theme 5: Quản trị Tài khoản, Phân quyền & Bảo mật thông tin (IAM & Compliance)

## 5.1. Epic 5.1: Xác thực tập trung và Ma trận phân quyền động (RBAC Matrix)

*Là một người quản lý bảo mật, tôi muốn hệ thống tích hợp giải pháp đăng nhập một lần và áp dụng ma trận phân quyền nghiêm ngặt đến cấp lớp học, để ngăn chặn việc truy cập và thao tác dữ liệu tài chính trái phép.*

### 5.1.1. User stories

**US5.1.1a**

Là Người dùng hệ thống, tôi muốn thực hiện đăng nhập vào cổng quản trị học phí thông qua tài khoản SSO định danh của ngành giáo dục hoặc sử dụng giao thức OAuth2/OIDC kết nối trực tiếp với tài khoản dùng chung của nhà trường, để giảm thiểu tối đa rủi ro lộ mật khẩu cá nhân và không phải quản lý nhiều tài khoản đăng nhập khác nhau.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 8 |
| **Dependency** | Không |
| **Nguồn / Stakeholder** | Phòng CNTT / Bảo mật |
| **Ghi chú** | Không |

**US5.1.1b**

Là Hệ thống, tôi muốn tự động kích hoạt chính sách khóa tài khoản đăng nhập tạm thời trong vòng 15 phút nếu người dùng nhập sai mật khẩu liên tiếp quá 5 lần, nhằm bảo vệ hệ thống trước các cuộc tấn công dò mật khẩu tự động (Brute-force) nhắm vào cơ sở dữ liệu tài chính của nhà trường.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 3 |
| **Dependency** | Phụ thuộc US5.1.1a |
| **Nguồn / Stakeholder** | Phòng CNTT / Bảo mật |
| **Ghi chú** | Không |

**US5.1.1c**

Là Kế toán viên, tôi muốn hệ thống tự động giới hạn phạm vi truy vấn dữ liệu (Scope) trong phân hệ tra cứu nâng cao chỉ hiển thị dữ liệu thuộc các khối lớp hoặc lớp học mà tôi được phân công phụ trách bằng văn bản, không cho phép tìm kiếm hoặc xem hồ sơ tài chính của học sinh lớp khác để bảo mật thông tin nội bộ.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc US5.1.1a |
| **Nguồn / Stakeholder** | Kế toán viên / Phòng CNTT |
| **Ghi chú** | Không |

## 5.2. Epic 5.2: Nhật ký kiểm toán tài chính và Tuân thủ bảo vệ dữ liệu cá nhân (GDPR/Nghị định 13)

*Là một Giám đốc công nghệ / Quản trị viên hệ thống, tôi muốn mọi hành vi đọc và xuất dữ liệu tài chính nhạy cảm của học sinh phải được ghi vết tuyệt đối và không thể xóa bỏ, để đảm bảo tính pháp lý theo Nghị định 13/2023/NĐ-CP.*

### 5.2.1. User stories

**US5.2.1a**

Là Quản trị viên hệ thống, tôi muốn hệ thống tự động ghi lại nhật ký kiểm toán (Audit Log) ở chế độ chỉ đọc không thể chỉnh sửa hay xóa bỏ đối với toàn bộ hành động truy cập của quản trị viên và Ban Giám Hiệu bao gồm các trường dữ liệu thời gian, tài khoản thực hiện, loại hành động tác động, mã học sinh chịu ảnh hưởng, số tiền giao dịch, địa chỉ IP và thông tin thiết bị truy cập, để phục vụ công tác thanh tra khi có sự cố tài chính xảy ra.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 8 |
| **Dependency** | Không |
| **Nguồn / Stakeholder** | Ban CNTT / Giám đốc công nghệ |
| **Ghi chú** | Căn cứ Nghị định 13/2023/NĐ-CP |

**US5.2.1b**

Là Phụ huynh học sinh, tôi muốn hệ thống áp dụng cơ chế che mờ dữ liệu (Data Masking) đối với các thông tin nhạy cảm bao gồm 8 chữ số giữa của số Căn cước công dân và các chữ số giữa của số tài khoản ngân hàng phụ huynh trên các màn hình tìm kiếm chung, và chỉ hiển thị đầy đủ thông tin khi người dùng có thẩm quyền (như BGH hoặc Kế toán trưởng) xác thực mật khẩu để xem chi tiết hồ sơ học sinh, tuân thủ nghiêm ngặt Luật Bảo vệ dữ liệu cá nhân.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Không |
| **Nguồn / Stakeholder** | Phụ huynh học sinh |
| **Ghi chú** | Tuân thủ Luật Bảo vệ dữ liệu cá nhân |

# 6. Theme 6: Phân hệ Quản lý Vòng đời Học phí & Trạng thái Học sinh (Fee Lifecycle Tracking)

## 6.1. Epic 6.1: Theo dõi trạng thái nợ và nhắc đóng học phí

*Là một Kế toán, tôi muốn hệ thống hiển thị rõ ràng trạng thái công nợ của từng học sinh dựa trên dữ liệu cập nhật, để quản lý quy trình thu hồi nợ đúng hạn và tránh để nợ tồn đọng sang năm học mới.*

### 6.1.1. User stories

**US6.1.1a**

Là Kế toán, tôi muốn hệ thống hiển thị thanh tiến trình (Progress Bar) tình trạng đóng học phí của mỗi học sinh (Ví dụ: Đã đóng 3/4 kỳ trong năm học) ngay trong danh sách lớp, để nắm ngay tổng quan tình hình mà không cần vào từng hồ sơ chi tiết.

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 3 |
| **Dependency** | Phụ thuộc Epic 3.1 |
| **Nguồn / Stakeholder** | Kế toán |
| **Ghi chú** | Không |

**US6.1.1b**

Là Giáo viên chủ nhiệm (hoặc Tổ trưởng chuyên môn), tôi muốn hệ thống tự động gửi thông báo nhắc nhở khi phát hiện học sinh trong lớp phụ trách có khoản nợ học phí quá hạn trên 30 ngày mà chưa nộp biên bản cam kết lộ trình xử lý nợ, để tôi kịp thời trao đổi với phụ huynh học sinh trong các buổi họp phụ huynh hoặc qua kênh liên lạc trực tiếp.

| **Priority (MoSCoW)** | Could |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc US1.3.1b |
| **Nguồn / Stakeholder** | Giáo viên chủ nhiệm |
| **Ghi chú** | Không |

## 6.2. Epic 6.2: Theo dõi biến động học sinh (chuyển trường, bảo lưu, thôi học)

*Là một thành viên Ban Giám Hiệu, tôi muốn hệ thống hiển thị chi tiết các trạng thái đặc thù của học sinh như bảo lưu hoặc chuyển trường, để tính toán chính xác phần học phí cần hoàn trả hoặc điều chỉnh tương ứng.*

### 6.2.1. User stories

**US6.2.1a**

Là thành viên Ban Giám Hiệu, tôi muốn sử dụng công cụ lọc nhanh danh sách các học sinh đang trong trạng thái tạm ngưng học tập, bảo lưu hoặc tạm nghỉ dài hạn, để nhanh chóng đưa ra quyết định điều chỉnh học phí phù hợp với thời gian thực học và thực hiện quy trình hoàn trả tiền học phí dư thừa theo đúng quy định.

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc Epic 4.1 |
| **Nguồn / Stakeholder** | Ban Giám Hiệu |
| **Ghi chú** | Không |

**US6.2.1b**

Là Kế toán viên, tôi muốn khi trạng thái của học sinh được cập nhật thành đã chuyển trường trên hệ thống quản lý học sinh, hệ thống quản lý học phí phải tự động khóa tài khoản truy cập của học sinh/phụ huynh đó, đồng thời tự động khởi tạo phiếu tổng kết quyết toán học phí cuối cùng ghi nhận số dư công nợ còn nợ hoặc số tiền cần hoàn trả lại cho phụ huynh, ngăn ngừa hoàn toàn truy cập trái phép sau khi rời trường.

| **Priority (MoSCoW)** | Must |
| --- | --- |
| **Estimate** | 8 |
| **Dependency** | Phụ thuộc tích hợp Hệ thống quản lý học sinh (ngoài phạm vi module này) |
| **Nguồn / Stakeholder** | Kế toán viên |
| **Ghi chú** | Không |

# 7. Theme 7: Phân hệ Tiện ích mở rộng & Trải nghiệm người dùng (UX/UI & Performance Optimizations)

## 7.1. Epic 7.1: Tối ưu hiển thị và Khả năng tiếp cận (Responsive & Accessibility)

*Là một người dùng hệ thống thường xuyên phải di chuyển và làm việc ngoài văn phòng, tôi muốn giao diện website quản lý học phí phải mượt mà trên mọi thiết bị và hỗ trợ các tính năng tiện ích để giảm mỏi mắt khi xử lý sổ sách cường độ cao.*

### 7.1.1. User stories

**US7.1.1a**

Là thành viên Ban Giám Hiệu, tôi muốn giao diện của phân hệ Dashboard thống kê tự động co giãn kích thước một cách mượt mà và hiển thị trực quan khi tôi truy cập bằng máy tính bảng hoặc thiết bị di động cá nhân, giúp tôi dễ dàng theo dõi nhanh số liệu báo cáo tài chính ngay trong phòng họp hội đồng trường mà không cần mang theo máy tính xách tay.

| **Priority (MoSCoW)** | Could |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc Epic 1.1 |
| **Nguồn / Stakeholder** | Ban Giám Hiệu |
| **Ghi chú** | Không |

**US7.1.1b**

Là Người dùng hệ thống, tôi muốn giao diện phần mềm hỗ trợ nút chuyển đổi nhanh giữa chế độ giao diện sáng (Light Mode) và chế độ tối (Dark Mode), đồng thời ghi nhớ lựa chọn cấu hình này theo tài khoản cá nhân, nhằm bảo vệ thị lực tối đa khi phải thực hiện rà soát hồ sơ tài chính và duyệt biên lai vào ban đêm.

| **Priority (MoSCoW)** | Could |
| --- | --- |
| **Estimate** | 3 |
| **Dependency** | Không |
| **Nguồn / Stakeholder** | Người dùng hệ thống |
| **Ghi chú** | Không |

**US7.1.1c**

Là Kế toán viên, tôi muốn thanh tiêu đề của bảng danh sách dữ liệu (Table Header) phải luôn được giữ cố định ở phía trên màn hình (Sticky Header) khi tôi thực hiện cuộn xem các bảng danh sách học sinh có độ dài hàng nghìn dòng, để tránh nhầm lẫn thông tin giữa các cột dữ liệu họ tên, lớp, trạng thái và số tiền đóng khi duyệt xuống phía dưới bảng dữ liệu.

| **Priority (MoSCoW)** | Could |
| --- | --- |
| **Estimate** | 2 |
| **Dependency** | Không |
| **Nguồn / Stakeholder** | Kế toán viên |
| **Ghi chú** | Không |

# 8. Theme 8: Phân hệ Tự phục vụ dành cho Học sinh & Giáo viên (Student & Teacher Self-Service)

*Ghi chú: Theme này là đề xuất mở rộng, chưa qua BA rà soát chính thức. US3.1.1d và US3.1.1e (Theme 3.1) cũng thuộc phạm vi vai trò Học sinh và vẫn giữ nguyên vị trí gốc, không lặp lại ở đây.*

## 8.1. Epic 8.1: Cổng tự phục vụ học phí cho Học sinh

*Là một học sinh (hoặc phụ huynh đăng nhập bằng tài khoản học sinh), tôi muốn tự tra cứu và xử lý các nghiệp vụ học phí cơ bản của bản thân mà không cần liên hệ trực tiếp Kế toán, để chủ động hơn trong việc theo dõi và hoàn thành nghĩa vụ tài chính.*

### 8.1.1. User stories

**US8.1.1a**

Là Học sinh, tôi muốn xem tổng số tiền học phí hiện còn phải đóng và hạn đóng của kỳ tiếp theo, để chủ động chuẩn bị tài chính trước khi đến hạn.

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc Epic 6.1 (trạng thái công nợ) |
| **Nguồn / Stakeholder** | Học sinh |
| **Ghi chú** | Đề xuất mới, cần BA rà soát |

**US8.1.1b**

Là Học sinh, tôi muốn xem lịch sử các kỳ học phí đã đóng gồm số tiền, ngày giao dịch và trạng thái thanh toán, để tự đối chiếu mà không cần hỏi lại Kế toán.

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc Epic 3.1 |
| **Nguồn / Stakeholder** | Học sinh |
| **Ghi chú** | Đề xuất mới, cần BA rà soát |

**US8.1.1c**

Là Học sinh, tôi muốn tự tải hoặc xem lại biên lai điện tử của các giao dịch đã thanh toán, để lưu trữ làm chứng từ cá nhân mà không cần xin cấp lại từ nhà trường.

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 3 |
| **Dependency** | Phụ thuộc US2.4.1a |
| **Nguồn / Stakeholder** | Học sinh |
| **Ghi chú** | Đề xuất mới, cần BA rà soát |

**US8.1.1d**

Là Học sinh, tôi muốn xem chi tiết chính sách miễn giảm/học bổng đang áp dụng cho mình gồm tỷ lệ %, số tiền được giảm trừ và thời hạn hiệu lực, để nắm rõ quyền lợi đang được hưởng.

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 3 |
| **Dependency** | Phụ thuộc Epic 4.2 |
| **Nguồn / Stakeholder** | Học sinh |
| **Ghi chú** | Đề xuất mới, cần BA rà soát |

**US8.1.1e**

Là Học sinh, tôi muốn tự nộp hồ sơ minh chứng để xin miễn giảm hoặc gia hạn chính sách miễn giảm sắp hết hiệu lực ngay trên hệ thống, và theo dõi trạng thái xử lý (Đang chờ/Đã duyệt/Từ chối kèm lý do), để không phải nộp hồ sơ giấy trực tiếp.

| **Priority (MoSCoW)** | Could |
| --- | --- |
| **Estimate** | 8 |
| **Dependency** | Phụ thuộc US4.2.1b |
| **Nguồn / Stakeholder** | Học sinh |
| **Ghi chú** | Đề xuất mới, cần BA rà soát |

**US8.1.1f**

Là Học sinh, tôi muốn tự gửi yêu cầu hoàn trả học phí trực tuyến kèm lý do và minh chứng đính kèm, để không phải đến trực tiếp phòng Kế toán nộp yêu cầu.

| **Priority (MoSCoW)** | Could |
| --- | --- |
| **Estimate** | 8 |
| **Dependency** | Phụ thuộc Epic 3.2 |
| **Nguồn / Stakeholder** | Học sinh |
| **Ghi chú** | Yêu cầu gửi vào hàng chờ xử lý FIFO như US3.2.1a; đề xuất mới, cần BA rà soát |

**US8.1.1g**

Là Học sinh, tôi muốn xem sơ đồ Timeline lịch sử tài chính của bản thân từ khi nhập học đến hiện tại, để có cái nhìn tổng quan về quá trình đóng học phí của mình.

| **Priority (MoSCoW)** | Could |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc US2.3.1a |
| **Nguồn / Stakeholder** | Học sinh |
| **Ghi chú** | Đề xuất mới, cần BA rà soát |

**US8.1.1h**

Là Học sinh, tôi muốn nhận thông báo nhắc nhở trước khi đến hạn đóng học phí, để tránh bị trễ hạn ngoài ý muốn.

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 3 |
| **Dependency** | Phụ thuộc US1.3.1a |
| **Nguồn / Stakeholder** | Học sinh |
| **Ghi chú** | Đề xuất mới, cần BA rà soát |

## 8.2. Epic 8.2: Cổng thông tin học phí lớp chủ nhiệm cho Giáo viên

*Là một Giáo viên chủ nhiệm, tôi muốn có cái nhìn tổng quan và tra cứu nhanh tình hình học phí của lớp mình phụ trách, để chủ động phối hợp với phụ huynh và nhà trường trong việc thu hồi công nợ.*

### 8.2.1. User stories

**US8.2.1a**

Là Giáo viên chủ nhiệm, tôi muốn xem dashboard tổng quan tình hình học phí của lớp mình chủ nhiệm gồm tỷ lệ % học sinh đã đóng đủ/còn thiếu/miễn giảm và tổng nợ tích lũy toàn lớp, để nắm nhanh tình hình chung của lớp.

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc Epic 1.2 |
| **Nguồn / Stakeholder** | Giáo viên chủ nhiệm |
| **Ghi chú** | Đề xuất mới, cần BA rà soát |

**US8.2.1b**

Là Giáo viên chủ nhiệm, tôi muốn xem danh sách học sinh trong lớp kèm thanh tiến trình đóng học phí của từng em và có thể lọc theo tình trạng (đủ/thiếu/nợ nghiêm trọng), để dễ dàng xác định các trường hợp cần trao đổi với phụ huynh.

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc US6.1.1a |
| **Nguồn / Stakeholder** | Giáo viên chủ nhiệm |
| **Ghi chú** | Đề xuất mới, cần BA rà soát |

**US8.2.1c**

Là Giáo viên chủ nhiệm, tôi muốn xem hồ sơ học phí cơ bản (read-only) của từng học sinh trong lớp mình phụ trách, để có thông tin khi trao đổi với phụ huynh; các trường dữ liệu nhạy cảm như CCCD hoặc số tài khoản ngân hàng vẫn bị che mờ và tôi không có quyền xem đầy đủ.

| **Priority (MoSCoW)** | Should |
| --- | --- |
| **Estimate** | 3 |
| **Dependency** | Phụ thuộc US5.2.1b |
| **Nguồn / Stakeholder** | Giáo viên chủ nhiệm |
| **Ghi chú** | Đề xuất mới, cần BA rà soát |

**US8.2.1d**

Là Giáo viên chủ nhiệm, tôi muốn ghi nhận biên bản cam kết lộ trình xử lý nợ ngay sau khi trao đổi trực tiếp với phụ huynh trong buổi họp, để học sinh đó được loại khỏi danh sách cảnh báo nợ quá hạn nghiêm trọng.

| **Priority (MoSCoW)** | Could |
| --- | --- |
| **Estimate** | 5 |
| **Dependency** | Phụ thuộc US1.3.1b |
| **Nguồn / Stakeholder** | Giáo viên chủ nhiệm |
| **Ghi chú** | Đề xuất mới, cần BA rà soát |

**US8.2.1e**

Là Giáo viên chủ nhiệm, tôi muốn xuất danh sách tình hình nợ học phí của lớp mình ra file Excel, để chuẩn bị tài liệu cho buổi họp phụ huynh.

| **Priority (MoSCoW)** | Could |
| --- | --- |
| **Estimate** | 2 |
| **Dependency** | Không |
| **Nguồn / Stakeholder** | Giáo viên chủ nhiệm |
| **Ghi chú** | Đề xuất mới, cần BA rà soát |

**US8.2.1f**

Là Giáo viên chủ nhiệm, tôi muốn tùy chỉnh tần suất (realtime/tổng hợp cuối ngày) và kênh nhận thông báo (App/Email) về tình trạng nợ học phí của lớp, để không bị làm phiền quá mức nhưng vẫn nắm được thông tin cần thiết.

| **Priority (MoSCoW)** | Could |
| --- | --- |
| **Estimate** | 3 |
| **Dependency** | Phụ thuộc US6.1.1b |
| **Nguồn / Stakeholder** | Giáo viên chủ nhiệm |
| **Ghi chú** | Đề xuất mới, cần BA rà soát |

# Phụ lục A — Checklist tự kiểm INVEST

*BA tự kiểm trước khi đưa story vào review. Mỗi story nên tích đủ 6 ô.*

| **Tiêu chí** | **Câu hỏi tự kiểm** | **Đạt?** |
| --- | --- | --- |
| Independent | Story có làm được độc lập, không bị khóa cứng vào story khác? | ☐ |
| Negotiable | Còn không gian trao đổi về cách làm, chưa chốt cứng giải pháp? | ☐ |
| Valuable | Giá trị cho người dùng/nghiệp vụ có rõ ràng? | ☐ |
| Estimable | Team có đủ thông tin để ước lượng? | ☐ |
| Small | Đủ nhỏ để xong trong 1 sprint? | ☐ |
| Testable | Có thể viết acceptance criteria kiểm chứng được? | ☐ |

# Phụ lục B — Definition of Ready

• Story đạt INVEST.

• Đã có AC đầy đủ (tài liệu 03).

• Các block điều kiện cần thiết đã có.

• Dependency rõ; câu hỏi mở đã giải đáp.

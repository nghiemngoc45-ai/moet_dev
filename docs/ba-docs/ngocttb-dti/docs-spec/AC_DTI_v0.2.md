**Acceptance Criteria & Specifications**

\[Tên dự án\] — \[Module\]

| Mã dự án | *\[MOETADMIN\]* |
| :---- | :---- |
| **Phiên bản** | *v0.1* |
| **Ngày** | *\[02/07/2026\]* |
| **BA phụ trách** | *\[ngocttb\]* |
| **Người review** | *\[Tên\]* |
| **Trạng thái review** | *\[Chưa review/Đã review\]* |

*Tài liệu tổ chức theo từng user story. Mỗi story luôn có block (a) Acceptance Criteria. Các block còn lại (BPMN, Mockup, Business Rules, State Transitions, Interface/API, NFR) chỉ thêm khi bị kích hoạt, và được đánh chữ cái tiếp theo (b, c, d…) theo đúng thứ tự xuất hiện trong từng story.*

| Nguyên tắc vừa đủ: Xóa các block không bị kích hoạt khỏi story. Viết thừa cũng là lỗi chất lượng như viết thiếu. |
| :---- |

## **Lịch sử thay đổi**

| Version | Ngày | Người sửa | Nội dung thay đổi |
| ----- | ----- | ----- | ----- |
|  |  |  |  |
|  |  |  |  |

# **Hướng dẫn block theo story**

| Block | Bắt buộc? | Thêm khi… |
| ----- | ----- | ----- |
| BPMN / Process Flow | Khi cần | Luồng nhiều bước / vai trò / nhánh rẽ |
| a. Acceptance Criteria | Luôn | — |
| c. Mockup / Field Spec | Khi cần | Có UI mới hoặc form nhập liệu |
| d. Business Rules | Khi cần | Có logic / tính toán / điều kiện phức tạp |
| e. State Transitions | Khi cần | Thực thể có vòng đời nhiều trạng thái |
| f. Interface / API | Khi cần | Có tích hợp hệ thống ngoài |
| g. NFR (feature) | Khi cần | Ràng buộc phi chức năng riêng |

# **1\. Theme 1: Quản lý Báo cáo Tổng quan (Dashboard)**

## **1.1. Epic 1.1: Xem tổng quan tình hình kiểm định**

### **1.1.1. US 1.1.1.1 — Xem biểu đồ thống kê mức độ đạt chuẩn DTI hiện tại**

*Là cán bộ quản lý trường học, tôi muốn xem biểu đồ thống kê mức độ đạt chuẩn DTI hiện tại của trường để có thể đánh giá nhanh các mảng cần cải thiện.*

#### **a. Acceptance Criteria (bắt buộc)**

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| ----- | ----- | ----- | ----- |
| AC1 | Cán bộ quản lý đăng nhập hệ thống thành công, truy cập màn hình Dashboard. | Hệ thống tải hoàn tất trang dữ liệu. | Hiển thị biểu đồ Radar/ Cột trực quan so sánh giữa điểm tối đa và điểm tự chấm hiện tại, phân tách rõ 2 nhóm tiêu chí: Dạy học và Quản trị. |
| AC2 | Người dùng không có vai trò quản lý (ví dụ: giáo viên không thuộc hội đồng) cố tình truy cập link Dashboard. | Hệ thống kiểm tra quyền truy cập khi tải trang. | Chặn truy cập và hiển thị màn hình thông báo lỗi "Bạn không có quyền xem báo cáo này" (Mã lỗi 403). |
| AC3 | Hệ thống chưa có bất kỳ dữ liệu tự đánh giá nào (trường mới khởi tạo). | Cán bộ quản lý truy cập vào Dashboard. | Biểu đồ hiển thị điểm tự chấm ở mức 0, các phân vùng biểu đồ trống nhưng giao diện không bị vỡ hoặc crash hệ thống. |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Biểu đồ Radar/Cột | Chart | Không | Không | Có | So sánh điểm tối đa và điểm tự chấm, theo 2 nhóm tiêu chí |
| 2 | Toggle nhóm tiêu chí | Tab/ Toggle | Không | Có | Không | Chuyển đổi xem theo nhóm Dạy học / Quản trị / Tổng hợp |
| 3 | Label % tổng thể | Text | Không | Không | Có | Hiển thị % đạt chuẩn tổng thể của trường |

***c. Business Rules***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| :---- | :---- | :---- | :---- |
| BR1 | Luôn | Điểm hiển thị lấy theo kết quả tính toán mới nhất từ US 3.1.1.2 (tự động tính tổng điểm) |  |
| BR2 | Tiêu chí chưa có điểm chấm | Tính là 0 điểm khi vẽ biểu đồ | Tránh hiển thị NaN/lỗi trên biểu đồ |

### **1.1.2. US 1.1.1.2 — Theo dõi tiến độ hoàn thành nhập liệu các tiêu chí **

*Là cán bộ quản lý trường học, tôi muốn theo dõi tiến độ hoàn thành việc nhập liệu các tiêu chí để có thể đôn đốc các bộ phận nộp báo cáo đúng hạn và phân công bổ sung kịp thời.*

***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Hệ thống đã có danh sách tiêu chí và trạng thái nhập liệu (đã nhập/chưa nhập) của từng tiêu chí | Người dùng mở màn hình theo dõi tiến độ | Hệ thống hiển thị % hoàn thành theo từng nhóm tiêu chí chính, tính theo công thức (số tiêu chí đã nhập / tổng số tiêu chí của nhóm) × 100% |
| AC2 | Một nhóm tiêu chí chưa có tiêu chí nào được nhập | Người dùng xem tiến độ của nhóm đó | Hệ thống hiển thị 0%, không phát sinh lỗi chia cho 0 |
| AC3 | Các bộ phận chỉ bấm "Lưu nháp" dữ liệu tiêu chí mà chưa xác nhận hoàn thành. | Người dùng tải lại (refresh) màn hình theo dõi tiến độ | Số phần trăm (%) tiến độ không thay đổi cho đến khi tiêu chí đó được chuyển trạng thái sang "Đã hoàn thành". |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Progress bar theo nhóm tiêu chí | Progress bar | Không | Không | Có | Hiển thị % hoàn thành từng nhóm tiêu chí chính |
| 2 | Bảng danh sách bộ phận và % hoàn thành | Table | Không | Không | Có | Cho phép đôn đốc theo từng bộ phận nhập liệu |

***c. Business Rules***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| :---- | :---- | :---- | :---- |
| BR1 | Luôn | % tiến độ nhóm \= (số tiêu chí có trạng thái "đã nhập" / tổng tiêu chí của nhóm) × 100% | Tiêu chí "đã nhập" là tiêu chí đã có trạng thái Đạt/Không đạt được lưu |

### **1.1.3. US 1.1.1.3 — Biểu đồ so sánh trực quan   **

*Là cán bộ quản lý, tôi muốn so sánh điểm số/mức xếp loại giữa các năm/đợt trước, để tôi thấy được xu hướng tiến bộ hoặc thụt lùi theo thời gian của trường học.*

***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Người dùng có vai trò "Cán bộ quản lý" đang truy cập vào màn hình Tổng quan Dashboard. | Hệ thống tải trang thành công. | Hệ thống hiển thị biểu đồ đường (Line chart) hoặc cột biểu diễn dòng thời gian, thể hiện biến động tổng điểm DTI và Mức xếp loại của nhà trường qua các năm học trước (nếu có dữ liệu lịch sử). |
| AC2 | Nhà trường mới khởi tạo hệ thống trong năm học hiện tại và chưa từng có dữ liệu đánh giá DTI của các năm trước. | Người dùng truy cập Dashboard. | Tại phân khu biểu đồ so sánh xu hướng, hệ thống hiển thị trạng thái trống kèm thông báo nhẹ nhàng: *"Chưa có dữ liệu lịch sử của các năm học trước để so sánh"*. |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Vùng biểu đồ xu hướng DTI | Chart Widget | Không | Không | Có | Biểu đồ trực quan so sánh dữ liệu đa năm |
| 2 | Bộ lọc Năm học (Từ năm \- Đến năm) | Dropdown (Range) | Chỉ hiển thị tối đa các năm học có dữ liệu trong DB | Có | Có | Mặc định lấy dữ liệu khoảng 3 năm học gần nhất |

### **1.1.4. US 1.1.1.4 — Cảnh báo tiêu chí sắp đến hạn hoặc bị đánh giá "Không đạt"  **

*Là Hiệu trưởng, tôi muốn được cảnh báo các tiêu chí sắp đến hạn chót báo cáo hoặc đang bị cấp trên đánh giá "Không đạt" để kịp thời xử lý.*

***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Kế hoạch tự đánh giá có Ngày kết thúc thu thập dữ liệu còn ≤ 3 ngày và còn tiêu chí chưa hoàn thành | Người dùng đăng nhập vào hệ thống | Hệ thống hiển thị tín hiệu cảnh báo (màu đỏ) trên giao diện chính kèm số lượng tiêu chí chưa hoàn thành |
| AC2 | Có tiêu chí bị cấp trên (Thẩm định) đánh giá "Không đạt" | Người dùng truy cập trang chủ | Hệ thống hiển thị danh sách các tiêu chí "Không đạt" kèm liên kết đến trang chi tiết |
| AC3 | Không có tiêu chí nào sắp hết hạn và không có tiêu chí "Không đạt" | Người dùng truy cập trang chủ | Hệ thống không hiển thị tín hiệu cảnh báo |
| AC4 | Kế hoạch đã quá hạn (Ngày kết thúc đã qua) nhưng vẫn còn tiêu chí chưa hoàn thành | Người dùng truy cập trang chủ | Hệ thống hiển thị cảnh báo ở mức "quá hạn" (khác màu/nhãn so với "sắp hết hạn") |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Badge cảnh báo trên header | Badge/Icon | Không | Không | Có | Hiển thị số lượng cảnh báo đang có |
| 2 | Danh sách tiêu chí cảnh báo | List | Không | Không | Có | Liệt kê tiêu chí sắp hết hạn / Không đạt kèm link chi tiết |

***c. Business Rules***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| :---- | :---- | :---- | :---- |
| BR1 | (Ngày kết thúc − ngày hiện tại) ≤ 3 ngày | Kích hoạt cảnh báo "sắp hết hạn" |  |
| BR2 | Ngày hiện tại \> Ngày kết thúc | Kích hoạt cảnh báo "quá hạn" |  |
| BR3 | Tiêu chí có kết quả Thẩm định \= Không đạt | Đưa vào danh sách cảnh báo "Không đạt" | Trạng thái Thẩm định lấy từ chức năng Thẩm định (ngoài phạm vi module này) |

## **1.2. Epic 1.2: Xem sơ đồ trực quan và tài liệu nghiệp vụ**

### **1.2.1. US 1.2.1.1 — Xem quy trình đánh giá và tài liệu liên quan  **

*Là người dùng hệ thống, tôi muốn xem quy trình đánh giá thông qua sơ đồ trực quan và các tài liệu liên quan, để tôi nắm rõ hơn về yêu cầu nghiệp vụ và cách sử dụng hệ thống mà không cần người hỗ trợ trực tiếp.*

***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Người dùng đã đăng nhập hệ thống, truy cập mục Sơ đồ & tài liệu nghiệp vụ | Hệ thống tải hoàn tất trang | Hiển thị sơ đồ flow-chart trực quan mô tả quy trình đánh giá, kèm danh sách tài liệu hướng dẫn liên quan |
| AC2 | Người dùng đang xem sơ đồ flow-chart | Người dùng click vào một bước (node) trên sơ đồ | Hệ thống hiển thị popup/panel giải thích chi tiết nội dung của bước đó |
| AC3 | Hệ thống chưa được cấu hình sơ đồ hoặc tài liệu cho quy trình hiện tại | Người dùng truy cập màn hình này | Hệ thống hiển thị thông báo "Chưa có tài liệu hướng dẫn cho quy trình này" thay vì màn hình trắng hoặc lỗi |
| AC4 | Tài liệu liên quan có định dạng PDF hoặc hình ảnh | Người dùng bấm vào tài liệu trong danh sách | Hệ thống mở/tải tài liệu tương ứng (tab mới hoặc modal xem trước) mà không rời khỏi ngữ cảnh sơ đồ hiện tại |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Sơ đồ flow-chart quy trình | Diagram/Flowchart | Không | Không | Có | Có thể click vào từng node để xem giải thích chi tiết từng bước |
| 2 | Danh sách tài liệu hướng dẫn liên quan | List | Không | Không | Có | Liệt kê tài liệu liên quan kèm link xem/tải |

***c. Business Rules***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| :---- | :---- | :---- | :---- |
| BR1 | Luôn | Nội dung sơ đồ và tài liệu hướng dẫn do quản trị viên hệ thống cấu hình sẵn; người dùng cấp trường chỉ có quyền xem (read-only) |  |
| BR2 | Sơ đồ/tài liệu được quản trị viên cập nhật | Hệ thống luôn hiển thị phiên bản mới nhất khi người dùng mở lại trang, không lưu cache phiên bản cũ |  |
| BR3 | Một bước trên sơ đồ chưa được cấu hình nội dung giải thích | Hệ thống hiển thị "Chưa có nội dung giải thích cho bước này" | Tránh hiển thị popup trống gây hiểu nhầm |

# **2\. Theme 2: Quản lý hội đồng và Kế hoạch tự đánh giá**

## **2.1. Epic 2.1: Thành lập Hội đồng Tự đánh giá**

### **US 2.1.1.1 — Thành lập Hội đồng Tự đánh giá**

*Là một Hiệu trưởng, tôi muốn thành lập Hội đồng Tự đánh giá của trường, để có thể quản lý tập trung danh sách nhân sự tham gia đánh giá theo từng đợt.*

***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Danh sách nhân sự đã được đồng bộ từ vnEdu | Người dùng tạo mới Hội đồng và chọn Chủ tịch, Thư ký, các thành viên từ danh sách | Hệ thống lưu Hội đồng thành công và hiển thị trong danh sách Hội đồng theo đợt đánh giá |
| AC2 | Người dùng tạo Hội đồng nhưng chưa chọn Chủ tịch | Người dùng bấm Lưu | Hệ thống báo lỗi "Vui lòng chọn Chủ tịch Hội đồng" và không lưu dữ liệu |
| AC3 | Người dùng chọn 1 người vừa làm Chủ tịch vừa làm Thư ký trong cùng Hội đồng | Người dùng bấm Lưu | Hệ thống báo lỗi "Một người không thể giữ 2 vai trò trong cùng Hội đồng" |
| AC4 | Danh sách nhân sự vnEdu chưa được đồng bộ | Người dùng mở màn hình tạo Hội đồng | Hệ thống hiển thị danh sách trống kèm hướng dẫn thực hiện đồng bộ trước (liên kết US 5.1.1.1) |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Tên Hội đồng / Đợt đánh giá | Text/Select | Không rỗng | Có | Có | Tên Hội đồng gắn theo đợt đánh giá |
| 2 | Dropdown chọn Chủ tịch | Dropdown | Chọn từ DS nhân sự đã đồng bộ | Có | Có |  |
| 3 | Dropdown chọn Thư ký | Dropdown | Chọn từ DS nhân sự đã đồng bộ, khác Chủ tịch | Có | Có |  |
| 4 | Multi-select chọn thành viên | Multi-select | Chọn từ DS nhân sự đã đồng bộ | Có | Có | Có thể chọn nhiều thành viên |

***c. Business Rules***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| :---- | :---- | :---- | :---- |
| BR1 | Mỗi Hội đồng chỉ có đúng 1 Chủ tịch và 1 Thư ký; một người không được giữ đồng thời 2 vai trò trong cùng Hội đồng |  |  |
| BR2 | Thành viên chỉ được chọn từ danh sách nhân sự đã đồng bộ (US 5.1.1.1) |  |  |

### **US 2.1.1.2 — Phân công thành viên phụ trách tiêu chuẩn**

*Là một Hiệu trưởng, tôi muốn phân công các thành viên trong hội đồng phụ trách từng tiêu chuẩn cụ thể, để công việc và trách nhiệm được phân bổ rõ ràng, tránh chồng chéo.*  
***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Hội đồng đã được thành lập với danh sách thành viên | Người dùng gán 1 thành viên phụ trách 1 tiêu chuẩn cụ thể trên giao diện ma trận/cây | Hệ thống lưu phân công và hiển thị tên thành viên cạnh tiêu chuẩn tương ứng |
| AC2 | Người dùng cố gán phân công cho 1 người không thuộc danh sách thành viên Hội đồng | Người dùng thực hiện gán | Hệ thống không cho phép chọn người đó (không xuất hiện trong danh sách chọn) |
| AC3 | Một tiêu chí chưa được phân công cho bất kỳ ai. | Hệ thống hiển thị danh sách tổng hợp. | Hệ thống đánh dấu rõ (vd. highlight/nhãn "Chưa phân công") để dễ nhận biết |
| AC4 | Tiêu chuẩn đã có người phụ trách | Người dùng gán lại cho người khác | Hệ thống ghi đè phân công cũ và lưu người phụ trách mới |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Ma trận Thành viên × Tiêu chuẩn | Matrix/Table | Không | Có | Có | Ô giao giữa hàng Thành viên và cột Tiêu chuẩn |
| 2 | Ô chọn/gán phân công | Checkbox/Select | Không | Có | Không | Đánh dấu thành viên phụ trách tiêu chuẩn tương ứng |

***c. Business Rules***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| :---- | :---- | :---- | :---- |
| BR1 | Một tiêu chuẩn có thể có nhiều người phụ trách; một người có thể phụ trách nhiều tiêu chuẩn (quan hệ nhiều-nhiều) |  |  |
| BR2 | Chỉ thành viên thuộc Hội đồng mới được phép gán phân công |  |  |

### **US 2.1.1.3 — Bảng theo dõi tiến độ theo thành viên**

*Là một Chủ tịch Hội đồng, tôi muốn xem bảng theo dõi tiến độ tự đánh giá của từng thành viên theo tiêu chuẩn được giao, để tôi đôn đốc đúng người đúng việc.*  
***a. Acceptance Criteria (bắt buộc)***  
*Given / When / Then — phủ happy path, negative và edge case.*

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Các thành viên đã được phân công tiêu chuẩn phụ trách | Người dùng (Chủ tịch) mở màn hình theo dõi tiến độ | Hệ thống hiển thị bảng/thanh tiến độ % hoàn thành theo từng thành viên, tính trên các tiêu chí thuộc tiêu chuẩn được giao |
| AC2 | Một thành viên chưa được phân công tiêu chuẩn nào | Người dùng xem bảng tiến độ | Dòng của thành viên đó hiển thị "Chưa được phân công" thay vì 0% gây hiểu nhầm |
| AC3 | Người dùng không phải là Chủ tịch Hội đồng | Người dùng cố truy cập màn hình này | Hệ thống từ chối truy cập |
| AC4 | Một thành viên phụ trách nhiều tiêu chuẩn với tiến độ khác nhau | Người dùng xem bảng tiến độ | Hệ thống hiển thị % tổng hợp trung bình, đồng thời cho phép mở rộng xem chi tiết từng tiêu chuẩn |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Bảng danh sách thành viên \+ progress bar | Table \+ Progress bar | Không | Không | Có | Hiển thị % tiến độ theo từng thành viên |
| 2 | Nút mở rộng chi tiết | Button/Expand | Không | Không | Không | Xem chi tiết tiến độ theo từng tiêu chuẩn của thành viên |

 ***c.  Business Rules***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| :---- | :---- | :---- | :---- |
| BR1 | Luôn | % tiến độ thành viên \= số tiêu chí đã hoàn thành / tổng tiêu chí thuộc các tiêu chuẩn được giao cho thành viên đó |  |

## **2.2. Epic 2.2: Kế hoạch Tự đánh giá**

### **US 2.2.1.1 — Khởi tạo kế hoạch tự đánh giá**

*Là một Cán bộ phụ trách, tôi muốn khởi tạo kế hoạch tự đánh giá kiểm định, để thiết lập khung thời gian triển khai đo lường kiểm định trong toàn trường.*  
***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Cán bộ phụ trách điền đầy đủ thông tin biểu mẫu kế hoạch hợp lệ | Người dùng bấm Lưu | Hệ thống tạo kế hoạch mới với trạng thái mặc định "Dự thảo", hiển thị nút chức năng Xem/ Sửa/ Xóa. |
| AC2 | Người dùng nhập Ngày kết thúc trước Ngày bắt đầu | Người dùng bấm Lưu | Hệ thống báo lỗi "Ngày kết thúc phải sau Ngày bắt đầu" và không lưu |
| AC3 | Người dùng bỏ trống Tên kế hoạch | Người dùng bấm Lưu | Hệ thống báo lỗi trường bắt buộc và giữ nguyên form để tôi bổ sung |
| AC4 | Kế hoạch đã chuyển sang trạng thái 'Đang triển khai' hoặc 'Đã nộp' | Người dùng cố Sửa hoặc Xóa kế hoạch | Hệ thống vô hiệu hóa các nút này (hoặc ẩn), chặn mọi hành vi chỉnh sửa thông tin khung thời gian và hiển thị cảnh báo lỗi nếu gọi API trực tiếp |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Tên kế hoạch | Text | Bắt buộc, không rỗng | Có | Có | Tên kế hoạch tự đánh giá DTI |
| 2 | Năm đánh giá | Number/ Select | Bắt buộc, là năm hợp lệ | Có | Có |  |
| 3 | Ngày bắt đầu | Date | Bắt buộc | Có | Có |  |
| 4 | Ngày kết thúc | Date | Bắt buộc, phải sau Ngày bắt đầu | Có | Có | Ngày kết thúc thu thập dữ liệu |
| 5 | Trạng thái | Dropdown  | Không | Không | Có | Mặc định \= Dự thảo khi tạo mới |

***c. Business Rules***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| :---- | :---- | :---- | :---- |
| BR1 | Chỉ được phép Sửa/Xóa kế hoạch khi trạng thái \= Dự thảo |  |  |
| BR2 | Ngày kết thúc phải sau Ngày bắt đầu |  |  |

***d. State Transitions***

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) | Vai trò được phép |
| :---- | :---- | :---- | :---- | :---- |
| Dự thảo | Kích hoạt kế hoạch | Đang triển khai | Trong khoảng Ngày bắt đầu – Ngày kết thúc | Cán bộ phụ trách |
| Đang triển khai | Hết hạn / đóng thủ công | Hoàn thành | Ngày hiện tại \> Ngày kết thúc hoặc được đóng thủ công | Cán bộ phụ trách |
| Dự thảo | Xóa | (Đã xóa) | Chỉ áp dụng khi trạng thái \= Dự thảo | Cán bộ phụ trách |

# **3\. Theme 3: Quản lý tự đánh giá**

## **3.1. Epic 3.1: Thực hiện tự đánh giá**

### **US 3.1.1.1 — Thực hiện tự đánh giá theo cấu trúc bộ tiêu chí**

*Là một Cán bộ phụ trách, tôi muốn thực hiện tự đánh giá theo đúng cấu trúc bộ tiêu chí của Bộ Giáo dục và Đào tạo, để kết quả đánh giá đảm bảo tính hợp lệ pháp lý.*

***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Cán bộ phụ trách truy cập phân hệ thực hiện tự đánh giá | Người dùng mở màn hình tự đánh giá | Giao diện hiển thị đúng cấu trúc phân cấp hình cây chuẩn của Bộ GD&ĐT gồm các mục: Tiêu chuẩn \-\> Tiêu chí \-\> Chỉ số |
| AC2 | Cấu hình Bộ tiêu chí chưa được nạp hoặc lỗi đồng bộ | Người dùng mở màn hình tự đánh giá | Hệ thống hiển thị thông báo lỗi cấu hình, không hiển thị cây rỗng gây hiểu nhầm là đã hoàn thành |
| AC3 | Người dùng chỉ được phân công phụ trách một số tiêu chuẩn (US 2.1.1.2) | Người dùng mở cây tiêu chí | Người dùng chỉ chỉnh sửa được các tiêu chuẩn được giao; các tiêu chuẩn khác hiển thị dạng chỉ xem (read-only) |
| AC4 | Người dùng nhập điểm cho 1 chỉ số | Nhập giá trị lớn hơn Điểm tối đa của chỉ số đó | Hệ thống chặn nhập, hiển thị lỗi "Điểm không được vượt quá \[X điểm tối đa\]", tự giới hạn về giá trị hợp lệ gần nhất |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Cây tiêu chí (tree-view) | Tree | Không | Có (tùy phân công) | Có | Tiêu chuẩn \> Tiêu chí \> Chỉ số |
| 2 | Điểm tối đa | Number  | Lấy từ cấu hình Bộ tiêu chí, không cho sửa | Không | Có | Hiển thị cố định cạnh ô nhập điểm, làm mốc tham chiếu |
| 3 | Điểm tự đánh giá | Number input | Bắt buộc nhập; ≥ 0; ≤ Điểm tối đa của dòng đó; cho phép số thập phân nếu cấu hình cho phép (VD 0.5) | Có | Có | Người dùng nhập trực tiếp điểm tự chấm cho chỉ số  |

***c. Business Rules***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| :---- | :---- | :---- | :---- |
| BR1 | Cấu trúc Bộ tiêu chí lấy nguyên trạng từ cấu hình hệ thống; người dùng không được thêm/sửa/xóa node |  |  |
| BR2 | Người dùng chỉ chỉnh sửa được các tiêu chuẩn thuộc phạm vi được phân công (US 2.1.1.2) |  |  |
| BR3 | Chỉ số KHÔNG có nhãn "Điều kiện bắt buộc"  | Đạt nếu Điểm đạt được ≥ 70% Điểm tối đa của chỉ số; ngược lại Không đạt | Ngưỡng 70% là giả định \- cần BA xác nhận chính thức |
| BR4 | Chỉ số CÓ nhãn "Điều kiện bắt buộc" | Đạt chỉ khi Điểm đạt được \= 100% Điểm tối đa; bất kỳ giá trị thấp hơn đều tính Không đạt |  |

### **US 3.1.1.2 — Tự động tính tổng điểm và xếp loại mức độ**

*Là một Cán bộ phụ trách, tôi muốn hệ thống tự động tính toán tổng điểm và xếp loại mức độ chuyển đổi số của trường ngay sau khi nhập liệu, để giảm sai sót tính toán thủ công.*  
***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Tất cả chỉ số đã được nhập điểm | Người dùng lưu tiêu chí cuối cùng | Hệ thống tự động tính tổng điểm và hiển thị mức xếp loại (Mức 1-4) tương ứng ngay lập tức |
| AC2 | Tổng điểm đã được tính trước đó | Người dùng thay đổi điểm của 1 chỉ số bất kỳ khiến badge chuyển từ Đạt sang Không đạt | Hệ thống tính lại tổng điểm và mức xếp loại ngay, không cần thao tác thủ công |
| AC3 | Còn tiêu chí chưa được chấm | Người dùng xem mức xếp loại | Hệ thống hiển thị trạng thái "Chưa đủ dữ liệu để xếp loại" thay vì đưa ra kết quả sai lệch |

***b. Business Rules / Decision Table***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) |
| :---: | ----- | ----- |
| BR1  | Quy tắc cộng điểm chỉ số | Điểm của một Tiêu chí \= tổng **Điểm đạt được** (giá trị người dùng nhập trực tiếp) của các Chỉ số con thuộc tiêu chí đó — không còn tính theo nhị phân Đạt=full điểm/Không đạt=0 như trước |
| BR2 | Thuật toán xếp loại mức độ DTI trường học | Mức 1: Tổng điểm \>= 50% điểm tối đa.Mức 2: Tổng điểm \>= 70% điểm tối đa và    không có tiêu chí cốt lõi nào bị 0 điểm.Mức 3: Tổng điểm \>= 85% điểm tối đa.Mức 4: Tổng điểm \>= 95% điểm tối đa. |

*Ghi chú: Ngưỡng % nêu trên là giả định để minh họa cấu trúc luật — cần BA xác nhận lại số liệu chính xác theo quy định hiện hành của Bộ GD&ĐT trước khi triển khai.*

### **US 3.1.1.3 — Hướng dẫn chi tiết** 

*Là cán bộ phụ trách, tôi muốn xem các hướng dẫn chi tiết đính kèm ngay tại mỗi tiêu chí trong quá trình tự đánh giá, để tôi hiểu rõ cách chấm điểm mà không bị sai lệch so với yêu cầu.*  
***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Tiêu chí có nội dung hướng dẫn được cấu hình sẵn | Người dùng hover/click vào icon hướng dẫn cạnh tiêu chí | Hệ thống hiển thị tooltip/popup nội dung hướng dẫn chấm điểm cho tiêu chí đó |
| AC2 | Tiêu chí chưa có nội dung hướng dẫn | Người dùng click icon hướng dẫn | Hệ thống hiển thị "Chưa có hướng dẫn cho tiêu chí này" thay vì popup trống |
| AC3 | Người dùng đang xem tooltip của một tiêu chí | Người dùng click sang tiêu chí khác | Tooltip cũ tự động đóng, không che khuất nội dung tiêu chí mới |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Icon hướng dẫn | Icon | Không | Không | Không | Đặt cạnh mỗi tiêu chí trên cây |
| 2 | Tooltip/popup nội dung | Tooltip/Popup | Không | Không | Không | Hiển thị nội dung hướng dẫn khi hover/click icon |

### **US 3.1.1.4 — Nhập nhận xét điểm mạnh/điểm yếu**

*Là một Cán bộ phụ trách, tôi muốn nhập nhận xét mô tả điểm mạnh và điểm yếu cho từng tiêu chí, để báo cáo tự đánh giá phản ánh đúng thực trạng theo yêu cầu của Bộ GD&ĐT.*  
***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Người dùng đang ở một tiêu chí | Người dùng nhập nội dung vào ô nhận xét điểm mạnh và điểm yếu rồi bấm Lưu | Hệ thống lưu nội dung và hiển thị lại đúng khi Người dùng mở lại tiêu chí đó |
| AC2 | Người dùng nhập nội dung nhận xét vượt quá giới hạn ký tự cho phép (2.000 ký tự) | Người dùng bấm Lưu | Hệ thống báo lỗi vượt giới hạn, không lưu, và hiển thị số ký tự còn lại |
| AC3 | Chỉ số có badge kết quả tự động \= "Đạt" (Điểm đạt được đủ ngưỡng) và Người dùng không nhập nhận xét | Người dùng bấm Lưu | Hệ thống vẫn cho phép lưu \- nhận xét không bắt buộc khi badge \= Đạt |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Ô nhập điểm mạnh | Rich text | Tối đa 2.000 ký tự, không bắt buộc với "Đạt" | Có | Không (Đạt) / Có (Không đạt) |  |
| 2 | Ô nhập điểm yếu | Rich text | Tối đa 2.000 ký tự | Có | Không (Đạt) / Có (Không đạt) |  |

### **US 3.1.1.5 — Nhập đề xuất giải pháp cải thiện cho tiêu chí chưa đạt**

*Là một Cán bộ phụ trách, tôi muốn nhập đề xuất giải pháp cải thiện cho từng tiêu chí chưa đạt, để báo cáo có đầy đủ phần kế hoạch cải tiến chất lượng.*  
***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Cán bộ phụ trách nhập điểm khiến badge kết quả tự động chuyển thành "Không đạt" | Badge cập nhật | Hệ thống hiển thị thêm ô nhập "Đề xuất giải pháp cải thiện" ngay dưới phần điểm |
| AC2 | Cán bộ phụ trách sửa điểm khiến badge chuyển lại thành "Đạt" | Badge cập nhật | Hệ thống KHÔNG hiển thị ô đề xuất giải pháp |
| AC3 | Tiêu chí "Không đạt" nhưng Người dùng để trống ô đề xuất giải pháp | Người dùng cố gửi báo cáo  | Hệ thống chặn gửi và yêu cầu bổ sung đề xuất cho tất cả tiêu chí "Không đạt" |
| AC4 | Tiêu chí đã có đề xuất giải pháp và Người dùng đổi trạng thái sang "Đạt" | Người dùng lưu lại | Hệ thống ẩn ô đề xuất khỏi giao diện nhưng vẫn giữ lại dữ liệu đã nhập trước đó (không xóa) |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Ô nhập đề xuất giải pháp | Rich text | Bắt buộc khi trạng thái \= Không đạt | Có | Có (khi Không đạt) | Hiển thị có điều kiện, ngay dưới phần đánh giá tiêu chí |

***c. Business Rules***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| :---- | :---- | :---- | :---- |
| BR1 | Badge kết quả tự động \= Không đạt | Hiển thị ô đề xuất giải pháp và bắt buộc nhập |  |
| BR2 | Badge kết quả tự động \= Đạt | Ẩn ô đề xuất giải pháp trên giao diện, không xóa dữ liệu cũ nếu có |  |

## **3.2. Epic 3.2: Gửi báo cáo**

### **US 3.2.1.1 — Phê duyệt tự đánh giá**

*Là một Hiệu trưởng, tôi muốn phê duyệt từng tiêu chuẩn đánh giá của các thành viên trước khi tổng hợp vào báo cáo chính thức, để báo cáo được đầy đủ và chính xác nhất.*  
***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Hiệu trưởng đang ở giao diện bảng danh sách phê duyệt các tiêu chuẩn tự đánh giá DTI.  | Hiệu trưởng nhấn vào nút **"Phê duyệt"** (màu xanh dương) tại dòng của một Tiêu chuẩn cụ thể. | Hệ thống cập nhật trạng thái của Tiêu chuẩn đó thành "Đã duyệt", bôi xanh nhãn trạng thái, đồng thời khóa cứng toàn bộ điểm số, minh chứng của tiêu chuẩn này (Giáo viên phụ trách không thể sửa đổi). Hệ thống hiển thị thông báo: *"Phê duyệt tiêu chuẩn thành công"* |
| AC2 | Hiệu trưởng xem dữ liệu tự chấm của một tiêu chuẩn nhưng phát hiện nội dung chưa đạt hoặc thiếu minh chứng. | Hiệu trưởng nhấn nút **"Yêu cầu chỉnh sửa"** (màu đỏ) tại dòng tiêu chuẩn đó. | Hệ thống hiển thị một pop-up/màn hình phụ bắt buộc nhập lý do từ chối. Sau khi bấm xác nhận, trạng thái tiêu chuẩn chuyển về "Từ chối duyệt" (bôi đỏ), mở lại quyền chỉnh sửa cho thành viên phụ trách và gửi thông báo cho họ. |

***b. Business Rules***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| :---- | :---- | :---- | :---- |
| BR1 | Chỉ Hiệu trưởng có quyền phê duyệt/gửi báo cáo |  |  |
| BR2 | Điều kiện gửi: 100% tiêu chí được tính điểm và mọi tiêu chí Không đạt đã có đề xuất giải pháp |  |  |

***c. State Transitions***

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (Điều kiện) | Vai trò được phép |
| :---: | :---: | :---: | ----- | :---: |
| Đang triển khai | Bấm gửi báo cáo chính thức | Đã nộp lên cấp trên | Hợp lệ toàn bộ dữ liệu bắt buộc | Hiệu trưởng |
| Đã nộp lên cấp trên | Phòng/Sở GD&ĐT trả lại | Yêu cầu chỉnh sửa | Có văn bản/lý do trả lại từ Phòng/ Sở | Hệ thống ngoài |

### **US 3.2.1.2 — Phê duyệt và gửi báo cáo**

*Là Hiệu trưởng, tôi muốn phê duyệt kết quả và gửi báo cáo tự đánh giá lên cơ quan quản lý (Phòng/Sở GD&ĐT) trực tiếp qua hệ thống, để hoàn tất chu kỳ kiểm định của trường.*

***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Hiệu trưởng kiểm tra bản dự thảo báo cáo  | Người dùng (Hiệu trưởng) bấm "Phê duyệt & Gửi báo cáo" | Hệ thống khóa toàn bộ dữ liệu tự đánh giá (không cho sửa), gửi báo cáo tới cơ quan quản lý và chuyển trạng thái báo cáo sang "Đã gửi" |
| AC2 | Còn tiêu chí chưa hoàn thành nhập liệu | Người dùng bấm "Phê duyệt & Gửi báo cáo" | Hệ thống chặn thao tác và liệt kê danh sách tiêu chí còn thiếu |
| AC3 | Người dùng không phải là Hiệu trưởng | Người dùng cố thực hiện phê duyệt/gửi báo cáo | Hệ thống từ chối thao tác |
| AC4 | Báo cáo đã ở trạng thái "Đã gửi" | Người dùng (hoặc người khác) cố bấm gửi lại | Hệ thống chặn và thông báo báo cáo đã được gửi trước đó |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Bảng Danh sách tiêu chuẩn | Table / Grid | Hiển thị nội dung các tiêu chí đánh giá | Không |  | Danh sách động tổng hợp các tiêu chuẩn của trường. |
| 2 | Nút "Phê duyệt" | Button | Chỉ hiển thị khi trạng thái là "Chờ duyệt"  (màu xanh lá) | Có |  | Kích hoạt hành động duyệt nhanh tiêu chuẩn. |
| 3 | Nút "Yêu cầu chỉnh sửa" | Button | Chỉ hiển thị khi trạng thái là "Chờ duyệt" (Icon màu đỏ) | Có |  | Kích hoạt pop-up nhập lý do trả về. |
| 4 | Pop-up Lý do từ chối | Modal /Dialog | Hiển thị khi bấm nút "Yêu cầu chỉnh sửa" | Có |  | Chứa ô nhập văn bản lý do. |
| 5 | Ô nhập lý do từ chối | Text Area | Tối đa 500 ký tự | Có | Có | Trường bắt buộc phải nhập dữ liệu trên Pop-up để bấm Xác nhận. |

***c. Business Rules***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| :---- | :---- | :---- | :---- |
| BR1 | Nhà trường vẫn còn ít nhất 01 Tiêu chuẩn nằm ở trạng thái "Đang đánh giá" hoặc "Chờ duyệt". | Hệ thống khóa chức năng (bôi xám) nút "Gửi báo cáo lên cấp trên" tại màn hình kết xuất báo cáo tổng thể. | Đảm bảo báo cáo tổng thể chỉ được gửi đi khi đã được Hiệu trưởng thông qua 100%. |

***d. State Transitions***

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (Điều kiện) | Vai trò được phép |
| ----- | ----- | ----- | ----- | ----- |
| Chờ duyệt | Hiệu trưởng nhấn "Duyệt" | Đã duyệt | Không | Hiệu trưởng |
| Đã nộp lên cấp trên | Hiệu trưởng nhấn "Yêu cầu chỉnh sửa" | Từ chối duyệt | Bắt buộc phải nhập văn bản vào ô "Yêu cầu chỉnh sửa" | Hiệu trưởng |
| Từ chối duyệt | Giáo viên sửa xong và ấn "Gửi duyệt lại" | Chờ duyệt | Phải có hành động cập nhật dữ liệu tiêu chuẩn | Giáo viên phụ trách |

### **US 3.2.1.3 — Thu hồi báo cáo tự đánh giá đã gửi**

*Là Hiệu trưởng, tôi muốn thu hồi báo cáo tự đánh giá đã gửi khi Phòng/Sở chưa duyệt, để tôi có thể sửa lại thông tin sai sót phát hiện sau khi gửi mà không phải chờ bị trả về.*

***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Báo cáo đang ở trạng thái "Chờ duyệt" và Phòng/Sở chưa xử lý  | Hiệu trưởng bấm "Thu hồi báo cáo" và xác nhận | Hệ thống chuyển trạng thái báo cáo về "Dự thảo" và mở khóa toàn bộ dữ liệu liên quan để chỉnh sửa lại |
| AC2 | Báo cáo đã được Phòng/Sở xử lý (Đã duyệt hoặc đã yêu cầu bổ sung) | Hiệu trưởng cố thực hiện thu hồi | Hệ thống không cho phép, hiển thị thông báo "Báo cáo đã được xử lý, không thể thu hồi" |
| AC3 | Hiệu trưởng vừa thu hồi báo cáo thành công | Người dùng xem lại Lịch sử chỉnh sửa (US 4.1.1.6) | Hệ thống đã ghi nhận hành động "Thu hồi báo cáo" vào nhật ký (audit log) |

***b. Business Rules***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| :---- | :---- | :---- | :---- |
| BR1 | Chỉ Hiệu trưởng mới có quyền thu hồi báo cáo | Chặn thao tác nếu người dùng khác cố thực hiện | Có thể cân nhắc mở rộng cho Quản trị viên nếu quy chế trường cho phép |
| BR2 | Trạng thái báo cáo khác "Chờ duyệt" | Không cho phép thu hồi |  |

# 

# **4\. Theme 4: Quản lý minh chứng**

## **4.1. Epic 4.1: Quản lý tài liệu minh chứng**

### **US 4.1.1.1 — Tải lên tài liệu minh chứng**

*Là cán bộ phụ trách, tôi muốn tải lên các tài liệu minh chứng của đơn vị vào hệ thống, để lưu trữ và số hóa toàn bộ hồ sơ mà không lo thất lạc bản cứng.*

***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Người dùng chọn 1 file định dạng PDF/DOCX/XLSX/JPG/PNG với dung lượng hợp lệ | Người dùng bấm Tải lên | Hệ thống tải tệp lên thành công, mã hóa tên file chống trùng lập trên server, hiển thị tệp trong danh sách minh chứng kèm dung lượng và ngày tải |
| AC2 | Người dùng chọn file định dạng không được hỗ trợ (vd. .exe, .zip) | Người dùng bấm Tải lên | Hệ thống báo lỗi "Định dạng file không được hỗ trợ" và không tải lên |
| AC3 | File Người dùng chọn vượt quá giới hạn dung lượng cho phép (đề xuất 25MB — cần BA xác nhận ngưỡng chính thức) | Người dùng bấm Tải lên | Hệ thống báo lỗi vượt dung lượng và không tải lên |
| AC4 | Người dùng chọn nhiều file cùng lúc để tải lên, trong đó có 1 file lỗi định dạng/dung lượng | Người dùng bấm Tải lên | Hệ thống vẫn tải lên thành công các file hợp lệ và báo rõ file nào bị lỗi kèm lý do |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Vùng kéo-thả/chọn file | File upload | Định dạng PDF/DOCX/XLSX/JPG/PNG, tối đa 25MB/file | Có | Có |  |
| 2 | Danh sách file đã tải | List | Không | Có (xóa) | Không | Hiển thị tên file, dung lượng, ngày tải lên |

***c. Business Rules***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| :---- | :---- | :---- | :---- |
| BR1 | Định dạng cho phép: PDF, DOCX, XLSX, JPG, PNG | Thời gian tải lên và lưu trữ hoàn tất \< 3 giây đối với file dung lượng trung bình (5MB) trong điều kiện mạng ổn định. |  |
| BR2 | Dung lượng tối đa mỗi file: 25MB (đề xuất \- cần BA xác nhận) |  |  |

### **US 4.1.1.2 — Tìm kiếm minh chứng**

*Là một Cán bộ phụ trách, tôi muốn tìm kiếm minh chứng theo từ khóa, tiêu chuẩn, tiêu chí hoặc năm học, để tra cứu nhanh tài liệu.*  
***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Hệ thống có sẵn dữ liệu minh chứng | Người dùng nhập từ khóa và/hoặc chọn bộ lọc (tiêu chuẩn, tiêu chí, năm học) | Hệ thống trả về danh sách minh chứng khớp với điều kiện tìm kiếm với điều kiện lọc trong thời gian dưới 1 giây. |
| AC2 | Từ khóa/bộ lọc không khớp với minh chứng nào | Người dùng tìm kiếm | Hệ thống hiển thị "Không tìm thấy kết quả phù hợp" thay vì để trắng màn hình |
| AC3 | Người dùng chọn đồng thời tiêu chuẩn \+ tiêu chí \+ năm học | Người dùng tìm kiếm | Hệ thống áp dụng điều kiện AND giữa các bộ lọc (kết quả phải thỏa tất cả điều kiện đã chọn) |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Ô nhập từ khóa | Text | Không | Có | Không |  |
| 2 | Dropdown Tiêu chuẩn | Dropdown | Không | Có | Không |  |
| 3 | Dropdown Tiêu chí | Dropdown | Phụ thuộc Tiêu chuẩn đã chọn | Có | Không |  |
| 4 | Dropdown Năm học | Dropdown | Không | Có | Không |  |
| 5 | Danh sách kết quả | List/ Table | Không | Không | Không |  |

### **US 4.1.1.3 — Danh sách thống kê minh chứng còn thiếu**

*Là cán bộ phụ trách, tôi muốn xem danh sách thống kê các minh chứng còn thiếu theo từng chỉ số chưa đạt hoặc chưa có minh chứng, để biết cần bổ sung tài liệu gì.*  
***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Có tiêu chí ở trạng thái "Không đạt" hoặc chưa gắn minh chứng nào | Người dùng mở màn hình thống kê minh chứng thiếu | Hệ thống liệt kê danh sách các tiêu chí này kèm bộ lọc theo tiêu chuẩn |
| AC2 | Tất cả tiêu chí đều đã có minh chứng đầy đủ | Người dùng mở màn hình | Hệ thống hiển thị "Không có tiêu chí thiếu minh chứng" thay vì danh sách trống không rõ nghĩa |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Bảng danh sách tiêu chí thiếu minh chứng | Table | Không | Không | Có |  |
| 2 | Bộ lọc theo tiêu chuẩn | Dropdown | Không | Có | Không |  |

***c. Business Rules***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| :---- | :---- | :---- | :---- |
| BR1 | Tiêu chí được xem là "thiếu minh chứng" khi số minh chứng gắn với tiêu chí \= 0 |  |  |

### **US 4.1.1.4 — Gắn minh chứng vào tiêu chí (tái sử dụng)**

*Là cán bộ phụ trách, tôi muốn sử dụng các tài liệu minh chứng đã tải lên vào các tiêu chí tương ứng trong biểu mẫu tự đánh giá, để làm minh chứng cho điểm số trường đã chấm.*  
***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Người dùng đã tải lên minh chứng | Người dùng chọn một hoặc nhiều tiêu chí để gắn minh chứng đó vào | Hệ thống lưu liên kết và hiển thị minh chứng tại các tiêu chí đã chọn |
| AC2 | Một minh chứng đã được gắn cho tiêu chí A | Người dùng gắn thêm minh chứng đó cho tiêu chí B | Hệ thống cho phép và minh chứng xuất hiện ở cả 2 tiêu chí, không nhân bản file vật lý |
| AC3 | Minh chứng đang được gắn cho ít nhất 1 tiêu chí | Người dùng xóa minh chứng gốc | Hệ thống cảnh báo minh chứng đang được sử dụng tại \[n\] tiêu chí và yêu cầu xác nhận trước khi xóa |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Nút "Gắn minh chứng" tại mỗi tiêu chí | Button | Không | Không | Không |  |
| 2 | Modal chọn minh chứng có sẵn/tải mới | Modal \+ list | Không | Có | Có |  |

***c. Business Rules***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| :---- | :---- | :---- | :---- |
| BR1 | Quan hệ minh chứng – tiêu chí là nhiều-nhiều (1 minh chứng có thể gắn nhiều tiêu chí, 1 tiêu chí có thể có nhiều minh chứng) |  |  |

### **US 4.1.1.5 — Phân quyền truy cập tài liệu minh chứng theo vai trò**

*Là một Hiệu trưởng, tôi muốn phân quyền truy cập tài liệu minh chứng theo vai trò (thành viên hội đồng chỉ xem phần được phân công), để tài liệu nội bộ không bị truy cập trái thẩm quyền.*  
***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Thành viên hội đồng chỉ được phân công phụ trách một số tiêu chuẩn | Họ truy cập kho minh chứng | Hệ thống chỉ hiển thị minh chứng thuộc tiêu chuẩn được phân công |
| AC2 | Thành viên cố truy cập trực tiếp đường dẫn tới minh chứng ngoài phạm vi được phân công | Truy cập đường dẫn đó | Hệ thống từ chối và trả về lỗi không đủ quyền |
| AC3 | Tài khoản là Hiệu trưởng hoặc quản trị viên | Họ truy cập kho minh chứng | Hệ thống hiển thị toàn bộ minh chứng, không giới hạn theo phân công |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Màn hình cấu hình quyền Xem/ Thêm/ Sửa/Xóa tài liệu theo vai trò | Table/ Config | Không | Có | Có |  |

***c. Business Rules***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| :---- | :---- | :---- | :---- |
| BR1 | Quyền xem minh chứng \= giao của (phân công tiêu chuẩn của người dùng) và (tiêu chuẩn chứa minh chứng) |  |  |
| BR2 | Vai trò Hiệu trưởng/Quản trị viên được xem toàn bộ minh chứng không giới hạn |  |  |

### **US 4.1.1.6 — Truy vết lịch sử**

*Là Hiệu trưởng, tôi muốn xem lịch sử ai đã sửa tiêu chí/minh chứng nào, khi nào, để có thể truy vết khi có tranh chấp hoặc khiếu nại.*

***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Hiệu trưởng đang ở giao diện xem Lịch sử hệ thống (tab Lịch sử chỉnh sửa). | Hệ thống tải danh sách log. | Hệ thống hiển thị danh sách dạng bảng theo thứ tự thời gian mới nhất gồm các cột thông tin rõ ràng: Người thực hiện, Hành động (Thêm/Sửa/Xóa), Đối tượng tác động (Mã tiêu chí/Tên tệp minh chứng), Nội dung thay đổi (Giá trị cũ \-\> Giá trị mới) và Thời gian (DD/MM/YYYY HH:MM:SS). |
| AC2 | Hiệu trưởng đang xem danh sách log nhật ký | Hiệu trưởng nhập tên "Giáo viên A" vào ô tìm kiếm người thực hiện và chọn ngày tác động. | Hệ thống lọc chính xác các bản ghi log khớp với điều kiện tìm kiếm và trả về kết quả ngay lập tức dưới lưới dữ liệu. |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Thanh tìm kiếm theo từ khóa | Text Field | Max 100 ký tự | Có | Không | Tìm theo tên nhân sự hoặc tên tiêu chí/tài liệu |
|  | Lưới hiển thị danh sách Log | Table | Phân trang mặc định 20 bản ghi/ trang | Không |  | Hiển thị thông tin Audit Trail chi tiết |

***c. Business Rules***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| :---- | :---- | :---- | :---- |
| BR1 | Bất kỳ người dùng nào thực hiện hành động làm thay đổi dữ liệu (Cập nhật điểm, Tải lên minh chứng, Xóa minh chứng, Đổi người phụ trách). | Hệ thống bắt buộc ghi nhận ngầm Audit Log tự động vào cơ sở dữ liệu trước khi trả về response thành công cho Client. | Log này không thể bị sửa đổi hoặc xóa bởi bất kỳ ai (kể cả Admin trường) để đảm bảo tính minh bạch pháp lý. |

# **5\. Theme 5: Quản lý người dùng**

## **5.1. Epic 5.1: Đồng bộ và phân quyền**

### **US 5.1.1.1 — Đồng bộ tài khoản từ vnEdu**

*Là quản trị viên nội bộ của trường, tôi muốn hệ thống có chức năng đồng bộ thông tin tài khoản trực tiếp từ hệ sinh thái vnEdu, để tôi không phải tạo lại tài khoản thủ công cho từng giáo viên, nhân viên.*

***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | API SSO/Danh bạ vnEdu khả dụng | Quản trị viên bấm "Đồng bộ dữ liệu" | Hệ thống lấy danh sách giáo viên/nhân viên từ vnEdu và tạo/cập nhật tài khoản tương ứng theo mapping Mã GV, Email, SĐT |
| AC2 | API vnEdu không phản hồi hoặc lỗi xác thực | Quản trị viên bấm đồng bộ | Hệ thống báo lỗi kết nối rõ ràng và không làm mất/hỏng dữ liệu tài khoản hiện có |
| AC3 | Một bản ghi từ vnEdu có Mã GV trùng với tài khoản đã tồn tại nhưng Email khác | Hệ thống thực hiện đồng bộ | Hệ thống áp dụng quy tắc ưu tiên mapping theo Mã GV và ghi log các trường hợp xung đột để quản trị viên rà soát thủ công |

***b. Business Rules***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| :---- | :---- | :---- | :---- |
| BR1 | Mapping ưu tiên theo Mã GV |  |  |
| BR2 | Nếu tài khoản đã tồn tại thì cập nhật thông tin, không tạo trùng tài khoản mới |  |  |

***c. Interface / API Spec***

| Endpoint | GET /api/vnedu/users (tên endpoint thực tế cần xác nhận với đội tích hợp vnEdu) |
| :---- | :---- |
| **Hệ thống đích** | Hệ sinh thái vnEdu |
| **Xác thực** | Cần xác nhận phương thức chính thức |
| **Request (tham số)** | Mã trường, kỳ đồng bộ |
| **Response (thành công)** | 200 \+ danh sách user (Mã GV, Họ tên, Email, SĐT, Chức vụ) |

*Bảng mã lỗi & hành vi xử lý:*

| Mã lỗi | Ý nghĩa | Hành vi hệ thống / thông báo cho user |
| :---- | :---- | :---- |
| 401 | Xác thực thất bại | Báo lỗi, yêu cầu cấu hình lại kết nối |
| Timeout | Không phản hồi | Báo lỗi, giữ nguyên dữ liệu cũ, cho phép thử lại |
| 409 (mapping) | Trùng Mã GV nhưng khác Email | Ghi log xung đột, không tự động ghi đè |

### **US 5.1.1.2 — Chỉnh sửa thông tin người dùng**

*Là quản trị viên của trường, tôi muốn có quyền chỉnh sửa thông tin người dùng trên hệ thống, để đảm bảo dữ liệu của người dùng luôn được chính xác.*  
***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Người dùng (quản trị viên) mở thông tin 1 người dùng | Người dùng chỉnh sửa và bấm Lưu | Hệ thống cập nhật thông tin thành công |
| AC2 | Người dùng nhập Email sai định dạng | Người dùng bấm Lưu | Hệ thống báo lỗi định dạng và không lưu |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Họ tên | Text | Bắt buộc | Có | Có |  |
| 2 | Email | Text | Đúng định dạng email, bắt buộc | Có | Có |  |
| 3 | Số điện thoại | Text | Đúng định dạng số điện thoại | Có | Không |  |
| 4 | Chức vụ | Dropdown | Không | Có | Không |  |

### **US 5.1.1.3 — Phân quyền cho người dùng** 

*Là quản trị viên của trường, tôi muốn phân quyền cho các người dùng trên hệ thống (ví dụ: quyền nhập liệu, quyền duyệt, quyền xem), để đảm bảo dữ liệu tự đánh giá được bảo mật và đúng người phụ trách.*  
***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Người dùng (quản trị viên) chọn 1 người dùng | Gán một hoặc nhiều vai trò cho người dùng | Hệ thống lưu phân quyền và người dùng chỉ thao tác được đúng chức năng theo vai trò đã gán |
| AC2 | Người dùng chưa được gán vai trò nào | Đăng nhập  | Hệ thống chỉ cho xem các chức năng công khai (nếu có), không cho thao tác nghiệp vụ, kèm thông báo liên hệ quản trị viên |
| AC3 | Một người dùng được gán đồng thời vai trò "nhập liệu" và "duyệt" | Đăng nhập | Hệ thống cho phép thực hiện đầy đủ quyền của cả 2 vai trò  |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Màn hình gán vai trò cho người dùng | Multi-select | Không | Có | Có |  |

# **6\. Theme 6: Kết xuất báo cáo và Xử lý phản hồi**

## **6.1. Epic 6.1: Tự động hóa báo cáo**

### **US 6.1.1.1 — Tự động tổng hợp và hiển thị bản dự thảo báo cáo**

*Là một Cán bộ phụ trách, tôi muốn hệ thống tự động tổng hợp và hiển thị bản dự thảo Báo cáo Tự đánh giá trực tiếp trên màn hình, để tôi có thể rà soát nhanh nội dung toàn bộ các tiêu chí trước khi xử lý ký duyệt.*

***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Toàn bộ tiêu chí trong Theme 3 đã hoàn tất nhập liệu | Người dùng mở màn hình "Bản dự thảo báo cáo" | Hệ thống tự động tổng hợp điểm số, nhận xét điểm mạnh/yếu vào 1 trang duy nhất theo template chuẩn, hiển thị liền mạch để cuộn xem |
| AC2 | Còn tiêu chí chưa hoàn tất nhập liệu | Người dùng mở màn hình dự thảo báo cáo | Hệ thống vẫn hiển thị được bản nháp nhưng đánh dấu rõ các phần còn thiếu dữ liệu |
| AC3 | Người dùng đang xem bản dự thảo | Một cán bộ khác chỉnh sửa nhận xét của 1 tiêu chí | Bản dự thảo chỉ cập nhật khi Người dùng tải lại trang (không yêu cầu real-time) |

***b. Mockup / Field Spec***

| ID\# | Component | Type | Validation | Editable | Required | Description |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Trang tổng hợp báo cáo dạng văn bản liền mạch | Document view | Không | Không | Có | Mapping dữ liệu theo placeholder của template chuẩn |

***c. Business Rules***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| :---- | :---- | :---- | :---- |
| BR1 | Template chứa các placeholder ánh xạ (mapping) đúng vị trí dữ liệu điểm số/nhận xét theo cấu trúc Bộ tiêu chí |  |  |

### **US 6.1.1.2 — Xuất báo cáo ra file Word/PDF**

*Là một Hiệu trưởng, tôi muốn xuất Báo cáo Tự đánh giá ra file Word/PDF đúng định dạng biểu mẫu Bộ GD&ĐT, để lưu trữ nội bộ và sử dụng khi cần thiết.*  
***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Bản dự thảo báo cáo đã sẵn sàng | Người dùng bấm "Xuất báo cáo" và chọn định dạng Word hoặc PDF | Hệ thống tạo file đúng định dạng biểu mẫu Bộ GD&ĐT, giữ nguyên font chữ và căn lề, và cho phép tải về |
| AC2 | Quá trình tạo file gặp lỗi (vd. dữ liệu quá lớn/timeout) | Người dùng bấm Xuất báo cáo | Hệ thống báo lỗi rõ ràng và cho phép thử lại, không để tôi chờ vô thời hạn |

***b. Business Rules***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| :---- | :---- | :---- | :---- |
| BR1 | File xuất phải đúng biểu mẫu chuẩn quy định của Bộ GD&ĐT |  |  |

## **6.2. Epic 6.2: Xử lý trạng thái hồ sơ**

### **US 6.2.1.1 — Nhận thông báo khi bị trả lại yêu cầu bổ sung**

*Là một Cán bộ trường, tôi muốn nhận thông báo khi Phòng GD&ĐT trả lại báo cáo yêu cầu bổ sung hoặc chỉnh sửa, để tôi kịp thời xử lý và gửi lại đúng hạn quy định.*  
***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Phòng/Sở GD&ĐT trả lại báo cáo kèm lý do | Trạng thái hồ sơ được cập nhật thành "Yêu cầu bổ sung/chỉnh sửa" | Hệ thống gửi thông báo tới Cán bộ trường kèm chi tiết lý do trả về |
| AC2 | Phòng/Sở trả lại báo cáo nhưng không kèm lý do | Hệ thống nhận trạng thái trả về | Hệ thống vẫn tạo thông báo với nội dung mặc định "Chưa có lý do cụ thể, vui lòng liên hệ Phòng/Sở" thay vì thông báo trống |
| AC3 | Hồ sơ đã ở trạng thái "Đã gửi" (bị khóa theo US 3.2.1.1) | Báo cáo bị trả về yêu cầu chỉnh sửa | Hệ thống tự động mở khóa (unlock) các phần dữ liệu liên quan để Cán bộ trường có thể chỉnh sửa lại |

***b. Business Rules***

| Rule\# | Điều kiện (IF) | Hành động / Kết quả (THEN) | Ghi chú |
| :---- | :---- | :---- | :---- |
| BR1 | Khi trạng thái chuyển sang "Yêu cầu bổ sung", dữ liệu liên quan được mở khóa để chỉnh sửa |  |  |

***c. State Transitions***

| Từ trạng thái | Sự kiện / Hành động | Đến trạng thái | Guard (điều kiện) | Vai trò được phép |
| :---- | :---- | :---- | :---- | :---- |
| Đã gửi | Phòng/Sở trả về | Yêu cầu bổ sung | Nhận phản hồi trả về từ Phòng/Sở GD&ĐT | Hệ thống nhận phản hồi (tự động) |
| Yêu cầu bổ sung | Gửi lại | Đã gửi lại | Cán bộ trường hoàn tất chỉnh sửa nội dung yêu cầu | Cán bộ trường / Hiệu trưởng |
| Đã gửi | Phòng/Sở duyệt | Đã duyệt | Phòng/Sở xác nhận báo cáo đạt yêu cầu | Hệ thống nhận phản hồi (tự động) |
| Đã gửi lại | Phòng/Sở duyệt | Đã duyệt | Phòng/Sở xác nhận đạt yêu cầu sau chỉnh sửa | Hệ thống nhận phản hồi (tự động) |

### 

### **US 6.2.1.2 — Xem kết quả đánh giá chính thức**

*Là Hiệu trưởng, tôi muốn xem kết quả đánh giá chính thức từ Phòng/Sở GD&ĐT sau khi báo cáo được duyệt, để nắm được đánh giá cuối cùng và mức xếp loại chính thức của trường.*  
***a. Acceptance Criteria (bắt buộc)***

| AC\# | Given (bối cảnh) | When (hành động) | Then (kết quả mong đợi) |
| :---- | :---- | :---- | :---- |
| AC1 | Báo cáo đã ở trạng thái "Đã duyệt" | Hiệu trưởng truy cập màn hình Kết quả đánh giá | Hệ thống hiển thị kết quả đánh giá chính thức (điểm số/mức xếp loại được Phòng/Sở xác nhận) kèm ngày duyệt |
| AC2 | Báo cáo chưa được duyệt (đang ở trạng thái khác) | Hiệu trưởng truy cập màn hình này | Hệ thống hiển thị "Chưa có kết quả đánh giá chính thức" thay vì màn hình trống hoặc lỗi |
| AC3 | Có chênh lệch giữa điểm tự đánh giá của trường và điểm đánh giá chính thức từ Phòng/Sở | Hiệu trưởng xem kết quả | Hệ thống hiển thị rõ 2 cột điểm (Tự đánh giá | Đánh giá chính thức) để dễ so sánh |


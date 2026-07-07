**User Stories **

\[Phần mềm DTI\] — \[Module\]

| Mã dự án | *MOETADMIN* |
| :---- | :---- |
| **Phiên bản** | *v0.1* |
| **Ngày** | *\[02/07/2026\]* |
| **BA phụ trách** | *\[ngocttb\]* |
| **Người review** | *\[Tên\]* |
| **Trạng thái review** | *\[Chưa review/Đã review\]* |

| *Định dạng user story: * “*Là \[vai trò\], tôi muốn \[mục tiêu\] để có thể \[lợi ích\].” — mỗi story phải đạt cả 6 tiêu chí INVEST (xem checklist cuối tài liệu).* |
| :---- |

## **Lịch sử thay đổi**

| Version | Ngày | Người sửa | Nội dung thay đổi |
| :---- | :---- | :---- | :---- |
|  |  |  |  |
|  |  |  |  |

# 

# 

# **1\. Theme 1: Quản lý Báo cáo Tổng quan (Dashboard)**

## **1.1. Epic 1.1: Xem tổng quan tình hình kiểm định**

*Là cán bộ quản lý trường học, tôi muốn theo dõi trực quan tình hình tự đánh giá thông qua Dashboard để có thể nắm bắt tiến độ và ra quyết định đôn đốc kịp thời.*

### **1.1.1. User stories**

#### **US 1.1.1.1**

*Là cán bộ quản lý trường học, tôi muốn xem biểu đồ thống kê mức độ đạt chuẩn DTI hiện tại của trường để có thể đánh giá nhanh các mảng cần cải thiện.*

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *5 SP* |
| **Dependency** | *Không* |
| **Nguồn / Stakeholder** | *Ban giám hiệu (BGH) nhà trường* |
| **Ghi chú** | *Gợi ý: có thể hiển thị dạng biểu đồ Radar/Cột trực quan so sánh giữa điểm tối đa và điểm tự chấm hiện tại. Phân tách rõ 2 nhóm tiêu chí: Dạy học và Quản trị. * |

#### **US 1.1.1.2**

*Là cán bộ quản lý trường học, tôi muốn theo dõi tiến độ hoàn thành việc nhập liệu các tiêu chí để có thể đôn đốc các bộ phận nộp báo cáo đúng hạn và phân công bổ sung kịp thời.*

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *3 SP* |
| **Dependency** | *Phụ thuộc dữ liệu từ US 3.1.1.1* |
| **Nguồn / Stakeholder** | *BGH nhà trường* |
| **Ghi chú** | *Hiển thị phần trăm (%) tiến độ hoàn thành theo từng nhóm tiêu chí chính.* |

#### **US 1.1.1.3**

*Là cán bộ quản lý, tôi muốn so sánh điểm số/mức xếp loại giữa các năm/đợt trước, để tôi thấy được xu hướng tiến bộ hoặc thụt lùi theo thời gian của trường học.*

| Priority (MoSCoW) | *Should* |
| :---- | :---- |
| **Estimate** | *5 SP* |
| **Dependency** | *Cần có dữ liệu lịch sử kết quả các đợt đánh giá trước* |
| **Nguồn / Stakeholder** | *Hiệu trưởng* |
| **Ghi chú** | *Hiển thị dạng biểu đồ đường (line chart) qua các năm, mặc định 3 năm gần nhất.* |

#### **US 1.1.1.4**

*Là Hiệu trưởng, tôi muốn được cảnh báo các tiêu chí sắp đến hạn chót báo cáo hoặc đang bị cấp trên đánh giá "Không đạt" để kịp thời xử lý.*

| Priority (MoSCoW) | *Should* |
| :---- | :---- |
| **Estimate** | *5 SP* |
| **Dependency** | *Liên kết trạng thái với chức năng Thẩm định* |
| **Nguồn / Stakeholder** | *Hiệu trưởng* |
| **Ghi chú** | *Cần có thông báo hoặc tín hiệu cảnh báo đỏ trên giao diện chính.* |

## **1.2. Epic 1.2: Sơ đồ trực quan và tài liệu nghiệp vụ **

### **1.2.1. User stories**

**US 1.2.1.1**

*Là người dùng hệ thống, tôi muốn xem quy trình đánh giá thông qua sơ đồ trực quan và các tài liệu liên quan, để tôi nắm rõ hơn về yêu cầu nghiệp vụ và cách sử dụng hệ thống mà không cần người hỗ trợ trực tiếp. *

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *3 SP* |
| **Dependency** | *Không* |
| **Nguồn / Stakeholder** | *Người dùng cấp trường* |
| **Ghi chú** | *Tích hợp sơ đồ flowchart có thể click vào để xem giải thích chi tiết từng bước.* |

# **2\. Theme 2: Quản lý hội đồng và Kế hoạch tự đánh giá**

## **2.1. Epic 2.1: Thành lập Hội đồng Tự đánh giá**

### **2.1.1. User stories**

**US 2.1.1.1**

*Là một Hiệu trưởng, tôi muốn thành lập Hội đồng Tự đánh giá của trường, để có thể lưu trữ và quản lý tập trung danh sách nhân sự tham gia đánh giá theo từng đợt.*

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *5 SP* |
| **Dependency** | *Đã đồng bộ dữ liệu người dùng (US 5.1.1.1)* |
| **Nguồn / Stakeholder** | *Hiệu trưởng* |
| **Ghi chú** | *Chức năng cho phép thêm mới Hội đồng, chọn Chủ tịch, Thư ký và các thành viên từ danh sách nhân sự đã đồng bộ.* |

**US 2.1.1.2**

*Là một Hiệu trưởng, tôi muốn phân công các thành viên trong hội đồng phụ trách từng tiêu chuẩn cụ thể, để công việc và trách nhiệm được phân bổ rõ ràng, tránh chồng chéo.*

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *5 SP* |
| **Dependency** | *US 2.1.1.1* |
| **Nguồn / Stakeholder** | *Hiệu trưởng* |
| **Ghi chú** | *Gợi ý: Giao diện dạng ma trận hoặc danh sách cây tiêu chí, cho phép assign thành viên hội đồng vào từng tiêu chuẩn/tiêu chí tương ứng.* |

**US 2.1.1.3**

*Là một Chủ tịch Hội đồng, tôi muốn xem bảng theo dõi tiến độ tự đánh giá của từng thành viên theo tiêu chuẩn được giao, để tôi đôn đốc đúng người đúng việc.  *

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *5 SP* |
| **Dependency** | *US 2.1.1.1 * |
| **Nguồn / Stakeholder** | *Chủ tịch Hội đồng* |
| **Ghi chú** | *Hiển thị dạng bảng (Table) hoặc thanh tiến độ (Progress bar) theo từng cá nhân.* |

## **2.2. Epic 2.2: Kế hoạch Tự đánh giá**

### **2.2.1. User stories**

**US 2.2.1.1**

*Là một Cán bộ phụ trách, tôi muốn khởi tạo kế hoạch tự đánh giá kiểm định, để thiết lập khung thời gian triển khai đo lường kiểm định trong toàn trường .  *

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *3 SP* |
| **Dependency** | *Không * |
| **Nguồn / Stakeholder** | *Cán bộ phụ trách* |
| **Ghi chú** | *Form nhập liệu bao gồm: Tên kế hoạch tự đánh giá DTI, Năm đánh giá, Ngày bắt đầu, Ngày kết thúc thu thập dữ liệu và trạng thái. Cho phép Xem/Sửa/Xóa khi kế hoạch ở trạng thái Dự thảo.* |

# **3\. Theme 3: Quản lý tự đánh giá**

## **3.1. Epic 3.1: Thực hiện tự đánh giá**

### **3.1.1. User stories**

**US 3.1.1.1**

*Là một Cán bộ phụ trách, tôi muốn thực hiện tự đánh giá theo đúng cấu trúc bộ tiêu chí của Bộ Giáo dục và Đào tạo, để kết quả đánh giá đảm bảo tính hợp lệ pháp lý.*

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *8 SP* |
| **Dependency** | *Dữ liệu cấu hình Bộ tiêu chí từ hệ thống* |
| **Nguồn / Stakeholder** | *Cán bộ phụ trách* |
| **Ghi chú** | *Gợi ý: Thiết kế giao diện cần thiết kế dạng cây (tree-view) để dễ thao tác.* |

**US 3.1.1.2 **

*Là một Cán bộ phụ trách, tôi muốn hệ thống tự động tính toán tổng điểm và xếp loại mức độ chuyển đổi số của trường ngay sau khi nhập liệu, để giảm thiểu sai sót tính toán thủ công.*

| Priority (MoSCoW) | *Should* |
| :---- | :---- |
| **Estimate** | *5 SP* |
| **Dependency** | *US 3.1.1.1* |
| **Nguồn / Stakeholder** | *Cán bộ phụ trách* |
| **Ghi chú** | *Cập nhật tất cả trạng thái Đạt/Không đạt của các tiêu chí để tính ra điểm số tổng và phân loại đánh giá từ Mức 1 đến Mức 4\.* |

**US 3.1.1.3 **

*Là cán bộ phụ trách, tôi muốn xem các hướng dẫn chi tiết đính kèm ngay tại mỗi tiêu chí trong quá trình tự đánh giá, để tôi hiểu rõ cách chấm điểm mà không bị sai lệch so với yêu cầu.*

| Priority (MoSCoW) | *Should* |
| :---- | :---- |
| **Estimate** | *3 SP* |
| **Dependency** | *US 3.1.1.1* |
| **Nguồn / Stakeholder** | *Cán bộ phụ trách* |
| **Ghi chú** | *Hướng dẫn hiển thị dạng tooltip hoặc popup cạnh mỗi tiêu chí.* |

**US 3.1.1.4**

*Là một Cán bộ phụ trách, tôi muốn nhập nhận xét mô tả điểm mạnh và điểm yếu cho từng tiêu chí, để báo cáo tự đánh giá phản ánh đúng thực trạng theo yêu cầu của Bộ GD&ĐT. *

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *5 SP* |
| **Dependency** | *US 3.1.1.1* |
| **Nguồn / Stakeholder** | *Cán bộ phụ trách* |
| **Ghi chú** | *Sử dụng trình soạn thảo văn bản cơ bản* |

**US 3.1.1.5**

*Là một Cán bộ phụ trách, tôi muốn nhập đề xuất giải pháp cải thiện cho từng tiêu chí chưa đạt, để báo cáo có đầy đủ phần kế hoạch cải tiến chất lượng.*

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *3 SP* |
| **Dependency** | *US 3.1.1.1* |
| **Nguồn / Stakeholder** | *Cán bộ phụ trách* |
| **Ghi chú** | *Tích hợp ô nhập liệu trực tiếp ngay dưới phần đánh giá tiêu chí "Không đạt".* |

## **3.2. Epic 3.2: Gửi báo cáo**

### **3.2.1. User stories**

**US 3.2.1.1**

*Là một Hiệu trưởng, tôi muốn phê duyệt từng tiêu chuẩn đánh giá của các thành viên trước khi tổng hợp vào báo cáo chính thức, để báo cáo được đầy đủ và chính xác nhất.*

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *4 SP* |
| **Dependency** | *Epic 3.1* |
| **Nguồn / Stakeholder** | *Hiệu trưởng* |
| **Ghi chú** | *Đây là bước "duyệt nội bộ" cấp Tiêu chuẩn, thực hiện TRƯỚC khi gửi báo cáo chính thức lên Phòng/Sở GD&ĐT (khác với US gửi báo cáo ra ngoài trường).  Sau khi 1 Tiêu chuẩn được duyệt, dữ liệu điểm số và minh chứng của Tiêu chuẩn đó bị khóa, thành viên phụ trách không thể sửa trừ khi Hiệu trưởng chọn "Yêu cầu chỉnh sửa".  Báo cáo chỉ đủ điều kiện gửi lên Phòng/Sở khi 100% Tiêu chuẩn đã ở trạng thái "Đã duyệt".* |

**US 3.2.1.2**

*Là Hiệu trưởng, tôi muốn phê duyệt kết quả và gửi báo cáo tự đánh giá lên cơ quan quản lý (Phòng/Sở GD&ĐT) trực tiếp qua hệ thống, để hoàn tất chu kỳ kiểm định của trường.*

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *5 SP* |
| **Dependency** | *Hoàn tất nhập liệu tại US 3.1.1.1* |
| **Nguồn / Stakeholder** | *Hiệu trưởng* |
| **Ghi chú** | *Khóa (Lock) dữ liệu, không cho phép sửa đổi sau khi đã gửi báo cáo thành công.* |

**US 3.2.1.3**

*Là Hiệu trưởng, tôi muốn thu hồi báo cáo tự đánh giá đã gửi khi Phòng/Sở chưa duyệt, để tôi có thể sửa lại thông tin sai sót phát hiện sau khi gửi mà không phải chờ bị trả về.*

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *3 SP* |
| **Dependency** | *US 3.2.1.1* |
| **Nguồn / Stakeholder** | *Hiệu trưởng* |
| **Ghi chú** | *Chỉ cho phép thu hồi khi báo cáo đang ở trạng thái "Chờ duyệt" (Phòng/Sở chưa xử lý). Sau khi thu hồi, dữ liệu mở khóa để chỉnh sửa lại, trạng thái quay về "Dự thảo".* |

# 

# **4\. Theme 4: Quản lý minh chứng **

## **4.1. Epic 4.1: Quản lý tài liệu minh chứng**

### **4.1.1. User stories**

**US 4.1.1.1**

*Là cán bộ phụ trách, tôi muốn tải lên các tài liệu minh chứng của đơn vị vào hệ thống, để lưu trữ và số hóa toàn bộ hồ sơ mà không lo thất lạc bản cứng.     *

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *8 SP* |
| **Dependency** | *Không* |
| **Nguồn / Stakeholder** | *Cán bộ phụ trách* |
| **Ghi chú** | *Hỗ trợ nhiều định dạng (PDF, DOCX, XLSX, JPG, PNG)* |

**US 4.1.1.2**

*Là một Cán bộ phụ trách, tôi muốn tìm kiếm minh chứng theo từ khóa, tiêu chuẩn, tiêu chí hoặc năm học, để tra cứu nhanh tài liệu.     *

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *5 SP* |
| **Dependency** | *US 4.1.1.1* |
| **Nguồn / Stakeholder** | *Cán bộ phụ trách* |
| **Ghi chú** | *Xây dựng bộ lọc tìm kiếm nâng cao (Advanced Search)* |

**US 4.1.1.3**

*Là cán bộ phụ trách, tôi muốn xem danh sách thống kê các minh chứng còn thiếu theo từng chỉ số chưa đạt hoặc chưa có minh chứng, để biết cần bổ sung tài liệu gì.     *

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *3 SP* |
| **Dependency** | *US 4.1.1.1 và US 3.1.1.1* |
| **Nguồn / Stakeholder** | *Cán bộ phụ trách* |
| **Ghi chú** | *Thiết kế màn hình hiển thị danh sách cảnh báo "Thiếu minh chứng" lọc theo từng tiêu chí.* |

**US 4.1.1.4**

*Là cán bộ phụ trách, tôi muốn sử dụng các tài liệu minh chứng đã tải lên vào các tiêu chí tương ứng trong biểu mẫu tự đánh giá, để chứng minh tính xác thực cho điểm số trường đã chấm.     *

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *5 SP* |
| **Dependency** | *US 4.1.1.1 và US 3.1.1.1* |
| **Nguồn / Stakeholder** | *Cán bộ phụ trách* |
| **Ghi chú** | *Một minh chứng có thể được gắn cho nhiều tiêu chí khác nhau (tái sử dụng).* |

**US 4.1.1.5**

*Là một Hiệu trưởng, tôi muốn phân quyền truy cập tài liệu minh chứng theo vai trò (thành viên hội đồng chỉ xem phần được phân công), để tài liệu nội bộ không bị truy cập trái thẩm quyền.     *

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *5 SP* |
| **Dependency** | *Cấu trúc phân quyền Role-based* |
| **Nguồn / Stakeholder** | *Hiệu trưởng* |
| **Ghi chú** | *Thiết lập quyền Xem/Thêm/Sửa/Xóa tài liệu.* |

**US 4.1.1.6**

*Là Hiệu trưởng, tôi muốn xem lịch sử ai đã sửa tiêu chí/minh chứng nào, khi nào, để có thể truy vết khi có tranh chấp hoặc khiếu nại.*     

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *5 SP* |
| **Dependency** | *Không* |
| **Nguồn / Stakeholder** | *Hiệu trưởng* |
| **Ghi chú** | *Log nhật ký chỉnh sửa minh chứng, tài liệu* |

# **5\. Theme 5: Quản lý người dùng**

## **5.1. Epic 5.1: Đồng bộ và phân quyền**

### **5.1.1. User stories**

**US 5.1.1.1**

*Là quản trị viên nội bộ của trường, tôi muốn hệ thống có chức năng đồng bộ thông tin tài khoản trực tiếp từ hệ sinh thái vnEdu, để tôi không phải tạo lại tài khoản thủ công cho từng giáo viên, nhân viên.        *

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *8 SP* |
| **Dependency** | *API tích hợp SSO/Danh bạ từ vnEdu* |
| **Nguồn / Stakeholder** | *Quản trị viên CNTT* |
| **Ghi chú** | *Cần cơ chế mapping trường thông tin (Mã GV, Email, SĐT) cho chuẩn xác.* |

**US 5.1.1.2**

*Là quản trị viên của trường, tôi muốn có quyền chỉnh sửa thông tin người dùng trên hệ thống, để đảm bảo dữ liệu của người dùng luôn được chính xác.        *

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *5 SP* |
| **Dependency** | *US 5.1.1.1* |
| **Nguồn / Stakeholder** | *Quản trị viên CNTT* |
| **Ghi chú** | *Thiết lập quyền Xem/Thêm/Sửa/Xóa thông tin người dùng* |

**US 5.1.1.3**

*Là quản trị viên của trường, tôi muốn phân quyền cho các người dùng trên hệ thống (ví dụ: quyền nhập liệu, quyền duyệt, quyền xem), để đảm bảo dữ liệu tự đánh giá được bảo mật và đúng người phụ trách.        *

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *5 SP* |
| **Dependency** | *US 5.1.1.1* |
| **Nguồn / Stakeholder** | *Quản trị viên CNTT* |
| **Ghi chú** | *Phân quyền theo Role-based Access Control (RBAC)* |

# **6\. Theme 6: Kết xuất báo cáo và Xử lý phản hồi**

## **6.1. Epic 6.1: Tự động hóa báo cáo**

### **6.1.1. User stories**

**US 6.1.1.1**

*Là một Cán bộ phụ trách, tôi muốn hệ thống tự động tổng hợp và hiển thị bản dự thảo Báo cáo Tự đánh giá trực tiếp trên màn hình, để tôi có thể rà soát nhanh nội dung toàn bộ các tiêu chí trước khi xử lý ký duyệt.      *

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *5 SP* |
| **Dependency** | *Hoàn tất nhập liệu Theme 3* |
| **Nguồn / Stakeholder** | *Cán bộ phụ trách* |
| **Ghi chú** | *\- Cần thiết kế template chuẩn (chứa các placeholder) để hệ thống tự động điền dữ liệu (mapping data). \- Hiển thị toàn bộ thông tin điểm số, nhận xét điểm mạnh/điểm yếu thành một trang tổng hợp duy nhất dưới dạng văn bản liền mạch để người dùng đọc cuộn dễ dàng.* |

**US 6.1.1.2**

*Là một Hiệu trưởng, tôi muốn xuất Báo cáo Tự đánh giá ra file Word/PDF đúng định dạng biểu mẫu Bộ GD&ĐT, để lưu trữ nội bộ và sử dụng khi cần thiết.        *

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *5 SP* |
| **Dependency** | *US 6.1.1.1* |
| **Nguồn / Stakeholder** | *Hiệu trưởng* |
| **Ghi chú** | *Tích hợp thư viện Export file phía Backend để đảm bảo giữ nguyên định dạng font chữ, căn lề.* |

## **6.2. Epic 6.2: Xử lý trạng thái hồ sơ**

### **6.2.1. User stories**

**US 6.2.1.1**

*Là một Cán bộ trường, tôi muốn nhận thông báo khi Phòng GD&ĐT trả lại báo cáo yêu cầu bổ sung hoặc chỉnh sửa, để tôi kịp thời xử lý và gửi lại đúng hạn quy định.       *

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *5 SP* |
| **Dependency** | *Tích hợp luồng phản hồi từ cấp Quản lý* |
| **Nguồn / Stakeholder** | *Cán bộ trường* |
| **Ghi chú** | *Cần hiển thị chi tiết lý do trả về/yêu cầu sửa đổi đính kèm từ Phòng GD&ĐT.* |

**US 6.2.1.2**

*Là Hiệu trưởng, tôi muốn xem kết quả đánh giá chính thức từ Phòng/Sở GD&ĐT sau khi báo cáo được duyệt, để nắm được đánh giá cuối cùng và mức xếp loại chính thức của trường.       *

| Priority (MoSCoW) | *Must* |
| :---- | :---- |
| **Estimate** | *3 SP* |
| **Dependency** | *US 6.2.1.1* |
| **Nguồn / Stakeholder** | *Hiệu trưởng* |
| **Ghi chú** | *Hiển thị song song điểm tự đánh giá và điểm đánh giá chính thức (nếu có chênh lệch) để nhà trường dễ so sánh, đối chiếu.* |

# 

# **Phụ lục A — Checklist tự kiểm INVEST**

*BA tự kiểm trước khi đưa story vào review. Mỗi story nên tích đủ 6 ô.*

| Tiêu chí | Câu hỏi tự kiểm | Đạt? |
| :---- | :---- | :---- |
| Independent | Story có làm được độc lập, không bị khóa cứng vào story khác? | ☐ |
| Negotiable | Còn không gian trao đổi về cách làm, chưa chốt cứng giải pháp? | ☐ |
| Valuable | Giá trị cho người dùng/nghiệp vụ có rõ ràng? | ☐ |
| Estimable | Team có đủ thông tin để ước lượng? | ☐ |
| Small | Đủ nhỏ để xong trong 1 sprint? | ☐ |
| Testable | Có thể viết acceptance criteria kiểm chứng được? | ☐ |

# **Phụ lục B — Definition of Ready**

* Story đạt INVEST.

* Đã có AC đầy đủ (tài liệu 03).

* Các block điều kiện cần thiết đã có (theo Bảng quyết định ở tài liệu 00).

* Dependency rõ; câu hỏi mở đã giải đáp.


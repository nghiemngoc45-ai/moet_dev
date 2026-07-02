# **User Stories \- Hệ thống Quản lý Kết quả Học tập**

| Thuộc tính | Giá trị |
| :---- | :---- |
| **Mã dự án** | QLKQHT |
| **Phiên bản** | v1.0 |
| **Ngày** | 01/07/2026 |
| **BA phụ trách** | DungVT |
| **Người review** | \[Tên Người Review\] |
| **Trạng thái review** | Chưa review |

## **Lịch sử thay đổi**

---

| Version | Ngày | Người sửa | Nội dung thay đổi |
| :---- | :---- | :---- | :---- |
| v1.0 | 01/07/2026 | DungVT | Khởi tạo tài liệu User Story |

## **1\. THEME 1: XEM KẾT QUẢ HỌC TẬP CÁ NHÂN**

---

*Chủ điểm này phục vụ học sinh tra cứu kết quả học tập sau khi giáo viên hoàn tất nhập liệu chính thức, bao gồm xem điểm, phân tích tiến bộ và nhận thông báo kịp thời.*

### **1.1. Epic 1.1: Role Học sinh — Xem & Phân tích Kết quả học tập**

#### **US 1.1.1.1: Xem bảng điểm học kỳ và cả năm**

**Định dạng:** Là một Học sinh, tôi muốn xem toàn bộ kết quả học tập cá nhân bao gồm bảng điểm từng môn (TX/GK/CK/TB), xếp loại học lực, hạnh kiểm, nhận xét của giáo viên bộ môn, nhận xét tổng quát của GVCN và danh hiệu thi đua cho từng học kỳ và cả năm học — để tôi nắm chính xác thành tích học tập của mình trong từng giai đoạn.

| Priority (MoSCoW) | Must |
| :---- | :---- |
| **Estimate** | 5 SP |
| **Dependency** | Không |
| **Nguồn/ Stakeholder** | Học sinh |
| **Ghi chú** | Dữ liệu hiển thị ở trạng thái read-only sau khi GVCN khóa sổ. |

#### **US 1.1.1.2: Nhận thông báo cập nhật kết quả học tập**

**Định dạng:** Là một Học sinh, tôi muốn nhận thông báo tức thì qua App/Email mỗi khi giáo viên nộp điểm chính thức hoặc GVCN khóa sổ lớp — để tôi cập nhật kịp thời thành tích của mình.

| Priority (MoSCoW) | Should |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | US 1.1.1.1 |
| **Nguồn/ Stakeholder** | Học sinh |
| **Ghi chú** | Tách riêng tính năng notification để dễ dàng kiểm soát hạ tầng gửi tin. |

#### **US 1.1.1.3: Gửi thắc mắc với GVCN**

**Định dạng:** Là một Học sinh, tôi muốn gửi thắc mắc với GVCN ngay từ màn hình kết quả học tập — để trao đổi kịp thời khi có thắc mắc về điểm số, nhận xét hoặc cần hỗ trợ về tình hình học tập của mình.

| Priority (MoSCoW) | Could |
| :---- | :---- |
| **Estimate** | 2 SP |
| **Dependency** | US 1.1.1.1 |
| **Nguồn/ Stakeholder** | Học sinh |
| **Ghi chú** | Gửi thông tin thông qua form thắc mắc |

#### **US 1.1.1.4: Xem biểu đồ xu hướng điểm số**

**Định dạng:** Là một Học sinh, tôi muốn xem biểu đồ xu hướng điểm số của mình qua nhiều học kỳ (ví dụ: điểm TB chung và điểm TB từng môn tự chọn theo trục thời gian HK1/HK2 các năm) — để nhận ra môn nào đang tiến bộ hay sa sút, từ đó điều chỉnh kế hoạch học tập phù hợp.

| Priority (MoSCoW) | Should |
| :---- | :---- |
| **Estimate** | 5 SP |
| **Dependency** | US 1.1.1.1 |
| **Nguồn/ Stakeholder** | Học sinh |
| **Ghi chú** | Cần thư viện dựng chart trực quan (ví dụ Chart.js/Highcharts). |

#### **US 1.1.1.5: Tải bảng điểm chính thức dạng PDF**

**Định dạng:** Là một Học sinh, tôi muốn tải bảng điểm chính thức của mình dưới định dạng PDF (có logo trường, thông tin xác thực, xếp loại đầy đủ) sau khi kết quả đã được GVCN khóa sổ — để có tài liệu in ấn hoặc nộp cho các cơ quan, tổ chức khi cần bằng chứng học lực chính thức.

| Priority (MoSCoW) | Should |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | US 1.1.1.1 |
| **Nguồn/ Stakeholder** | Học sinh |
| **Ghi chú** | Thiết kế layout PDF chuẩn của BGH Nhà trường. |

## **2\. THEME 2: NHẬP & QUẢN LÝ ĐIỂM**

---

*Chủ điểm này là luồng nghiệp vụ cốt lõi của giáo viên bộ môn: từ nhập điểm online, kiểm soát chất lượng đến nộp kết quả chính thức theo đúng workflow và deadline quy định.*

### **2.1. Epic 2.1: Nhập điểm Online và Nộp chính thức**

#### **US 2.1.1.1: Lọc bảng điểm lớp phụ trách**

**Định dạng:** Là một Giáo viên bộ môn, tôi muốn lọc bảng điểm theo Khối/Lớp/Môn — để nhanh chóng tiếp cận đúng danh sách lớp học sinh mình đang giảng dạy.

| Priority (MoSCoW) | Must |
| :---- | :---- |
| **Estimate** | 2 SP |
| **Dependency** | Không |
| **Nguồn/ Stakeholder** | Giáo viên bộ môn |
| **Ghi chú** | Dữ liệu lọc chỉ gồm những lớp GV được phân công. |

#### **US 2.1.1.2: Nhập điểm trực tiếp inline và Lưu nháp**

**Định dạng:** Là một Giáo viên bộ môn, tôi muốn nhập điểm trực tiếp inline theo đúng cấu trúc mẫu số điểm của đợt khai báo (TX1, TX2, GK, CK…) và lưu nháp bất kỳ lúc nào — để đảm bảo dữ liệu điểm được lưu an toàn trước khi nộp chính thức.

| Priority (MoSCoW) | Must |
| :---- | :---- |
| **Estimate** | 5 SP |
| **Dependency** | US 2.1.1.1 |
| **Nguồn/ Stakeholder** | Giáo viên bộ môn |
| **Ghi chú** | Cần cơ chế validate định dạng số (0-10, bước nhảy 0.1 hoặc 0.25 tùy quy định). |

#### **US 2.1.1.3: Chọn nhận xét từ ngân hàng lời phê**

**Định dạng:** Là một Giáo viên bộ môn, tôi muốn chọn nhanh nhận xét từ ngân hàng nhận xét có sẵn áp dụng cho từng học sinh — để tiết kiệm thời gian viết đánh giá và chuẩn hóa lời phê theo bộ môn.

| Priority (MoSCoW) | Should |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | US 2.1.1.1 |
| **Nguồn/ Stakeholder** | Giáo viên bộ môn |
| **Ghi chú** | Cho phép giáo viên chỉnh sửa lại sau khi chọn từ ngân hàng. |

#### **US 2.1.1.4: Submit chính thức bảng điểm môn học**

**Định dạng:** Là một Giáo viên bộ môn, tôi muốn Submit chính thức bảng điểm lên hệ thống khi đã hoàn tất — để thực hiện đúng quy trình chấm điểm, tuân thủ deadline và bàn giao dữ liệu cho Giáo viên chủ nhiệm tổng hợp.

| Priority (MoSCoW) | Must |
| :---- | :---- |
| **Estimate** | 2 SP |
| **Dependency** | US 2.1.1.2 |
| **Nguồn/ Stakeholder** | Giáo viên bộ môn |
| **Ghi chú** | Sau khi Submit, dữ liệu sẽ chuyển sang trạng thái chờ duyệt hoặc khóa tùy quy tắc. |

### **2.2. Epic 2.2: Import/Export và Kiểm soát Chất lượng**

#### **US 2.2.1.1: Import điểm hàng loạt từ Excel**

**Định dạng:** Là một Giáo viên bộ môn, tôi muốn import điểm hàng loạt từ file Excel theo mẫu chuẩn của hệ thống (với đầy đủ thông báo lỗi theo từng dòng cụ thể khi file không hợp lệ) — để tiết kiệm thời gian khi đã có sẵn bảng điểm từ trước.

| Priority (MoSCoW) | Must |
| :---- | :---- |
| **Estimate** | 5 SP |
| **Dependency** | US 2.1.1.2 |
| **Nguồn/ Stakeholder** | Giáo viên bộ môn |
| **Ghi chú** | Cần có file mẫu (Template) tải về chính xác cấu trúc cột điểm. |

#### **US 2.2.1.2: Xuất bảng điểm ra file Excel và PDF**

**Định dạng:** Là một Giáo viên, tôi muốn xuất bảng điểm ra file Excel (.xlsx) để lưu trữ cá nhân và PDF để in nộp Ban giám hiệu — để đáp ứng yêu cầu lưu trữ và nộp hồ sơ giấy theo quy định của BGH Nhà trường.

| Priority (MoSCoW) | Should |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | US 2.1.1.1 |
| **Nguồn/ Stakeholder** | Giáo viên |
| **Ghi chú** | Định dạng in ấn PDF cần căn chỉnh vừa trang giấy A4 ngang. |

#### **US 2.2.1.3: Xem lịch sử thay đổi điểm số**

**Định dạng:** Là một Giáo viên/Ban Giám hiệu Nhà trường, tôi muốn xem toàn bộ lịch sử thay đổi điểm của lớp mình phụ trách (ai đã sửa, sửa lúc nào, điểm cũ → điểm mới, của học sinh nào) — để kiểm soát chất lượng nhập liệu và có bằng chứng cụ thể giải trình nếu phát sinh tranh chấp về điểm số.

| Priority (MoSCoW) | Must |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | US 2.1.1.2 |
| **Nguồn/ Stakeholder** | Giáo viên, Ban Giám hiệu Nhà trường |
| **Ghi chú** | Ghi nhận log chi tiết ở mức database (Audit log). |

## **3\. THEME 3: TỔNG KẾT LỚP CHỦ NHIỆM**

---

*Chủ điểm này tập trung vào luồng làm việc của Giáo viên Chủ nhiệm: tổng hợp kết quả từ các bộ môn, nhập đánh giá rèn luyện và nhận xét, rồi khóa sổ lớp để công bố kết quả chính thức.*

### **3.1. Epic 3.1: Tổng hợp Kết quả và Nhập Đánh giá Cuối kỳ**

#### **US 3.1.1.1: Xem bảng danh sách tổng hợp kết quả lớp chủ nhiệm**

**Định dạng:** Là một GVCN, tôi muốn xem danh sách toàn bộ học sinh lớp chủ nhiệm với điểm TB tổng hợp từ các bộ môn và trạng thái đánh giá hiện tại — để nắm toàn diện tình hình học tập của cả lớp trước khi tiến hành tổng kết chính thức.

| Priority (MoSCoW) | Must |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | Không |
| **Nguồn/ Stakeholder** | Giáo viên Chủ nhiệm (GVCN) |
| **Ghi chú** | Bảng hiển thị ma trận các môn học và điểm trung bình môn tương ứng. |

#### **US 3.1.1.2: Drill-down xem chi tiết bảng điểm thành phần bộ môn**

**Định dạng:** Là một GVCN, tôi muốn click chọn từng học sinh để xem chi tiết bảng điểm từng môn và nhận xét của từng giáo viên bộ môn — để hiểu rõ nguyên nhân kết quả học tập của học sinh trước khi đưa ra nhận xét tổng quát.

| Priority (MoSCoW) | Should |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | US 3.1.1.1 |
| **Nguồn/ Stakeholder** | GVCN |
| **Ghi chú** | Mở dưới dạng popup hoặc panel bên cạnh để tối ưu trải nghiệm người dùng. |

#### **US 3.1.1.3: Nhập xếp loại rèn luyện và nhận xét tổng quát**

**Định dạng:** Là một GVCN, tôi muốn nhập xếp loại rèn luyện (Tốt/Khá/TB/Yếu) và nhận xét cuối kỳ cho từng học sinh trong lớp (bằng cách chọn nhanh từ ngân hàng nhận xét hoặc tự gõ tùy chỉnh) — để hoàn thành đánh giá toàn diện cả học lực lẫn hạnh kiểm trước khi khóa sổ lớp.

| Priority (MoSCoW) | Must |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | US 3.1.1.1 |
| **Nguồn/ Stakeholder** | GVCN |
| **Ghi chú** | Cần có dropdown chọn nhanh hạnh kiểm để tránh nhập sai quy chế. |

### **3.2. Epic 3.2: Khóa sổ, In ấn và Phân tích Lớp**

#### **US 3.2.1.1: Khóa sổ lớp và kiểm tra điều kiện**

**Định dạng:** Là một GVCN, tôi muốn thực hiện thao tác khóa sổ lớp — hệ thống tự động kiểm tra và cảnh báo danh sách học sinh còn thiếu nhận xét hoặc xếp loại rèn luyện trước khi cho phép khóa — để kết quả được công bố chính thức cho học sinh, đồng thời trình lên Ban giám hiệu phê duyệt.

| Priority (MoSCoW) | Must |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | US 3.1.1.3 |
| **Nguồn/ Stakeholder** | GVCN |
| **Ghi chú** | Nếu hệ thống phát hiện thiếu, sẽ show modal danh sách học sinh kèm cột thông tin bị khuyết. |

#### **US 3.2.1.2: Xuất và in học bạ điện tử dạng PDF**

**Định dạng:** Là một GVCN, tôi muốn in học bạ ra file PDF cho từng học sinh (đơn lẻ hoặc in hàng loạt cả lớp) sau khi đã khóa sổ — để phục vụ lưu trữ học bạ giấy theo quy định và bàn giao cho học sinh khi kết thúc kỳ học.

| Priority (MoSCoW) | Should |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | US 3.2.1.1 |
| **Nguồn/ Stakeholder** | GVCN |
| **Ghi chú** | Nếu in hàng loạt, hệ thống tự động gộp chung vào 1 file PDF dài hoặc sinh thư mục. (Nên chọn dạng file PDF liên tục). |

#### **US 3.2.1.3: Xem biểu đồ so sánh kết quả lớp theo học kỳ**

**Định dạng:** Là một GVCN, tôi muốn xem biểu đồ so sánh kết quả học lực và hạnh kiểm của lớp giữa HK1 và HK2 (tỉ lệ % từng xếp loại, điểm TB lớp) — để đánh giá sự tiến bộ tổng thể của lớp và có dữ liệu chính xác báo cáo với Ban giám hiệu.

| Priority (MoSCoW) | Could |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | US 3.2.1.1 |
| **Nguồn/ Stakeholder** | GVCN |
| **Ghi chú** | Hiển thị dạng biểu đồ cột nhóm (Grouped Bar Chart) để dễ so sánh. |

## **4\. THEME 4: GIÁM SÁT, BÁO CÁO & PHÊ DUYỆT**

---

*Chủ điểm này phục vụ Ban giám hiệu và bộ phận quản lý: từ giám sát tiến độ nhập điểm theo thời gian thực, phân tích kết quả học tập, phê duyệt chính thức đến xuất tài liệu và lưu trữ cuối năm.*

### **4.1. Epic 4.1: Dashboard & Giám sát Tiến độ Nhập điểm**

#### **US 4.1.1.1: Xem dashboard tổng quan KPI toàn trường**

**Định dạng:** Là một thành viên Ban giám hiệu, tôi muốn xem dashboard tổng quan với các KPI then chốt (% lớp đã nộp điểm, % lớp đã khóa sổ, phân bố học lực Giỏi/Khá/TB/Yếu toàn trường, số HS cần quan tâm) và biểu đồ phân bố học lực theo khối/lớp — để nắm nhanh toàn cảnh tình hình học tập của BGH Nhà trường mà không cần mở nhiều báo cáo riêng lẻ.

| Priority (MoSCoW) | Must |
| :---- | :---- |
| **Estimate** | 5 SP |
| **Dependency** | Không |
| **Nguồn/ Stakeholder** | BGH Nhà trường |
| **Ghi chú** | Dashboard cần cơ chế Auto-refresh hoặc tải dữ liệu nhanh dưới 2s. |

#### **US 4.1.1.2: Theo dõi tiến độ nhập điểm theo từng giáo viên**

**Định dạng:** Là một thành viên Ban giám hiệu, tôi muốn theo dõi tiến độ nhập điểm chi tiết theo từng giáo viên (% hoàn thành, thời gian nộp lần cuối, cảnh báo màu sắc khi sắp/đã quá deadline) — để kiểm soát chặt chẽ tình hình thực hiện kế hoạch của hội đồng sư phạm.

| Priority (MoSCoW) | Must |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | Không |
| **Nguồn/ Stakeholder** | BGH Nhà trường |
| **Ghi chú** | Sử dụng màu Đỏ (quá hạn), Vàng (sắp hạn trong 24h), Xanh (đã nộp) để hiển thị trực quan. |

#### **US 4.1.1.3: Gửi thông báo nhắc nhở giáo viên muộn điểm**

**Định dạng:** Là một thành viên Ban giám hiệu, tôi muốn gửi thông báo nhắc nhở trực tiếp từ màn hình theo dõi tiến độ đến những giáo viên chưa hoàn thành — để đôn đốc tiến độ nhập liệu đúng hạn quy định.

| Priority (MoSCoW) | Should |
| :---- | :---- |
| **Estimate** | 2 SP |
| **Dependency** | US 4.1.1.2 |
| **Nguồn/ Stakeholder** | BGH Nhà trường |
| **Ghi chú** | Hệ thống tự sinh nội dung tin nhắn dạng mẫu (template notification). |

### **4.2. Epic 4.2: Báo cáo Học lực & Phê duyệt Kết quả**

#### **US 4.2.1.1: Xem báo cáo phân loại học lực chi tiết**

**Định dạng:** Là một thành viên Ban giám hiệu, tôi muốn xem báo cáo phân loại học lực chi tiết theo từng lớp/khối (kèm biểu đồ so sánh xu hướng qua các học kỳ) — để phục vụ công tác đánh giá chuyên môn và chất lượng đào tạo.

| Priority (MoSCoW) | Must |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | Không |
| **Nguồn/ Stakeholder** | BGH Nhà trường |
| **Ghi chú** | Hỗ trợ xuất báo cáo nhanh sang file Excel. |

#### **US 4.2.1.2: Quản lý danh sách học sinh cần quan tâm đặc biệt**

**Định dạng:** Là một thành viên Ban giám hiệu, tôi muốn xem danh sách học sinh cần quan tâm đặc biệt (điểm thấp, điểm giảm mạnh so kỳ trước, hạnh kiểm Yếu) — để kịp thời đưa ra quyết định can thiệp và hỗ trợ phù hợp.

| Priority (MoSCoW) | Should |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | Không |
| **Nguồn/ Stakeholder** | BGH Nhà trường |
| **Ghi chú** | Hệ thống tự động lọc theo luật (Rule-based filtering) dựa trên cấu hình điểm sàn. |

#### **US 4.2.1.3: Phê duyệt hoặc trả lại kết quả cuối kỳ lớp**

**Định dạng:** Là một thành viên Ban giám hiệu, tôi muốn phê duyệt chính thức kết quả cuối kỳ của từng lớp (lên lớp / lưu ban / khen thưởng) sau khi GVCN đã khóa sổ — hoặc trả lại cho GVCN xem lại kèm ghi chú giải thích — để kết quả được xác nhận hợp lệ có thẩm quyền trước khi có hiệu lực chính thức.

| Priority (MoSCoW) | Must |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | US 3.2.1.1 |
| **Nguồn/ Stakeholder** | BGH Nhà trường |
| **Ghi chú** | Trạng thái phê duyệt sẽ trigger phân hệ công bố điểm hiển thị cho học sinh. |

### **4.3. Epic 4.3: Khóa điểm, Xuất dữ liệu & Lưu trữ Năm học**

#### **US 4.3.1.1: Cấu hình và khóa điểm linh hoạt**

**Định dạng:** Là một thành viên Ban giám hiệu, tôi muốn cấu hình và khóa điểm theo nhiều chiều linh hoạt (theo Khối, Học kỳ, Môn học cụ thể hoặc Lớp đơn lẻ) — để kiểm soát chặt chẽ giai đoạn được phép nhập liệu và ngăn chặn mọi thay đổi điểm ngoài quy trình đã định.

| Priority (MoSCoW) | Must |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | Không |
| **Nguồn/ Stakeholder** | BGH Nhà trường |
| **Ghi chú** | Khóa điểm này mang tính chất kĩ thuật, ghi đè quyền nhập liệu của giáo viên ngay lập tức. |

#### **US 4.3.1.2: Xuất báo cáo tổng hợp theo biểu mẫu Bộ GD&ĐT**

**Định dạng:** Là một thành viên Ban giám hiệu, tôi muốn xuất báo cáo tổng hợp toàn trường ra file Excel và PDF theo biểu mẫu chuẩn của Bộ GD&ĐT — để nộp lên Phòng/Sở GD&ĐT đúng thời hạn pháp lý.

| Priority (MoSCoW) | Must |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | US 4.2.1.3 |
| **Nguồn/ Stakeholder** | Ban Giám hiệu |
| **Ghi chú** | Thiết kế cấu trúc cột đúng 100% so với thông tư hướng dẫn hiện hành của Bộ. |

#### **US 4.3.1.3: In học bạ hàng loạt toàn khối/trường ra file ZIP**

**Định dạng:** Là một thành viên Ban giám hiệu, tôi muốn in và đóng gói học bạ hàng loạt của toàn khối hoặc toàn trường ra một file nén ZIP chứa các file PDF tương ứng — để hoàn thành đầy đủ nghĩa vụ lưu trữ hồ sơ cuối năm và tiết kiệm thời gian xử lý thủ công.

| Priority (MoSCoW) | Should |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | US 3.2.1.2, US 4.2.1.3 |
| **Nguồn/ Stakeholder** | BGH Nhà trường |
| **Ghi chú** | Hệ thống xử lý ngầm (Background Job) và thông báo qua chuông khi file ZIP sẵn sàng download. |

#### **US 4.3.1.4: Đóng băng (Archive) toàn bộ dữ liệu năm học**

**Định dạng:** Là một thành viên Ban giám hiệu, tôi muốn chốt và archive toàn bộ kết quả học tập của một năm học (với xác nhận mật khẩu cấp 2\) để dữ liệu chuyển sang chế độ Read-only hoàn toàn, không ai có thể chỉnh sửa — để đảm bảo tính toàn vẹn lịch sử và tuân thủ quy định lưu trữ tối thiểu 5 năm.

| Priority (MoSCoW) | Must |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | Tất cả các US phê duyệt hoàn tất |
| **Nguồn/ Stakeholder** | BGH Nhà trường |
| **Ghi chú** | Mật khẩu cấp 2 cần hash bảo mật cao. Chỉ Super Admin mới kích hoạt được tính năng này. |

## **5\. THEME 5: CẤU HÌNH KHAI BÁO ĐIỂM**

---

*Chủ điểm này thiết lập “bộ khung” hạ tầng cho toàn bộ hoạt động nhập điểm: từ định nghĩa cấu phần điểm, xây dựng mẫu bảng điểm, lập lịch khai báo đến quản lý kho nhận xét dùng chung toàn trường.*

### **5.1. Epic 5.1: Quản lý Danh mục Con điểm**

#### **US 5.1.1.1: Quản lý CRUD danh mục con điểm**

**Định dạng:** Là một thành viên Ban giám hiệu, tôi muốn quản lý danh mục con điểm (Thêm/Sửa/Xóa đơn lẻ và hàng loạt) — để duy trì kho cấu phần điểm chuẩn, làm nền tảng cho tất cả Mẫu số điểm trong hệ thống.

| Priority (MoSCoW) | Must |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | Không |
| **Nguồn/ Stakeholder** | BGH Nhà trường |
| **Ghi chú** | Bao gồm các con điểm quen thuộc như TX1, TX2, GK, CK... |

#### **US 5.1.1.2: Cảnh báo ràng buộc khi xóa con điểm**

**Định dạng:** Là một thành viên Ban giám hiệu, tôi muốn hệ thống hiển thị cảnh báo chặn khi cố xóa con điểm đang được sử dụng trong mẫu số điểm đang hoạt động — để ngăn ngừa tình trạng hỏng cấu trúc dữ liệu bảng điểm thực tế của giáo viên.

| Priority (MoSCoW) | Must |
| :---- | :---- |
| **Estimate** | 2 SP |
| **Dependency** | US 5.1.1.1 |
| **Nguồn/ Stakeholder** | BGH Nhà trường |
| **Ghi chú** | Cần viết câu lệnh kiểm tra (Foreign Key Check) trước khi thực thi xóa. |

### **5.2. Epic 5.2: Quản lý Đợt khai báo điểm**

#### **US 5.2.1.1: Quản lý cấu hình đợt khai báo điểm**

**Định dạng:** Là một thành viên Ban giám hiệu, tôi muốn tạo, chỉnh sửa, khóa/mở và xóa các đợt khai báo điểm (với đầy đủ thông tin: thời gian mở/đóng, Khối/Lớp áp dụng, Môn học, Mẫu số điểm, tùy chọn cho phép nộp muộn và tự động khóa khi hết deadline) — để kiểm soát chính xác thời điểm và phạm vi giáo viên được phép nhập điểm cho từng môn/khối/học kỳ.

| Priority (MoSCoW) | Must |
| :---- | :---- |
| **Estimate** | 5 SP |
| **Dependency** | Không |
| **Nguồn/ Stakeholder** | BGH Nhà trường |
| **Ghi chú** | Cần viết bộ scheduler (cron job) chạy ngầm để tự động quét trạng thái đóng đợt theo deadline. |

### **5.3. Epic 5.3: Quản lý Mẫu số điểm**

#### **US 5.3.1.1: Thiết lập cấu trúc và hệ số Mẫu số điểm**

**Định dạng:** Là một thành viên Ban giám hiệu, tôi muốn xây dựng Mẫu số điểm hoàn chỉnh bao gồm việc chọn các con điểm và cấu hình hệ số tính cho từng cột điểm (ví dụ: TXx1, GKx2, CKx3) — để định nghĩa chính xác cách tổ chức bảng điểm áp dụng cho từng môn/khối/học kỳ.

| Priority (MoSCoW) | Must |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | US 5.1.1.1 |
| **Nguồn/ Stakeholder** | BGH Nhà trường |
| **Ghi chú** | Cấu hình linh hoạt hệ số nguyên dương. |

#### **US 5.3.1.2: Xem trước (Preview) công thức và bảng mẫu số điểm**

**Định dạng:** Là một thành viên Ban giám hiệu, tôi muốn xem preview công thức tính điểm TB cùng giao diện cấu trúc bảng điểm thực tế ngay trên màn hình thiết lập mẫu điểm — để kiểm tra tính chính xác trực quan trước khi ban hành áp dụng chính thức.

| Priority (MoSCoW) | Should |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | US 5.3.1.1 |
| **Nguồn/ Stakeholder** | BGH Nhà trường |
| **Ghi chú** | Giao diện preview hiển thị dạng bảng tĩnh có công thức render giả lập. |

### **5.4. Epic 5.4: Ngân hàng Nhận xét**

#### **US 5.4.1.1: Quản lý CRUD kho nhận xét**

**Định dạng:** Là một thành viên Ban giám hiệu, tôi muốn quản lý kho nhận xét dùng chung toàn trường (Thêm/Sửa/Xóa theo Môn học và Khối) — để cung cấp cho giáo viên bộ môn nguồn nhận xét chuẩn, đồng nhất.

| Priority (MoSCoW) | Should |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | Không |
| **Nguồn/ Stakeholder** | BGH Nhà trường |
| **Ghi chú** | Kho nhận xét cần phân loại rõ ràng theo mã nhận xét (ví dụ: MA\_TOT\_01, MA\_CANGCO\_01). |

#### **US 5.4.1.2: Import hàng loạt kho nhận xét từ Excel**

**Định dạng:** Là một thành viên Ban giám hiệu, tôi muốn import hàng loạt lời phê từ file Excel với tính năng validate trùng mã nhận xét và môn học không hợp lệ — để tối ưu hóa thời gian thiết lập hệ thống đầu năm học.

| Priority (MoSCoW) | Should |
| :---- | :---- |
| **Estimate** | 3 SP |
| **Dependency** | US 5.4.1.1 |
| **Nguồn/ Stakeholder** | BGH Nhà trường |
| **Ghi chú** | Trả thông báo lỗi gom cụm (ví dụ: "Dòng số 5 lỗi mã môn học"). |

## **6\. THEME 6: CẤU HÌNH HỆ THỐNG ĐÁNH GIÁ**

---

*Chủ điểm này thiết lập các quy tắc đánh giá nền tảng của BGH Nhà trường: công thức tính điểm trung bình, thang xếp loại học lực và giới hạn số lần chỉnh sửa điểm sau khi đã nộp — áp dụng thống nhất cho toàn bộ hệ thống.*

### **6.1. Epic 6.1: Cấu hình Quy tắc Đánh giá Toàn hệ thống**

#### **US 6.1.1.1: Cấu hình công thức tính điểm và dải phân bậc học lực**

**Định dạng:** Là một thành viên Ban giám hiệu, tôi muốn cấu hình quy tắc đánh giá học tập trong giao diện tập trung bao gồm: công thức tính điểm TB học kỳ/năm và các mức phân loại học lực (Giỏi/Khá/TB/Yếu/Kém kèm khoảng điểm và màu sắc nhận diện) — để toàn hệ thống tính toán nhất quán theo đúng quy chế trường.

| Priority (MoSCoW) | Must |
| :---- | :---- |
| **Estimate** | 5 SP |
| **Dependency** | Không |
| **Nguồn/ Stakeholder** | BGH Nhà trường, Ban giám hiệu (Hội đồng đào tạo) |
| **Ghi chú** | Dải màu sắc sẽ được tái sử dụng trên màn hình xem điểm của Học sinh và Dashboard BGH. |

#### **US 6.1.1.2: Cấu hình giới hạn số lần chỉnh sửa điểm**

**Định dạng:** Là một thành viên Ban giám hiệu, tôi muốn cấu hình giới hạn số lần giáo viên bộ môn được phép mở/chỉnh sửa dữ liệu điểm số sau khi đã Submit — để đảm bảo tính minh bạch, hạn chế chỉnh sửa điểm tùy tiện ngoài quy trình kiểm soát.

| Priority (MoSCoW) | Must |
| :---- | :---- |
| **Estimate** | 2 SP |
| **Dependency** | Không |
| **Nguồn/ Stakeholder** | BGH Nhà trường |
| **Ghi chú** | Vượt quá số lần cấu hình, hệ thống sẽ khóa cứng nút sửa, yêu cầu làm đơn giải trình lên BGH để mở quyền thủ công. |

## **Phụ lục A — Checklist tự kiểm INVEST**

---

BA tự kiểm trước khi đưa story vào review. Mỗi story nên tích đủ 6 ô để đạt tiêu chuẩn.

| Tiêu chí | Câu hỏi tự kiểm | Đạt? |
| :---- | :---- | :---- |
| **Independent** | Story có làm được độc lập, không bị khóa cứng vào story khác? | ☐ |
| **Negotiable** | Còn không gian trao đổi về cách làm, chưa chốt cứng giải pháp? | ☐ |
| **Valuable** | Giá trị cho người dùng/nghiệp vụ có rõ ràng? | ☐ |
| **Estimable** | Team có đủ thông tin để ước lượng? | ☐ |
| **Small** | Đủ nhỏ để xong trong 1 sprint? | ☐ |
| **Testable** | Có thể viết acceptance criteria kiểm chứng được? | ☐ |

## **Phụ lục B — Definition of Ready (DoR)**

* Story đạt INVEST.

* Đã có AC đầy đủ (tài liệu 03).

* Các block điều kiện cần thiết đã có.

* Dependency rõ; câu hỏi mở đã giải đáp.
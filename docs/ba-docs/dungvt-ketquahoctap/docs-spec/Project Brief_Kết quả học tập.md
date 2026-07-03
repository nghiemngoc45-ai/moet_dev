# **PROJECT BRIEF — TÀI LIỆU NỀN TẢNG DỰ ÁN**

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
| v1.0 | 02/07/2026 | DungVT | Khởi tạo tài liệu Project Brief |

## **1\. BỐI CẢNH & VẤN ĐỀ Nghiệp VỤ**

Hiện trạng công tác quản lý điểm số and đánh giá xếp loại học sinh tại các nhà trường phổ thông vẫn đang đối mặt với nhiều rào cản từ quy trình thủ công and bán tự động. Giáo viên bộ môn thường xuyên phải ghi nhận điểm ra sổ giấy cá nhân hoặc nhập liệu rời rạc trên các file Excel cục bộ, dẫn đến nguy cơ sai sót cao trong quá trình tính toán điểm trung bình trọng số, đồng thời làm chậm tiến độ bàn giao dữ liệu cho Giáo viên chủ nhiệm (GVCN).

Sự thiếu vắng một công cụ tập trung khiến việc kiểm soát tiến độ nhập liệu của Ban giám hiệu gặp nhiều khó khăn, không thể đôn đốc kịp thời trước thời hạn khóa sổ. Về phía học sinh and phụ huynh, việc tiếp cận kết quả học tập bị gián đoạn, chỉ được thông báo vào cuối kỳ qua sổ liên lạc giấy, làm mất đi tính kịp thời trong tương tác giáo dục. Dự án Hệ thống Quản lý Kết quả Học tập ra đời nhằm số hóa toàn diện quy trình học vụ này, đảm bảo tính chính xác tuyệt đối, minh bạch dữ liệu lịch sử and tuân thủ nghiêm ngặt các thông tư, quy định pháp lý hiện hành của Bộ Giáo dục và Đào tạo.

## **2\. MỤC TIÊU & CHỈ SỐ THÀNH CÔNG (METRICS)**

Hệ thống đặt ra các mục tiêu nghiệp vụ định lượng cốt lõi có khả năng đo lường trực tiếp:

| \# | Mục tiêu chiến lược | Chỉ số đo lường (Metric) | Mục tiêu số tối thiểu   |
| ----- | :---- | :---- | :---- |
| 1 | Tự động hóa hoàn toàn tiến trình tính điểm trung bình tổng kết | Tỷ lệ sai lệch công thức toán học do con người | **0% sai lệch dữ liệu** |
| 2 | Rút ngắn thời gian xử lý hồ sơ tổng kết cuối học kỳ của GVCN | Thời gian đóng băng and khóa sổ lớp học vụ | **Giảm 85% thời gian xử lý** |
| 3 | Nâng cao tốc độ phản hồi thông tin học vụ đến Phụ huynh | Độ trễ phát tin nhắn thông báo khi có điểm mới | **Tức thì (≤ 30 giây)** |

## **3\. PHẠM VI TRIỂN KHAI (SCOPE)**

### **3.1. Trong phạm vi dự án (In scope)**

Dự án chịu trách nhiệm hoàn thiện 6 phân hệ chức năng nền tảng:

* **Phân hệ Học sinh:** Giao diện hiển thị ma trận điểm tổng hợp, nhận xét bộ môn, biểu đồ trực quan xu hướng tiến bộ and công cụ kết xuất bảng điểm PDF chính thống.  
* **Phân hệ Giáo viên bộ môn:** Bộ lọc danh sách lớp giảng dạy, nhập điểm trực tiếp inline lưu nháp, kết nối kho ngân hàng nhận xét, import hàng loạt qua Excel and xem vết nhật ký Audit Log sửa điểm.  
* **Phân hệ Giáo viên chủ nhiệm:** Ma trận tổng kết lớp chủ nhiệm, drill-down xem chi tiết điểm thành phần, nhập đánh giá xếp loại rèn luyện (hạnh kiểm) and công cụ kiểm tra logic validation để khóa sổ lớp học vụ.  
* **Phân hệ Ban giám hiệu & Quản trị:** Dashboard KPI giám sát tiến độ thời gian thực, bắn tin nhắc nhở giáo viên chậm trễ, cấu hình khóa điểm diện rộng, xuất biểu mẫu báo cáo chuẩn Bộ GD&ĐT and đóng băng vĩnh viễn (Archive) kho lưu trữ dữ liệu năm học.

### **3.2. Ngoài phạm vi dự án (Out of scope)**

Các hạng mục kỹ thuật and nghiệp vụ sau đây được xác định loại trừ để tránh hiện tượng tràn phạm vi (Scope Creep):

* Hệ thống Quản lý Học liệu and Tổ chức thi trực tuyến (LMS / Online Testing).  
* Hệ thống Quản lý Tài chính, thu học phí, các khoản bảo hiểm and dịch vụ phụ trợ của học sinh.  
* Xếp lịch thời khóa biểu gốc toàn trường (Hạng mục này do module Sổ đầu bài điện tử liên kết cung cấp tham số đầu vào).

## **4\. BẢNG PHÂN TÍCH VAI TRÒ CÁC BÊN LIÊN QUAN (STAKEHOLDERS MAITRIX)**

Phân định thẩm quyền and trách nhiệm xử lý theo mô hình phân quyền RACI chung:

| Bên liên quan / Nhân sự | Phòng ban phụ trách | Vai trò (RACI) | Mối quan tâm, kỳ vọng cốt lõi   |
| :---- | :---- | :---: | :---- |
| **Ban Giám Hiệu (BGH)** | Hội đồng Nhà trường | **Accountable (A)** | Giám sát tiến độ toàn trường, phê duyệt kết quả and kết xuất tệp nộp Sở/Phòng GD&ĐT đúng kỳ hạn. |
| **Giáo viên bộ môn (GVBM)** | Tổ chuyên môn | **Responsible (R)** | Nhập điểm nhanh chóng, hạn chế thao tác lặp, import dữ liệu từ Excel mượt mà không lỗi font chữ. |
| **Giáo viên chủ nhiệm (GVCN)** | Khối quản lý lớp | **Responsible (R)** | Rà soát điểm tổng hợp chính xác, nhập hạnh kiểm tiện lợi and thực hiện khóa sổ lớp an toàn. |
| **Học sinh & Phụ huynh** | Cộng đồng học đường | **Informed (I)** | Xem kết quả trực quan rõ ràng, nhận thông báo biến động điểm tức thì để điều chỉnh kế hoạch học tập. |

## **5\. GIẢ ĐỊNH & RÀNG BUỘC PHÁP LÝ / CÔNG NGHỆ**

**5.1. Giả định nền tảng (Assumptions):**

* Hệ thống thông tư quy chế đánh giá học viên của Bộ GD&ĐT không thay đổi đột xuất cấu trúc trọng số trong năm học 2025 \- 2026\.  
* Hạ tầng mạng nội bộ and máy tính đầu cuối của nhà trường đáp ứng tiêu chuẩn kết nối Internet ổn định liên tục.

**5.2. Ràng buộc dự án (Constraints):**

* **Ràng buộc pháp lý:** Tuân thủ nghiêm ngặt quy trình tính toán and phân bậc học lực theo Thông tư 22/2021/TT-BGDĐT.  
* **Ràng buộc công nghệ:** Bắt buộc phải tích hợp đồng bộ kiến trúc xác thực tập trung (SSO OAuth2) với cổng danh mục nhân sự đang vận hành của hệ sinh thái giáo dục K12Online.

## **6\. QUẢN TRỊ RỦI RO CHÍNH TRONG DỰ ÁN**

| \# | Nguy cơ / Rủi ro phát sinh | Mức độ nguy hiểm | Biện pháp giảm thiểu rủi ro chủ động   |
| ----- | :---- | :---: | :---- |
| 1 | Rò rỉ thông tin hoặc giáo viên cố tình sửa đổi điểm số bất hợp pháp ngoài quy trình | **CAO (High)** | Thiết lập cơ chế ghi nhật ký tự động không thể đảo ngược ở mức Database (Audit Log Level), áp dụng mật khẩu cấp 2 and hash chuỗi bảo mật SHA-256 cho toàn bộ dữ liệu trạng thái đã đóng băng. |
| 2 | Hệ thống bị nghẽn mạng, quá tải request (Downtime) vào tuần cuối cùng của kỳ học khi toàn trường cùng vào nhập điểm | **CAO (High)** | Triển khai kiến trúc microservices trên nền tảng AWS Cloud, thiết lập cơ chế tự động mở rộng vùng tài nguyên (Auto-scaling Groups) and tối ưu bộ nhớ đệm cache Redis cho các luồng truy vấn tĩnh. |

## **7\. QUY TRÌNH NGHIỆP VỤ MỤC TIÊU ĐẦU CUỐI (TO-BE FLOW)**

**Luồng nghiệp vụ mong muốn (To-Be):** Hệ thống loại bỏ hoàn toàn việc lưu trữ file Excel trung gian cục bộ. Quy trình học vụ vận hành khép kín trực tiếp trên nền tảng đám mây tập trung, đảm bảo dữ liệu chạy mượt mà từ phân hệ nhập liệu của giáo viên bộ môn cho đến khi học sinh nhận được bảng điểm PDF chính thức trên thiết bị di động.

| ID\# | Tên bước nghiệp vụ | Mô tả chi tiết hành động nghiệp vụ | Người thực hiện | Ghi chú biên kiểm   |
| ----- | :---- | :---- | :---- | :---- |
| STEP\_01 | **Nhập điểm & Nhận xét** | Giáo viên bộ môn thực hiện lọc lớp phụ trách, nhập điểm số inline and lưu nháp an toàn hoặc import tệp định dạng Excel. | GVBM | FE validate tự động \[0.0 \- 10.0\]. |
| STEP\_02 | **Nộp chính thức** | Giáo viên rà soát toàn bộ ma trận, bấm Submit chính thức để gửi đầu điểm and tự động đóng quyền sửa đổi cá nhân. | GVBM | Ghi log phiên lưu trữ vào DB. |
| STEP\_03 | **Đánh giá Tổng kết Lớp** | GVCN xem ma trận tổng hợp, drill-down kiểm tra điểm lỗi, chọn danh mục hạnh kiểm xếp loại rèn luyện and bấm nút Khóa sổ lớp học vụ. | GVCN | Hệ thống tự động chạy bộ lọc chặn thiếu điểm. |
| STEP\_04 | **Phê duyệt & Công bố** | Ban giám hiệu rà soát KPI dashboard tiến độ trường học, bấm Phê duyệt chính thức để trigger mở cổng thông báo công bố điểm cho Học sinh. | BGH Nhà trường | Dữ liệu chuyển vĩnh viễn sang trạng thái Read-only. |

## **8\. YÊU CẦU PHI CHỨC NĂNG NỀN TẢNG TOÀN DỰ ÁN (PROJECT NFR)**

| Phân loại NFR | Cam kết ngưỡng đo lường kỹ thuật tối thiểu (KPI)   |
| :---- | :---- |
| **Hiệu năng (Performance)** | 95% tổng số tác vụ request API thông thường phải phản hồi kết quả về trình duyệt \< 2 giây khi hệ thống chịu mức tải 10,000 người dùng đồng thời. |
| **Khả dụng (Availability)** | Cam kết tỷ lệ uptime máy chủ vận hành đạt ngưỡng 99.9% tính trên chu kỳ một tháng, ngoại trừ các khung giờ bảo trì hệ thống định kỳ được thông báo trước. |
| **Bảo mật (Security)** | Toàn bộ dữ liệu truyền tải qua đường truyền internet bắt buộc mã hóa mã hóa TLS 1.3. Mã hóa dữ liệu lưu trữ (Encryption at rest) chuẩn AES-256 cho phân hệ điểm lõi. |
| **Mở rộng (Scalability)** | Kiến trúc hệ quản trị cơ sở dữ liệu and phân phối tải phải đảm bảo khả năng chịu tăng trưởng mở rộng dữ liệu gấp 3 lần (3x) trong vòng 12 tháng kế tiếp mà không suy giảm hiệu năng. |
| **Trải nghiệm (Usability)** | Học sinh and phụ huynh phải có khả năng hoàn tất quy trình tra cứu bảng điểm and tải xuống tệp PDF chính thức trong vòng tối đa không quá 3 bước tương tác chuột. |
| **Tuân thủ (Compliance)** | Đầu ra cấu trúc file dữ liệu and logic tính bậc học lực cam kết tuân thủ chính xác 100% theo quy định thông tư hướng dẫn của Bộ Giáo dục và Đào tạo Việt Nam. |

## **9\. THUẬT NGỮ & TỪ ĐIỂN NGHIỆP VỤ DỰ ÁN (GLOSSARY)**

| Thuật ngữ viết tắt | Định nghĩa / Giải thích ý nghĩa nghiệp vụ đồng bộ   |
| :---- | :---- |
| **GVBM / GVCN / BGH** | Lần lượt là ba vai trò tác nhân cốt lõi trong hệ thống: Giáo viên bộ môn, Giáo viên chủ nhiệm, and Ban Giám Hiệu nhà trường. |
| **TX / GK / CK / TB** | Các đầu mục cấu phần con điểm học vụ: Thường xuyên (Hệ số 1), Giữa kỳ (Hệ số 2), Cuối kỳ (Hệ số 3), and Điểm Trung bình môn tổng kết. |
| **Archive (Lưu trữ lịch sử)** | Trạng thái đóng băng toàn diện cơ sở dữ liệu năm học cũ, ngắt kết nối biên tập and chuyển sang chế độ chỉ đọc Read-only tuyệt đối để phục vụ mục đích lưu trữ tối thiểu 5 năm theo luật định. |
| **Audit Log (Vết nhật ký)** | Chuỗi dữ liệu ghi lại toàn bộ hành vi can thiệp sửa đổi hệ thống điểm số (Ghi nhận rõ: Ai sửa, sửa ô nào, thời gian nào, giá trị cũ là gì, giá trị mới là gì and lý do thực hiện) không thể xóa bỏ. |

## **10\. CÂU HỎI MỞ CẦN LÀM RÕ VỚI HỘI ĐỒNG KHẢO THÍ (OPEN QUESTIONS)**

| \# | Nội dung câu hỏi cần làm rõ mặt nghiệp vụ | Cán bộ chịu trách nhiệm trả lời | Trạng thái xử lý   |
| ----- | :---- | :---- | ----- |
| 1 | Quy trình xử lý and mở khóa kỹ thuật đối với các trường hợp học sinh phúc khảo, thắc mắc điểm số sau khi BGH đã bấm nút phê duyệt chính thức and công bố điểm ra sao? | BGH Nhà trường & Phòng Khảo thí | **ĐÃ GIẢI ĐÁP** (Xử lý qua form đề xuất mã bảo mật cấp 2\) |

***Kết luận biên kiểm tài liệu:** Hồ sơ tài liệu nền tảng Project Brief v1.0 đã hoàn tất kết cấu đặc tả end-to-end, đóng vai trò làm kim chỉ nam kiến trúc để toàn bộ các User Story and kịch bản nghiệm thu AC lẻ sau này tham chiếu ráp nối vào dự án mà không gây xung đột hệ thống.*
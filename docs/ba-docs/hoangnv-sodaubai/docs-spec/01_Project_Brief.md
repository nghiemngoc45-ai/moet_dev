# Project Brief

**Module Sổ đầu bài — Tài liệu nền dự án**

| | |
|---|---|
| **Mã dự án** | [MÃDA] |
| **Phiên bản** | v0.1 |
| **Ngày** | 02/07/2026 |
| **BA phụ trách** | Hoangnv |
| **Người review** | *(chưa xác định)* |
| **Trạng thái review** | Chưa review |

> Tài liệu này thiết lập bức tranh tổng cho cả dự án: tại sao làm, phạm vi tới đâu, ai liên quan, luồng nghiệp vụ và ngưỡng phi chức năng nền. Các user story và AC lẻ (xem *02_User_Stories.md* và *03_Acceptance_Criteria_and_Specs.md*) ráp vào bức tranh này.

## Lịch sử thay đổi

| Version | Ngày | Người sửa | Nội dung thay đổi |
|---|---|---|---|
| v0.1 | 02/07/2026 | Hoangnv | Khởi tạo Project Brief dựa trên 02_User_Stories.md và 03_Acceptance_Criteria_and_Specs.md (27 user story, 3 Theme: Nghiệp vụ Sổ đầu bài & Giảng dạy, Quản trị Hệ thống & Chữ ký số, Giám sát & Báo cáo) |

---

## 1. Bối cảnh & vấn đề

Việc ghi chép sổ đầu bài (nội dung tiết học, sĩ số, nhận xét, xếp loại tiết học) tại nhiều trường hiện vẫn thực hiện trên sổ giấy hoặc các công cụ rời rạc, không có cơ chế xác thực pháp lý cho việc ký xác nhận của giáo viên. Điều này dẫn đến các vấn đề:

- Không có bằng chứng pháp lý (chữ ký số) cho việc giáo viên đã thực hiện đúng nội dung, tiến độ giảng dạy theo từng tiết học.
- Giáo viên chủ nhiệm/Ban giám hiệu khó tổng hợp real-time tình trạng ký sổ của cả lớp/cả trường để đôn đốc và chốt sổ đúng hạn hàng tuần.
- Việc dạy bù không được kiểm soát tập trung, dễ xảy ra xung đột lịch (trùng giáo viên, trùng phòng, trùng lớp) và không liên kết được với sổ đầu bài của tiết học gốc.
- Khi giáo viên nghỉ/vắng, việc nhờ đồng nghiệp ký thay không có cơ chế ủy quyền rõ ràng, dễ dẫn đến ký hộ không đúng thẩm quyền hoặc không có dấu vết kiểm toán.
- Quản lý chứng thư số (chữ ký số) của giáo viên (USB Token, Remote Signing) chưa được số hóa, khó theo dõi hạn hiệu lực và tình trạng thu hồi.
- Ban giám hiệu thiếu báo cáo thống kê tổng hợp (theo giáo viên, theo lớp, theo tuần) để đánh giá mức độ tuân thủ và chất lượng dạy học.

Dự án **Sổ đầu bài** ra đời nhằm số hóa toàn bộ quy trình ghi nhận, ký số và chốt sổ đầu bài điện tử — từ ký chính, ký thay, quản lý lịch dạy bù, cấu hình thời gian ký/xếp loại, quản lý chứng thư số và phân công ký thay, đến báo cáo giám sát tổng hợp cho Ban giám hiệu.

## 2. Mục tiêu & chỉ số thành công

| # | Mục tiêu | Chỉ số đo (metric) | Mục tiêu số |
|---|---|---|---|
| 1 | Số hóa toàn bộ quy trình ký sổ đầu bài và ký chốt sổ hàng tuần | % tiết học được ký số qua hệ thống thay vì sổ giấy | 100% |
| 2 | Đảm bảo tính pháp lý của hồ sơ giảng dạy qua chữ ký số | % giáo viên đang hoạt động có chứng thư số hợp lệ được cấu hình trên hệ thống | 100% |
| 3 | Giảm thời gian Giáo viên chủ nhiệm/Ban giám hiệu nắm bắt tiến độ ký sổ trước khi chốt | Thời gian trung bình để xem tổng quan tình trạng ký sổ của lớp/tuần | ≤ 1 phút (qua màn hình Ký chốt sổ đầu bài) |
| 4 | Đảm bảo kỷ luật thời gian ký sổ theo quy định nhà trường | % tiết học được ký đúng hạn cấu hình "Thời gian ký" (Epic 2.1) | ≥ 95% |
| 5 | Kiểm soát chặt chẽ việc ủy quyền ký thay khi giáo viên vắng mặt | % lượt ký thay có bản ghi "Phân công ký thay" đã được phê duyệt hợp lệ | 100% |
| 6 | Tránh xung đột lịch khi xếp lịch dạy bù | % yêu cầu dạy bù được hệ thống kiểm tra xung đột (giáo viên/lớp/phòng) trước khi duyệt | 100% |

## 3. Phạm vi (Scope)

### 3.1. Trong phạm vi (In scope)

- **Theme 1 — Nghiệp vụ Sổ đầu bài và Giảng dạy**:
  - Epic 1.1 — Ký và Chốt sổ đầu bài: Ký chính (giáo viên tự ký tiết mình dạy), Ký thay (ký hộ đồng nghiệp theo phân công), bộ lọc theo tuần, bảng thống kê tình trạng ký sổ theo lớp, ký chốt sổ đầu bài tuần của Giáo viên chủ nhiệm/Quản lý.
  - Epic 1.2 — Quản lý Lịch dạy bù: Tiết dạy bù, Ngày dạy bù, thêm mới (Giáo viên/Admin), phê duyệt/từ chối, kiểm tra xung đột lịch, nhập/xuất Excel hàng loạt.
- **Theme 2 — Quản trị Hệ thống và Chữ ký số**:
  - Epic 2.1 — Quản lý cấu hình hệ thống: Cấu hình "Thời gian ký" cho GVBM và GVCN/Nhà trường, danh mục "Xếp loại" tiết học (CRUD, nhập/xuất Excel).
  - Epic 2.2 — Quản lý Chứng thư số và Ủy quyền ký: Khai báo/xem chứng thư số (Remote Signing tích hợp CA của bên thứ 3, USB Token tích hợp qua ứng dụng cục bộ K12Online-EDOC), Phân công ký thay (tạo, phê duyệt/từ chối/thu hồi, nhập/xuất Excel).
- **Theme 3 — Giám sát và Báo cáo**:
  - Epic 3.1 — Theo dõi Tổng quan và Báo cáo Thống kê: Thống kê tình hình ký sổ theo giáo viên/theo tuần, thống kê tình hình theo lớp/theo tuần, các bộ lọc (tuần, khối, lớp, giáo viên), tải lại số liệu real-time.

### 3.2. Ngoài phạm vi (Out of scope)

- Phát hành, cấp mới chứng thư số (CA) — hệ thống chỉ tích hợp và hiển thị thông tin chứng thư số đã được cấp bởi nhà cung cấp bên thứ 3 (Viettel-CA, VNPT-CA, MySign...), không tự phát hành chữ ký số.
- Thanh toán / quản lý chi phí dịch vụ chữ ký số với nhà cung cấp CA.
- Quản lý nội dung chương trình giảng dạy (giáo án, phân phối chương trình môn học) — hệ thống chỉ ghi nhận nhận xét/tiến độ tiết học đã dạy, không soạn giáo án.
- Ứng dụng di động (mobile app) riêng cho giáo viên — phạm vi hiện tại chỉ trên nền web.
- Quản lý thời khóa biểu gốc (phân công giảng dạy, xếp thời khóa biểu) — hệ thống chỉ tiêu thụ dữ liệu thời khóa biểu có sẵn để hiển thị lưới Ký sổ đầu bài, không tạo mới/chỉnh sửa thời khóa biểu.

## 4. Stakeholders

| Bên / Người | Phòng ban | Vai trò (RACI) | Mối quan tâm chính |
|---|---|---|---|
| Giáo viên bộ môn | Tổ chuyên môn | Responsible (thực hiện ký chính/ký thay) | Ghi nhận nhanh nội dung tiết học, ký số đúng hạn, không bị khóa quyền ký oan |
| Giáo viên chủ nhiệm (GVCN) | Tổ chuyên môn / Chủ nhiệm lớp | Responsible & Accountable (chốt sổ tuần của lớp) | Theo dõi tiến độ ký sổ toàn lớp, chốt sổ đúng hạn, mở chốt khi cần sửa sai sót |
| Quản trị viên / Ban giám hiệu / Giáo vụ | Ban giám hiệu / Phòng Giáo vụ | Accountable (cấu hình hệ thống, phê duyệt, giám sát toàn trường) | Cấu hình thời gian ký, xếp loại, quản lý chứng thư số, phê duyệt dạy bù/ký thay, xem báo cáo tổng hợp |
| Nhà cung cấp chứng thư số (CA: Viettel-CA, VNPT-CA, MySign...) | Đối tác bên thứ 3 | Consulted (cung cấp dịch vụ xác thực chữ ký số) | Đảm bảo tính hợp lệ, còn hiệu lực của chứng thư số khi hệ thống gọi API xác thực |

## 5. Giả định & ràng buộc

### 5.1. Giả định (Assumptions)

- Hệ thống đã có sẵn dữ liệu thời khóa biểu gốc (phân công giảng dạy: giáo viên, lớp, môn, tiết) làm nền để hiển thị lưới Ký sổ đầu bài.
- Danh mục tuần học (thời gian bắt đầu/kết thúc từng tuần) và danh mục ngày nghỉ lễ toàn trường đã hoặc sẽ được cấu hình sẵn.
- Giáo viên sử dụng 1 trong 2 hình thức chữ ký số: Remote Signing (ký qua API nhà cung cấp CA) hoặc USB Token (ký qua ứng dụng cục bộ K12Online-EDOC chạy ngầm trên máy giáo viên).
- Người dùng thao tác trên nền web, có kết nối mạng ổn định trong khuôn viên trường; với USB Token cần có kết nối tới cổng localhost của ứng dụng EDOC trên máy giáo viên.

### 5.2. Ràng buộc (Constraints)

- Tiết học đã được Giáo viên bộ môn ký số thì không được sửa/ký lại trừ khi tuần đó chưa bị khóa (chốt sổ).
- Tuần học đã được Giáo viên chủ nhiệm/Ban giám hiệu ký chốt sổ sẽ khóa toàn bộ tiết học trong tuần đó của Giáo viên bộ môn; muốn sửa phải "Mở chốt sổ" trước.
- Không cho chốt sổ tuần nếu vẫn còn tiết học chưa được Giáo viên bộ môn ký số (đảm bảo thứ tự: GVBM ký trước → GVCN chốt sau).
- Việc ký thay chỉ hợp lệ khi có bản ghi "Phân công ký thay" đã được phê duyệt, còn hiệu lực (chưa hết hạn áp dụng, chưa bị thu hồi).
- Không cho xóa danh mục "Xếp loại" đã từng được sử dụng trong dữ liệu sổ đầu bài — chỉ được chuyển trạng thái "Ngừng hoạt động".
- Không cho lưu/duyệt phân công ký thay nếu giáo viên được chọn ký thay chưa khai báo chứng thư số hợp lệ hoặc chứng thư đã hết hạn.
- Hệ thống phải kiểm tra xung đột lịch (giáo viên/lớp/phòng) trước khi duyệt hoặc lưu lịch dạy bù.
- Mọi thao tác ký số, phê duyệt, thu hồi phải ghi log đầy đủ (ai, khi nào, thao tác gì) phục vụ truy vết pháp lý.

## 6. Rủi ro chính

| # | Rủi ro | Mức (Cao/TB/Thấp) | Biện pháp giảm thiểu |
|---|---|---|---|
| 1 | Phụ thuộc vào hệ thống bên thứ 3 (CA Remote Signing, ứng dụng cục bộ EDOC cho USB Token) — có thể timeout, mất kết nối hoặc phần mềm cục bộ chưa bật | Cao | Đã thiết kế bảng mã lỗi & hành vi xử lý chi tiết (CA_VAL_404, CA_VAL_409, CA_ERR_AUTH, CA_TIMEOUT_504, EDOC_NOT_FOUND, USB_NOT_PLUGGED, TOKEN_LOCKED, MULTIPLE_TOKENS) với thông báo rõ ràng hướng dẫn giáo viên xử lý (xem 03_Acceptance_Criteria_and_Specs US 2.2.5) |
| 2 | Quy tắc khóa/mở chốt sổ, ký thay, cấu hình thời gian ký có nhiều điều kiện lồng nhau (BR), dễ hiểu sai giữa BA/Dev/QA dẫn đến sai lệch quyền ký | TB | Thống nhất toàn bộ Business Rules theo từng US trong 03_Acceptance_Criteria_and_Specs.md, review kỹ với Ban giám hiệu/Giáo vụ thực tế trước khi phát triển |
| 3 | Xung đột lịch dạy bù (trùng giáo viên/lớp/phòng) nếu validation không đủ chặt có thể gây sai lệch thời khóa biểu thực tế | TB | Bắt buộc kiểm tra xung đột lịch (Conflict Validation) khi Duyệt/Lưu lịch dạy bù, chặn hành động và báo lỗi chi tiết (đã có trong AC US 1.2.5) |
| 4 | Nhập Excel hàng loạt (lịch dạy bù, xếp loại, phân công ký thay) với dữ liệu sai định dạng hoặc trùng lặp có thể phá vỡ tính toàn vẹn dữ liệu | TB | Validate đầu vào chặt chẽ, sinh file log lỗi chi tiết theo từng dòng để người dùng sửa và import lại (đã có trong AC các US Nhập Excel) |

## 7. Quy trình nghiệp vụ (As-Is / To-Be)

### 7.1. Hiện trạng (As-Is)

Sổ đầu bài hiện ghi chép thủ công trên sổ giấy hoặc excel rời rạc: giáo viên tự ghi nhận nội dung tiết học và ký tay; giáo viên chủ nhiệm tổng hợp cuối tuần bằng cách xem lại sổ giấy của từng giáo viên bộ môn; việc dạy bù không có hệ thống theo dõi tập trung, dễ trùng lịch; khi giáo viên vắng, việc nhờ đồng nghiệp ghi hộ không có cơ chế ủy quyền hay dấu vết xác nhận; Ban giám hiệu không có báo cáo tổng hợp real-time về tình trạng tuân thủ ký sổ toàn trường.

### 7.2. Mong muốn (To-Be)

Toàn bộ nghiệp vụ được số hóa trên hệ thống Sổ đầu bài với luồng end-to-end theo từng nhóm:

| ID# | Bước | Mô tả | Người thực hiện | Ghi chú |
|---|---|---|---|---|
| 1 | Ký chính tiết học | Giáo viên bộ môn xem lưới thời khóa biểu tuần (tab "Ký chính"), nhận xét và ký số từng tiết dạy của mình | Giáo viên bộ môn | Ref US 1.1.1, 1.1.3 |
| 2 | Ký thay tiết học | Khi được ủy quyền hợp lệ (đã duyệt, còn hiệu lực), giáo viên xem tiết cần ký thay (tab "Ký thay") và ký số bằng chứng thư của chính mình | Giáo viên được phân công ký thay | Ref US 1.1.2 |
| 3 | Ký chốt sổ tuần | GVCN/Quản lý xem bảng thống kê tình trạng ký sổ của lớp theo tuần, kiểm tra chi tiết và ký chốt sổ khi toàn bộ tiết đã được GVBM ký | Giáo viên chủ nhiệm / Quản lý | Ref US 1.1.4, 1.1.5, 1.1.9 |
| 4 | Đăng ký/duyệt lịch dạy bù | Giáo viên đăng ký lịch dạy bù (trạng thái "Chờ duyệt") hoặc Admin chủ động tạo (tự động "Đã duyệt"); Admin phê duyệt/từ chối, hệ thống kiểm tra xung đột lịch | Giáo viên → Quản trị viên/Giáo vụ | Ref US 1.2.1–1.2.5 |
| 5 | Cấu hình thời gian ký & xếp loại | Admin thiết lập ngưỡng thời gian ký cho phép (GVBM, GVCN/Nhà trường) và danh mục xếp loại tiết học | Quản trị viên hệ thống / Ban giám hiệu | Ref US 2.1.1–2.1.12 |
| 6 | Khai báo & quản lý chứng thư số | Admin khai báo chứng thư số cho giáo viên (Remote Signing qua API CA, hoặc USB Token qua ứng dụng cục bộ), theo dõi hiệu lực | Quản trị viên | Ref US 2.2.1–2.2.7 |
| 7 | Phân công ký thay | Giáo viên tạo yêu cầu nhờ ký thay khi vắng mặt (hoặc Admin chủ động thiết lập); Admin phê duyệt/từ chối/thu hồi | Giáo viên → Quản trị viên | Ref US 2.2.8–2.2.15 |
| 8 | Giám sát & báo cáo | Ban giám hiệu xem thống kê tình hình ký sổ theo giáo viên và theo lớp từng tuần để đôn đốc và đánh giá | Quản trị viên / Ban giám hiệu | Ref US 3.1.1–3.1.10 |

## 8. Yêu cầu phi chức năng nền (NFR)

| Loại | Yêu cầu / Ngưỡng đo được |
|---|---|
| Hiệu năng (Performance) | Lưới thời khóa biểu/Ký sổ đầu bài và bảng thống kê tải và cập nhật trong ≤ 2s khi 500 user (giáo viên) đồng thời truy cập trong khung giờ cao điểm (đầu giờ sáng/chiều) |
| Khả dụng (Availability) | Uptime ≥ 99.5% / tháng trong giờ hành chính (7:00–18:00 các ngày học) |
| Bảo mật (Security) | Xác thực API với nhà cung cấp CA qua X-API-Key + Bearer Token; audit log đầy đủ cho mọi thao tác ký số, phê duyệt/từ chối/thu hồi, mở chốt sổ; dữ liệu chữ ký số (serial, subject_dn) lưu trữ tuân thủ quy định bảo mật dữ liệu cá nhân |
| Mở rộng (Scalability) | Hệ thống chịu được tăng trưởng số lượng giáo viên/lớp học lên đến 3x trong 3 năm học tới mà không suy giảm hiệu năng |
| Trải nghiệm (Usability) | Thao tác ký số một tiết học (từ mở menu ba chấm đến ký xong) hoàn thành trong ≤ 3 bước |
| Tuân thủ (Compliance) | Chữ ký số phải đáp ứng giá trị pháp lý tương đương chữ ký tay theo quy định hiện hành; lưu trữ đầy đủ thông tin định danh chứng thư (Serial, Subject DN, Issuer DN, hiệu lực) phục vụ thanh tra giáo dục |

## 9. Thuật ngữ & từ điển nghiệp vụ (Glossary)

| Thuật ngữ | Định nghĩa |
|---|---|
| Ký chính | Giáo viên bộ môn tự ký số cho các tiết học mà chính mình trực tiếp giảng dạy |
| Ký thay | Giáo viên ký số hộ đồng nghiệp cho tiết học mà mình được ủy quyền hợp lệ qua "Phân công ký thay" |
| Ký chốt sổ | Hành động của Giáo viên chủ nhiệm/Quản lý xác nhận và khóa toàn bộ dữ liệu sổ đầu bài của một tuần học |
| Mở chốt sổ | Hành động mở khóa lại một tuần đã chốt sổ để cho phép giáo viên sửa sai sót, chỉ áp dụng cho vai trò được cấp quyền |
| Chứng thư số | Chứng chỉ điện tử (certificate) do nhà cung cấp CA cấp, dùng để thực hiện chữ ký số hợp pháp |
| Remote Signing | Hình thức ký số từ xa qua API kết nối trực tiếp với nhà cung cấp CA, không cần thiết bị vật lý |
| USB Token | Hình thức ký số dùng thiết bị phần cứng cắm vào máy tính, thông qua ứng dụng cục bộ K12Online-EDOC |
| CA (Certificate Authority) | Nhà cung cấp dịch vụ chứng thực chữ ký số bên thứ 3 (VD: Viettel-CA, VNPT-CA, MySign) |
| Phân công ký thay | Bản ghi ủy quyền cho phép một giáo viên ký số thay cho giáo viên khác trong một khoảng thời gian áp dụng nhất định |
| Xếp loại (tiết học) | Danh mục tiêu chí đánh giá tiết học (mã, tên, hệ số) dùng để tính điểm/xếp loại khi giáo viên nhận xét tiết dạy |
| Dạy bù | Tiết học được xếp lại vào thời điểm khác thay thế cho tiết học chính bị hoãn/nghỉ |

## 10. Câu hỏi mở / cần làm rõ

| # | Câu hỏi | Người trả lời | Trạng thái |
|---|---|---|---|
| 1 | Ngưỡng phân biệt các mức mã lỗi CA (VD: CA_TIMEOUT_504 sau 15 giây) đã đủ phù hợp với SLA thực tế của các nhà cung cấp CA đang tích hợp (Viettel-CA, VNPT-CA, MySign) chưa? | BA / Đội kỹ thuật hệ thống | Mở |
| 2 | Giới hạn số lượng giáo viên có thể được phân công ký thay đồng thời cho 1 giáo viên vắng mặt là bao nhiêu? | Ban giám hiệu | Mở |
| 3 | Khi 1 tiết học vừa là dạy bù vừa cần ký thay (giáo viên dạy bù lại vắng mặt), luồng nghiệp vụ xử lý như thế nào? | Ban giám hiệu / Giáo vụ | Mở |
| 4 | Ngưỡng NFR (hiệu năng, số user đồng thời) ở mục 8 là ước tính dựa trên quy mô trường học điển hình — cần xác nhận số liệu thực tế (số giáo viên, số lớp dự kiến) | BA / Khách hàng | Mở |

---

*Nguồn tham chiếu: 02_User_Stories.md và 03_Acceptance_Criteria_and_Specs.md — Module Sổ đầu bài, phiên bản v0.1, ngày 02/07/2026.*

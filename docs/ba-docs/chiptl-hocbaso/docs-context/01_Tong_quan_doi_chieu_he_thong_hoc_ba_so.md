# Phân tích đối chiếu nghiệp vụ — Tổng quan

**Module Học bạ số (HBS) — Đối chiếu User Stories & Acceptance Criteria với thực tiễn triển khai Học bạ số**

| | |
|---|---|
| **Mã dự án** | HBS |
| **Phiên bản** | v1.0 |
| **Ngày** | 02/07/2026 |
| **Người phân tích** | Claude (AI review hỗ trợ BA) |
| **Nguồn phân tích** | `docs-spec/User Stories_ Học bạ số_updated.docx`, `docs-spec/AC_Học Bạ Số updated.docx` (v1.0, 01/07/2026, BA: Chiptl) |
| **Phạm vi** | Chỉ đối chiếu nghiệp vụ Học bạ số (module `chiptl-hocbaso`) |

> Đây là file đầu tiên trong loạt phân tích. Các khía cạnh chi tiết hơn được tách riêng theo từng file trong cùng thư mục `docs-context`:
> - `02_Phan_tich_Theme_Nha_truong.md`
> - `03_Phan_tich_Theme_Giao_vien.md`
> - `04_Phan_tich_Theme_Hoc_sinh_PhuHuynh.md`
> - `05_Van_de_chat_luong_tai_lieu.md`
> - `06_Khuyen_nghi_va_cau_hoi_mo.md`

---

## 1. Tóm tắt đánh giá chung

Bộ tài liệu User Stories + AC của module Học bạ số (90 user story, chia 3 Theme: Nhà trường / Giáo viên / Học sinh) **nắm đúng bộ khung nghiệp vụ cốt lõi** của một hệ thống học bạ số đúng như mô hình đang được Bộ GD&ĐT và các nhà cung cấp lớn (VNPT vnEdu, Viettel SMAS, MISA QLGD...) triển khai tại Việt Nam: sinh học bạ từ dữ liệu kết quả học tập (KQHT) đã chốt, quy trình ký số nhiều cấp, phát hành, nộp lên CSDL ngành, thu hồi/sửa/ký lại có kiểm soát, tra cứu — xác thực cho học sinh/phụ huynh.

Tuy nhiên có **hai nhóm vấn đề đáng lưu ý**:

1. **Thiếu neo pháp lý/quy chuẩn ngành** — tài liệu chưa tham chiếu các văn bản quy định nội dung, mẫu biểu, và cách đánh giá học sinh theo cấp học (Thông tư 27/2020/TT-BGDĐT, Thông tư 22/2021/TT-BGDĐT), cũng như các quy định về chữ ký số/định danh điện tử liên quan. Đây là rủi ro **domain-correctness** thực sự — không phải chi tiết kỹ thuật có thể bổ sung sau, vì nó ảnh hưởng trực tiếp đến trường dữ liệu bắt buộc của học bạ.
2. **Chất lượng nội dung chi tiết (block d/e/f/c) trong tài liệu AC không đồng đều** — nhiều block Business Rules, State Transitions, Interface Spec và Mockup/Field Spec dùng chung một nội dung mẫu (boilerplate) lặp lại ở hàng chục user story khác nhau, không được customize theo ngữ cảnh cụ thể của từng story. Xem chi tiết tại `05_Van_de_chat_luong_tai_lieu.md`.

Nhìn tổng thể: **cấu trúc quy trình đúng, nhưng độ chi tiết nghiệp vụ đặc thù ngành giáo dục (khung đánh giá theo cấp học, căn cứ pháp lý, các trường hợp đặc biệt) còn thiếu**, nên tài liệu ở mức hiện tại phù hợp làm khung sườn (backbone) chứ chưa đủ để bàn giao kỹ thuật xây dựng mẫu học bạ chính thức.

---

## 2. Đối chiếu với các hệ thống Học bạ số lớn tại Việt Nam

### 2.1. Học bạ số của Bộ GD&ĐT (chương trình thí điểm quốc gia)

Bộ GD&ĐT triển khai thí điểm học bạ số bắt đầu từ cấp Tiểu học (năm học 2023–2024), sau đó mở rộng dần lên THCS/THPT. Đặc điểm cốt lõi của mô hình quốc gia:

| Đặc điểm mô hình Bộ GD&ĐT | Trong tài liệu HBS | Nhận định |
|---|---|---|
| Học bạ số **sinh ra từ** dữ liệu đã có trong phần mềm quản lý nhà trường/sổ điểm điện tử, không nhập lại thủ công | US 1.6.1.1–1.6.1.4: "tiếp nhận dữ liệu điểm đã chốt từ module KQHT... Học bạ số không cho sửa điểm trực tiếp" | **Đúng** — đây là nguyên tắc lõi và tài liệu tuân thủ nhất quán (BR1 lặp lại xuyên suốt) |
| Quy trình ký số nhiều cấp: GVCN ký → Hiệu trưởng ký số + đóng dấu | Epic 1.4, 1.6, 2.3: GVBM (tùy chọn) → GVCN ký → HT ký/đóng dấu | **Đúng hướng**, và có điểm cộng: tài liệu thiết kế bước GVBM là **cấu hình được** (Xác nhận hoặc Ký số), phản ánh đúng thực tế là nhiều địa phương/cấp học **không** yêu cầu GVBM ký, chỉ có GVCN + HT |
| Đồng bộ dữ liệu học bạ lên **Cơ sở dữ liệu ngành Giáo dục** (csdl.moet.gov.vn) để lưu trữ tập trung, phục vụ tra cứu khi học sinh chuyển trường | US 1.6.1.8, 1.6.1.9: "nộp học bạ lên Sở/Bộ/CSDL ngành" | **Đúng khái niệm**, nhưng tài liệu dùng thuật ngữ chung "Sở/Bộ/CSDL ngành" mà chưa gọi tên chính xác hệ thống đích, chưa có đặc tả chuẩn dữ liệu trao đổi (xem mục 3) |
| Học bạ đã ký/phát hành **không được sửa trực tiếp** — sai sót phải qua quy trình thu hồi (thường cần cấp có thẩm quyền — Sở/Phòng GD&ĐT — phê duyệt nếu đã nộp lên hệ thống ngành) | Epic 1.7: "Học bạ đã phát hành/nộp phát hiện sai sót → phải đi qua quy trình thu hồi; không sửa trực tiếp" (BR5) | **Đúng nguyên tắc**. Điểm cần làm rõ thêm: tài liệu để **HT/QTV** là người duyệt thu hồi (US 1.7.1.1, 1.7.1.2), nhưng thực tế khi học bạ đã **nộp lên CSDL ngành cấp Sở/Bộ**, việc thu hồi có thể cần xác nhận thêm từ phía Sở/Bộ (ngoài phạm vi hệ thống nhà trường) — cần làm rõ ranh giới thẩm quyền này (xem `06_Khuyen_nghi...`) |
| Mẫu học bạ phải đúng theo mẫu quy định (không tự thiết kế tự do) | US 1.4.1.1, 1.4.1.2: "cấu hình mẫu học bạ theo cấp học", "cấu hình trường bắt buộc và trường hiển thị/ẩn theo cấp học" | **Rủi ro** — cho phép QTV cấu hình "trường hiển thị/�ẩn" mà không phân biệt rõ trường nào là **bắt buộc theo quy định Bộ GD&ĐT** (không được tắt) và trường nào là tùy chọn của trường. Xem phân tích chi tiết tại `02_Phan_tich_Theme_Nha_truong.md` |
| Chữ ký số dùng **chứng thư số cá nhân** (thường ký từ xa qua CA được cấp phép: VNPT-CA, Viettel-CA, FPT-CA, MISA...), không phải chữ ký hình ảnh thông thường | Epic 1.7 (US 1.7.1.7): "quản lý chứng thư số, cảnh báo hết hạn, chặn ký khi chứng thư không hợp lệ"; US 2.3.1.3: "xác thực bằng PIN/OTP/chứng thư số trước khi ký" | **Đúng mô hình ký số từ xa (remote signing)** phổ biến ở vnEdu/SMAS. Tốt. |
| Song song học bạ giấy trong giai đoạn chuyển tiếp (nhiều trường vẫn phải lưu bản giấy đối chiếu) | Không đề cập | **Thiếu** — nên làm rõ giả định: hệ thống có cần hỗ trợ in học bạ giấy đối chiếu / xác nhận "bản số là bản chính thức duy nhất" ngay từ đầu hay chạy song song |

### 2.2. Các nền tảng thương mại lớn (VNPT vnEdu, Viettel SMAS, MISA QLGD)

Các hệ thống này đã triển khai học bạ số thực tế cho hàng nghìn trường, với đặc điểm chung mà tài liệu HBS **đã phản ánh khá tốt**:

- Ký hàng loạt theo lớp/khối cho GVCN và Hiệu trưởng — khớp với US 1.6.1.6, US 2.3.1.2.
- Dashboard theo dõi tiến độ ký/phát hành theo lớp/khối, cảnh báo chậm deadline — khớp với Epic 1.1.
- Cơ chế phân công "ký thay" khi GVCN/HT vắng mặt, có thời hạn và audit — khớp với US 1.4.1.5.
- QR code / mã tra cứu trên bản PDF học bạ để xác thực — khớp với US 3.2.1.1, US 3.2.1.3.

Điểm mà các nền tảng thương mại này có nhưng tài liệu HBS **chưa thấy đề cập rõ**:

- **Đối soát dữ liệu học sinh với danh sách phổ cập giáo dục / mã định danh** cấp bởi Bộ GD&ĐT (khác với mã học sinh nội bộ trường) — US 1.2.1.3 chỉ nói chung "học sinh thiếu mã" mà chưa phân biệt mã định danh ngành với mã học sinh nội bộ.
- **Xử lý học sinh khuyết tật/giáo dục hòa nhập** (đánh giá theo kế hoạch giáo dục cá nhân, không theo khung chung) — một tính năng bắt buộc theo quy định hiện hành nhưng không xuất hiện trong 90 story.
- **Xử lý học sinh chuyển trường giữa năm học** (học bạ phải "nối tiếp" giữa 2 trường) — chỉ được nhắc thoáng qua ở US 1.2.1.5 (khởi tạo bổ sung cho học sinh mới chuyển đến, chống trùng) mà chưa có story cho chiều ngược lại: bàn giao/xuất dữ liệu học bạ khi học sinh **chuyển đi**.

### 2.3. Tham chiếu hệ thống quốc tế

| Hệ thống / mô hình | Đặc điểm đáng tham chiếu | Liên hệ với tài liệu HBS |
|---|---|---|
| **Estonia — eKool / Stuudium**, tích hợp hạ tầng trao đổi dữ liệu quốc gia X-Road | Phụ huynh/học sinh xem điểm real-time; mọi thay đổi dữ liệu học sinh đều có audit trail đầy đủ, liên thông với các CSDL quốc gia khác qua một hạ tầng trao đổi chuẩn hóa | Tài liệu HBS đã có audit log (US 1.7.1.8) nhưng **chưa có ý tưởng liên thông với CSDL quốc gia về dân cư** (tương đương X-Road ở Estonia) — ở Việt Nam là Đề án 06/VNeID. Đây là xu hướng tất yếu khi mở rộng học bạ số toàn quốc, nên ít nhất cần ghi nhận là "câu hỏi mở/định hướng tương lai" |
| **US — National Student Clearinghouse / Parchment (eTranscript)**, chuẩn PESC/Ed-Fi | Bảng điểm điện tử có chữ ký số + hash chống giả mạo, gửi trực tiếp liên trường qua kênh chuẩn hóa (không qua học sinh) khi chuyển trường/xét tuyển | Tương đồng với ý tưởng "trích lục" (US 3.2.1.2) nhưng tài liệu HBS thiết kế theo hướng **học sinh/phụ huynh tự tải và nộp** trích lục, chưa có luồng "trường gửi thẳng cho trường nhận" — có thể chưa cần ở giai đoạn này nhưng nên ghi nhận là hướng mở rộng |
| **EU — Europass Digital Credentials**, chuẩn W3C Verifiable Credentials | Xác thực bằng cấp qua QR + chữ ký điện tử theo chuẩn mở, có thể xác minh offline | Tài liệu HBS dùng mô hình xác thực tập trung qua cổng verify nội bộ (US 3.2.1.3: "quét QR hoặc nhập mã xác thực... cổng xác thực") — **phù hợp với quy mô hiện tại** (đơn giản, dễ vận hành hơn mô hình chuẩn mở), không cần thay đổi, nhưng nên lưu ý đây là lựa chọn kiến trúc có đánh đổi (phụ thuộc cổng xác thực trung tâm còn hoạt động) |
| **Trung Quốc — hồ sơ đánh giá toàn diện (综合素质评价)** | Hồ sơ học sinh không chỉ có điểm số mà còn "quá trình" (hoạt động, khen thưởng, rèn luyện) được dùng trực tiếp cho xét tuyển | Khớp với việc tài liệu HBS có "khen thưởng/kỷ luật" (US 2.2.1.2) — đúng hướng, nhưng nội dung field cụ thể của mục này lại đang là placeholder generic trong AC (xem `05_Van_de_chat_luong_tai_lieu.md`) |

---

## 3. Kết luận nhanh

| Tiêu chí | Đánh giá |
|---|---|
| Đúng vai trò/luồng nghiệp vụ tổng thể (3 theme, ký duyệt nhiều cấp, phát hành, thu hồi) | ✅ Phù hợp với mô hình thực tế |
| Nguyên tắc "không sửa điểm trực tiếp trong học bạ" | ✅ Đúng, nhất quán |
| Căn cứ pháp lý/quy chuẩn ngành (TT27, TT22, Nghị định về chữ ký số/dữ liệu cá nhân) | ❌ Chưa có, cần bổ sung — xem `06_Khuyen_nghi_va_cau_hoi_mo.md` |
| Phân biệt nghiệp vụ đánh giá theo cấp học (Tiểu học vs THCS/THPT) | ⚠️ Chỉ dừng ở "cấu hình mẫu theo cấp học", chưa có nội dung rubric cụ thể |
| Các trường hợp đặc biệt (khuyết tật, chuyển trường, lưu ban, tốt nghiệp) | ❌ Chưa xuất hiện trong 90 story |
| Chất lượng chi tiết AC (block d/e/f/c) | ⚠️ Không đồng đều — nhiều chỗ dùng nội dung mẫu lặp lại, xem file `05` |
| Bảo mật/quyền riêng tư dữ liệu trẻ em | ❌ Chưa đề cập tường minh |

Chi tiết theo từng Theme và khuyến nghị cụ thể xem các file tiếp theo trong thư mục này.

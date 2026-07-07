# VHV Template Structures (pre-extracted)

This file is the pre-extracted structure of the three company templates in `assets/`. **Use this file — not
the `.docx` files — when checking whether a submission follows the VHV standard structure.** The `.docx`
templates remain the ground truth; only open one (via the `docx` skill's reading guidance) if a structural
question genuinely cannot be answered from this file, or if the user asks about template details not
captured here.

Legend: `[H1]`/`[H2]`… = heading level. Table columns are listed after each table. Bracketed values like
`[Tên]` are placeholders the BA must fill.

---

## Shared: metadata table (all three documents)

Every document opens with this 2-column metadata table. All rows must be filled:

| Field | Expected value |
|---|---|
| Mã dự án | project code |
| Phiên bản | e.g. v0.1 |
| Ngày | dd/mm/yyyy |
| BA phụ trách | name |
| Người review | name |
| Trạng thái review | `Chưa review` / `Đã review` |

Followed by **Lịch sử thay đổi** table: `Version | Ngày | Người sửa | Nội dung thay đổi`.

---

## 01 — Project Brief

```
[Title] Project Brief
  metadata table + Lịch sử thay đổi
[H1] 1. Bối cảnh & vấn đề
[H1] 2. Mục tiêu & chỉ số thành công
      table: # | Mục tiêu | Chỉ số đo (metric) | Mục tiêu số
[H1] 3. Phạm vi (Scope)
  [H2] 3.1. Trong phạm vi (In scope)
  [H2] 3.2. Ngoài phạm vi (Out of scope)
[H1] 4. Stakeholders
      table: Bên / Người | Phòng ban | Vai trò (RACI) | Mối quan tâm chính
[H1] 5. Giả định & ràng buộc
  [H2] 5.1. Giả định (Assumptions)
  [H2] 5.2. Ràng buộc (Constraints)
[H1] 6. Rủi ro chính
      table: # | Rủi ro | Mức (Cao/TB/Thấp) | Biện pháp giảm thiểu
[H1] 7. Quy trình nghiệp vụ (As-Is / To-Be)
  [H2] 7.1. Hiện trạng (As-Is)
  [H2] 7.2. Mong muốn (To-Be)
      table: ID# | Bước | Mô tả | Người thực hiện | Ghi chú
[H1] 8. Yêu cầu phi chức năng nền (NFR)
      table: Loại | Yêu cầu / Ngưỡng đo được
      rows: Hiệu năng (Performance), Khả dụng (Availability), Bảo mật (Security),
            Mở rộng (Scalability), Trải nghiệm (Usability), Tuân thủ (Compliance)
      (template's own examples are measurable: "95% request < 2s khi 1000 user
       đồng thời", "uptime 99.9% / tháng" — hold submissions to that bar)
[H1] 9. Thuật ngữ & từ điển nghiệp vụ (Glossary)
      table: Thuật ngữ | Định nghĩa
[H1] 10. Câu hỏi mở / cần làm rõ
      table: # | Câu hỏi | Người trả lời | Trạng thái
```

---

## 02 — User Stories

```
[Title] User Stories
  metadata table + Lịch sử thay đổi
  callout: Định dạng "Là [vai trò], tôi muốn [mục tiêu] để có thể [lợi ích]."
           — mỗi story phải đạt cả 6 tiêu chí INVEST.
[H1] 1. Theme 1: [Tên theme]
  [H2] 1.1. Epic 1.1: [Tên epic]
    [H3] 1.1.1. User stories
      [H4] US 1.1.1.1        ← story text, then per-story fields table:
            Priority (MoSCoW) | [Must / Should / Could / Won't]
            Estimate          | [story points / size]
            Dependency        | [US liên quan, hoặc "không"]
            Nguồn / Stakeholder | [ai yêu cầu]
            Ghi chú           | [nếu có]
      [H4] US 1.1.1.2 …
(repeat Theme → Epic → US hierarchy)
[H1] Phụ lục A — Checklist tự kiểm INVEST (table: Tiêu chí | Câu hỏi tự kiểm | Đạt?)
[H1] Phụ lục B — Definition of Ready
```

Numbering scheme: `US <theme>.<epic>.<group>.<story>` (e.g. US 1.1.1.2). This must align with the AC
document (cross-check C6).

---

## 03 — Acceptance Criteria & Specifications

```
[Title] Acceptance Criteria & Specifications
  metadata table + Lịch sử thay đổi
  callout: Nguyên tắc vừa đủ — xóa các block không bị kích hoạt khỏi story.
           Viết thừa cũng là lỗi chất lượng như viết thiếu.
[H1] Hướng dẫn block theo story (table: Block | Bắt buộc? | Thêm khi…)
[H1] 1. Theme 1 → [H2] Epic → [H3] US x.x.x.x — [Tóm tắt story], each US carrying blocks a–g:
```

Per-story blocks. **Block b is the only mandatory one** — this is why the conditional-block lists in the
other reference files run a, c, d, e, f, g (b is never "conditional"):

| Block | Bắt buộc? | Structure in template |
|---|---|---|
| **a. BPMN / Process Flow** | optional | diagram and/or table `ID# \| Bước \| Mô tả \| Người thực hiện \| Ghi chú`. Trigger: luồng nhiều bước / nhiều vai trò / nhánh rẽ, ngoại lệ |
| **b. Acceptance Criteria** | **bắt buộc** | table `AC# \| Given (bối cảnh) \| When (hành động) \| Then (kết quả mong đợi)` |
| **c. Mockup** | optional | image + field table `ID# \| Component \| Type \| Validation \| Editable \| Required \| Description`. Trigger: màn hình mới / thay đổi UI / form cần validate |
| **d. Business Rules / Decision Table** | optional | rule list `Rule# \| Điều kiện (IF) \| Hành động (THEN) \| Ghi chú` and/or decision table `Điều kiện \\ Luật \| R1 \| R2 …`. Trigger: logic, tính toán, duyệt nhiều bậc, điều kiện phức tạp. Template note: mockup chỉ mô tả validate front-end, KHÔNG thay thế logic nghiệp vụ |
| **e. State Transitions** | optional | table `Từ trạng thái \| Sự kiện / Hành động \| Đến trạng thái \| Guard (điều kiện) \| Vai trò được phép`. Trigger: thực thể có vòng đời nhiều trạng thái |
| **f. Interface / API Spec** | optional | fields Endpoint / Hệ thống đích / Xác thực / Request / Response (thành công), **plus error catalog table** `Mã lỗi \| Ý nghĩa \| Hành vi hệ thống / thông báo cho user`. Trigger: tích hợp / gọi hệ thống khác |
| **g. NFR mức feature** | optional | 2-col table. Trigger: ràng buộc phi chức năng khác với NFR nền ở Project Brief |

The template itself encodes the just-enough principle: unneeded blocks must be **deleted**, and each
optional block carries its own "Thêm khi…" trigger note — these match the 6-question guide in
`completeness-decision-guide.md` (Q0→a, Q1→d, Q2/Q3→c, Q4→e, Q5→f, Q6→g).

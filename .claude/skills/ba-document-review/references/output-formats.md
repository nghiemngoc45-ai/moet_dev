# Output Formats

Three output modes. Default to the inline chat report unless the user asks for a file, asks for comments on
their document, or the volume makes a file more practical. Every mode ends with the verdict block.

The body language is **mentor/coaching** throughout (see SKILL.md "Voice"). Findings are written *to the
BA*, explain the dev/QA consequence, and carry a concrete fix.

**Report language.** Write the report in the language the user is working in — follow the language of the
document under review and of the user's request (Vietnamese documents → Vietnamese report; English →
English; if they differ, follow the user's request). Two things stay fixed regardless of language: the
severity labels (🔴 Blocker / 🟡 Must-fix / 🔵 Nice-to-have) and the verdict / review-status terms
(**Đạt / Chưa đạt**, `Trạng thái review: Đã review`), because these are the values recorded verbatim in the
VHV document metadata. The section headings in the templates below may be translated to match the report
language.

---

## Mode 1 — Inline chat report (default)

```
## Review: [document name / feature]

**Tóm tắt:** [1–2 sentences: overall state, and the one or two things to fix first.]

**Điểm tốt:** [Briefly, genuinely — what the BA did well. Always include this.]

### 🔴 Blocker
- **[Location]** — [What's wrong, the dev/QA consequence, and the concrete fix. Include a rewritten
  line where it's a wording issue.]

### 🟡 Must-fix
- **[Location]** — [issue → consequence → fix]

### 🔵 Nice-to-have
- **[Location]** — [improvement]

### Nhất quán chéo (if more than one artifact)
- **[Doc A vs Doc B]** — [the two places that disagree → the single correction]

---
**Kết luận:** ✅ Đạt  /  ⛔ Chưa đạt
**Sửa trước tiên:** [the smallest set of changes that flips Chưa đạt → Đạt]
**Trạng thái review:** Đã review — [Đạt / Chưa đạt] — [reviewer name if known]
```

If a section has no findings, omit it rather than writing "none." Keep Blockers first; never bury them.

**Example finding in the coaching voice** (Axis A, wording — note the location, the consequence, and the
rewritten line):

> 🔴 **AC3 (US 1.2.1.1)** — "Then hệ thống xử lý hợp lý và báo cho người dùng" không phải là một kết quả
> kiểm thử được: tester không viết được pass/fail case, nghĩa là hành vi này sẽ ship mà không được test.
> Viết lại thành kết quả quan sát được, ví dụ: *"Then hệ thống hiển thị thông báo 'Số tiền vượt hạn mức
> 50.000.000đ', giữ nguyên dữ liệu đã nhập và không tạo giao dịch."*

---

## Mode 2 — Word report (.docx)

Use when the user wants something to save, send, or attach to the review record. Build it with the `docx`
skill. Same content and ordering as Mode 1, laid out as a document:

- Title: "Review Report — [document] — [date]"
- Metadata line: reviewer, document version reviewed, verdict.
- Summary, Strengths.
- A findings table: columns **Severity | Location | Vấn đề & hậu quả | Đề xuất sửa**, sorted Blocker →
  Must-fix → Nice-to-have.
- Cross-consistency section if applicable.
- Verdict block at the end (verdict, fix-first list, Trạng thái review value).

Keep the coaching voice in the "Vấn đề & hậu quả" and "Đề xuất sửa" cells — the table is for scanning, not
for turning feedback terse.

---

## Mode 3 — Inline comments on the original .docx

Use when the user wants feedback anchored to exact spots. Add margin comments to the source document (see
the `docx` skill for comment insertion). Each comment:

- Prefix with the severity emoji (🔴/🟡/🔵).
- State the issue, the consequence, and the fix in one or two sentences — coaching voice.
- Anchor to the precise run/sentence (the AC line, the rule row, the story title).

After commenting, still return the **verdict block** in chat so the user gets the summary and the
review-status value without opening the file.

---

## Verdict block (all modes)

Default rule: **Đạt** only when no Blocker and no Must-fix remain; Nice-to-have may stay open. Otherwise
**Chưa đạt**, with the minimal fix list that would flip it. Always provide the `Trạng thái review` value the
BA records in the document's metadata table: `Đã review` + `Đạt`/`Chưa đạt` (+ reviewer name if known).

If the user set a different threshold for this review (e.g., pass with Must-fix tracked separately), apply
theirs and say which rule you used.

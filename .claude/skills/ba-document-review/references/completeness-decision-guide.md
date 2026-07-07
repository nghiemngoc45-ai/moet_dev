# Completeness Decision Guide (Axis B)

A document can be flawlessly written and still leave dev guessing or QA exposed, because the feature needed
a block that isn't there. This is the highest-value thing a senior reviewer adds. Run these six questions
against the feature, using evidence in the document itself. For every "yes," the corresponding block must
be present **and adequate**. A triggered-but-missing block is usually a **Blocker**; a triggered-but-thin
block is a **Must-fix**.

The discipline cuts both ways: if a question is "no," the block is **correctly absent** — do not flag it as
missing. A simple feature with only a user story and acceptance criteria is complete. Just-enough means
*enough*, not *everything*.

---

## The six questions and how to detect each trigger

**Q1. Does the feature have complex logic, calculation, multi-step approval, or non-trivial conditions?**
→ requires **Business Rules / Decision Table (block d)**.
*Detect from:* AC lines like "tính giá / tính phí / tính điểm", "duyệt", "nếu … thì …", tiered/percentage
language, anything where an output depends on combinations of inputs. If you see logic implied in prose but
no rules block, that's the finding.

**Q2. Does the feature have a form or input fields that need validation?**
→ requires **Mockup / Field Spec (block c)** (the field/validation part).
*Detect from:* the story or AC mentions entering, submitting, editing data; nouns that are clearly form
fields (email, số tiền, ngày).

**Q3. Does the feature introduce a new screen or a meaningful UI change?**
→ requires **Mockup / Field Spec (block c)** (the screen part, incl. empty/loading/error states).
*Detect from:* "màn hình", "trang", "hiển thị", "giao diện", a user viewing or navigating something new.

**Q4. Does a related entity have a lifecycle with multiple states?**
→ requires **State Transitions (block e)**.
*Detect from:* status words (draft, submitted, approved, rejected, shipped, cancelled, đã/chưa …), an
entity that moves through stages, "chuyển trạng thái".

**Q5. Does the feature integrate with or call another system / API?**
→ requires **Interface / API Spec (block f)**.
*Detect from:* "tích hợp", "gọi API", "đồng bộ", a third-party/service name, sending or receiving data
across a boundary.

**Q6. Does the feature carry non-functional constraints beyond the project baseline?**
→ requires **NFR (feature-level, block g)**.
*Detect from:* explicit performance/security/compliance asks, high concurrency, sensitive data, audit
requirements that exceed what the Project Brief's baseline already covers.

**Q0 (flow-level, optional). Is the end-to-end flow multi-step, multi-role, or branching?**
→ requires **BPMN / Process Flow (block a)**.
*Detect from:* several actors, hand-offs, decision points, exception paths.

---

## How to report an Axis-B finding

Name the trigger you saw, the missing/thin block, and the dev/QA consequence. For example:

> 🔴 **Blocker — missing business rules (Q1).** US 2.1.3 and AC2 say the system "tính giá theo chính sách
> chiết khấu", but there is no business-rules / decision-table block. As written, a developer has to invent
> the discount logic and QA cannot enumerate the cases. Add block (d) with each tier's condition → price,
> covering all combinations and the default.

Always connect it back to "dev would guess" or "QA can't test" — that is what makes completeness concrete
rather than bureaucratic.

---

## Edge: the document over-documents

The reverse failure also matters. If a feature is simple but carries blocks it doesn't need (an empty state
diagram for an entity with one state, an interface spec for a feature with no integration), flag it as a
**Nice-to-have** cleanup: unneeded blocks add maintenance burden and dilute the real content. This honors
the just-enough principle in both directions.

# Standards by Document — The Quality Bar (Axis A)

The bar each artifact must clear to be "written to standard." Use these as checklists during Step 2. They
mirror the VHV templates in `assets/`. Pair every check with the matching mistake patterns in
`common-mistakes.md`.

---

## User Story — INVEST

Format: **"Là [vai trò cụ thể], tôi muốn [mục tiêu] để có thể [lợi ích]."** Each story must satisfy all six:

- **Independent** — shippable without being hard-locked to another story; any dependency is stated.
- **Negotiable** — expresses a need, not a frozen solution or UI.
- **Valuable** — the benefit is real and explicit (not tautological).
- **Estimable** — enough clarity for the team to size it.
- **Small** — completable within one sprint; not an epic in disguise.
- **Testable** — acceptance criteria can verify it.

Also check: specific actor (not "user" when roles differ); priority (MoSCoW), estimate, dependency, and
source filled in; correct Theme → Epic → Story hierarchy and numbering.

---

## Acceptance Criteria — Given/When/Then

- Written as **Given (context) / When (one trigger) / Then (observable outcome)**.
- **Coverage:** at least one happy path, one negative (bad input / missing permission), and one edge
  (empty, null, max length, duplicate, concurrent) per story. Happy-path-only is the default failure.
- Each criterion is **pass/fail testable** — no "nhanh", "thân thiện", "hợp lý", no hedges ("một số", "nếu
  cần", "tự động xử lý").
- Error behavior specifies the **message** and the **resulting system state**.
- AC adds information beyond the story (does not merely restate it).
- Complex logic is **not** crammed into an AC line — it belongs in a business-rules block (see Axis B).

---

## Project Brief

- Background/problem answers "why now."
- Objectives are **measurable** — each has a metric and a target number.
- Scope has **both** In-scope and Out-of-scope.
- Stakeholders identified with roles (RACI optional).
- Assumptions and constraints stated.
- As-Is / To-Be process present (diagram and/or step table) for process-changing projects.
- **NFR baseline** has measurable thresholds per category (performance, availability, security,
  scalability, usability, compliance).
- Glossary seeded for domain-heavy projects.

---

## Conditional blocks (in AC & Specs) — bar for each

Only required when triggered (see `completeness-decision-guide.md`). When present, hold to these bars.
(The lettering follows the VHV template's per-story blocks a–g; **block b is Acceptance Criteria, the one
mandatory block**, covered above — which is why this conditional list runs a, c, d, e, f, g.)

**a. BPMN / Process Flow** — happy path **plus** alternate/exception paths; every gateway has all
branches; every step assigned to a role/lane; reconciles with the stories.

**c. Mockup / Field Spec** — every field has type, length, required, default, editable; FE validation
listed; empty/loading/error screen states specified; mockup IDs match the table.

**d. Business Rules / Decision Table** — each rule is a concrete condition → action (no "tự xử lý / theo
quy định"); decision tables cover **all** condition combinations including the default; no conflicting
rules; numbers note source and configurability.

**e. State Transitions** — every state has valid exits; no dead ends; each transition has a guard and a
permitted role; terminal states marked; **state names consistent** with the rest of the documents.

**f. Interface / API Spec** — endpoint, auth, request schema/example, success response, **and a full error
catalog**; timeout/retry/idempotency stated; no vague "send the data."

**g. NFR (feature-level)** — present only when the feature's non-functional needs differ from the project
baseline; thresholds measurable.

---

## Structure & format (Nice-to-have unless it blocks comprehension)

- Follows the VHV template structure in `assets/`.
- Theme → Epic → Story numbering is consistent and aligned across US and AC documents.
- Metadata table (Mã dự án, Phiên bản, Người review, Trạng thái review) filled.
- Conditional blocks that don't apply are **removed**, not left empty (writing unneeded blocks is itself a
  quality issue — see the just-enough principle).

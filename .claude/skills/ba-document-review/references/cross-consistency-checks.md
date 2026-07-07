# Cross-Consistency Checks

Run these when more than one artifact is in scope, or when an AC & Specs document references a Project Brief
or User Story document. Inconsistencies between documents are insidious: each document looks fine alone, but
together they send dev and QA in different directions. Most of these are **Must-fix**; contradictions that
would cause wrong behavior are **Blocker**.

---

## The checks

**C1. Every user story has matching acceptance criteria, and vice versa.** A US with no AC can't be tested;
an AC block with no parent story is orphaned scope. *Severity:* Blocker for a US with no AC; Must-fix for an
orphan AC. *Report:* list the unmatched IDs.

**C2. Terminology matches the glossary and is stable across documents.** The same concept must carry the
same name in the brief, stories, AC, rules, and diagrams. Drift ("khách hàng" vs "người dùng" vs "user" for
one actor) means readers can't tell if they're the same thing. *Severity:* Must-fix. *Report:* the variants
and the canonical term; suggest adding it to the glossary.

**C3. State names are consistent everywhere.** A status named in a story, an AC, a business rule, and a
state diagram must use one canonical label. *Severity:* Must-fix. (See mistake 5.3.)

**C4. AC does not contradict the business rules.** An acceptance criterion that asserts an outcome the rules
table forbids (or vice versa) is a real defect waiting to happen. *Severity:* Blocker. *Report:* quote both
and ask which is correct.

**C5. Every role used in a story appears in the stakeholder/permission picture.** A story for an "approver"
with no approver defined anywhere means undefined permissions. *Severity:* Must-fix.

**C6. Numbering aligns across documents.** US 1.1.1.1 in the User Story document must be the same story as
US 1.1.1.1 referenced in the AC & Specs document. Misaligned numbering makes traceability impossible.
*Severity:* Must-fix.

**C7. Triggered blocks are present where the trigger appears.** If the User Story document implies an
integration but the AC & Specs document has no interface block, that's a completeness gap surfaced by
cross-reading. *Severity:* Blocker (links to Axis B). *Report:* name the story that implies it and the
missing block.

**C8. Process flow reconciles with the stories.** Every step in the As-Is/To-Be or BPMN maps to a story,
and every story maps to a place in the flow. Gaps mean unbuilt steps or unmapped work. *Severity:* Must-fix.

---

## How to report

Group cross-consistency findings in their own section of the review so the BA sees them as a class (they
usually share a root cause — e.g., the document evolved and one place wasn't updated). For each, show the
two locations that disagree and the single correction that reconciles them. Where a glossary entry would
prevent recurrence, suggest it — that's the coaching move that stops the same drift next time.

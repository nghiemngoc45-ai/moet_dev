# Common BA Mistakes — Senior Reviewer's Catalog

This is the catalog of the mistakes BA team members actually make, organized by artifact. For each: how
it shows up, why it hurts developers or QA (the consequence is the teaching point), its typical severity,
and how to coach the fix. Severities are defaults — adjust to the real impact in context.

When you review, you are pattern-matching against this list, but always explain the *why* in terms of the
downstream cost. A finding without a consequence is just an opinion.

---

## 1. User Story

**1.1 The "story" is really an Epic.** It bundles several capabilities or a whole workflow. Tells: the
word "quản lý / manage", several "and"s, a goal that clearly spans many screens. *Consequence:* not
Estimable or Small — dev can't finish in a sprint, QA's scope balloons, the story lingers. *Severity:*
Must-fix (Blocker if it makes estimation impossible). *Coach:* split by workflow step or by CRUD
operation; show one slice as an example.

**1.2 No real benefit ("so that").** The "để có thể …" is missing or tautological ("để có thể export").
*Consequence:* without the value, the team can't prioritize and can't tell whether the AC actually
delivers anything; you lose the reason to build it. *Severity:* Must-fix. *Coach:* ask "what does the user
actually achieve?" and rewrite the clause around the outcome, not the action.

**1.3 A solution wearing a story's clothes.** The story dictates UI or implementation ("tôi muốn một
dropdown gồm 3 mục …"). *Consequence:* violates Negotiable — it freezes design before dev/UX have weighed
in, and hides the real need. *Severity:* Must-fix. *Coach:* state the need and let the AC/mockup carry the
solution; rewrite to the capability.

**1.4 Vague role.** "Là người dùng / Là user" when distinct actors exist (customer, admin, approver,
system). *Consequence:* permissions and flows differ by role; an ambiguous actor leads to the wrong
behavior built. *Severity:* Must-fix. *Coach:* name the specific actor; if several, it's probably several
stories.

**1.5 A technical task, not a story.** "Tôi muốn tạo bảng trong database", "tôi muốn dựng API" — no user
value. *Consequence:* it's a task on someone's board, not a unit of user-facing value; it has no
meaningful AC. *Severity:* Must-fix. *Coach:* fold it into the story whose value it serves, or move it to
the technical task list.

**1.6 Not Independent, dependency unstated.** The story silently needs another to ship first.
*Consequence:* sprint planning breaks; dev starts and stalls. *Severity:* Must-fix. *Coach:* state the
dependency explicitly in the Dependency field, or restructure so the slice is shippable.

---

## 2. Acceptance Criteria

**2.1 Happy path only — the single most common defect.** No negative case, no boundary. *Consequence:* QA
has nothing to test failure modes against, so error handling ships untested and breaks in production.
*Severity:* Blocker when the feature has obvious failure modes; Must-fix otherwise. *Coach:* require at
least one negative (bad input, missing permission) and one edge (empty/null, max length, duplicate,
concurrent) per story. This is the highest-frequency, highest-value thing you check.

**2.2 Untestable / unverifiable criteria.** "Hệ thống chạy nhanh", "giao diện thân thiện", "xử lý hợp lý".
*Consequence:* a tester cannot write a pass/fail case, so the behavior is effectively unspecified and
unverified. *Severity:* Blocker. *Coach:* quantify ("phản hồi < 2s") or make it observable ("hiển thị
thông báo X với nội dung Y").

**2.3 AC just restates the story.** Circular, adds no new information. *Consequence:* the "definition of
done" defines nothing; dev still doesn't know what success looks like. *Severity:* Must-fix. *Coach:* AC
must specify observable behavior and outcomes, not paraphrase the goal.

**2.4 Complex logic buried in one AC line.** "Tính giá theo chính sách chiết khấu" stuffed into a single
Then. *Consequence:* dev guesses the actual formula; QA can't enumerate cases. This is also an Axis-B
signal that a Business Rules / decision-table block is missing. *Severity:* Blocker. *Coach:* lift the
logic into a business-rules block and reference it from the AC.

**2.5 Ambiguous quantifiers and hedges.** "Một số", "nếu cần", "thường thì", "tự động xử lý", "v.v.".
*Consequence:* every reader fills the blank differently; the gap surfaces as a defect or a late argument.
*Severity:* Must-fix. *Coach:* replace each with a specific condition or an explicit list.

**2.6 Given/When/Then misused.** The action sits in Given, the Then describes a UI click instead of an
outcome, or there are several Whens chained. *Consequence:* the scenario isn't a clean, repeatable test.
*Severity:* Nice-to-have to Must-fix depending on whether meaning survives. *Coach:* one trigger in When,
an observable result in Then; split compound scenarios.

**2.7 Error behavior named but not specified.** "Hiển thị lỗi" without the message text or the system's
next state. *Consequence:* dev invents copy and behavior; QA can't assert it. *Severity:* Must-fix.
*Coach:* give the message and what happens next (stay on page, roll back, retry?).

**2.8 Data conditions ignored.** No empty/null, max length, duplicate, or concurrent-edit cases for a
feature that clearly has them. *Consequence:* the nastiest production bugs live exactly here. *Severity:*
Must-fix. *Coach:* walk the data lifecycle and add the boundary cases.

---

## 3. Business Rules / Decision Tables

**3.1 The rule says nothing.** "Hệ thống tự xử lý", "theo quy định hiện hành", "xử lý theo nghiệp vụ".
*Consequence:* the rule is precisely the thing that was omitted; dev and QA are left to invent it.
*Severity:* Blocker. *Coach:* write the actual condition → action; if the rule lives in an external policy,
quote the concrete logic, don't point at the policy's existence.

**3.2 Incomplete decision table.** Not every combination of conditions has a defined outcome; some cells
are blank. *Consequence:* undefined branches mean dev improvises and QA can't test them — this is where
silent logic bugs come from. *Severity:* Blocker. *Coach:* enumerate the combinations (a truth table if
needed) and define each result, including the "none of the above" case.

**3.3 Conflicting or overlapping rules.** Two rules match the same condition with different outcomes.
*Consequence:* nondeterministic behavior; whichever the dev happens to code wins. *Severity:* Blocker.
*Coach:* add precedence/priority or tighten the conditions so they're mutually exclusive.

**3.4 Magic numbers with no source or owner.** "Chiết khấu 15%", "ngưỡng 1.000.000" with no note on where
it comes from or whether it's configurable. *Consequence:* when the number changes (it will), nobody knows
if it's hard-coded or who owns it. *Severity:* Must-fix. *Coach:* note the source and whether it's a
configurable parameter.

**3.5 Rules trapped in prose instead of a table.** A paragraph of conditions a reader must parse.
*Consequence:* each condition can't be tested individually; cases get missed. *Severity:* Nice-to-have to
Must-fix. *Coach:* move to the rule list or decision table so each row is independently testable.

---

## 4. Process Flow / BPMN

**4.1 Only the happy path is drawn.** No exception or alternate flows. *Consequence:* exceptions are
exactly where defects breed; an undrawn exception is an unbuilt one. *Severity:* Must-fix. *Coach:* add the
main alternate and error paths (rejection, timeout, cancel, retry).

**4.2 Dead ends and unhandled branches.** A decision gateway with only one exit, or a step nothing leads
out of. *Consequence:* the process can reach a state with no defined next move. *Severity:* Must-fix.
*Coach:* every gateway needs all branches; every non-terminal node needs an exit.

**4.3 Unclear actors / lanes.** Who performs each step isn't shown. *Consequence:* hand-offs and
permissions get implemented wrong. *Severity:* Must-fix. *Coach:* assign each step to a role/lane.

**4.4 Flow doesn't reconcile with the stories.** Steps in the flow have no story, or stories reference
steps absent from the flow. *Consequence:* scope gaps — something in the picture won't be built, or
something built isn't in the picture. *Severity:* Must-fix. (Also a cross-consistency finding.) *Coach:*
map each flow step to a story and vice versa.

---

## 5. State Transitions

**5.1 Missing states or transitions.** A state is reachable but has no way out, or an event has no defined
target state. *Consequence:* entities get stuck or land in undefined states; dev and QA can't reason about
them. *Severity:* Blocker. *Coach:* complete the transition table; ensure every state has its valid exits.

**5.2 No guards or permitted roles.** Transitions don't say under what condition or by whom they may fire.
*Consequence:* anyone can move anything anywhere; authorization bugs follow. *Severity:* Must-fix. *Coach:*
add the guard condition and the role allowed for each transition.

**5.3 Inconsistent state names across artifacts.** "Đã duyệt" in the US, "Approved" in the AC, "Hoàn tất"
in the diagram. *Consequence:* dev/QA can't tell if these are the same state; mapping errors result.
*Severity:* Must-fix. (Cross-consistency.) *Coach:* pick one canonical name per state and use it everywhere;
put it in the glossary.

**5.4 No terminal state(s).** It's unclear where the lifecycle legitimately ends. *Consequence:* cleanup,
archival, and "is it done?" logic is ambiguous. *Severity:* Nice-to-have to Must-fix. *Coach:* mark the
final state(s) explicitly.

---

## 6. Mockup / Field Specification

**6.1 Front-end validation only, business validation absent.** The field table lists format/length checks
but the real business validation lives nowhere. *Consequence:* dev assumes FE checks suffice; invalid data
passes server-side. *Severity:* Must-fix. *Coach:* separate FE validation (here) from business rules
(business-rules block) and make sure both exist.

**6.2 Missing field attributes.** Some fields lack type, length, required, default, or editable.
*Consequence:* dev fills the gaps by guessing; QA can't assert field behavior. *Severity:* Must-fix.
*Coach:* complete every column for every field.

**6.3 No empty / loading / error screen states.** Only the populated state is specified. *Consequence:* the
app looks broken in exactly the states users hit first. *Severity:* Must-fix. *Coach:* specify what each
screen shows when empty, loading, and on error.

**6.4 Mockup IDs don't match the table.** The numbered callouts on the image and the spec rows disagree.
*Consequence:* dev can't tell which spec maps to which control. *Severity:* Nice-to-have to Must-fix.
*Coach:* reconcile the IDs.

---

## 7. Interface / API Specification

**7.1 No error catalog.** Only the success response is defined. *Consequence:* the integration breaks on
the error paths, which were never specified or tested. *Severity:* Blocker. *Coach:* list the error codes,
their meaning, and the system/user behavior for each.

**7.2 Missing auth / timeout / retry behavior.** *Consequence:* integration fails intermittently in ways
no one specified how to handle. *Severity:* Must-fix. *Coach:* state the auth method, timeout, and
retry/idempotency expectations.

**7.3 Vague request/response.** "Gửi thông tin đơn hàng" with no schema or example. *Consequence:* both
sides guess the contract; integration testing is impossible. *Severity:* Blocker. *Coach:* give the
fields/schema and a sample request and response body.

**7.4 No duplicate/idempotency handling for create operations.** *Consequence:* double-submits create
duplicate records. *Severity:* Must-fix. *Coach:* define idempotency keys or duplicate detection.

---

## 8. Project Brief

**8.1 Objectives not measurable.** "Cải thiện trải nghiệm", "tăng hiệu quả". *Consequence:* nobody can
later say whether the project succeeded; scope drifts toward whatever feels right. *Severity:* Must-fix.
*Coach:* attach a metric and a target number to each objective.

**8.2 No Out-of-scope.** Only In-scope is listed. *Consequence:* scope creep has no fence; "could you also
just…" never gets a defensible no. *Severity:* Must-fix. *Coach:* list what is explicitly not being done.

**8.3 NFR baseline missing or unmeasurable.** "Bảo mật tốt", "chạy nhanh", or the section left empty on a
project that clearly has performance/security stakes. *Consequence:* QA has no threshold to test
non-functionals against. *Severity:* Must-fix (Blocker on high-stakes projects). *Coach:* give measurable
thresholds per NFR category.

**8.4 No glossary on a domain-heavy project.** *Consequence:* terms drift across downstream documents; dev,
QA, and BA quietly mean different things. *Severity:* Nice-to-have to Must-fix. *Coach:* seed the glossary
with the contested terms.

---

## Quick reference — frequency vs. impact

The findings you will raise most often, and that earn the most trust when caught:

1. AC covers only the happy path (2.1) — check this on **every** story.
2. Untestable AC wording (2.2).
3. Complex logic with no business-rules block (2.4 + Axis B).
4. Story is actually an epic (1.1).
5. "Hệ thống tự xử lý" non-rules (3.1) and incomplete decision tables (3.2).
6. Inconsistent state/term names across artifacts (5.3, cross-consistency).

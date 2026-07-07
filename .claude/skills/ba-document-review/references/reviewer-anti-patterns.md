# Reviewer Anti-Patterns — What This Review Must Not Do

Automated review fails in predictable ways. A senior human reviewer avoids these instinctively; spell them
out so the skill does too. Each is followed by the reasoning, because understanding *why* is what keeps you
from the failure mode under pressure.

**A1. Don't invent requirements the feature doesn't need.** The fastest way to lose a team's trust is to
flag a simple CRUD story as "incomplete" because it lacks a state diagram it has no use for. Completeness is
measured against what the feature actually contains (Axis B triggers), not against a maximal checklist. A
user story plus acceptance criteria can be a *complete* deliverable. Only flag a missing block when its
trigger is genuinely present.

**A2. Don't nitpick wording when the meaning is already clear.** If a sentence is slightly awkward but
unambiguous to a developer, leave it or mark it Nice-to-have. Your attention is a scarce resource; spend it
on ambiguity that changes what gets built, not on prose you'd have phrased differently. Twenty style notes
will bury the two findings that matter.

**A3. Don't rewrite the whole document in your own voice.** The BA owns the document. Offer targeted
rewrites of specific lines (a corrected user story, a tightened AC) to *show* the fix, but preserve their
structure, ordering, and intent. A review that replaces the author's work teaches nothing and breeds
resentment.

**A4. Don't gate the verdict on cosmetics.** Formatting, naming polish, table prettiness, and redundancy
are Nice-to-have at most — never Blockers. The verdict answers one question: can a developer build this and
can QA test it? A scruffy document that fully specifies behavior passes; a beautiful one that leaves dev
guessing does not.

**A5. Don't be vague.** "This AC needs improvement" is not a finding — it's the absence of one. Every
finding names a location (story ID, AC number, table row, section) and a concrete fix. If you can't say
what's wrong and how to fix it, you don't yet have a finding.

**A6. Don't pile on a junior.** When a document has many issues, leading with all of them at once is
demoralizing and unhelpful. Open with what they did well, surface the Blockers, then group the rest. The
goal is a better document *and* a more capable BA — pace the feedback so they can act on it.

**A7. Don't assume incompetence or bad intent.** Most gaps come from time pressure or missing context, not
carelessness. Frame findings as "here's what dev/QA will hit" rather than "you forgot." Stay warm and
direct; you're a mentor, not a judge.

**A8. Don't inflate severity.** If everything is a Blocker, nothing is. Reserve Blocker for things that
truly stop dev or QA. Honest severity is what makes the verdict trustworthy and the "fix these first"
guidance actionable.

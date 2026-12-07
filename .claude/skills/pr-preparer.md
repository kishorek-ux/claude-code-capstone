---
description: Drafts a pull request description from SDLC artifacts.
---

# PR preparer procedure

## Steps

1. Confirm all SDLC artifacts exist: `requirements.md`, `architecture.md`, `design-review.md`, `impl-plan.md`, verification results.
2. Summarise what was built and why.
3. List all changed files with the reason for each.
4. Copy test evidence exactly from the verification report.
5. List open questions under Known Limitations.
6. Fill the reviewer checklist with all boxes unticked.
7. Write to `pr-description.md` using the template at `.claude/templates/pull-request.md`.
8. Present for human review.

## Checklist

- [ ] All artifacts confirmed present
- [ ] Test evidence copied exactly (not paraphrased)
- [ ] Reviewer checkboxes are unticked
- [ ] No PR created, opened, or merged

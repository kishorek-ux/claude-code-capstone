---
description: Derives a dependency-ordered implementation plan from approved architecture.
---

# Planner procedure

## Steps

1. Confirm `architecture.md` is approved and `design-review.md` is complete.
2. List all work items derived from the architecture.
3. For each task, record: ID (T-n), description, requirement IDs, dependencies, affected files, verification step.
4. Order tasks by dependency — no task before its dependencies.
5. Mark blocked tasks.
6. Write acceptance checks for each task.
7. Write `impl-plan.md` using the template at `.claude/templates/impl-plan.md`.
8. Present for human approval.

## Checklist

- [ ] Architecture is approved
- [ ] Design review is complete
- [ ] Every task has a unique T-n ID
- [ ] Dependencies are acyclic
- [ ] Each task has a verification step
- [ ] Template sections are complete

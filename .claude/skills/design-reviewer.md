---
description: Reviews architecture.md for risks, gaps, and coverage issues.
---

# Design reviewer procedure

## Steps

1. Read `architecture.md` and `requirements.md`.
2. Check requirement coverage — does every FR-n and NFR-n map to a component?
3. Review each area:
   - Security
   - Error handling
   - Scalability
   - Testability
   - Dependency risks
   - Operational concerns
4. Record each finding with severity (Critical / Major / Minor / Info) and evidence.
5. Label findings as Confirmed or Uncertain.
6. Ask the human to decide on each finding.
7. Write `design-review.md` using the template at `.claude/templates/design-review.md`.

## Checklist

- [ ] Requirement coverage table is complete
- [ ] Each finding has severity and evidence
- [ ] Each finding is labelled Confirmed or Uncertain
- [ ] Human has reviewed all findings
- [ ] Template sections are complete

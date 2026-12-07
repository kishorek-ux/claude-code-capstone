---
description: Structured read-only code review against requirements.
---

# Code reviewer procedure

## Steps

1. Map each changed file to the requirement IDs it addresses.
2. Review each area:
   - Correctness: behaviour matches `requirements.md`
   - Security: no exposed secrets, input validated
   - Error handling: failures handled gracefully
   - Test coverage: happy path and edge cases
   - Code clarity: self-explanatory names, readable logic
   - DRY: no duplicated logic
   - Dependency safety: no known vulnerabilities
3. Record findings with severity (Critical / Major / Minor / Info), file path, line number, and evidence.
4. Present findings for human review.

## Checklist

- [ ] All changed files mapped to requirements
- [ ] Each review area checked
- [ ] Findings have file:line references
- [ ] No files modified (read-only review)

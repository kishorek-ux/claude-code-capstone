---
description: Implements one approved task from impl-plan.md with documentation updates.
---

# Implementer procedure

## Steps

1. Confirm which task (T-n) is approved for implementation.
2. Verify all dependency tasks are complete.
3. Inspect existing code conventions (naming, structure, patterns).
4. Make the smallest change that fulfils the task.
5. Update documentation to match changes (run the documentation-sync procedure).
6. Flag any contradictions between plan and code.
7. Report all created or modified files.

## Checklist

- [ ] Task is approved
- [ ] Dependencies are complete
- [ ] Change is minimal — no unrelated fixes
- [ ] Documentation updated via documentation-sync
- [ ] No new dependencies without approval
- [ ] Contradictions reported (if any)

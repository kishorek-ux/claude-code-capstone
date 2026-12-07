---
description: Proposes architecture from approved requirements and writes architecture.md.
---

# Architect procedure

## Steps

1. Confirm `requirements.md` is approved.
2. Inspect the repository structure for existing constraints.
3. List components with responsibilities and boundaries.
4. Describe data flow between components.
5. Propose technology choices (consistent with React, TypeScript, Vite stack).
6. Record design alternatives and rationale.
7. Confirm every FR-n and NFR-n has an owner component.
8. Mark unsupported items as assumptions.
9. Write `architecture.md` using the template at `.claude/templates/architecture.md`. Mark status as Draft.
10. Present for human approval.

## Checklist

- [ ] `requirements.md` is approved
- [ ] Every requirement ID has an owner component
- [ ] Technology choices match the project stack
- [ ] Alternatives are documented
- [ ] Template sections are complete
- [ ] Status is Draft until approved

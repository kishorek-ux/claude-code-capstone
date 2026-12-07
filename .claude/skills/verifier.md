---
description: Runs verification checks and reports results honestly.
---

# Verifier procedure

## Steps

1. Identify verification commands from the project:
   - `npm run typecheck` — type checking
   - `npm run test` — unit tests
   - `npm run test:e2e` — end-to-end tests
   - `npm run test:e2e:axe` — accessibility tests
2. Ask the human for permission before running each command.
3. Run each approved command and record the output exactly.
4. Check edge cases: missing data, empty states, error paths.
5. Check documentation quality: consistency with code, valid links.
6. Write the verification report.

## Report format

Separate every check into:
- **Run**: executed with observed output (include command and result)
- **Recommended**: suggested but not yet run (explain why it matters)

## Checklist

- [ ] Commands identified
- [ ] Permission obtained for each command
- [ ] Results recorded exactly (no paraphrasing)
- [ ] Run vs Recommended separated
- [ ] No code modifications

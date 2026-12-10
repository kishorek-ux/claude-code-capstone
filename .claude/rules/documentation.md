---
paths:
  - "docs/**"
  - "**/*.md"
---

# Documentation rules

Evidence: `docs/mealmap/*.md` per feature; `docs/verification/mealmap.md`; `.claude/templates/`; `CLAUDE.md` documentation rules.

- Start from the matching template in `.claude/templates/`. Write from repository evidence and cite file paths. Use relative links.
- Mark unknowns `Not Found`. Do not invent requirements, results or dates.
- Keep "Run" and "Recommended, not run" separate. Record a check as passed only with observed output (command, exit code, counts, date).
- Flag contradictions between code and docs instead of silently choosing one.
- When code behaviour changes, update the matching `docs/mealmap/*.md` file in the same change (see `.claude/skills/documentation-sync.md`).
- Never put tokens, credentials or private Jira content in any document.

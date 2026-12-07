---
description: Updates documentation to match code, config, and API changes using repo evidence.
---

# Documentation sync procedure

## Steps

1. Identify what changed: code, configuration, API, or behaviour.
2. Find all documentation files that reference the changed areas.
3. Gather evidence from the repository (read the actual code).
4. Classify each documentation claim:
   - **Matches**: doc matches the code
   - **Outdated**: doc is behind the code
   - **Contradiction**: doc conflicts with the code
   - **Not Found**: no evidence in the repo
5. Edit only the claims classified as Outdated or Contradiction.
6. Check that all relative links still resolve.
7. Report what was changed and what evidence supported each change.

## Rules

- Only edit documentation — never modify source code in this procedure.
- Write from repository evidence with citations.
- Flag contradictions explicitly rather than resolving them silently.
- Mark missing information as `Not Found`.

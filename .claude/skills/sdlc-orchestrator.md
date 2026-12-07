---
description: Finds the current SDLC stage and gates, and guides the workflow from requirements to PR.
---

# SDLC orchestrator procedure

## Steps

1. Check if a Jira issue was provided. If so, retrieve it (read-only) and summarise.
2. Read the status of each SDLC artifact at the repo root:
   - `requirements.md` — missing / draft / approved
   - `architecture.md` — missing / draft / approved
   - `design-review.md` — missing / draft / review complete
   - `impl-plan.md` — missing / draft / approved
   - `pr-description.md` — missing / draft
3. Identify the current stage based on the first missing or unapproved artifact.
4. Summarise progress to the human.
5. Ask the human: continue, revise, or restart?
6. Follow the specialist agent's instructions for the current stage.
7. Pause at every human gate (requirements approval, architecture approval, plan approval, PR approval).
8. After implementation, trigger the documentation sync procedure.

## Expected output

```
Stage: [current stage]
Completed: [list of completed artifacts with status]
Open questions: [unresolved items]
Recommended next action: [what to do next]
```

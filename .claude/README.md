# Claude Code SDLC toolkit

This folder contains the Claude Code configuration for the capstone's Agentic SDLC workflow. It covers requirements through pull request, and keeps documentation in sync with code.

## Structure
| Path | Purpose |
|---|---|
| [../CLAUDE.md](../CLAUDE.md) | Repository-wide rules: SDLC order, safety, verification. Applies to all Claude Code sessions. |
| [agents/](./agents/) | One agent per SDLC job: `sdlc-orchestrator` coordinates, plus `requirements-analyst`, `architect`, `design-reviewer`, `planner`, `implementer`, `code-reviewer`, `verifier`, `pr-preparer`. |
| [skills/](./skills/) | Repeatable workflows: one skill per SDLC agent, plus `documentation-sync` and `sdlc-handoff`. |
| [templates/](./templates/) | Starter documents for each SDLC artifact. |
| [guides/](./guides/) | Reference guidance (e.g., modernization assessment). |
| [settings.json](./settings.json) | Hooks and permission allowlists for Claude Code. |

## Agents and SDLC steps
| SDLC step | Agent | Input | Output |
|---|---|---|---|
| 1. Requirements | [requirements-analyst](./agents/requirements-analyst.md) | User story | `requirements.md` |
| 2. Architecture | [architect](./agents/architect.md) | `requirements.md` | `architecture.md` |
| 3. Design review | [design-reviewer](./agents/design-reviewer.md) | `architecture.md` | `design-review.md` |
| 4. Planning | [planner](./agents/planner.md) | Approved architecture | `impl-plan.md` |
| 5. Implementation | [implementer](./agents/implementer.md) | One approved task | Code and doc changes |
| 6. Review | [code-reviewer](./agents/code-reviewer.md) | Diff and requirements | Review report |
| 7. Verify | [verifier](./agents/verifier.md) | Verification commands | Verification report |
| 8. Pull request | [pr-preparer](./agents/pr-preparer.md) | All artifacts | `pr-description.md` |

### Orchestrator
The [sdlc-orchestrator](./agents/sdlc-orchestrator.md) agent runs the eight stages above in order. For each stage it:
- checks that the previous stage's artifact exists and is approved,
- hands off to the specialist for that stage,
- pauses at human gates (approving requirements, architecture, the plan, and the PR description),
- tracks the current stage, completed artifacts, open questions, and next action,
- on return, asks whether to continue, revise, or restart, and never overwrites approved work.

## Skills
Each agent has a matching skill with the same procedure in checklist form.

| Agent | Skill | Use for |
|---|---|---|
| sdlc-orchestrator | [sdlc-orchestrator](./skills/sdlc-orchestrator.md) | Finding the current stage and gates |
| requirements-analyst | [requirements-analyst](./skills/requirements-analyst.md) | Step 1 questions and `requirements.md` |
| architect | [architect](./skills/architect.md) | Step 2 `architecture.md` |
| design-reviewer | [design-reviewer](./skills/design-reviewer.md) | Step 3 `design-review.md` |
| planner | [planner](./skills/planner.md) | Step 4 `impl-plan.md` |
| implementer | [implementer](./skills/implementer.md) | Step 5 one approved task |
| code-reviewer | [code-reviewer](./skills/code-reviewer.md) | Step 6 read-only review |
| verifier | [verifier](./skills/verifier.md) | Step 7 authorised checks and report |
| pr-preparer | [pr-preparer](./skills/pr-preparer.md) | Step 8 PR text only |

Additional shared skills:
- [documentation-sync](./skills/documentation-sync.md) — updates docs to match code changes. The implementer and verifier refer to it.
- [sdlc-handoff](./skills/sdlc-handoff.md) — packages artifacts for stage transitions. The orchestrator refers to it.

**How to invoke:** In Claude Code, type `/skill-name` to invoke a skill, or use the Agent tool to spawn a specialist agent. Skills in `.claude/skills/` are loaded by relevance when their description matches the task.

Each artifact has a matching template in [templates/](./templates/):
- [requirements.md](./templates/requirements.md)
- [architecture.md](./templates/architecture.md)
- [design-review.md](./templates/design-review.md)
- [impl-plan.md](./templates/impl-plan.md)
- [pull-request.md](./templates/pull-request.md)

## How to start
1. Open Claude Code in this repository.
2. Use the `requirements-analyst` agent or `/requirements-analyst` skill.
3. Paste the user story. Answer the questions it asks. It writes `requirements.md` after you approve.
4. Move through the agents in table order. Approve each artifact before the next step.
5. After any behaviour, API, or configuration change, run the `documentation-sync` skill.
6. Before a pull request, run `code-reviewer` and `verifier`, then `pr-preparer`.
7. A human reviews, commits, and opens the pull request. The agents do not do this.

## Hooks
Configured in [settings.json](./settings.json):
- **PostToolUse** (Edit/Write): reminds to check documentation and tests after file changes.
- **Permissions**: common read-only and test commands are pre-allowed.

# Modernization guidance

Guidance for assessing and upgrading outdated code and dependencies.

## Assessment process

1. Gather evidence: what is outdated and what version is current.
2. Impact analysis: what breaks if upgraded.
3. Risk rating: low / medium / high.
4. Plan: ordered steps with rollback strategy.
5. Tests: verify after each change.
6. Human approval: required before executing any change.

## Rules

- Do not install packages or make network requests without explicit human approval.
- Do not perform multi-major-version upgrades in a single step.
- Do not remove dependencies that are still referenced in code.
- Present findings as a table: item, current version, latest version, risk, recommended action.

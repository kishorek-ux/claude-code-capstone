# Claude Code Capstone Project

**Agentic SDLC Use Case: Automated Documentation Sync**

*Team Exercise | Claude Code Agent Mode*

## Project Overview

In this capstone, we build an Agentic SDLC Pipeline implementation from scratch using Claude Code's capabilities and features. The SDLC implementation is driven entirely through Claude Code Agents, Skills, Instructions (CLAUDE.md), and Hooks.

You will practice the complete software delivery lifecycle, from writing requirements to merging a production-ready PR, with Claude Code as your AI pair programmer at every step.

## Running MealMap

Run `npm run dev` to start the Vite development server and open the app in your default browser. Keep the terminal running while using the app; the browser launch depends on your system's default-browser configuration.

## Step 1: Requirements

Use Claude Code to collaboratively define and document the functional and non-functional requirements for the given User Story.

- Read a new User Story from JIRA, Confluence, or a Word document.
- Let Claude ask or clarify questions on the same, and let the user respond to those questions.
- Capture the final requirements in `requirements.md` and commit the file.

## Step 2: Architecture

Use Claude Code to design the high-level system architecture. Ask Claude to propose component diagrams, technology choices, and data flow.

- Ask for an architecture recommendation based on your `requirements.md`.
- Document the proposed architecture in `architecture.md`.
- Identify the key components and their responsibilities.

## Step 3: Design Review

Use Claude Code to conduct a structured design review of the architecture before writing any production code. Treat Claude as a senior reviewer.

- Share `architecture.md` with Claude and ask it to identify risks and gaps.
- Document review findings and agreed design decisions in `design-review.md`.
- Update `architecture.md` if any issues are found.

## Step 4: Implementation Planning

Use Claude Code to break the approved architecture down into a prioritised, dependency-ordered task list.

- Ask Claude to generate a task breakdown from `architecture.md`.
- Document the plan in `impl-plan.md`, ordered by dependency.
- Identify any blocked tasks that cannot start until another finishes.

## Step 5: Implementation

Use Claude Code to implement the changes suggested by Claude and approved by the human in the loop.

**Claude Code features to use in this step:**

- **Agents** (`.claude/agents/`): Spawn specialist agents for each SDLC stage
- **Skills** (`.claude/skills/`): Invoke repeatable procedures with `/skill-name`
- **CLAUDE.md**: Repository-wide rules and context automatically loaded
- **Hooks** (`.claude/settings.json`): Automated reminders after file edits

## Step 6: Review

Use Claude Code to perform a structured code review of your own implementation before creating the PR. Claude acts as a peer reviewer.

**Code review checklist.** Ask Claude to evaluate each area:

| Review Area | Review Question |
|---|---|
| **Correctness** | Does each component behave as specified in `requirements.md`? |
| **Security** | Are secrets excluded from output? Is user input validated? |
| **Error Handling** | Are all API failures, missing files, and empty repos handled gracefully? |
| **Test Coverage** | Do tests cover the happy path AND the 'Not Found' / missing-field edge cases? |
| **Code Clarity** | Are function names self-explanatory? Is logic easy to follow without comments? |
| **DRY Principle** | Is there duplicated logic that Claude can refactor into a shared function? |
| **Dependency Safety** | Does Claude flag any known vulnerable package versions? |

## Step 7: Verify

Use Claude Code to generate and run a comprehensive verification suite. Verify both the code (unit + integration tests) and the final output document (content quality check).

### MealMap accessibility and verification

The final T15 run passed the isolated axe smoke test and the app-screen axe audit; no axe findings were reported across the audited screens. The keyboard-search focus check and keyboard-only order journey passed, with the full Playwright suite green. This is not a WCAG conformance claim; manual assistive-technology review and broader browser/viewport coverage remain recommended. See the [MealMap testing notes](docs/mealmap/testing.md) and [T15 verification report](docs/verification/mealmap.md) for exact commands, evidence, and gaps.

### MealMap UI foundation

The current app provides a responsive demo welcome, fictional-name entry, sample-location selection, restaurant/menu discovery, a session-only cart, simulated checkout, session-only order history with reorder, per-item reactions and feedback, and restaurant/item sharing. Discovery uses fictional local catalog data and approved local images; it supports location-wide search, dietary filtering, and popularity/price sorting. Checkout shows eligible items and separate INR subtotal, delivery-fee, tax, and total lines; it accepts fictional address fields only and deterministic simulated Success/Failure choices. The profile editor supports the approved sample profile fields and D21 city transitions: E2E confirms the basic cancel/confirm flow, while focused tests cover empty-cart changes, stale-cart re-confirmation, and address-draft behavior. Focused reorder tests cover D22 caps, skips, summaries, and no auto-submit. These are test observations, not a claim that every criterion is covered end-to-end. See the [onboarding and locations notes](docs/mealmap/onboarding-and-locations.md), [discovery notes](docs/mealmap/discovery.md), [cart notes](docs/mealmap/cart.md), [checkout and pricing notes](docs/mealmap/checkout-and-pricing.md), [order history and reorder notes](docs/mealmap/order-history-and-reorder.md), [engagement notes](docs/mealmap/engagement.md), [UI and navigation notes](docs/mealmap/ui-and-navigation.md), and [testing notes](docs/mealmap/testing.md) for implementation and verification details.

## Step 8: PR Using Agentic SDLC

Use Claude Code to create a production-ready pull request. The PR description should include:

- **What was built and why.**
- **Changes Made:** bulleted list of all files added/modified and the reason.
- **Test Evidence:** paste the test run output or link to CI results.
- **Known Limitations:** anything marked 'Not Found' or out of scope.
- **Reviewer Checklist:** a tick-list the reviewer must complete before approving.

## Claude Code Configuration

This project uses the following Claude Code features:

| Feature | Location | Purpose |
|---|---|---|
| CLAUDE.md | `CLAUDE.md` | Repository-wide instructions, safety rules, SDLC order |
| Agents | `.claude/agents/` | Specialist agents for each SDLC stage |
| Skills | `.claude/skills/` | Repeatable SDLC procedures invoked with `/skill-name` |
| Templates | `.claude/templates/` | Starter documents for SDLC artifacts |
| Hooks | `.claude/settings.json` | Post-edit reminders, permission allowlists |
| Guides | `.claude/guides/` | Reference guidance (modernization, etc.) |

See [.claude/README.md](.claude/README.md) for full details on the SDLC toolkit.

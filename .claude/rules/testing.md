---
paths:
  - "src/test/**"
  - "e2e/**"
  - "vite.config.ts"
  - "playwright.config.ts"
---

# Testing rules

Evidence: Vitest + jsdom + React Testing Library in `src/test/<area>/` (`*.test.ts[x]`); Playwright specs in `e2e/*.spec.ts`; axe config in `e2e/axe-smoke.config.ts`; `vite.config.ts` excludes `e2e/**` from Vitest.

- Mirror source areas: `src/domain/cart` → `src/test/cart/`, UI → `*Feature.test.tsx`. Use `src/test/createTestAppStateOwner.ts` for state instead of hand-rolled setups.
- Test fictional fixtures only, named like the existing `Sample Dosa` style.
- Select elements by role and accessible name (`getByRole`, `getByLabel`) in both RTL and Playwright. Avoid CSS selectors and `data-testid` unless no accessible alternative exists.
- Never use `.only`, `.skip` or `test.fixme` in committed tests. Never loosen an assertion to make a test pass. Fix the cause or report it.
- Do not mock the module under test. Do not touch real network, real credentials or real payments.
- Cover keyboard operation and key screens in axe checks when UI changes.
- Run: `npm run typecheck`, `npm run test`, then `npm run test:e2e` / `npm run test:e2e:axe` when UI flows change. Report only results actually observed. State which checks were run and which are only recommended.
- Note: e2e builds and previews on port 4173 (`playwright.config.ts`). Do not change ports or config without approval.

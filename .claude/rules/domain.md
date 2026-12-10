---
paths:
  - "src/domain/**"
---

# Domain layer rules (`src/domain/`)

Evidence: no file in `src/domain` imports React, `features/`, or `app/`; `src/domain/cart/index.ts` returns typed `CartResult` values with error codes.

- Keep domain code pure: no React, no DOM, no `sessionStorage`/`localStorage`, no `fetch`.
- Do not import from `src/features/` or `src/app/`. Importing types/state helpers from `src/state/` is allowed (existing pattern).
- Return typed results (`{ ok, ... }` / error code unions such as `CartErrorCode`) instead of throwing for expected failures.
- Money is integer paise/INR as in existing code. Format only through `src/shared/formatPaiseAsInr.ts`.
- Business limits (e.g. `MAX_CART_QUANTITY`) are exported constants. Do not duplicate them as literals in UI or tests.
- Any behaviour change needs a matching unit test in `src/test/<area>/` and an update to the matching `docs/mealmap/*.md`. Behaviour changes need prior human approval.

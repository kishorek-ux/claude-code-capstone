---
paths:
  - "src/features/**/*.tsx"
  - "src/components/**"
  - "src/app/**"
  - "src/App.tsx"
  - "src/main.tsx"
---

# React UI rules

Evidence: features are folders (`src/features/<area>/`) with `*Panel`/`*Screen` components plus `use*` hooks; props use local `type XProps`; shared UI is in `src/components/`.

- Function components with typed props. No `any`, `@ts-ignore` or `@ts-expect-error` (none exist today).
- Put business logic in `src/domain/`, not in components. Components call domain functions and render the result.
- Reuse `StatusPanel` for status/error states and `formatPaiseAsInr` for prices.
- Accessibility is a requirement, not polish. Interactive controls are real `button`/`input` elements with accessible names. Menu-item controls use the existing pattern, e.g. "Add to cart: <item> from <restaurant>". Inputs have labels. Keep everything keyboard-operable.
- Images come from `src/domain/catalog/catalogImages.ts` / `src/resources/`. Provide meaningful alt text.
- Do not render real or sensitive data. Do not claim features that do not exist.
- New dependencies need human approval.

---
paths:
  - "src/state/**"
  - "src/features/**/use*.ts"
  - "src/data/**"
---

# State, storage and data rules

Evidence: `sessionStorage` is referenced in `src/` only in `src/state/sessionStore.ts` (plus tests). `CanonicalAppState` lives in `src/state/appStateOwner.ts`. The menu is `src/data/catalog.json`.

- Browser storage access happens only in `src/state/sessionStore.ts`, and always keeps the fallback for unavailable storage. Never add `localStorage` or direct `sessionStorage` calls elsewhere.
- Canonical app state is owned by `appStateOwner`. Feature hooks read and update it through the owner. They do not keep a second copy of cart, profile or orders.
- Data that must stay page-memory only (e.g. `checkoutAddressDraft`) must never be persisted.
- Validate anything read from storage (`isValidSessionValue`) before use.
- All catalog data is fictional sample data. Do not add real restaurants, brands, addresses, contact details or personal data to `catalog.json`.
- Do not add a backend, real accounts, real credentials, payment provider or real transactions. Sign-in and payment stay simulated and need human approval for any scope change.
- Changes to the state shape need human approval and an update to `docs/mealmap/session-state.md`.

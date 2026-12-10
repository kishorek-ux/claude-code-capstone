---
paths:
  - "src/styles/**"
  - "index.html"
---

# Styling rules

Evidence: `src/styles/app.css` (about 1,400 lines) is the single stylesheet; it contains `:root` and one `prefers-reduced-motion` block.

- Keep styles in `src/styles/`. No inline-style sprawl, no new CSS framework or UI library (needs approval).
- Responsive: verify at 375px and 1280px (the widths used by existing e2e tests).
- Keep visible focus indicators. Do not remove outlines without a replacement.
- Any animation or transition must be disabled or reduced under `prefers-reduced-motion`.
- Maintain text contrast. The axe smoke test must continue to pass.
- Use `overflow-wrap` rather than fixed widths for long names.

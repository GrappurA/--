# Session handoff

_Last updated: 2026-12-11_

## Background
Built first in a claude.ai chat (5 screens from the user's screenshots of their university app), delivered as `campus-app.zip`.
On 2026-12-11 it was moved into Claude Code: extracted flat into `D:\Dev\code\claudeCode\dorm`.

## Decisions
- Stack: Next.js + TS + Tailwind, hardcoded data in `data/*.ts`, no login, 414px mobile frame.
- Fictional branding (`«Західна технічна»`, original seal, `DEMO` mark on the pass). Non-negotiable; see CLAUDE.md.
- Reference screenshots live in `reference/` (git-ignored, contain real personal data).
- Git: remote `origin` = https://github.com/GrappurA/-- (branch `main`). User prefers no incremental commits: one commit at the end of a work batch.
- Hosting: GitHub Pages via the `gh-pages` branch → https://grappura.github.io/--/
  - `next.config.ts`: `output: "export"`, `trailingSlash: true`, `basePath: "/--"` in production only.
  - `cacheComponents` / `partialPrefetching` were removed (unsupported with static export).
  - `public/.nojekyll` keeps the `_next/` folder served.

## Deploy
`npm run deploy` → `next build` then `gh-pages -d out -t` (pushes `out/` to the `gh-pages` branch).

## Current state
- [x] All 5 screens built (Головна, Документи, Розклад, Сервіси, Профіль)
- [x] Project extracted, docs added (CLAUDE.md, docs/)
- [x] Verified: lint clean, production build + static export OK (TS check runs in build)
- [x] Visual polish vs `reference/`: Сервіси tile text width (only "студентів" fits one line), pass watermark position/color (`--color-pass-seal`)
- [x] Fixed: active bottom-nav tab with trailing-slash paths (`components/BottomNav.tsx`)
- [x] Pushed to GitHub, deployed to Pages

## Screenshot workflow (for visual comparison)
Headless Edge clamps small windows: render at 800x1000 with `--force-device-scale-factor=2`, then crop the 414px frame
by finding where the outer background `#dfe5e7` ends. Compare against `reference/photo_*.jpg` (828px wide = 2x).

## Known gaps
- Т/С/М toggle is visual only (references: С = list grouped by day `reference/photo_7`, М = month grid with lesson-type icons `reference/photo_8`).
- Search/filter icons do nothing. "Всі події"/"Всі новини" do nothing.
- Pass colors are estimated from a tinted photo (`--color-pass-*`).

## Next steps (awaiting user's choice)
1. С mode (list by day, reuses LessonCard)
2. М mode (month grid)
3. Search/filter; "Всі …" list pages

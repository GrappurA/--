@AGENTS.md

# Campus App — project rules

Mobile-first student app (portfolio project). Next.js 16 + TypeScript + Tailwind 4, hardcoded data, no login.

## Core rules
- **Branding is fictional and stays fictional.** University = «Західна технічна» (`data/university.ts`), original seal (`components/Seal.tsx`), `DEMO` mark on the pass. Never reproduce the real Lviv Polytechnic name, seal or branding, and never make the pass card usable as a real pass.
- **Data lives only in `data/*.ts`.** Components read from it; they never hardcode content.
- **Colors live only in `app/globals.css` (`@theme`).** Use the tokens (`text-indigo`, `bg-page`, …), not raw hex in components.
- Measurements come from 2× phone screenshots → halve pixels for CSS. Frame width 414px.
- Keep files small (< ~300 lines); split by feature.
- `reference/` holds the original screenshots — git-ignored, contains real personal data, never commit or publish it.

## Docs
- [docs/architecture.md](docs/architecture.md) — folders, data flow, tokens, how screens are built
- [docs/session-handoff.md](docs/session-handoff.md) — current state, decisions, next steps (read first in a new session)

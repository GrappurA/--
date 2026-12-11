# Architecture

## Stack
- Next.js 16 (App Router, `cacheComponents`, Turbopack), React 19, TypeScript
- Tailwind 4 via `@theme` tokens in `app/globals.css`
- Inter Variable (`@fontsource-variable/inter`); sizes are ~0.5px smaller than the original to make up for Inter being wider

## Folders
```
app/
  layout.tsx          414px phone frame + BottomNav
  globals.css         color tokens, marquee animation, helpers
  page.tsx            Головна (events carousel + news)
  documents/page.tsx  Документи (dorm pass card)
  schedule/page.tsx   Розклад (Т/С/М toggle, week strip, lessons)
  services/page.tsx   Сервіси (2-col tile grid)
  profile/page.tsx    Профіль (identity card, settings rows)
components/           reusable UI: BottomNav, LessonCard, EventCarousel, Cover, Seal,
                      ServiceIcon, PageTitle, icons (all custom SVG)
data/                 typed hardcoded data: university, profile (+dormPass), schedule,
                      news (events + news), services
reference/            original screenshots (git-ignored, private)
```

## Data flow
`data/*.ts` exports typed objects → pages import them → pass them into components.
To switch to a real API later, only the data source changes; component props stay the same.

## Styling conventions
- Tokens: `page`, `page-home`, `indigo`, `navy`, `subject`, `ink`, `muted`, `faint`, `line`, `accent`,
  `lecture(-bg)`, `lab-bg`, `chip`, `pass-*`.
- Cards: `rounded-[16px] bg-white` + a soft shadow `0 2px 10px rgba(4,49,77,0.05)`.
- Page title: `components/PageTitle.tsx` (29px semibold, top padding 52px).
- Screens leave `pb-32` for the floating bottom nav.

## Schedule model
`data/schedule.ts`: `pairTimes` (bell schedule), `week: Day[]` where `Day = { weekday, date, lessons }`,
`Lesson = { pair, subject, teacher, type: "lecture" | "lab", room, subgroup? }`. "Today" is hardcoded (`todayDate`).

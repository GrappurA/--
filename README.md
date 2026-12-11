# Campus App (portfolio clone)

Mobile-first student app: Головна, Документи, Розклад, Сервіси, Профіль.
Next.js 16 + TypeScript + Tailwind 4. All data is hardcoded in `data/`.

## Run
npm install
npm run dev      # http://localhost:3000 (open with a phone-width window)
npm run deploy   # static export -> gh-pages branch (https://grappura.github.io/--/)

## Where to change things
- data/profile.ts    – name, group, dorm pass values
- data/schedule.ts   – week, subjects, teachers, rooms, bell times
- data/news.ts       – events carousel + news
- data/services.ts   – service tiles
- app/globals.css    – all colors (@theme block)

# Implementation Notes

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- `next/font`
- `next/image`
- Vercel deployment target

## Data Boundary

- TMDb data lives behind server-side helpers in `src/lib/tmdb.ts`.
- Century data lives in `src/data`.
- The cinema selector uses `localStorage` through `useCinemaPreference`.
- Booking is a frontend demo only. No live payment, seat lock, account, or backend persistence exists.

## Routes

- `/`
- `/movies`
- `/movies/[slug]`
- `/movie/[slug]` redirect for roadmap compatibility
- `/cinemas`
- `/booking-demo`
- `/app`
- `/contact`

## Visual Rules Implemented

- Light/off-white page foundation by default.
- Optional Cinema Mode uses warm black and charcoal tokens.
- Century red for active states, selected filters, and brand overlays.
- Century yellow reserved for primary booking CTAs and ticket moments.
- Backdrops are used for heroes, posters remain vertical foreground/cards.
- Official local format assets are normalized in `public/assets/badges/official` and selected through `src/data/formatBadges.ts`.
- Badge visibility decisions are documented in `docs/BADGE_VISIBILITY_REPORT.md`.

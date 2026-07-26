# Image QA Report

Date: 2026-06-17

## Environment

- URL tested: `http://localhost:3002`
- Browser path: Playwright fallback, because the Browser plugin was not available in this session.
- Dev server: restarted on port 3002 after creating `.env.local`
- Next startup confirmed: `.env.local` loaded
- TMDb auth method: bearer
- Screenshot folder: `C:\Users\arman\AppData\Local\Temp\century-cinemax-qa`

## Results

| Check | Result | Notes |
| --- | --- | --- |
| Homepage hero image source | TMDb | Hero and rails rendered live `image.tmdb.org` sources. |
| Homepage DOM contains `image.tmdb.org` | Pass | Playwright counted 13 TMDb images on `/`. |
| Now showing poster sources | TMDb | Scary Movie and Backrooms posters came from TMDb. |
| Coming soon poster sources | TMDb | Verifier and debug route confirm all coming-soon posters/backdrops are TMDb. |
| Movie detail poster/backdrop status | Pass | `/movies/scary-movie` and `/movies/backrooms` each had 3 TMDb image sources. |
| Trailer modal status | Pass | Detail trailer buttons opened YouTube embeds and Escape closed them. |
| Placeholder movie artwork | None in tested TMDb-enabled routes | No `movie-poster-placeholder.svg` or `movie-backdrop-placeholder.svg` rendered while TMDb artwork existed. |
| Fallback reasons | None | Debug route returned no fallback reason for all 10 curated movies. |

## Routes Smoked

- `/`
- `/movies`
- `/movies/scary-movie`
- `/movies/backrooms`
- `/cinemas`
- `/booking-demo`
- `/app`
- `/contact`

## Browser Evidence

- Homepage: `homepage images total=26 tmdb=13`
- Scary Movie detail: `scary-movie images total=5 tmdb=3`
- Backrooms detail: `backrooms images total=5 tmdb=3`
- Trailer iframe checks passed for Scary Movie and Backrooms.
- Route smoke checks passed for all requested routes with no framework overlay text.

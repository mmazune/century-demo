# TMDb Artwork Report

Date: 2026-06-17

## Implementation Status

- TMDb client: `src/lib/tmdb.ts`
- Resolver: `src/lib/resolve-movies.ts`
- Curated data: `src/data/century-movies.ts`
- Image helpers: `src/lib/tmdb-images.ts`
- Diagnostic script: `scripts/verify-tmdb.mjs`
- Debug route: `src/app/api/debug/tmdb/route.ts`
- Remote image host: `image.tmdb.org` configured in `next.config.ts`
- Image sizes: poster `w500`, hero backdrop `w1280`, logo `original`

The local workspace now has `D:\Century Cinemax\.env.local`, and the credentialed verifier confirms live TMDb artwork. No secret values are printed by the script or documented here.

## Movie Coverage

| Movie | Slug | Credentialed check completed | Final TMDb ID | Search fallback used | Poster loaded | Backdrop loaded | Logo loaded | Trailer found | Fallback reason |
| --- | --- | --- | ---: | --- | --- | --- | --- | --- | --- |
| Toy Story 5 | `toy-story-5` | Yes | 1084244 | No | Yes | Yes | Yes | Yes, TMDb | None |
| The Super Mario Galaxy Movie | `super-mario-galaxy` | Yes | 1226863 | No | Yes | Yes | Yes | Yes, local override | None |
| Scary Movie | `scary-movie` | Yes | 1273221 | No | Yes | Yes | Yes | Yes, local override | None |
| Disclosure Day | `disclosure-day` | Yes | 1275779 | No | Yes | Yes | Yes | Yes, local override | None |
| Michael | `michael` | Yes | 936075 | No | Yes | Yes | Yes | Yes, local override | None |
| Masters of the Universe | `masters-of-the-universe` | Yes | 454639 | No | Yes | Yes | Yes | Yes, local override | None |
| The Mandalorian and Grogu | `mandalorian-grogu` | Yes | 1228710 | No | Yes | Yes | Yes | Yes, local override | None |
| Backrooms | `backrooms` | Yes | 1083381 | No | Yes | Yes | Yes | Yes, local override | None |
| The Odyssey | `the-odyssey` | Yes | 1368337 | No | Yes | Yes | Yes | Yes, local override | None |
| The Devil Wears Prada 2 | `devil-wears-prada-2` | Yes | 1314481 | No | Yes | Yes | Yes | Yes, local override | None |

## Notes

- No curated TMDb ID required an update in this run.
- Search fallback exists in the verifier and resolver for future ID/artwork failures, but it was not needed for the current 10 movies.
- Local placeholder artwork is used only when env is missing, details fetch fails, or TMDb does not provide the requested image path.
- The debug route returned `posterUrlPreview: true` and `backdropUrlPreview: true` for every curated movie.

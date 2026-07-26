# Trailer Integration Report

Date: 2026-06-17

## Implementation

- Helper: `getBestTrailer(videos)` in `src/lib/tmdb.ts`
- Resolver priority: `src/lib/resolve-movies.ts`
- Modal: `src/components/movie/TrailerModal.tsx`
- Source priority:
  1. local `trailerUrl` override
  2. official YouTube `Trailer` from TMDb videos
  3. any YouTube `Trailer` from TMDb videos
  4. official YouTube `Teaser` from TMDb videos
  5. any YouTube `Teaser` or YouTube video from TMDb videos
  6. polished "Trailer coming soon" state

YouTube embeds use:

```txt
https://www.youtube.com/embed/{videoId}?autoplay=0&rel=0&playsinline=1
```

The modal closes through the close button, backdrop click, and Escape. The iframe is created only when a valid YouTube key or embed URL exists.

## Movie Coverage

| Movie | Trailer source | Trailer found | Embed URL present | Fallback reason |
| --- | --- | --- | --- | --- |
| Toy Story 5 | TMDb videos | Yes | Yes | None |
| The Super Mario Galaxy Movie | Local override | Yes | Yes | None |
| Scary Movie | Local override | Yes | Yes | None |
| Disclosure Day | Local override | Yes | Yes | None |
| Michael | Local override | Yes | Yes | None |
| Masters of the Universe | Local override | Yes | Yes | None |
| The Mandalorian and Grogu | Local override | Yes | Yes | None |
| Backrooms | Local override | Yes | Yes | None |
| The Odyssey | Local override | Yes | Yes | None |
| The Devil Wears Prada 2 | Local override | Yes | Yes | None |

## QA Notes

- Playwright opened trailer modals on `/movies/scary-movie` and `/movies/backrooms`.
- Both detail pages rendered YouTube iframes with `autoplay=0`, `rel=0`, and `playsinline=1`.
- Escape closed the trailer modal and detached the iframe.
- No TMDb credential is exposed to the iframe or client code.

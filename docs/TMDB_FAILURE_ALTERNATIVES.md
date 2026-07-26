# TMDb Failure Alternatives

Date: 2026-06-17

## Current Status

TMDb is working locally with `.env.local`; all 10 curated movies returned posters and backdrops. No fallback asset is needed for the current movie set.

## Controlled Alternatives

Use these only for specific movies where TMDb cannot supply usable artwork.

### Alternative A: TMDb Search Fallback

- Search TMDb by title and release year.
- Prefer the closest title/year match with both `poster_path` and `backdrop_path`.
- Update `src/data/century-movies.ts` only after verifying the replacement ID.
- Document the ID change in `docs/TMDB_ARTWORK_REPORT.md`.

### Alternative B: Manual Local Movie Assets

Use manually supplied production assets:

```txt
public/assets/movies/{slug}/poster.jpg
public/assets/movies/{slug}/backdrop.jpg
public/assets/movies/{slug}/logo.png
```

These should be real movie assets approved for the site, not generic placeholders.

### Alternative C: Branded Placeholder

Use the Century placeholder only when a future movie has no public artwork yet.

Document:

- `TMDb artwork unavailable`
- `production poster/backdrop needed`
- affected route and movie slug

## Security

Never hardcode TMDb credentials into source, docs, screenshots, or client bundles. Rotate any credential shared outside a private local environment.

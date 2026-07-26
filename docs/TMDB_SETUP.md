# TMDb Setup

The demo renders without a TMDb key by using local Century fallback data and branded placeholder images.

To enable live TMDb movie metadata and artwork locally, create `D:\Century Cinemax\.env.local`. Do not commit it.

```env
TMDB_API_KEY=your_v3_api_key
TMDB_ACCESS_TOKEN=your_read_access_token
NEXT_PUBLIC_SITE_URL=http://localhost:3002
```

Use either `TMDB_API_KEY` for TMDb v3 API key requests or `TMDB_ACCESS_TOKEN` for TMDb Bearer read-access-token requests. If both are present, the app uses the bearer token. The older `TMDB_READ_ACCESS_TOKEN` name is also accepted for compatibility, but `TMDB_ACCESS_TOKEN` is the deployment name to use going forward.

For Vercel, add the same variables in the Vercel project environment variables screen. Do not put real keys in `.env.example`, source files, docs, screenshots, tickets, or client-side `NEXT_PUBLIC_` variables.

Rules implemented:

- `TMDB_API_KEY` is read only inside `src/lib/tmdb.ts`.
- `TMDB_ACCESS_TOKEN` is read only inside `src/lib/tmdb.ts`.
- TMDb fetches happen server-side from App Router pages.
- Client components receive resolved movie data, never the key.
- The resolver lives in `src/lib/resolve-movies.ts`; UI pages consume resolved movies rather than raw fallback movie data.
- `npm run verify:tmdb` checks credential presence, movie details, posters, backdrops, logos, and trailers without printing secrets.
- `/api/debug/tmdb` is development-only and returns booleans for env/image/trailer status.
- Posters, backdrops, and logos use `image.tmdb.org` through `next/image`.
- Missing TMDb results fall back to local demo metadata and `/public/assets/placeholders`.
- Development logs show only credential presence as `true`/`false` and fallback reasons. They never print actual keys.
- If a TMDb key or token was pasted into a public place, rotate it in TMDb before production deployment.

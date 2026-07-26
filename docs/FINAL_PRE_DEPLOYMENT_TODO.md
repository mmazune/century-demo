# Final Pre-Deployment TODO

Date: 2026-06-17

- Add `TMDB_ACCESS_TOKEN` or `TMDB_API_KEY` to local `.env.local` and Vercel environment variables.
- Rotate the pasted TMDb key/token before production if they were exposed anywhere outside the local secret store.
- Recapture browser screenshots with TMDb env present for `/`, `/movies`, `/movies/scary-movie`, `/movies/backrooms`, and `/booking-demo`.
- Confirm trailer embeds play for at least one local-override trailer and that Toy Story 5 shows the polished fallback.
- Run `npm run typecheck`.
- Run `npm run build`.
- Smoke test light mode default, Cinema Mode persistence, mobile nav, booking QR confirmation, and no horizontal overflow.

# Final QA Report

Date: 2026-06-17

## Routes Checked

- `/`
- `/movies`
- `/movies/scary-movie`
- `/cinemas`
- `/cinemas/acacia`
- `/cinemas/arena`
- `/cinemas/metroplex`
- `/booking-demo`
- `/app`
- `/contact`

## Checks

- Typecheck: passed with `npm run typecheck`.
- Production build: passed with `npm run build`.
- Route smoke checks: passed against `http://localhost:3002`; all listed routes returned HTTP 200 and non-empty HTML.
- Light/Cinema Mode checks: previously passed. Needs recapture after this hero/card redesign in a browser automation session.
- Booking flow checks: previously passed. Needs recapture after this hero/card redesign in a browser automation session.
- Badge checks: registry and surface mapping unchanged from `docs/BADGE_VISIBILITY_REPORT.md`; badge text/image fallbacks remained readable in checked routes.
- TMDb fallback mode: passed. With no `.env.local`, the dev server rendered fallback images and logged credential presence as false without printing secrets.
- Fresh dev stderr: empty after restarting the dev server.
- Secret scan: no pasted TMDb key/token found in app source or docs.

## Browser Evidence

- Browser automation availability: Playwright was not installed in this workspace and no browser automation tool was exposed by plugin search in this session.
- Current smoke evidence is HTTP route-level plus successful Next production build.
- Screenshot recapture is still required with TMDb env present.

## Remaining Risks

- Real TMDb artwork could not be browser-verified locally because no `.env.local` file was present and pasted credentials were not written to disk.
- Metroplex still uses branded placeholder imagery until production photography is supplied.
- Toy Story 5 currently falls back to "Trailer coming soon."
- Booking, payments, QR tickets, and seat locks remain demo-only.

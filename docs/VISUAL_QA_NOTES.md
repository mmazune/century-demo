# Visual QA Notes

Date: 2026-06-17

## Routes Checked

- `/`
- `/movies`
- `/movies/scary-movie`
- `/cinemas`
- `/cinemas/acacia`
- `/cinemas/arena`
- `/cinemas/metroplex`
- `/booking-demo?movie=scary-movie&cinema=acacia&showtime=scary-movie-acacia-0&date=2026-06-17`
- `/app`
- `/contact`

## Browser Evidence

- Desktop viewport: 1366x900 and 1440x1100.
- Mobile viewport: 390x900.
- Browser plugin was not available; Playwright was used through the Node-backed automation path.
- Screenshots reviewed: homepage light, homepage Cinema Mode, Metroplex branch page, booking seat-selection state, booking QR confirmation.

## Issues Found

- Branch detail routes returned 404 for `/cinemas/acacia`, `/cinemas/arena`, and `/cinemas/metroplex`.
- `/booking-demo` was a static preview and did not complete the required seats-to-QR flow.
- `/app` did not expose a page-level `h1`.
- Contact form inputs had labels, but lacked `name` and autocomplete metadata.
- Trailer modal had a close button, but did not close on Escape.
- Booking confirmation did not repeat the exact demo-payment disclaimer phrase.

## Fixes Applied

- Added frontend-only booking stepper with session review, seat selection, tickets, concessions, guest details, fake payment, and QR confirmation.
- Added branch detail pages with hero, formats, facilities, today sessions, branch movies, and contact/map placeholder.
- Updated `/cinemas` cards so `View Cinema` routes to branch detail pages.
- Made `/app` render the app promo heading as a real `h1`.
- Added contact field names/autocomplete and improved theme toggle aria-label copy.
- Added Escape-key support to the trailer modal.
- Added exact copy: `Demo payment only. No real transaction is processed.`

## Theme Verification

- Light mode loads by default when no saved theme preference exists.
- Cinema Mode toggle applies `body.cinema-mode` and persists `century-cinemax-theme=cinema`.
- Cinema Mode rails use warm charcoal (`#211C1A`) instead of flat black.
- Yellow remains reserved for booking CTAs, selected seats, and ticket moments.

## Badge Notes

- Badge registry behavior is unchanged from `docs/BADGE_VISIBILITY_REPORT.md`.
- Black-only 2D, 3D, IMAX, and Dolby Atmos assets fall back to text on dark/card/hero surfaces.
- Dolby Vision uses black on light surfaces and white on dark/card/hero surfaces.
- All rendered badges expose accessible labels.

## Booking Flow Notes

- Tested path: open booking demo, switch to Seats, select a seat, continue through Tickets, Snacks, Guest, Payment, choose Card, create demo ticket.
- Confirmation state displayed QR ticket preview, selected seats, booking reference, and selected fake payment method.
- Seat buttons are keyboard-focusable real buttons with selected/taken/VIP accessible labels.

## Remaining Risks

- Dev mode shows the Next.js dev indicator in screenshots; production build does not rely on it.
- Mobile header now includes an accessible hamburger menu with Movies, Cinemas, Booking, The App, Gift Card, About, FAQ, Contact, Cinema Mode toggle, cinema selector, and Quick Book CTA.
- Metroplex still uses the supplied branded placeholder until a production exterior image is available.

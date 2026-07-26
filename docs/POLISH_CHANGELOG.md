# Polish Changelog

Date: 2026-06-17

## Premium UX Polish

- Added a full mobile navigation drawer in `src/components/layout/SiteHeader.tsx`.
- Added a complete frontend booking demo flow in `src/components/booking/BookingDemoClient.tsx`.
- Replaced the static `/booking-demo` preview with a stepper that reaches a QR ticket confirmation.
- Added branch detail pages at `/cinemas/acacia`, `/cinemas/arena`, and `/cinemas/metroplex`.
- Added today-at-this-cinema session modules with direct booking links.
- Added branch movie cards with poster, metadata, format badges, showtime chip, and `View Times` CTA.
- Made Metroplex use the existing premium placeholder intentionally instead of presenting a broken/missing image state.

## Accessibility Polish

- Added Escape-key close support to `TrailerModal`.
- Updated theme toggle aria-labels to describe the action: `Switch to Cinema Mode` / `Switch to Light Mode`.
- Added contact form `name`, `autocomplete`, and email `spellCheck={false}` metadata.
- Added `/app` page-level heading semantics through `AppPromoSection` heading-level support.

## Booking Polish

- Added seat states: available, selected, taken, and VIP.
- Added snack controls with accessible add/remove labels.
- Added fake payment choices: Mobile Money, Card, Voucher/Gift Card.
- Added confirmation ticket with QR-style visual, booking reference, seats, cinema, date, and showtime.
- Repeated demo-payment disclaimer in the booking intro and confirmation state.

## QA Results

- Cleared stale `.next` cache and restarted the dev server on `http://localhost:3002`.
- Desktop route audit passed: all required routes returned 200 after fixes.
- Mobile route audit passed: no horizontal overflow at 390px wide.
- No broken images found in browser route sweeps.
- No relevant console errors found in browser route sweeps.
- `npm run typecheck` passed after implementation.
- `npm run build` passed after implementation.

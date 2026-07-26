# Final UI Audit Report

Date: June 18, 2026

## Pages Reviewed

- `/`, `/movies`, `/movies/scary-movie`, `/movies/backrooms`, `/movies/toy-story-5`, `/movies/super-mario-galaxy`
- `/cinemas`, `/cinemas/acacia`, `/cinemas/arena`, `/cinemas/metroplex`
- `/booking-demo`, `/gift-card`, `/about`, `/faq`, `/app`, `/contact`

## Issues Found

- Header Search and Account icon buttons had no user-facing action.
- Movie hero watchlist and rating icon buttons did not return visible feedback.
- App promo contained App Store and Google Play chips that could imply live downloads.
- Premium format cards looked promotional but did not route to a useful filtered movie view.
- Homepage branch preview linked to `/cinemas#slug` instead of branch pages.
- Contact form looked live but did not submit or explain demo behavior.
- Booking confirmation lacked Download Ticket and Add to Calendar demo actions.
- Cinema branch showtime links did not pass full time and format query params.
- `verify:ui` script was missing from package scripts.

## Fixes Made

- Removed duplicate floating hero trailer control. Trailer access is now standardized through the Watch trailer CTA.
- Added polished header Search and Account demo panels with close controls, Escape close, outside click close, and accessible labels.
- Added watchlist/rating demo feedback in the universal movie hero.
- Routed premium format cards to `/movies?format=...` and added query parsing for format/status filters.
- Replaced app download chips with App waitlist and demo booking CTAs.
- Updated cinema preview cards to route to `/cinemas/{slug}`.
- Added a client-side Contact demo form with topic selection and local success state.
- Added details validation and confirmation actions to booking demo.
- Added full showtime params to branch booking links.
- Added `scripts/verify-ui-links.mjs` and `npm run verify:ui`.

## Remaining UI Risks

- Payment, contact, account, app waitlist, gift card purchase, ticket download, and calendar export are intentionally demo-only.
- WhatsApp links use the configured public branch number.
- Live Vercel QA is pending because `VERCEL_TOKEN` is not set in this PowerShell session.

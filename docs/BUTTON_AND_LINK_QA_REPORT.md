# Button And Link QA Report

Date: June 18, 2026

## Header Links

- Desktop and mobile nav routes verified: Movies, Cinemas, Booking, The App, Gift Card, About, FAQ, Contact.
- Quick Book routes to `/booking-demo`.
- Search opens a demo movie search panel.
- Account opens an account demo panel.
- Theme toggle switches modes and persists.

## Footer Links

- Verified footer routes for movie browsing, branch pages, gift cards, contact, FAQ, and demo booking.

## Homepage CTAs

- Hero booking CTA routes to `/booking-demo` with movie/session query params.
- Watch Trailer opens the trailer modal.
- Removed duplicate floating hero trailer control. Trailer access is now standardized through the Watch trailer CTA.
- Info/details routes to the movie detail page.
- Cinema cards route to branch pages.
- Premium format cards route to filtered movie results.
- Contact support routes to `/contact`.
- WhatsApp routes to the configured `wa.me` link.

## Movie Detail CTAs

- Universal trailer button opens the trailer modal.
- Movie detail heroes now show only the CTA-row Watch trailer button, with no duplicate floating hero play icon.
- Continue to Seats routes to `/booking-demo` with selected movie/cinema/date/session details.
- Watchlist and Rate actions now show demo feedback.

## Booking Flow Buttons

- Session, seat, ticket, snack, details, payment, and confirmation steps verified.
- Create Demo Ticket reaches QR confirmation.
- Download Ticket and Add to Calendar now show clear demo notes.
- Back to Movies and Book Another Ticket work.

## Gift Card Buttons

- Amount selection works.
- Preview Gift Card updates the preview and shows a ready state.
- Copy states no real purchase is processed.

## Contact Buttons

- WhatsApp CTA links externally.
- Try Booking Demo routes to `/booking-demo`.
- Submit Demo Inquiry validates required browser fields and shows a demo success state.

## App Page Buttons

- Explore App Concept routes to `/app`.
- Join App Waitlist routes to `/contact?topic=app-waitlist`.
- Try Demo Booking routes to `/booking-demo`.

## Broken Buttons Fixed

- Header Search, Header Account, movie watchlist/rating, contact form submit, booking Download Ticket, and Add to Calendar.

## Demo-Only Buttons Documented

- Account, app waitlist, contact submit, gift card preview/purchase, payment methods, Download Ticket, Add to Calendar, and voucher payment.

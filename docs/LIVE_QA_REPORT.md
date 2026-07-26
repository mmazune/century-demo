# Live QA Report

Date: June 18, 2026

## Status

Live QA passed on production.

Production URL: https://century-cinemax-smoky.vercel.app

## Routes Tested

- `/`
- `/movies/scary-movie`
- `/movies/backrooms`
- `/booking-demo`
- `/gift-card`
- `/about`
- `/faq`
- `/cinemas/acacia`
- `/app`
- `/contact`

## Live Checks Passed

- TMDb image loading.
- Trailer modal.
- No duplicate floating hero trailer control; trailer access remains standardized through the Watch trailer CTA.
- Booking demo to QR confirmation.
- Mobile menu.
- Theme toggle.
- Console errors.
- Broken images.
- Horizontal overflow.
- Secret exposure review.

## Notes

- No relevant browser console errors were observed during live QA.
- No broken images were detected on the tested production routes.
- Mobile overflow checks passed at 390px for the key booking, movie, gift card, contact, cinema, and home routes.

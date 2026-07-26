# Route And Button Diagnostic Report

Date: 2026-06-17

## Routes Checked

- `/`
- `/movies`
- `/movies/scary-movie`
- `/movies/backrooms`
- `/movies/toy-story-5`
- `/cinemas`
- `/cinemas/acacia`
- `/cinemas/arena`
- `/cinemas/metroplex`
- `/booking-demo`
- `/app`
- `/gift-card`
- `/about`
- `/faq`
- `/contact`

## Nav Links Checked

- Movies: `/movies`
- Cinemas: `/cinemas`
- Booking: `/booking-demo`
- The App: `/app`
- Gift Card: `/gift-card`
- About: `/about`
- FAQ: `/faq`
- Contact: `/contact`

## CTA Buttons Checked

- Quick Book navigates to `/booking-demo`
- Homepage trailer opens trailer modal
- Homepage date chips update selected date
- Homepage cinema chips update selected cinema
- Hero Continue to Seats links to `/booking-demo` with query params
- Movie detail trailer opens trailer modal
- Movie detail sessions link to `/booking-demo` with query params
- Mobile Gift Card nav opens `/gift-card`
- Booking demo reaches QR confirmation
- Back to Movies opens `/movies`
- Book Another Ticket opens `/booking-demo`

## Broken Links Fixed

- Gift Card changed from `/booking-demo#gift-card` to `/gift-card`
- About changed from `/cinemas#about` to `/about`
- FAQ changed from `/contact#faq` to `/faq`
- Footer links now point to real routes

## Remaining Demo-Only Buttons

- Search icon is visual-only for this demo
- Account icon is visual-only for this demo
- Nearby cinema chip is disabled
- App Store and Google Play labels are non-clickable demo labels
- Contact form submit is demo-only and does not send data

## Automated Diagnostic

Command:

```bash
npm run verify:demo
```

Result:

- 15 routes checked
- 8 nav links checked
- 40 image refs checked
- Passed

# Accessibility Responsiveness Report

Date: June 18, 2026

## Accessibility Checks

- Icon-only controls have `aria-label` values: search, account, mobile menu, trailer, watchlist, rating, seat controls, snack controls, and modal close.
- Trailer modal has `role="dialog"`, `aria-modal`, close button, backdrop close, and Escape close.
- Mobile navigation uses `aria-expanded` and `aria-controls`.
- Forms use visible labels, names, types, autocomplete, and required fields where appropriate.
- Seat buttons expose selected/taken/VIP/available state through labels and disabled state.
- Dynamic demo feedback uses visible text and `aria-live` where helpful.
- Focus-visible styling is globally defined for buttons, links, inputs, selects, and textareas.

## Responsive Checks

Automated verifier checked no horizontal overflow at:

- `390px`
- `768px`
- `1440px`
- `1920px`

Routes checked for overflow:

- `/`
- `/movies`
- `/booking-demo`
- `/gift-card`
- `/contact`
- `/cinemas/acacia`

## Notes

- Light Mode remains the default.
- Cinema Mode remains optional and persists through local storage.
- Metroplex uses an intentional placeholder image and map preview where production assets are pending.

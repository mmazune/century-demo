# Pre-Deployment QA Report

Date: 2026-06-17

## Local Automated Checks

| Check | Result |
| --- | --- |
| `npm run verify:tmdb` | Passed |
| `npm run verify:demo` | Passed |
| `npm run verify:ui` | Passed |
| `npm run typecheck` | Passed |
| `npm run build` | Passed |

## Browser QA

Local production URL: `http://127.0.0.1:3005`

Browser automation:

- `agent-browser` was unavailable on PATH.
- Fallback used Playwright through local `@playwright/test` install.

Result: local automated and browser diagnostics passed. `verify:ui` now covers 17 routes, nav/footer, trailer modal, booking to QR, gift card preview, contact submit, theme persistence, mobile menu, and four responsive widths.

## Browser Checks Covered

- Homepage loads with real TMDb artwork
- Universal hero is used on homepage and detail pages
- Trailer modal opens and closes
- Removed duplicate floating hero trailer control. Trailer access is now standardized through the Watch trailer CTA.
- Date and cinema selectors update session panel
- Scary Movie detail sessions exist for Today and Tomorrow across All, Acacia, Arena, and Metroplex
- Booking demo pre-fills movie, cinema, date, time, and format
- Booking demo reaches QR confirmation
- Back to Movies and Book Another Ticket links are visible
- Mobile menu opens
- Mobile Gift Card nav works
- Cinema Mode toggle applies `cinema-mode`
- No horizontal overflow on desktop or mobile
- No framework error overlays
- No relevant console errors

## Screenshot Evidence

Screenshots were captured to:

- `C:\Users\arman\AppData\Local\Temp\century-cinemax-qa\home-desktop.png`
- `C:\Users\arman\AppData\Local\Temp\century-cinemax-qa\scary-detail.png`
- `C:\Users\arman\AppData\Local\Temp\century-cinemax-qa\trailer-modal.png`
- `C:\Users\arman\AppData\Local\Temp\century-cinemax-qa\booking-confirmation.png`
- `C:\Users\arman\AppData\Local\Temp\century-cinemax-qa\home-mobile-menu.png`

## Notes

- `@playwright/test` was added as a dev dependency for reproducible browser QA.
- npm reports two moderate dependency audit findings. No exploit path was reviewed in this pass.
- Vercel deployment is blocked by missing local credentials or token.
- In-app Browser QA on the refreshed dev port was blocked by the Browser URL policy, so reproducible Playwright diagnostics from `npm run verify:ui` are the rendered QA evidence for this pass.

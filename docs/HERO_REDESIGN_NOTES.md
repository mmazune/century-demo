# Hero Redesign Notes

Date: 2026-06-17

## Homepage

- The hero now uses the resolved TMDb backdrop as the full-width visual background.
- The movie logo is used when TMDb provides one; otherwise the title renders as text.
- The content block no longer sits inside a heavy black card, which moves the page closer to the Pathé reference.
- A date chip row is attached to the bottom of the hero, followed by the cinema selector panel.
- The poster remains a supporting foreground card on desktop only.

## Movie Detail

- The detail page uses the real resolved backdrop as the hero background and keeps the poster as a sharp 2:3 asset.
- Trailer play remains over the image area on desktop and becomes an inline action on mobile.
- Watchlist and rating controls are UI-only.
- Metadata, overview, format badges, date selector, cinema selector, and sessions are visible without hiding the booking path behind extra clicks.
- The date/session panel now returns to theme-aware light surfaces in default mode while staying compatible with Cinema Mode.

## Remaining Visual QA

- Recheck hero crops after TMDb credentials are configured locally.
- If a backdrop is too busy, adjust `heroFocalPoint` or local `theme.wash` per movie.

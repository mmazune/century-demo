# Ticket Card Redesign Notes

Date: 2026-06-17

## Changes

- Removed the full circular side decorations from movie card info panels.
- Kept cards as clean premium poster cards for rails and grid views.
- Added a subtle dashed divider at the top of the info panel to hint at ticket perforation without making the card edges look broken.
- Coming Soon cards now emphasize `Preview soon` or `Details` instead of fake today showtimes.

## Current Rule

Use clean poster cards by default. Only add true ticket notches later if the card sits on a controlled background where small half-circle cutouts can match the parent surface color without visual clutter.

## Rejected Treatment

The previous full outlined circles attached to the left and right edges were removed because they read as decorative circles pasted onto the card rather than physical ticket cutouts.

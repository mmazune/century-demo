# Trailer Button Report

Date: 2026-06-17

## Summary

Created `src/components/movie/TrailerPlayButton.tsx` and replaced old trailer triggers across:

- Homepage hero
- Movie detail hero
- Movie cards
- Trailer modal triggers

## Design

- Circular premium play core
- Gold/yellow outer stroke and glow
- Deep red inner surface
- White/yellow play triangle
- Subtle hover scale and glow
- `active:scale-[0.96]` press feedback
- Focus-visible support through global focus styles
- Accessible label: `Watch trailer for {movieTitle}`
- Sizes: `sm`, `md`, `lg`, `xl`

## Files

- Added `src/components/movie/TrailerPlayButton.tsx`
- Removed old `src/components/movie/TrailerButton.tsx`
- Updated `src/components/movie/MovieCard.tsx`
- Updated `src/components/movie/UniversalMovieHero.tsx`

## Result

Trailer controls are now visually consistent and accessible across cards, homepage, and detail pages.

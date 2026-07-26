# Universal Hero Report

Date: 2026-06-17

## Summary

Created `src/components/movie/UniversalMovieHero.tsx` and wired it into:

- Homepage featured hero
- `/movies/[slug]` detail hero
- Future featured movie hero usage

Mario, Scary Movie, Backrooms, and Toy Story now use the same hero structure. Differences are limited to artwork, title/logo, metadata, formats, and movie tint.

## Included Interface

- TMDb backdrop as full cinematic background
- Left gradient and bottom fade for readability
- Logo when TMDb provides one, otherwise title text
- Rating, runtime, genres, and release date on detail pages
- Overview and format badges
- Book/preview booking CTA
- Universal trailer CTA
- Watchlist button and detail-page rate button
- Poster as supporting detail-page asset
- Integrated date row, cinema selector, and session panel

## Files

- `src/components/movie/UniversalMovieHero.tsx`
- `src/components/sections/HomeExperience.tsx`
- `src/components/movie/MovieDetailClient.tsx`

## Result

The Mario homepage hero no longer has a one-off interface. Homepage and detail heroes share one component vocabulary and booking panel behavior.

# Vercel Deployment Report

Date: June 18, 2026

## Status

Production deployment completed successfully on Vercel.

## Deployment Type

- Target: Vercel
- CLI: available locally
- Project link: `moses-mazunes-projects/century-cinemax`
- Preview deployment: completed
- Production deployment: completed
- Live URL: https://century-cinemax-smoky.vercel.app

## Build Status

- Local `next build`: passed.
- Vercel build: passed.

## Latest Local QA

- `npm run verify:tmdb`: passed.
- `npm run verify:demo`: passed.
- `npm run verify:ui`: passed.
- `npm run typecheck`: passed.
- `npm run build`: passed.
- Removed duplicate floating hero trailer control. Trailer access is now standardized through the Watch trailer CTA.
- Production live QA passed on the deployed Vercel URL.

## Env Vars Required On Vercel

Configured without values in this report:

- `TMDB_API_KEY`
- `TMDB_ACCESS_TOKEN`
- `NEXT_PUBLIC_SITE_URL`

## Deployment Warnings

- Do not print, hardcode, or commit the Vercel token.
- Use `VERCEL_TOKEN` only through the environment.
- TMDb credentials must remain server-side only.
- `.env.local` remains ignored and must not be committed.

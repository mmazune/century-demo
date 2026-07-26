# Pre-Vercel Deployment Report

Date: June 18, 2026

## Local Readiness

- `npm run verify:tmdb`: passed.
- `npm run verify:demo`: passed.
- `npm run verify:ui`: passed.
- `npm run typecheck`: passed.
- `npm run build`: passed.
- In-app browser QA: passed for homepage render, console health, screenshot, and Search panel interaction.

## Security And Environment

- `.env.local` exists locally and contains TMDb values.
- `.env.local` is ignored by `.gitignore` through `.env.*`.
- `.vercel/` is ignored by `.gitignore` for local Vercel link metadata.
- `.env.example` contains placeholders only:
  - `TMDB_API_KEY=`
  - `TMDB_ACCESS_TOKEN=`
  - `NEXT_PUBLIC_SITE_URL=`
- No legacy hosting config file was found.
- No legacy hosting references remain in active source/config/docs scan.
- `image.tmdb.org` is configured in `next.config.ts`.
- TMDb credentials are read server-side and are not hardcoded.

## Required Vercel Env Vars

- `TMDB_API_KEY`
- `TMDB_ACCESS_TOKEN`
- `NEXT_PUBLIC_SITE_URL`

## Deployment Blocker

`VERCEL_TOKEN` is not set in the current PowerShell session. Set it locally before deployment:

```powershell
$env:VERCEL_TOKEN="PASTE_VERCEL_TOKEN_HERE"
```

Vercel CLI is available locally. The project is not linked yet, so the next deployment run should start with `vercel link --yes --token $env:VERCEL_TOKEN`.

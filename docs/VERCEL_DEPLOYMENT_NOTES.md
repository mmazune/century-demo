# Vercel Deployment Notes

Date: 2026-06-17

## Target

Deployment target: Vercel.

## Required Environment Variables

Configure these in Vercel Project Settings:

- `TMDB_API_KEY`
- `TMDB_ACCESS_TOKEN`
- `NEXT_PUBLIC_SITE_URL`

Do not expose TMDb credentials client-side. Only `NEXT_PUBLIC_SITE_URL` should be public.

## Local Env Status

- `.env.local` exists locally and is ignored by `.gitignore`.
- `.env.example` contains placeholders only.
- TMDb keys are not hardcoded in source.

## Build Command

```bash
npm run build
```

## Verification Before Deploy

```bash
npm run verify:tmdb
npm run verify:demo
npm run typecheck
npm run build
```

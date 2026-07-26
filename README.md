# Century Cinemax Premium Demo

A modern Century Cinemax cinema website demo built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- Responsive cinema landing page
- Movie browsing and movie-detail experiences
- Cinema location pages
- Interactive booking demonstration
- TMDB-powered movie artwork with local fallbacks
- Dark and light themes

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

TMDB credentials are optional. Add them to `.env.local` to enable live movie metadata and artwork:

```env
TMDB_API_KEY=
TMDB_ACCESS_TOKEN=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Checks

```bash
npm run typecheck
npm run build
```

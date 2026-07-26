# Security Notes

Date: 2026-06-17

## TMDb Secrets

- TMDb keys must be stored only in `.env.local` for local development and Vercel environment variables for deployment.
- Supported variables are `TMDB_API_KEY` for v3 API key usage and `TMDB_ACCESS_TOKEN` for bearer read-access-token usage.
- Do not commit API secrets.
- If a key or token was pasted in chat, a ticket, a public doc, a screenshot, or any other place outside the local secret store, rotate it in TMDb before deployment.

## Current Repo Checks

- `.env.example` contains placeholders only.
- `.gitignore` ignores `.env`, `.env.*`, `.next/`, and `node_modules/` while allowing `.env.example`.
- TMDb access is server-side through `src/lib/tmdb.ts`.
- TMDb development logging reports credential presence and fallback reasons only; it does not print credential values.
- No real payment provider credentials are required because checkout is UI-only.
- `npm audit --omit=dev` reports two moderate advisories through Next's bundled PostCSS. The suggested `npm audit fix --force` path would install an incompatible old Next version, so this should be handled through a future framework patch/upgrade rather than a forced downgrade.

# Royale Academy — Cloudflare Pages edition

A bilingual Arabic/English Clash Royale learning and deck-building starter project built with React, Vite and TypeScript.

## Deploy on Cloudflare Pages

1. Upload the contents of this folder to a GitHub repository (do not upload this ZIP as the only repository file).
2. In Cloudflare Dashboard, open **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**.
3. Select the GitHub repository and use:
   - Production branch: `main`
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Deploy. Cloudflare Pages detects the `functions/` directory and deploys the API routes with the site.
5. In the Pages project, open **Settings** → **Variables and Secrets** and add these as encrypted secrets:
   - `CLASH_ROYALE_API_TOKEN` — optional, enables player lookup.
   - `OPENAI_API_KEY` — optional, enables AI Coach.
   - `OPENAI_MODEL` — optional, defaults to `gpt-4.1-mini`.
6. Trigger a new deployment after adding or changing variables.

## API routes

- `GET /api/player?tag=PLAYER_TAG`
- `POST /api/coach` with JSON `{ "question": "...", "language": "ar" }`

Secrets are read from the Cloudflare Pages Function `env` binding. Never place API keys in `src/`, client-side code, or a public Git repository.

## Local development

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
npm run build
```

The API routes run on Cloudflare Pages at deployment. For local testing of Pages Functions, use the Cloudflare Wrangler Pages development workflow and configure local secrets in `.dev.vars` (never commit that file).

## Current scope

This is a starter version, not the complete long-term product. The card catalogue and sample decks are limited examples. Login, database-backed saving, community features, live meta ingestion, and full account progression are not implemented yet. Player lookup requires a Supercell API token. AI Coach requires an OpenAI API key and does not inspect a player's live account.

Royale Academy is an independent fan project and is not affiliated with or endorsed by Supercell.

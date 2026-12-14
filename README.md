# StudySprint

A tiny flashcard app: decks of cards, studied with Leitner boxes (1–5).

**Production:** https://study-sprint-orpin.vercel.app/

Every push to `main` redeploys automatically on Vercel.

## Stack

Next.js (App Router, TypeScript), Tailwind, Supabase Postgres, Vitest.

## Getting started

Requires **Node 22+**.

```sh
npm install
cp .env.example .env.local   # then fill in SUPABASE_URL and SUPABASE_SECRET_KEY
npm run dev
```

Both Supabase variables are server-only. In Vercel they are set as
environment variables (Production and Preview), never committed.

## Commands

| Command             | What it does                 |
| ------------------- | ---------------------------- |
| `npm run dev`       | Start the dev server         |
| `npm test`          | Run the Vitest suite         |
| `npm run lint`      | Lint with ESLint             |
| `npm run typecheck` | Generate route types and run `tsc` |
| `npm run build`     | Production build             |

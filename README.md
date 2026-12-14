# StudySprint

[![CI](https://github.com/hraza3132/StudySprint/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/hraza3132/StudySprint/actions/workflows/ci.yml)

A tiny flashcard app: decks of cards, studied with Leitner boxes (1–5).

**Production:** https://study-sprint-orpin.vercel.app/

Every push to `main` redeploys automatically on Vercel. Every push to any
branch runs lint, typecheck and tests in GitHub Actions (`.github/workflows/ci.yml`).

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

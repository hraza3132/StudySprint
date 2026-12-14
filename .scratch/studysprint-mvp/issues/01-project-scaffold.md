# 01: Project scaffold

**What to build:** A working, empty StudySprint app that every later ticket builds on. It's a Next.js app (App Router, TypeScript) with Tailwind for styling and Vitest for tests. It has a Supabase client that only server code can use, reading the project URL and `SUPABASE_SECRET_KEY` from the environment. The home page shows a "StudySprint" placeholder. See the parent spec: `.scratch/studysprint-mvp/spec.md`.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] `npm run dev` serves a home page with a StudySprint placeholder
- [ ] `npm test` runs Vitest and passes (one trivial smoke test is fine)
- [ ] `npm run lint` and `npm run build` pass
- [ ] The Supabase client is created only in server code and reads its config from `process.env`; nothing imports it into a client component
- [ ] An example env file documents the variable names with no real values; `.env*` files with real values stay ignored by git
- [ ] No npm packages beyond the stated stack (Next.js, Tailwind, Supabase client, Vitest) are added without asking

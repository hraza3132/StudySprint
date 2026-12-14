# 02: Deploy early, with automatic redeploys

**What to build:** Put the scaffold live on Vercel and connect it so that every push to `main` redeploys automatically. From here on, each ticket is checked on the production URL, not only locally.

**Steps only the user can do** (the agent lists each step and waits for the user to finish it):
1. Create a GitHub repository and allow the local repo's `main` to be pushed to it.
2. Create a Supabase project and get its URL and secret key.
3. In Vercel, import the GitHub repo using the Git integration, so that `main` is the production branch.
4. Add the Supabase URL and `SUPABASE_SECRET_KEY` as Vercel environment variables. Never put them in code, commits or chat.

**Blocked by:** 01 (Project scaffold)

**Status:** ready-for-agent

- [ ] The repo is on GitHub with `main` pushed
- [ ] The Vercel production URL serves the placeholder home page
- [ ] Supabase env vars are set in Vercel (Production and Preview) and nowhere in the repo
- [ ] Pushing a small visible change to `main` creates a new Vercel deployment with no manual step, and the change appears on the production URL
- [ ] The production URL is recorded in the README

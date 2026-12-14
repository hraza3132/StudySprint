# 03: Create and list decks

**What to build:** On the home page, a learner sees every deck and can create a new one by name. Invalid names are rejected by the server, and the error shows next to the form. Each deck in the list links to its deck page (the page itself arrives in 04).

Covers the spec's `decks` table (id, name, created_at) and the validation module's `validateDeck`.

**Blocked by:** 02 (Deploy early, with automatic redeploys)

**Status:** ready-for-agent

- [ ] The `decks` table exists in Supabase, and its schema change is recorded in the repo so it can be re-run
- [ ] `validateDeck` is written test-first: it trims the name; rejects missing or whitespace-only names; accepts 100 characters; rejects 101; and returns the cleaned value or a field error
- [ ] The create-deck server action validates on the server before inserting, using the server-only Supabase client
- [ ] The home page lists decks and has a create form; a new deck appears after submitting
- [ ] Server validation errors show next to the form
- [ ] `npm test`, `npm run lint` and `npm run build` pass
- [ ] Pushed to `main`; the feature works on the production URL

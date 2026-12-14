# 04: Add and list cards in a deck

**What to build:** Opening a deck shows its name and all its cards, with each card's front, back and box. A learner can add a card with a front (question) and a back (answer). New cards start in box 1. Invalid input is rejected by the server, and the errors show next to the form. The page has a "Study" link (the study page arrives in 05).

Covers the spec's `cards` table (id, deck_id with cascade delete, front, back, box with default 1 and check 1–5, created_at) and the validation module's `validateCard`.

**Blocked by:** 03 (Create and list decks)

**Status:** ready-for-agent

- [ ] The `cards` table exists in Supabase with the constraints above, and its schema change is recorded in the repo
- [ ] `validateCard` is written test-first: it trims front and back; rejects either one if missing or whitespace-only; accepts 200 characters; rejects 201; and returns the cleaned values or per-field errors
- [ ] The add-card server action validates on the server before inserting
- [ ] The deck page lists cards with front, back and box, and has an add-card form
- [ ] Visiting a deck that doesn't exist shows a not-found page
- [ ] `npm test`, `npm run lint` and `npm run build` pass
- [ ] Pushed to `main`; the feature works on the production URL

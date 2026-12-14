# Spec: StudySprint MVP

Status: ready-for-agent

## Problem Statement

A learner wants to memorise question/answer pairs but has no simple place to keep them grouped by topic and drill them efficiently. Going through every card with equal weight wastes time on cards they already know and gives too little repetition to the ones they keep missing.

## Solution

StudySprint is a tiny web app with no login. Anyone can create a deck, add cards to it (front = question, back = answer) and study it. Studying uses Leitner boxes (1–5). Cards in lower boxes come first. A correct answer moves a card up one box, and a wrong answer sends it back to box 1 and brings it back later in the same session. The session ends when every card has been answered correctly, then shows a short summary.

## User Stories

1. As a learner, I want to see a list of all decks on the home page, so that I can pick what to study.
2. As a learner, I want to create a deck by giving it a name, so that I can group related cards.
3. As a learner, I want an error if I submit an empty or whitespace-only deck name, so that I don't create unnamed decks.
4. As a learner, I want an error if my deck name is longer than 100 characters, so that names stay readable.
5. As a learner, I want leading and trailing spaces trimmed from deck names, so that names are stored cleanly.
6. As a learner, I want to open a deck and see all of its cards (front and back), so that I know what it contains.
7. As a learner, I want to add a card with a front (question) and a back (answer), so that I can build up the deck.
8. As a learner, I want an error if the front or back is empty or whitespace-only, so that I don't create half-finished cards.
9. As a learner, I want an error if the front or back is longer than 200 characters, so that cards stay short and focused.
10. As a learner, I want card text trimmed before it is saved, so that stray spaces don't count towards the limit or show up in study mode.
11. As a learner, I want validation errors shown next to the form, so that I know what to fix.
12. As a learner, I want new cards to start in box 1, so that they are treated as not yet learned.
13. As a learner, I want to start a study session from a deck's page, so that I can drill that deck.
14. As a learner, I want to see "Add some cards first" when I try to study an empty deck, so that I'm not shown a broken session.
15. As a learner, I want cards in lower boxes shown first, so that I spend time on what I know least.
16. As a learner, I want cards in the same box shown oldest first, so that the order is predictable.
17. As a learner, I want to see only the front of a card at first, so that I can try to recall the answer.
18. As a learner, I want a "Show answer" button that reveals the back, so that I can check myself.
19. As a learner, I want to mark my answer Correct or Wrong after revealing it, so that I grade myself honestly without typing.
20. As a learner, I want a correct answer to move the card up one box, so that cards I know appear later in future sessions.
21. As a learner, I want a card already in box 5 to stay in box 5 when answered correctly, so that the box never goes past the top.
22. As a learner, I want a wrong answer to send the card back to box 1, so that it gets more practice.
23. As a learner, I want a missed card added to the end of the current session's queue, so that I retry it before I finish.
24. As a learner, I want a correct answer on a retry to also move the card up one box, so that every answer follows the same rule.
25. As a learner, I want the session to end only when every card has been answered correctly, so that I finish having recalled everything at least once.
26. As a learner, I want each answer's box change saved straight away, so that progress isn't lost if I leave mid-session.
27. As a learner, I want a summary at the end showing how many cards I studied and how many misses I made, so that I can see how I did.
28. As a learner, I want my box progress carried into the next session, so that the next session's order reflects what I have learned.
29. As a learner, I want to see which box each card is in on the deck page, so that I can track progress.

## Implementation Decisions

- **No authentication.** There is one shared dataset, and every visitor sees and changes the same decks and cards.
- **Server-only database access.** All reads and writes go through server code (server actions or route handlers) using the Supabase secret key from the environment. The browser never talks to Supabase directly, and no anon key or RLS policies are used.
- **Schema:**
  - `decks`: id, name (text, required, ≤100 chars), created_at.
  - `cards`: id, deck_id (references decks, on delete cascade), front (text, required, ≤200 chars), back (text, required, ≤200 chars), box (int, default 1, check 1–5), created_at.
  - There is no review-history table, and the box is the only progress state.
- **No time-based scheduling.** There are no due dates. A session always includes every card in the deck.
- **Study logic module.** This is a pure module with no I/O:
  - `nextBox(box, correct)` returns `min(box + 1, 5)` if correct, otherwise `1`.
  - `sortQueue(cards)` orders by box ascending, then created_at ascending.
  - `nextQueue(queue, cardId, correct)`: when correct, it removes the card from the queue. When wrong, it moves the card to the end of the queue. The session is over when the queue is empty.
- **Validation module.** This is a pure module:
  - `validateDeck(input)` and `validateCard(input)` trim their fields and enforce the required and max-length rules. They return either the cleaned values or field-level error messages.
  - Server code always validates before writing. The client only displays the errors the server returns.
- **Server actions are thin.** Each one validates or computes with the modules above, then makes a single Supabase query:
  - create deck
  - add card
  - record answer: computes `nextBox` and updates `cards.box`
- **Session state lives in the client.** The queue and the miss count are held in the study page's component state, initialised from `sortQueue` on load. Box changes are saved on every answer through the record-answer action.
- **Pages:**
  - Home: deck list and a create-deck form.
  - Deck: card list showing front, back and box, an add-card form, and a "Study" link.
  - Study: the session, or the empty-deck message, and the end summary.

## Testing Decisions

- Tests check external behaviour through each module's public functions (given inputs, expected outputs), not internals.
- Tests are written first (red-green-refactor) for all logic.
- **Tested modules (Vitest unit tests):**
  - Study logic:
    - `nextBox` covers each box, the cap at box 5, and the reset to 1.
    - `sortQueue` covers box ordering and the created_at tie-break.
    - `nextQueue` covers removal on correct, a miss moved to the end, the queue becoming empty, and a card missed several times.
  - Validation: missing, whitespace-only, at-limit and over-limit inputs for deck name, card front and card back; trimming is applied to the returned values.
- **Not automated:** server actions, Supabase queries and pages. These are checked manually with `npm run dev`. There is no DB mocking and no end-to-end tooling.
- **Prior art:** none. The repo has no code yet, so these are its first tests.

## Out of Scope

- Editing or deleting decks or cards in the app (cleanup is done in the Supabase dashboard).
- Login, users, per-user data, RLS policies.
- Time-based or spaced scheduling (due dates, review intervals).
- Typed answers or answer matching; any AI features.
- Review history, statistics or dashboards beyond the end-of-session summary.
- Import/export, search, tags, images or rich text on cards.
- Automated tests for UI, server actions or the database.
- Any new npm packages beyond the stated stack without asking first.

## Further Notes

- This is a 2-hour assignment, so prefer the simplest working version of everything.
- Project rules in CLAUDE.md apply: one ticket at a time with a plan approved before coding, the secret key is server-only, and files stay under about 200 lines.
- Because the dataset is shared and has no auth, anyone with the URL can add decks and cards. That is accepted for this MVP.

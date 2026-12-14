# 05: Study a deck once through

**What to build:** From a deck, a learner starts a study session. Cards come lowest box first, then oldest first within a box. Each card shows its front, "Show answer" reveals the back, and the learner taps Correct or Wrong. Each answer immediately saves the card's new box: Correct moves it up one box (at most 5), and Wrong sends it back to box 1. In this ticket the session goes through each card once and then ends; retries come in 06. Studying a deck with no cards shows "Add some cards first".

Covers the study-logic module's `sortQueue` and `nextBox`, and the record-answer server action.

**Blocked by:** 04 (Add and list cards in a deck)

**Status:** ready-for-agent

- [ ] `nextBox` is written test-first: correct moves boxes 1→2, 2→3, 3→4 and 4→5; 5 stays at 5; wrong from any box returns 1
- [ ] `sortQueue` is written test-first: it orders by box ascending, with ties broken by created_at ascending
- [ ] The record-answer server action computes the new box with `nextBox` on the server and updates that card
- [ ] The study page shows the front, reveals the back on "Show answer", then offers Correct and Wrong
- [ ] An empty deck shows "Add some cards first"
- [ ] After a session, the deck page shows the updated boxes
- [ ] `npm test`, `npm run lint` and `npm run build` pass
- [ ] Pushed to `main`; the feature works on the production URL

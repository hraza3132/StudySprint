# 06: Retry missed cards and show the end summary

**What to build:** A card answered Wrong is added to the end of the current session's queue and is asked again before the session ends. Every answer, including retries, follows the same box rule (Correct moves up one box, Wrong resets to box 1). The session ends only when every card has been answered correctly. It then shows a summary with the number of cards studied and the total number of misses.

Covers the study-logic module's `nextQueue`. The queue and the miss count live in the study page's client state.

**Blocked by:** 05 (Study a deck once through)

**Status:** ready-for-agent

- [ ] `nextQueue` is written test-first: correct removes the card; wrong moves it to the end of the queue; the queue empties once every card has been answered correctly; a card missed several times keeps returning until it's answered correctly
- [ ] The study page drives the session with `nextQueue` and ends when the queue is empty
- [ ] The summary shows the number of cards studied and the total misses
- [ ] Box updates are still saved on every answer, including retries
- [ ] `npm test`, `npm run lint` and `npm run build` pass
- [ ] Pushed to `main`; the feature works on the production URL

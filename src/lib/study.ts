/** Leitner boxes run 1 (not yet learned) to 5 (well learned). */
export const MIN_BOX = 1;
export const MAX_BOX = 5;
/** Every box number in order: [1, 2, 3, 4, 5]. */
export const BOXES = Array.from({ length: MAX_BOX - MIN_BOX + 1 }, (_, i) => i + MIN_BOX);

/**
 * How many cards sit in each box: index 0 is box 1, index 4 is box 5.
 * Throws on a box outside 1–5 so bad data is loud, not silently dropped.
 */
export function countByBox(boxes: number[]): number[] {
  const counts = BOXES.map(() => 0);
  for (const box of boxes) {
    if (!Number.isInteger(box) || box < MIN_BOX || box > MAX_BOX) {
      throw new Error(`Card box out of range: ${box}`);
    }
    counts[box - MIN_BOX] += 1;
  }
  return counts;
}

/** What the study session (in the browser) needs from each card. */
export type QueueCard = { id: string; front: string; back: string };

export function toQueueCard({ id, front, back }: QueueCard): QueueCard {
  return { id, front, back };
}

export type Queueable = { box: number; created_at: string };

/** Study order: lowest box first, then oldest first. Returns a new array. */
export function sortQueue<T extends Queueable>(cards: T[]): T[] {
  return [...cards].sort(
    (a, b) =>
      a.box - b.box || Date.parse(a.created_at) - Date.parse(b.created_at),
  );
}

/**
 * The session queue after answering one card: correct removes it, wrong moves
 * it to the end so it is asked again. The session is over when it's empty.
 * Returns a new array; an id that isn't in the queue changes nothing.
 */
export function nextQueue<T extends { id: string }>(
  queue: T[],
  cardId: string,
  correct: boolean,
): T[] {
  const card = queue.find((c) => c.id === cardId);
  const rest = queue.filter((c) => c.id !== cardId);
  return correct || !card ? rest : [...rest, card];
}

/** The queue without a card that no longer exists (e.g. deleted mid-session). */
export function dropCard<T extends { id: string }>(queue: T[], cardId: string): T[] {
  return queue.filter((c) => c.id !== cardId);
}

/** For the end-of-session summary: "no misses", "1 miss", "3 misses". */
export function missCountLabel(n: number): string {
  if (n === 0) return "no misses";
  return n === 1 ? "1 miss" : `${n} misses`;
}

/** The summary's closing line; honest about cards deleted mid-session. */
export function sessionNote(skipped: number): string {
  if (skipped === 0) return "Every card is now answered correctly, and its box is saved.";
  const deleted = skipped === 1 ? "1 card was" : `${skipped} cards were`;
  return `${deleted} deleted during the session and skipped. Every other card is answered correctly, and its box is saved.`;
}

/** Correct moves a card up one box (capped at 5); wrong sends it back to 1. */
export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, MAX_BOX) : MIN_BOX;
}

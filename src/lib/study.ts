/** Leitner boxes run 1 (not yet learned) to 5 (well learned). */
export const MIN_BOX = 1;
export const MAX_BOX = 5;

export type Queueable = { box: number; created_at: string };

/** Study order: lowest box first, then oldest first. Returns a new array. */
export function sortQueue<T extends Queueable>(cards: T[]): T[] {
  return [...cards].sort(
    (a, b) =>
      a.box - b.box || Date.parse(a.created_at) - Date.parse(b.created_at),
  );
}

/** Correct moves a card up one box (capped at 5); wrong sends it back to 1. */
export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, MAX_BOX) : MIN_BOX;
}

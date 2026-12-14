import { MIN_BOX } from "./study";

/** "1 card", "2 cards", "0 cards". */
export function cardCountLabel(n: number): string {
  return n === 1 ? "1 card" : `${n} cards`;
}

/** 'Delete "Spanish"?' or 'Delete "Spanish" and its 12 cards?'. */
export function deleteConfirmText(name: string, cardCount: number): string {
  if (cardCount === 0) return `Delete "${name}"?`;
  return `Delete "${name}" and its ${cardCountLabel(cardCount)}?`;
}

/** "Box 2: 4 cards". */
export function boxCountLabel(box: number, n: number): string {
  return `Box ${box}: ${cardCountLabel(n)}`;
}

/** Per-box counts (index 0 = box 1) as text: "Box 1: 3 cards, Box 2: 0 cards, …". */
export function boxCountsText(boxCounts: number[]): string {
  return boxCounts.map((n, i) => boxCountLabel(i + MIN_BOX, n)).join(", ");
}

/**
 * Reads the value Supabase returns for an embedded `cards(box)`:
 * `[{ box: n }, ...]`, one entry per card. Throws on anything else, so a
 * changed shape is loud rather than silently showing every deck as empty.
 */
export function readCardBoxes(raw: unknown): number[] {
  if (Array.isArray(raw)) {
    const boxes = raw.map((c) => (c as { box?: unknown } | null)?.box);
    if (boxes.every((b): b is number => typeof b === "number")) return boxes;
  }
  throw new Error("Unexpected card boxes shape from Supabase");
}

/** "1 card", "2 cards", "0 cards". */
export function cardCountLabel(n: number): string {
  return n === 1 ? "1 card" : `${n} cards`;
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

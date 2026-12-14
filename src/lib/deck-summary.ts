/** "1 card", "2 cards", "0 cards". */
export function cardCountLabel(n: number): string {
  return n === 1 ? "1 card" : `${n} cards`;
}

/** "no misses", "1 miss", "3 misses". */
export function missCountLabel(n: number): string {
  if (n === 0) return "no misses";
  return n === 1 ? "1 miss" : `${n} misses`;
}

/**
 * Reads the value Supabase returns for an embedded `cards(count)`:
 * `[{ count: n }]`. Throws on anything else, so a changed shape is loud
 * rather than silently showing every deck as empty.
 */
export function readCardCount(raw: unknown): number {
  if (Array.isArray(raw)) {
    if (raw.length === 0) return 0;
    const count = (raw[0] as { count?: unknown } | null)?.count;
    if (typeof count === "number") return count;
  }
  throw new Error("Unexpected card count shape from Supabase");
}

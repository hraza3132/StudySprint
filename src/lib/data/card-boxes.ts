/**
 * Reads the value Supabase returns for an embedded `cards(box)`:
 * `[{ box: n }, ...]`, one entry per card. Throws on anything else, so a
 * changed shape is loud rather than silently showing every deck as empty.
 * (Pure, so it is tested without the server-only data modules.)
 */
export function readCardBoxes(raw: unknown): number[] {
  if (Array.isArray(raw)) {
    const boxes = raw.map((c) => (c as { box?: unknown } | null)?.box);
    if (boxes.every((b): b is number => typeof b === "number")) return boxes;
  }
  throw new Error("Unexpected card boxes shape from Supabase");
}

export const DECK_NAME_MAX = 100;

export type DeckInput = { name: string };

export type ValidationResult<T> =
  | { ok: true; value: T }
  | { ok: false; errors: Partial<Record<keyof T, string>> };

export function validateDeck(input: { name?: unknown }): ValidationResult<DeckInput> {
  const name = typeof input.name === "string" ? input.name.trim() : "";
  if (name === "") {
    return { ok: false, errors: { name: "Deck name is required." } };
  }
  if (name.length > DECK_NAME_MAX) {
    return {
      ok: false,
      errors: { name: `Deck name must be ${DECK_NAME_MAX} characters or fewer.` },
    };
  }
  return { ok: true, value: { name } };
}

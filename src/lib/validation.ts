// Limits must match the CHECKs in supabase/migrations (001 decks, 002 cards).
export const DECK_NAME_MAX = 100;
export const CARD_TEXT_MAX = 200;

export type DeckInput = { name: string };
export type CardInput = { front: string; back: string };

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export type ValidationResult<T> =
  | { ok: true; value: T }
  | { ok: false; errors: FieldErrors<T> };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** True for a canonical UUID string (as used for deck and card ids). */
export function isUuid(value: unknown): value is string {
  return typeof value === "string" && UUID.test(value);
}

/** Trims a required text field; returns the cleaned value or an error message. */
function requiredText(
  raw: unknown,
  label: string,
  max: number,
): { value: string; error?: string } {
  const value = typeof raw === "string" ? raw.trim() : "";
  if (value === "") return { value, error: `${label} is required.` };
  // Count code points (like Postgres char_length), not UTF-16 units.
  if ([...value].length > max) {
    return { value, error: `${label} must be ${max} characters or fewer.` };
  }
  return { value };
}

export function validateDeck(input: { name?: unknown }): ValidationResult<DeckInput> {
  const name = requiredText(input.name, "Deck name", DECK_NAME_MAX);
  if (name.error) return { ok: false, errors: { name: name.error } };
  return { ok: true, value: { name: name.value } };
}

export function validateCard(input: {
  front?: unknown;
  back?: unknown;
}): ValidationResult<CardInput> {
  const front = requiredText(input.front, "Front", CARD_TEXT_MAX);
  const back = requiredText(input.back, "Back", CARD_TEXT_MAX);
  if (front.error || back.error) {
    const errors: FieldErrors<CardInput> = {};
    if (front.error) errors.front = front.error;
    if (back.error) errors.back = back.error;
    return { ok: false, errors };
  }
  return { ok: true, value: { front: front.value, back: back.value } };
}

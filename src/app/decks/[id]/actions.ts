"use server";

import { revalidatePath } from "next/cache";
import { insertCard } from "@/lib/data/cards";
import { deckPath } from "@/lib/paths";
import {
  isUuid,
  validateCard,
  type CardInput,
  type FieldErrors,
} from "@/lib/validation";

export type AddCardState = {
  ok: boolean;
  errors?: FieldErrors<CardInput>;
  message?: string;
};

/**
 * `deckId` comes from the client, so it is checked here too. A well-formed id
 * for a deck that no longer exists is rejected by the cards foreign key.
 */
export async function addCard(
  deckId: unknown,
  _prev: AddCardState,
  formData: FormData,
): Promise<AddCardState> {
  if (!isUuid(deckId)) return { ok: false, message: "Deck not found." };

  const result = validateCard({
    front: formData.get("front"),
    back: formData.get("back"),
  });
  if (!result.ok) return { ok: false, errors: result.errors };

  try {
    await insertCard(deckId, result.value);
  } catch (err) {
    console.error(err);
    return { ok: false, message: "Could not add the card. Please try again." };
  }

  revalidatePath(deckPath(deckId));
  return { ok: true };
}

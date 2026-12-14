"use server";

import { revalidatePath } from "next/cache";
import { insertCard } from "@/lib/data/cards";
import { validateCard, type CardInput, type FieldErrors } from "@/lib/validation";

export type AddCardState = {
  ok: boolean;
  errors?: FieldErrors<CardInput>;
  message?: string;
};

/** `deckId` is bound by the deck page; the cards FK rejects unknown decks. */
export async function addCard(
  deckId: string,
  _prev: AddCardState,
  formData: FormData,
): Promise<AddCardState> {
  const result = validateCard({
    front: formData.get("front"),
    back: formData.get("back"),
  });
  if (!result.ok) return { ok: false, errors: result.errors };

  try {
    await insertCard(deckId, result.value.front, result.value.back);
  } catch (err) {
    console.error(err);
    return { ok: false, message: "Could not add the card. Please try again." };
  }

  revalidatePath(`/decks/${deckId}`);
  return { ok: true };
}

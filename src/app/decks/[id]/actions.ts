"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { insertCard } from "@/lib/data/cards";
import { removeDeck } from "@/lib/data/decks";
import { deckPath } from "@/lib/paths";
import { retryMessage } from "@/lib/messages";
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
    return { ok: false, message: retryMessage("add the card") };
  }

  revalidatePath(deckPath(deckId));
  return { ok: true };
}

/** Only returned on failure: on success the action redirects home. */
export type DeleteDeckResult = { message: string };

export async function deleteDeck(deckId: unknown): Promise<DeleteDeckResult> {
  if (!isUuid(deckId)) return { message: "Deck not found." };

  try {
    // false = already gone (another tab): the outcome the user wanted, so go on.
    await removeDeck(deckId);
  } catch (err) {
    console.error(err);
    return { message: retryMessage("delete the deck") };
  }

  // Outside the try: redirect works by throwing.
  revalidatePath("/");
  redirect("/");
}

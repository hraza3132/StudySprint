"use server";

import { revalidatePath } from "next/cache";
import { insertDeck } from "@/lib/data/decks";
import { validateDeck, type FieldErrors, type DeckInput } from "@/lib/validation";
import { retryMessage } from "@/lib/messages";

export type CreateDeckState = {
  ok: boolean;
  errors?: FieldErrors<DeckInput>;
  message?: string;
};

export async function createDeck(
  _prev: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const result = validateDeck({ name: formData.get("name") });
  if (!result.ok) return { ok: false, errors: result.errors };

  try {
    await insertDeck(result.value.name);
  } catch (err) {
    console.error(err);
    return { ok: false, message: retryMessage("create the deck") };
  }

  revalidatePath("/");
  return { ok: true };
}

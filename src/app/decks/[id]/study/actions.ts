"use server";

import { revalidatePath } from "next/cache";
import { getCardBox, updateCardBox } from "@/lib/data/cards";
import { nextBox } from "@/lib/study";
import { isUuid } from "@/lib/validation";

export type RecordAnswerResult = { ok: true; box: number } | { ok: false; message: string };

/**
 * Saves one answer. The new box is computed here from the box stored in the
 * database, never from anything the browser sends.
 */
export async function recordAnswer(
  cardId: unknown,
  correct: unknown,
): Promise<RecordAnswerResult> {
  if (!isUuid(cardId) || typeof correct !== "boolean") {
    return { ok: false, message: "That answer couldn't be read." };
  }

  try {
    const card = await getCardBox(cardId);
    if (!card) return { ok: false, message: "This card no longer exists." };

    const box = nextBox(card.box, correct);
    await updateCardBox(cardId, box);
    revalidatePath(`/decks/${card.deck_id}`);
    return { ok: true, box };
  } catch (err) {
    console.error(err);
    return { ok: false, message: "Couldn't save your answer. Try again." };
  }
}

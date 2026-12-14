"use server";

import { revalidatePath } from "next/cache";
import { getCardBox, updateCardBox } from "@/lib/data/cards";
import { deckPath } from "@/lib/paths";
import { nextBox } from "@/lib/study";
import { isUuid } from "@/lib/validation";
import { retryMessage } from "@/lib/messages";

export type RecordAnswerResult =
  | { ok: true }
  /** `gone`: the card was deleted (e.g. in the dashboard) since the session began. */
  | { ok: false; message: string; gone?: true };

/**
 * Saves one answer. The new box is computed here from the box stored in the
 * database, never from anything the browser sends.
 */
export async function recordAnswer(
  cardId: unknown,
  correct: unknown,
): Promise<RecordAnswerResult> {
  if (!isUuid(cardId) || typeof correct !== "boolean") {
    return { ok: false, message: retryMessage("read that answer") };
  }

  try {
    const card = await getCardBox(cardId);
    if (!card) return { ok: false, gone: true, message: "That card was deleted, so it was skipped." };

    await updateCardBox(cardId, nextBox(card.box, correct));
    revalidatePath(deckPath(card.deck_id));
    return { ok: true };
  } catch (err) {
    console.error(err);
    return { ok: false, message: retryMessage("save your answer") };
  }
}

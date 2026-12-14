import "server-only";
import { createAdminClient } from "@/lib/supabase/server";
import type { CardInput } from "@/lib/validation";

export type Card = {
  id: string;
  deck_id: string;
  front: string;
  back: string;
  box: number;
  created_at: string;
};

/** What the study session needs from each card, in study order. */
export type QueueCard = Pick<Card, "id" | "front" | "back" | "box">;

export function toQueueCard({ id, front, back, box }: Card): QueueCard {
  return { id, front, back, box };
}

export async function listCards(deckId: string): Promise<Card[]> {
  const { data, error } = await createAdminClient()
    .from("cards")
    .select("id, deck_id, front, back, box, created_at")
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true });
  if (error) throw new Error(`Failed to load cards: ${error.message}`);
  return data;
}

/** The card's current box and its deck, or null if the card doesn't exist. */
export async function getCardBox(
  id: string,
): Promise<Pick<Card, "box" | "deck_id"> | null> {
  const { data, error } = await createAdminClient()
    .from("cards")
    .select("box, deck_id")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(`Failed to load card: ${error.message}`);
  return data;
}

export async function updateCardBox(id: string, box: number): Promise<void> {
  const { error } = await createAdminClient()
    .from("cards")
    .update({ box })
    .eq("id", id);
  if (error) throw new Error(`Failed to update card: ${error.message}`);
}

/** New cards start in box 1 (the column default). */
export async function insertCard(deckId: string, card: CardInput): Promise<void> {
  const { error } = await createAdminClient()
    .from("cards")
    .insert({ deck_id: deckId, front: card.front, back: card.back });
  if (error) throw new Error(`Failed to add card: ${error.message}`);
}

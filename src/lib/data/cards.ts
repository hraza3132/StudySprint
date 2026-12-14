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

export async function listCards(deckId: string): Promise<Card[]> {
  const { data, error } = await createAdminClient()
    .from("cards")
    .select("id, deck_id, front, back, box, created_at")
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true });
  if (error) throw new Error(`Failed to load cards: ${error.message}`);
  return data;
}

/** New cards start in box 1 (the column default). */
export async function insertCard(deckId: string, card: CardInput): Promise<void> {
  const { error } = await createAdminClient()
    .from("cards")
    .insert({ deck_id: deckId, front: card.front, back: card.back });
  if (error) throw new Error(`Failed to add card: ${error.message}`);
}

import "server-only";
import { createAdminClient } from "@/lib/supabase/server";
import { readCardBoxes } from "@/lib/deck-summary";
import { countByBox } from "@/lib/study";

export type Deck = { id: string; name: string; created_at: string };

/** `boxCounts[0]` is the number of cards in box 1, … `[4]` in box 5. */
export type DeckSummary = Deck & { cardCount: number; boxCounts: number[] };

/**
 * Newest first, with each deck's card total and per-box counts. One query:
 * the cards FK embeds each card's box.
 */
export async function listDecks(): Promise<DeckSummary[]> {
  const { data, error } = await createAdminClient()
    .from("decks")
    .select("id, name, created_at, cards(box)")
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Failed to load decks: ${error.message}`);
  return data.map(({ cards, ...deck }) => {
    const boxes = readCardBoxes(cards);
    return { ...deck, cardCount: boxes.length, boxCounts: countByBox(boxes) };
  });
}

export async function getDeck(id: string): Promise<Deck | null> {
  const { data, error } = await createAdminClient()
    .from("decks")
    .select("id, name, created_at")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(`Failed to load deck: ${error.message}`);
  return data;
}

/**
 * Deletes a deck; its cards go with it (`on delete cascade`). Returns false
 * if there was no such deck (e.g. already deleted in another tab).
 */
export async function removeDeck(id: string): Promise<boolean> {
  const { data, error } = await createAdminClient()
    .from("decks")
    .delete()
    .eq("id", id)
    .select("id");
  if (error) throw new Error(`Failed to delete deck: ${error.message}`);
  return data.length > 0;
}

export async function insertDeck(name: string): Promise<void> {
  const { error } = await createAdminClient().from("decks").insert({ name });
  if (error) throw new Error(`Failed to create deck: ${error.message}`);
}

import "server-only";
import { createAdminClient } from "@/lib/supabase/server";

export type Deck = { id: string; name: string; created_at: string };

export type DeckSummary = Deck & { cardCount: number };

/** Newest first, with each deck's card count (one query, via the cards FK). */
export async function listDecks(): Promise<DeckSummary[]> {
  const { data, error } = await createAdminClient()
    .from("decks")
    .select("id, name, created_at, cards(count)")
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Failed to load decks: ${error.message}`);
  return data.map(({ cards, ...deck }) => ({
    ...deck,
    cardCount: (cards as { count: number }[])[0]?.count ?? 0,
  }));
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

export async function insertDeck(name: string): Promise<void> {
  const { error } = await createAdminClient().from("decks").insert({ name });
  if (error) throw new Error(`Failed to create deck: ${error.message}`);
}

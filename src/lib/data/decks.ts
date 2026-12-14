import "server-only";
import { createAdminClient } from "@/lib/supabase/server";

export type Deck = { id: string; name: string; created_at: string };

export async function listDecks(): Promise<Deck[]> {
  const { data, error } = await createAdminClient()
    .from("decks")
    .select("id, name, created_at")
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Failed to load decks: ${error.message}`);
  return data;
}

export async function insertDeck(name: string): Promise<void> {
  const { error } = await createAdminClient().from("decks").insert({ name });
  if (error) throw new Error(`Failed to create deck: ${error.message}`);
}

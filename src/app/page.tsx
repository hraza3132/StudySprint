import { connection } from "next/server";
import { listDecks } from "@/lib/data/decks";
import { DeckList } from "@/components/deck-list";
import { PageShell } from "@/components/ui/page-shell";
import { CreateDeckForm } from "./create-deck-form";

export default async function Home() {
  await connection(); // read decks fresh on every request, not at build time
  const decks = await listDecks();

  return (
    <PageShell>
      <header className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight">StudySprint</h1>
        <p className="text-lg text-ink-muted">
          Short study sessions. The cards you miss come back first.
        </p>
      </header>

      <CreateDeckForm />

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">Your decks</h2>
        <DeckList decks={decks} />
      </section>
    </PageShell>
  );
}

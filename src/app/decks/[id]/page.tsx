import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeck } from "@/lib/data/decks";
import { listCards } from "@/lib/data/cards";
import { AddCardForm } from "./add-card-form";

// A malformed id would make Postgres throw (500); treat it as not found.
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function DeckPage({ params }: PageProps<"/decks/[id]">) {
  const { id } = await params;
  if (!UUID.test(id)) notFound();

  const deck = await getDeck(id);
  if (!deck) notFound();
  const cards = await listCards(id);

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-6 py-16">
      <header className="flex flex-col gap-3">
        <Link href="/" className="text-sm opacity-70 hover:opacity-100">
          ← All decks
        </Link>
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-3xl font-bold tracking-tight break-words">{deck.name}</h1>
          <Link
            href={`/decks/${deck.id}/study`}
            className="shrink-0 rounded-md bg-foreground px-4 py-2 font-medium text-background"
          >
            Study
          </Link>
        </div>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Cards ({cards.length})</h2>
        {cards.length === 0 ? (
          <p className="opacity-70">No cards yet. Add one below.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {cards.map((card) => (
              <li
                key={card.id}
                className="grid grid-cols-[1fr_1fr_auto] items-start gap-4 rounded-md border border-current/15 px-4 py-3"
              >
                <span className="break-words">{card.front}</span>
                <span className="break-words opacity-80">{card.back}</span>
                <span className="text-sm opacity-70 whitespace-nowrap">Box {card.box}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <AddCardForm deckId={deck.id} />
    </main>
  );
}

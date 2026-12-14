import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeck } from "@/lib/data/decks";
import { listCards } from "@/lib/data/cards";
import { isUuid } from "@/lib/validation";
import { cardCountLabel } from "@/lib/deck-summary";
import { studyPath } from "@/lib/paths";
import { countByBox } from "@/lib/study";
import { BoxBreakdown } from "@/components/box-breakdown";
import { CardRow } from "@/components/card-row";
import { buttonClass } from "@/components/ui/button";
import { PageShell } from "@/components/ui/page-shell";
import { AddCardForm } from "./add-card-form";
import { DeleteDeck } from "./delete-deck";

export default async function DeckPage({ params }: PageProps<"/decks/[id]">) {
  const { id } = await params;
  // A malformed id would make Postgres throw (500); treat it as not found.
  if (!isUuid(id)) notFound();

  const deck = await getDeck(id);
  if (!deck) notFound();
  const cards = await listCards(id);

  return (
    <PageShell back={{ href: "/", label: "All decks" }}>
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="text-4xl font-bold tracking-tight wrap-anywhere">{deck.name}</h1>
          <p className="text-ink-muted">{cardCountLabel(cards.length)}</p>
        </div>
        <Link href={studyPath(deck.id)} className={buttonClass("primary", "shrink-0")}>
          Study
        </Link>
      </header>

      {cards.length > 0 && (
        <section className="flex flex-col gap-3" aria-labelledby="boxes-heading">
          <h2 id="boxes-heading" className="text-xl font-bold">Cards in each box</h2>
          <BoxBreakdown boxCounts={countByBox(cards.map((c) => c.box))} />
        </section>
      )}

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-bold">Cards</h2>
        {cards.length === 0 ? (
          <p className="text-ink-muted">
            No cards yet. Add a question and its answer below.
          </p>
        ) : (
          <ul className="flex flex-col gap-3">
            {cards.map((card) => (
              <CardRow key={card.id} card={card} />
            ))}
          </ul>
        )}
      </section>

      <AddCardForm deckId={deck.id} />

      <DeleteDeck deckId={deck.id} deckName={deck.name} cardCount={cards.length} />
    </PageShell>
  );
}

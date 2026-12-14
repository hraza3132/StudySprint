import Link from "next/link";
import type { DeckSummary } from "@/lib/data/decks";
import { cardCountLabel } from "@/lib/deck-summary";
import { deckPath } from "@/lib/paths";
import { BoxBar, BoxBarLegend } from "@/components/box-bar";

export function DeckList({ decks }: { decks: DeckSummary[] }) {
  if (decks.length === 0) {
    return (
      <p className="text-ink-muted">
        No decks yet. Name your first one above to start adding cards.
      </p>
    );
  }

  const anyCards = decks.some((d) => d.cardCount > 0);

  return (
    <div className="flex flex-col gap-3">
      {anyCards && <BoxBarLegend />}
      <ul className="flex flex-col gap-3">
        {decks.map((deck) => (
          <li key={deck.id}>
            <Link
              href={deckPath(deck.id)}
              className="flex min-h-14 flex-col gap-2 rounded-md border border-ink/10 bg-card px-4 py-3 transition-colors hover:border-accent/50"
            >
              <span className="flex items-center justify-between gap-4">
                <span className="min-w-0 text-lg font-semibold wrap-anywhere">{deck.name}</span>
                <span className="shrink-0 text-sm text-ink-muted">
                  {cardCountLabel(deck.cardCount)}
                </span>
              </span>
              <BoxBar boxCounts={deck.boxCounts} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

import Link from "next/link";
import type { DeckSummary } from "@/lib/data/decks";
import { cardCountLabel } from "@/lib/deck-summary";
import { deckPath } from "@/lib/paths";

export function DeckList({ decks }: { decks: DeckSummary[] }) {
  if (decks.length === 0) {
    return (
      <p className="text-ink-muted">
        No decks yet. Name your first one above to start adding cards.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link
            href={deckPath(deck.id)}
            className="flex min-h-14 items-center justify-between gap-4 rounded-md border border-ink/10 bg-card px-4 py-3 transition-colors hover:border-accent/50"
          >
            <span className="min-w-0 text-lg font-semibold wrap-anywhere">{deck.name}</span>
            <span className="shrink-0 text-sm text-ink-muted">
              {cardCountLabel(deck.cardCount)}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

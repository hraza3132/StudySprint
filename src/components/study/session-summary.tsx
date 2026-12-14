import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { cardCountLabel } from "@/lib/deck-summary";

/** End of a session. Ticket 06 adds the miss count. */
export function SessionSummary({ deckId, studied }: { deckId: string; studied: number }) {
  return (
    <section className="flex flex-1 flex-col justify-center gap-6" aria-live="polite">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight">Session complete</h1>
        <p className="text-lg text-ink-muted">
          You went through {cardCountLabel(studied)}. Their new boxes are saved.
        </p>
      </div>
      <Link href={`/decks/${deckId}`} className={buttonClass("primary", "self-start")}>
        Back to deck
      </Link>
    </section>
  );
}

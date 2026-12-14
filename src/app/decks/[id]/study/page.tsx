import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeck } from "@/lib/data/decks";
import { listCards, toQueueCard } from "@/lib/data/cards";
import { deckPath } from "@/lib/paths";
import { sortQueue } from "@/lib/study";
import { isUuid } from "@/lib/validation";
import { buttonClass } from "@/components/ui/button";
import { PageShell } from "@/components/ui/page-shell";
import { StudySession } from "./study-session";

export default async function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  const { id } = await params;
  if (!isUuid(id)) notFound();

  const deck = await getDeck(id);
  if (!deck) notFound();
  const cards = await listCards(id);

  if (cards.length === 0) {
    return (
      <PageShell back={{ href: deckPath(deck.id), label: deck.name }}>
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-bold tracking-tight">Add some cards first</h1>
          <p className="text-ink-muted">
            This deck is empty. Add a question and its answer, then come back to study.
          </p>
        </div>
        <Link href={deckPath(deck.id)} className={buttonClass("primary", "self-start")}>
          Add cards
        </Link>
      </PageShell>
    );
  }

  const queue = sortQueue(cards).map(toQueueCard);
  return <StudySession deckId={deck.id} deckName={deck.name} initialQueue={queue} />;
}

import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { PageShell } from "@/components/ui/page-shell";

export default function DeckNotFound() {
  return (
    <PageShell>
      <div className="flex flex-col gap-3">
        <h1 className="text-4xl font-bold tracking-tight">Deck not found</h1>
        <p className="text-ink-muted">
          This link doesn&apos;t match any deck. It may have been deleted.
        </p>
      </div>
      <Link href="/" className={buttonClass("secondary", "self-start")}>
        Back to all decks
      </Link>
    </PageShell>
  );
}

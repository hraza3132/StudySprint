import Link from "next/link";

export default function DeckNotFound() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-4 px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Deck not found</h1>
      <p className="opacity-70">This deck doesn&apos;t exist, or it was deleted.</p>
      <Link href="/" className="underline">
        Back to all decks
      </Link>
    </main>
  );
}

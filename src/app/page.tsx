import Link from "next/link";
import { connection } from "next/server";
import { listDecks } from "@/lib/data/decks";
import { CreateDeckForm } from "./create-deck-form";

export default async function Home() {
  await connection(); // read decks fresh on every request, not at build time
  const decks = await listDecks();

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-6 py-16">
      <header className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight">StudySprint</h1>
        <p className="text-lg opacity-70">
          Flashcard decks with Leitner-box study.
        </p>
      </header>

      <CreateDeckForm />

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Decks</h2>
        {decks.length === 0 ? (
          <p className="opacity-70">No decks yet. Create one above.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {decks.map((deck) => (
              <li key={deck.id}>
                <Link
                  href={`/decks/${deck.id}`}
                  className="block rounded-md border border-current/15 px-4 py-3 hover:bg-current/5"
                >
                  {deck.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { GradeButtons } from "@/components/study/grade-buttons";
import { SessionSummary } from "@/components/study/session-summary";
import { StudyCard } from "@/components/study/study-card";
import { Button } from "@/components/ui/button";
import { recordAnswer } from "./actions";

export type StudyCardData = { id: string; front: string; back: string; box: number };

/**
 * One pass through the queue (already in study order). Each answer is saved
 * before moving on; ticket 06 replaces the index with `nextQueue` retries.
 */
export function StudySession({
  deckId,
  deckName,
  queue,
}: {
  deckId: string;
  deckName: string;
  queue: StudyCardData[];
}) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const gradeRef = useRef<HTMLDivElement>(null);
  const showRef = useRef<HTMLButtonElement>(null);

  const card = queue[index];
  const done = index >= queue.length;

  // Keep keyboard focus on the control that just appeared.
  useEffect(() => {
    if (done) return;
    if (revealed) gradeRef.current?.focus();
    else if (index > 0) showRef.current?.focus();
  }, [revealed, index, done]);

  // Space turns the card over (unless a button or field already has focus).
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      if (e.key !== " " || revealed || done || target.closest("button, input, a")) return;
      e.preventDefault();
      setRevealed(true);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [revealed, done]);

  async function grade(correct: boolean) {
    if (!card || saving) return;
    setSaving(true);
    setError(null);
    const result = await recordAnswer(card.id, correct);
    setSaving(false);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setRevealed(false);
    setIndex((i) => i + 1);
  }

  return (
    <main className="mx-auto flex w-full max-w-[40rem] flex-1 flex-col gap-6 px-5 pt-4 pb-6 sm:pt-10">
      <div className="flex min-h-11 items-center justify-between gap-4">
        <Link
          href={`/decks/${deckId}`}
          className="inline-flex min-h-11 min-w-0 items-center text-ink-muted underline-offset-4 hover:text-ink hover:underline"
        >
          <span className="truncate">← {deckName}</span>
        </Link>
        {!done && (
          <p className="shrink-0 text-sm text-ink-muted" aria-live="polite">
            Card {index + 1} of {queue.length}
          </p>
        )}
      </div>

      {done ? (
        <SessionSummary deckId={deckId} studied={queue.length} />
      ) : (
        <>
          <div className="flex flex-1 items-center">
            <StudyCard
              key={card.id}
              front={card.front}
              back={card.back}
              box={card.box}
              revealed={revealed}
              onReveal={() => setRevealed(true)}
            />
          </div>

          {/* Sticks to the bottom of a phone screen, within thumb reach. */}
          <div className="sticky bottom-0 -mx-5 flex flex-col gap-2 bg-paper px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            {revealed ? (
              <GradeButtons ref={gradeRef} disabled={saving} onGrade={grade} />
            ) : (
              <Button ref={showRef} variant="primary" onClick={() => setRevealed(true)}>
                Show answer
              </Button>
            )}
            <p aria-live="polite" className="min-h-5 text-center text-sm text-error">
              {error}
            </p>
          </div>
        </>
      )}
    </main>
  );
}

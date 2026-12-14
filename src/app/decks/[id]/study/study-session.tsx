"use client";

import { useEffect, useRef, useState } from "react";
import type { QueueCard } from "@/lib/data/cards";
import { deckPath } from "@/lib/paths";
import { GradeButtons } from "@/components/study/grade-buttons";
import { SessionSummary } from "@/components/study/session-summary";
import { StudyCard } from "@/components/study/study-card";
import { BackLink } from "@/components/ui/back-link";
import { Button } from "@/components/ui/button";
import { recordAnswer } from "./actions";

const ANSWER_ID = "study-answer";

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
  queue: QueueCard[];
}) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const savingRef = useRef(false); // synchronous double-submit guard
  const gradeRef = useRef<HTMLDivElement>(null);
  const showRef = useRef<HTMLButtonElement>(null);

  const card = queue[index];
  const done = index >= queue.length;

  // Keep keyboard focus on the control that just appeared (or came back).
  useEffect(() => {
    if (done) return;
    if (revealed) gradeRef.current?.focus();
    else if (index > 0) showRef.current?.focus();
  }, [revealed, index, done, error]);

  // Space turns the card over, unless a control already has focus.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== " " || e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
      const target = e.target as HTMLElement;
      if (revealed || done || target.closest("button, a, input, textarea, select")) return;
      e.preventDefault();
      setRevealed(true);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [revealed, done]);

  async function grade(correct: boolean) {
    if (!card || savingRef.current) return;
    savingRef.current = true;
    setSaving(true);
    setError(null);
    try {
      const result = await recordAnswer(card.id, correct);
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setRevealed(false);
      setIndex((i) => i + 1);
    } catch {
      // The request itself failed (e.g. offline): keep the card, allow a retry.
      setError("Couldn't save your answer. Check your connection and try again.");
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-[40rem] flex-1 flex-col gap-6 px-5 pt-4 pb-6 sm:pt-10">
      <div className="flex min-h-11 items-center justify-between gap-4">
        <BackLink href={deckPath(deckId)} label={deckName} />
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
            {/* Keyed by position too, so a card asked again (06) starts face down. */}
            <StudyCard
              key={`${card.id}-${index}`}
              front={card.front}
              back={card.back}
              revealed={revealed}
              onReveal={() => setRevealed(true)}
              answerId={ANSWER_ID}
            />
          </div>

          {/* Sticks to the bottom of a phone screen, within thumb reach. */}
          <div className="sticky bottom-0 -mx-5 flex flex-col gap-2 bg-paper px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            {revealed ? (
              <GradeButtons ref={gradeRef} disabled={saving} onGrade={grade} answerId={ANSWER_ID} />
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

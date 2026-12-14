"use client";

import { useEffect, useRef, useState } from "react";
import { deckPath } from "@/lib/paths";
import { offlineMessage } from "@/lib/messages";
import { GradeButtons } from "@/components/study/grade-buttons";
import { SessionSummary } from "@/components/study/session-summary";
import { StudyCard } from "@/components/study/study-card";
import { BackLink } from "@/components/ui/back-link";
import { Button } from "@/components/ui/button";
import { dropCard, nextQueue, type QueueCard } from "@/lib/study";
import { recordAnswer } from "./actions";

const ANSWER_ID = "study-answer";

/**
 * Drives a session with `nextQueue`: the front of the queue is asked, a miss
 * goes to the back, and the session ends when the queue is empty. Each answer
 * is saved (new box computed on the server) before the queue moves on.
 */
export function StudySession({
  deckId,
  deckName,
  initialQueue,
}: {
  deckId: string;
  deckName: string;
  initialQueue: QueueCard[];
}) {
  const [queue, setQueue] = useState(initialQueue);
  const [misses, setMisses] = useState(0);
  const [skipped, setSkipped] = useState(0); // cards deleted mid-session
  const [advanceCount, setAdvanceCount] = useState(0); // times the queue moved on
  const [revealed, setRevealed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const savingRef = useRef(false); // synchronous double-submit guard
  const gradeRef = useRef<HTMLDivElement>(null);
  const showRef = useRef<HTMLButtonElement>(null);

  const card = queue[0];
  const done = queue.length === 0;

  // Keep keyboard focus on the control that just appeared (or came back).
  useEffect(() => {
    if (done) return;
    if (revealed) gradeRef.current?.focus();
    else if (advanceCount > 0) showRef.current?.focus();
  }, [revealed, advanceCount, done, error]);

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
    setNotice(null);
    try {
      const result = await recordAnswer(card.id, correct);
      if (!result.ok && result.gone) {
        // Deleted since the session began: skip it rather than get stuck.
        setRevealed(false);
        setQueue((q) => dropCard(q, card.id));
        setSkipped((s) => s + 1);
        setAdvanceCount((n) => n + 1);
        setNotice(result.message);
        return;
      }
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setRevealed(false);
      setQueue((q) => nextQueue(q, card.id, correct));
      if (!correct) setMisses((m) => m + 1);
      setAdvanceCount((n) => n + 1);
    } catch {
      // The request itself failed (e.g. offline): keep the card, allow a retry.
      setError(offlineMessage("save your answer"));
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
            {queue.length} left
          </p>
        )}
      </div>

      {done ? (
        <SessionSummary
          deckId={deckId}
          studied={initialQueue.length - skipped}
          misses={misses}
          skipped={skipped}
        />
      ) : (
        <>
          <div className="flex flex-1 items-center">
            {/* Keyed by advanceCount too, so a card asked again starts face down. */}
            <StudyCard
              key={`${card.id}-${advanceCount}`}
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
            <p
              aria-live="polite"
              className={`min-h-5 text-center text-sm ${error ? "text-error" : "text-ink-muted"}`}
            >
              {error ?? notice}
            </p>
          </div>
        </>
      )}
    </main>
  );
}

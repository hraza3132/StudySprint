"use client";

import { useEffect, useId, useRef, useState, useTransition } from "react";
import { unstable_rethrow } from "next/navigation";
import { deleteDeck } from "./actions";
import { deleteConfirmText } from "@/lib/deck-summary";
import { offlineMessage } from "@/lib/messages";
import { Button } from "@/components/ui/button";

/**
 * "Delete deck", then an inline "Are you sure?" in its place. Focus goes to
 * Cancel (the safe choice); Cancel or Escape puts the button back.
 */
export function DeleteDeck({
  deckId,
  deckName,
  cardCount,
}: {
  deckId: string;
  deckName: string;
  cardCount: number;
}) {
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const deleteRef = useRef<HTMLButtonElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const opened = useRef(false); // skip focusing on first render
  const questionId = useId();
  const warningId = useId();

  useEffect(() => {
    if (confirming) cancelRef.current?.focus();
    else if (opened.current) deleteRef.current?.focus();
    opened.current ||= confirming;
  }, [confirming]);

  // Both buttons were disabled while deleting, so focus was lost: put it back.
  useEffect(() => {
    if (error && !pending) cancelRef.current?.focus();
  }, [error, pending]);

  function cancel() {
    if (pending) return;
    setError(null);
    setConfirming(false);
  }

  function confirm() {
    setError(null);
    startTransition(async () => {
      try {
        // On success the action redirects home, so this only returns on failure.
        const result = await deleteDeck(deckId);
        setError(result.message);
      } catch (err) {
        unstable_rethrow(err); // the redirect arrives as a thrown error
        setError(offlineMessage("delete the deck"));
      }
    });
  }

  if (!confirming) {
    return (
      <div className="border-t border-ink/10 pt-6">
        {/* Deliberately quiet: a muted text button, still 44px tall for touch. */}
        <button
          ref={deleteRef}
          type="button"
          onClick={() => setConfirming(true)}
          className="min-h-11 rounded-md px-1 text-sm font-semibold text-ink-muted underline underline-offset-4 hover:text-error"
        >
          Delete deck
        </button>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-labelledby={questionId}
      aria-describedby={warningId}
      onKeyDown={(e) => e.key === "Escape" && cancel()}
      className="flex flex-col gap-3 border-t border-ink/10 pt-6"
    >
      <div className="flex flex-col gap-1">
        <p id={questionId} className="font-semibold wrap-anywhere">
          {deleteConfirmText(deckName, cardCount)}
        </p>
        <p id={warningId} className="text-sm text-ink-muted">
          This can&apos;t be undone.
        </p>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button ref={cancelRef} variant="secondary" onClick={cancel} disabled={pending}>
          Cancel
        </Button>
        <Button variant="danger" onClick={confirm} disabled={pending}>
          {pending ? "Deleting…" : "Delete deck"}
        </Button>
      </div>
      <p aria-live="polite" className="min-h-5 text-sm text-error">
        {error}
      </p>
    </div>
  );
}

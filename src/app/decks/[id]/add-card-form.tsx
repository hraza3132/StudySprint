"use client";

import { useActionState, useState } from "react";
import { addCard, type AddCardState } from "./actions";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

const initialState: AddCardState = { ok: false };

export function AddCardForm({ deckId }: { deckId: string }) {
  // Controlled so rejected text stays for the user to fix; cleared on success.
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");
  const [state, formAction, pending] = useActionState(
    async (prev: AddCardState, formData: FormData) => {
      const next = await addCard(deckId, prev, formData);
      if (next.ok) {
        setFront("");
        setBack("");
      }
      return next;
    },
    initialState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <h2 className="mb-2 text-xl font-bold">Add a card</h2>
      <TextField
        id="card-front"
        name="front"
        label="Front (question)"
        value={front}
        onChange={(e) => setFront(e.target.value)}
        error={state.errors?.front}
      />
      <TextField
        id="card-back"
        name="back"
        label="Back (answer)"
        value={back}
        onChange={(e) => setBack(e.target.value)}
        error={state.errors?.back}
      />
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
        <Button type="submit" disabled={pending}>
          {pending ? "Adding…" : "Add card"}
        </Button>
        <p aria-live="polite" className="text-sm text-error">
          {state.message}
        </p>
      </div>
    </form>
  );
}

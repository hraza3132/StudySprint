"use client";

import { useActionState, useState } from "react";
import { addCard, type AddCardState } from "./actions";

const initialState: AddCardState = { ok: false };

const inputClass =
  "rounded-md border border-current/20 bg-transparent px-3 py-2";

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
    <form action={formAction} className="flex flex-col gap-3">
      <h2 className="text-xl font-semibold">Add a card</h2>

      <label htmlFor="card-front" className="font-medium">Front (question)</label>
      <input
        id="card-front"
        name="front"
        value={front}
        onChange={(e) => setFront(e.target.value)}
        aria-invalid={Boolean(state.errors?.front)}
        aria-describedby="card-front-error"
        className={inputClass}
      />
      <p id="card-front-error" aria-live="polite" className="-mt-2 min-h-5 text-sm text-red-600">
        {state.errors?.front}
      </p>

      <label htmlFor="card-back" className="font-medium">Back (answer)</label>
      <input
        id="card-back"
        name="back"
        value={back}
        onChange={(e) => setBack(e.target.value)}
        aria-invalid={Boolean(state.errors?.back)}
        aria-describedby="card-back-error"
        className={inputClass}
      />
      <p id="card-back-error" aria-live="polite" className="-mt-2 min-h-5 text-sm text-red-600">
        {state.errors?.back}
      </p>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-foreground px-4 py-2 font-medium text-background disabled:opacity-50"
        >
          {pending ? "Adding…" : "Add card"}
        </button>
        <p aria-live="polite" className="text-sm text-red-600">{state.message}</p>
      </div>
    </form>
  );
}

"use client";

import { useActionState, useState } from "react";
import { createDeck, type CreateDeckState } from "./actions";
import { DECK_NAME_MAX } from "@/lib/validation";

const initialState: CreateDeckState = { ok: true };

export function CreateDeckForm() {
  // Controlled so a rejected name stays in the box for the user to fix;
  // cleared only after the server accepts it.
  const [name, setName] = useState("");
  const [state, formAction, pending] = useActionState(
    async (prev: CreateDeckState, formData: FormData) => {
      const next = await createDeck(prev, formData);
      if (next.ok) setName("");
      return next;
    },
    initialState,
  );
  const error = state.errors?.name ?? state.message;

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <label htmlFor="deck-name" className="font-medium">
        New deck
      </label>
      <div className="flex gap-2">
        <input
          id="deck-name"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={DECK_NAME_MAX}
          placeholder="e.g. Spanish verbs"
          aria-invalid={Boolean(error)}
          aria-describedby="deck-name-error"
          className="flex-1 rounded-md border border-current/20 bg-transparent px-3 py-2"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-foreground px-4 py-2 font-medium text-background disabled:opacity-50"
        >
          {pending ? "Creating…" : "Create"}
        </button>
      </div>
      <p id="deck-name-error" aria-live="polite" className="min-h-5 text-sm text-red-600">
        {error}
      </p>
    </form>
  );
}

"use client";

import { useActionState, useState } from "react";
import { createDeck, type CreateDeckState } from "./actions";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

// Nothing submitted yet: not a success, and no errors to show.
const initialState: CreateDeckState = { ok: false };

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

  return (
    <form action={formAction} className="flex flex-col gap-1 sm:flex-row sm:items-start sm:gap-3">
      <div className="flex-1">
        <TextField
          id="deck-name"
          name="name"
          label="New deck"
          placeholder="e.g. Spanish verbs"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={state.errors?.name ?? state.message}
        />
      </div>
      <Button type="submit" disabled={pending} className="sm:mt-8">
        {pending ? "Creating…" : "Create deck"}
      </Button>
    </form>
  );
}

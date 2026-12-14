import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/data/decks", () => ({ insertDeck: vi.fn() }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

import { insertDeck } from "@/lib/data/decks";
import { revalidatePath } from "next/cache";
import { createDeck } from "./actions";

function form(fields: Record<string, string>) {
  const data = new FormData();
  for (const [k, v] of Object.entries(fields)) data.set(k, v);
  return data;
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe("createDeck", () => {
  it("rejects a blank name without touching the database", async () => {
    const state = await createDeck({ ok: false }, form({ name: "   " }));
    expect(state.ok).toBe(false);
    expect(state.errors?.name).toBeTruthy();
    expect(insertDeck).not.toHaveBeenCalled();
  });

  it("saves the trimmed name and refreshes the deck list", async () => {
    const state = await createDeck({ ok: false }, form({ name: "  Spanish  " }));
    expect(state).toEqual({ ok: true });
    expect(insertDeck).toHaveBeenCalledWith("Spanish");
    expect(revalidatePath).toHaveBeenCalledWith("/");
  });

  it("returns a generic message when the database fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.mocked(insertDeck).mockRejectedValue(new Error("Failed to create deck: boom"));
    const state = await createDeck({ ok: false }, form({ name: "Spanish" }));
    expect(state).toEqual({ ok: false, message: "Could not create the deck. Please try again." });
    expect(revalidatePath).not.toHaveBeenCalled();
  });
});

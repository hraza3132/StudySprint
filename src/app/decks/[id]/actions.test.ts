import { beforeEach, describe, expect, it, vi } from "vitest";

// The data layer and Next's cache/navigation are the edges of this seam.
vi.mock("@/lib/data/decks", () => ({ removeDeck: vi.fn() }));
vi.mock("@/lib/data/cards", () => ({ insertCard: vi.fn() }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("next/navigation", () => ({
  // Like the real redirect, it throws, so code after it never runs.
  redirect: vi.fn((path: string) => {
    throw new Error(`REDIRECT ${path}`);
  }),
}));

import { removeDeck } from "@/lib/data/decks";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { deleteDeck } from "./actions";

const DECK_ID = "3f2b8c1e-4d5a-4b6c-8d7e-9f0a1b2c3d4e";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("deleteDeck", () => {
  it.each([["not a uuid", "abc"], ["a number", 42], ["missing", undefined]])(
    "rejects a deck id that is %s without touching the database",
    async (_label, id) => {
      await expect(deleteDeck(id)).resolves.toEqual({ message: "Deck not found." });
      expect(removeDeck).not.toHaveBeenCalled();
      expect(redirect).not.toHaveBeenCalled();
    },
  );

  it("deletes the deck, refreshes the deck list and goes home", async () => {
    vi.mocked(removeDeck).mockResolvedValue(true);
    await expect(deleteDeck(DECK_ID)).rejects.toThrow("REDIRECT /");
    expect(removeDeck).toHaveBeenCalledWith(DECK_ID);
    expect(revalidatePath).toHaveBeenCalledWith("/");
    expect(redirect).toHaveBeenCalledWith("/");
  });

  it("treats a deck already deleted (e.g. in another tab) as done", async () => {
    vi.mocked(removeDeck).mockResolvedValue(false);
    await expect(deleteDeck(DECK_ID)).rejects.toThrow("REDIRECT /");
    expect(revalidatePath).toHaveBeenCalledWith("/");
  });

  it("returns a generic message and stays put when the database fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.mocked(removeDeck).mockRejectedValue(new Error("Failed to delete deck: boom"));
    await expect(deleteDeck(DECK_ID)).resolves.toEqual({
      message: "Could not delete the deck. Please try again.",
    });
    expect(revalidatePath).not.toHaveBeenCalled();
    expect(redirect).not.toHaveBeenCalled();
  });
});

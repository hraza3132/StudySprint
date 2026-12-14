import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/data/cards", () => ({ getCardBox: vi.fn(), updateCardBox: vi.fn() }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

import { getCardBox, updateCardBox } from "@/lib/data/cards";
import { revalidatePath } from "next/cache";
import { recordAnswer } from "./actions";

const CARD_ID = "7c9e6679-7425-40de-944b-e07fc1f90ae7";
const DECK_ID = "3f2b8c1e-4d5a-4b6c-8d7e-9f0a1b2c3d4e";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("recordAnswer", () => {
  it.each([
    ["a bad card id", "abc", true],
    ["a non-boolean answer", CARD_ID, "true"],
    ["a missing answer", CARD_ID, undefined],
  ])("rejects %s without touching the database", async (_label, id, correct) => {
    const result = await recordAnswer(id, correct);
    expect(result).toEqual({ ok: false, message: "Could not read that answer. Please try again." });
    expect(getCardBox).not.toHaveBeenCalled();
  });

  it("moves a correct card up from the box stored in the database", async () => {
    vi.mocked(getCardBox).mockResolvedValue({ box: 2, deck_id: DECK_ID });
    await expect(recordAnswer(CARD_ID, true)).resolves.toEqual({ ok: true });
    expect(updateCardBox).toHaveBeenCalledWith(CARD_ID, 3);
    expect(revalidatePath).toHaveBeenCalledWith(`/decks/${DECK_ID}`);
  });

  it("sends a missed card back to box 1", async () => {
    vi.mocked(getCardBox).mockResolvedValue({ box: 4, deck_id: DECK_ID });
    await recordAnswer(CARD_ID, false);
    expect(updateCardBox).toHaveBeenCalledWith(CARD_ID, 1);
  });

  it("flags a card deleted since the session began, saving nothing", async () => {
    vi.mocked(getCardBox).mockResolvedValue(null);
    const result = await recordAnswer(CARD_ID, true);
    expect(result).toEqual({
      ok: false,
      gone: true,
      message: "That card was deleted, so it was skipped.",
    });
    expect(updateCardBox).not.toHaveBeenCalled();
  });

  it("returns a generic message when the database fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.mocked(getCardBox).mockResolvedValue({ box: 1, deck_id: DECK_ID });
    vi.mocked(updateCardBox).mockRejectedValue(new Error("Failed to update card: boom"));
    const result = await recordAnswer(CARD_ID, true);
    expect(result).toEqual({ ok: false, message: "Could not save your answer. Please try again." });
    expect(revalidatePath).not.toHaveBeenCalled();
  });
});

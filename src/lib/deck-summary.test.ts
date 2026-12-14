import { describe, expect, it } from "vitest";
import {
  boxCountLabel,
  boxCountsText,
  cardCountLabel,
  deleteConfirmText,
} from "./deck-summary";

describe("deleteConfirmText", () => {
  it("asks about the deck alone when it has no cards", () => {
    expect(deleteConfirmText("Spanish", 0)).toBe('Delete "Spanish"?');
  });

  it("names the cards that go with it", () => {
    expect(deleteConfirmText("Spanish", 1)).toBe('Delete "Spanish" and its 1 card?');
    expect(deleteConfirmText("Spanish", 12)).toBe('Delete "Spanish" and its 12 cards?');
  });

  it("keeps the name exactly as written", () => {
    expect(deleteConfirmText('Verbs "irregular" 🇪🇸', 2)).toBe(
      'Delete "Verbs "irregular" 🇪🇸" and its 2 cards?',
    );
  });

  it("never shortens a long name", () => {
    const name = "a".repeat(100); // DECK_NAME_MAX
    expect(deleteConfirmText(name, 3)).toBe(`Delete "${name}" and its 3 cards?`);
  });
});

describe("boxCountLabel", () => {
  it("names the box and its card count", () => {
    expect(boxCountLabel(2, 4)).toBe("Box 2: 4 cards");
    expect(boxCountLabel(5, 1)).toBe("Box 5: 1 card");
  });
});

describe("boxCountsText", () => {
  it("lists every box in order, box 1 first, including empty ones", () => {
    expect(boxCountsText([3, 0, 1, 0, 2])).toBe(
      "Box 1: 3 cards, Box 2: 0 cards, Box 3: 1 card, Box 4: 0 cards, Box 5: 2 cards",
    );
  });
});

describe("cardCountLabel", () => {
  it.each([
    [0, "0 cards"],
    [1, "1 card"],
    [2, "2 cards"],
    [37, "37 cards"],
  ])("labels %i as %s", (n, label) => {
    expect(cardCountLabel(n)).toBe(label);
  });
});

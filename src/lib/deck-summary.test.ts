import { describe, expect, it } from "vitest";
import { cardCountLabel, readCardBoxes } from "./deck-summary";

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

// Replaces the readCardCount tests (cards(count) -> cards(box)); same cases.
describe("readCardBoxes", () => {
  it("reads the boxes Supabase returns for cards(box)", () => {
    expect(readCardBoxes([{ box: 1 }, { box: 3 }, { box: 1 }])).toEqual([1, 3, 1]);
  });

  it("treats an empty list as a deck with no cards", () => {
    expect(readCardBoxes([])).toEqual([]);
  });

  it.each([
    ["null", null],
    ["an object", { box: 3 }],
    ["a non-number box", [{ box: "3" }]],
    ["a missing box", [{}]],
    ["a null entry", [null]],
  ])("throws on an unexpected shape (%s)", (_label, raw) => {
    expect(() => readCardBoxes(raw)).toThrow(/card boxes/i);
  });
});

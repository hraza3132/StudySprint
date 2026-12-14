import { describe, expect, it } from "vitest";
import { readCardBoxes } from "./card-boxes";

// Moved unchanged from deck-summary.test.ts (whole-project review).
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
